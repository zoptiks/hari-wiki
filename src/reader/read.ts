import { Validator, type Schema } from "@cfworker/json-schema";

import { AUTHORITY_PARTY_FIELDS, ROLES } from "../generated/vocabularies.ts";
import { canonical } from "./json.ts";

/*
 * A reader of .hari records, written from the specification alone:
 * https://github.com/zoptiks/hari/blob/main/SPEC.md
 */

export const NAMESPACE = "https://w3id.org/hari/";
const GENESIS = "core/genesis";

export const LEVELS = [
  "Unverified",
  "Claimed",
  "Confirmed",
  "Authoritative",
  "Proven",
] as const;
export type Level = 0 | 1 | 2 | 3 | 4;

/** A key the reader knows: whose it is, what they are qualified to say, and when it is valid. */
export interface KnownKey {
  publicKey: string;
  party: string;
  roles: readonly string[];
  validFrom?: string;
  validUntil?: string;
  revokedAt?: string;
  revokedReason?: string;
}
export type Keys = Readonly<Record<string, KnownKey>>;

/** The JSON Schema of the record and of each kind, by address. */
export type Schemas = Readonly<Record<string, object>>;

export interface Statement {
  _type: string;
  subject: { name: string; digest: { sha256: string } }[];
  predicateType: string;
  predicate: Record<string, unknown>;
}
export interface SignatureTimestamp {
  type: string;
  time: string;
  proof: string;
}
export interface SignatureEntry {
  keyid: string;
  sig: string;
  timestamp?: SignatureTimestamp;
}
export interface Signed {
  statement: Statement;
  signatures: SignatureEntry[];
}
export interface HariRecord {
  id: string;
  statements: Signed[];
  withheld?: string[];
}

export type Check = "good" | "broken" | "unknown-key" | "revoked";

export interface Fact {
  digest: string;
  kind: string;
  predicate: Record<string, unknown>;
  signatures: { keyid: string; check: Check; party: string | null }[];
  level: Level;
  isDisputed: boolean;
  isRetracted: boolean;
}

export interface Problem {
  /** Which statement, counted from 1. */
  statement: number;
  reason: string;
}

export interface Reading {
  id: string;
  vocabulary: string;
  facts: Fact[];
  problems: Problem[];
  withheld: number;
}

/** Who is qualified for what, built from vocabularies.json. */
const QUALIFIED: Record<string, Record<string, string[]>> = {};
for (const [role, entries] of Object.entries(ROLES)) {
  for (const entry of entries) {
    const [vocab, kind] = entry.split(":");
    if (!vocab || !kind) continue;
    const byVocab = (QUALIFIED[vocab] ??= {});
    const roles = (byVocab[kind] ??= []);
    roles.push(role);
  }
}

const PROVABLE = ["animal/identity", "animal/parentage", "animal/genetic"];

const NEEDS_OWN_FIELD = new Set([
  "animal/identity",
  "property/description",
  "machinery/specification",
  "valuable/description",
  "valuable/creation",
  "curriculum/overview",
  "creative/work",
  "supply/specification",
  "infrastructure/design",
  "ai/model_card",
  "environment/site",
  "logbook/profile",
  "organization/formation",
  "hardware/build",
]);

/** Fields every kind takes, so they say nothing about this one. */
export const SHARED = [
  "nonce",
  "recordedAt",
  "method",
  "occurredOn",
  "occurredAt",
  "note",
  "marks",
  "attachments",
  "codes",
];

const utf8 = new TextEncoder();
const fromBase64 = (text: string) =>
  Uint8Array.from(atob(text), (char) => char.charCodeAt(0));

export async function sha256(bytes: Uint8Array<ArrayBuffer>): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export const kindOf = (address: string): string =>
  address.startsWith(NAMESPACE)
    ? address.slice(NAMESPACE.length).replace(/\/v[0-9.]+$/, "")
    : address;

function isKeyValidForSignature(
  known: KnownKey,
  _sigObj: SignatureEntry,
  recordedAt: unknown,
): boolean {
  // v0.1 browser reader does not yet cryptographically verify RFC 3161 / Rekor
  // timestamp proofs, so fail closed and ignore unverified timestamp.time (C1).
  if (known.revokedReason === "compromised") {
    return false;
  }

  const effectiveTime =
    typeof recordedAt === "string" ? Date.parse(recordedAt) : Number.NaN;

  if (
    known.revokedAt &&
    !Number.isNaN(effectiveTime) &&
    effectiveTime >= Date.parse(known.revokedAt)
  ) {
    return false;
  }

  if (
    known.validFrom &&
    !Number.isNaN(effectiveTime) &&
    effectiveTime < Date.parse(known.validFrom)
  ) {
    return false;
  }
  if (
    known.validUntil &&
    !Number.isNaN(effectiveTime) &&
    effectiveTime >= Date.parse(known.validUntil)
  ) {
    return false;
  }
  return true;
}

/** Checks each signature on one statement, and works out its digest. */
export async function checkSigned(
  { statement, signatures }: Signed,
  keys: Keys,
): Promise<Pick<Fact, "digest" | "signatures">> {
  const payload = utf8.encode(canonical(statement));
  const head = utf8.encode(
    `DSSEv1 28 application/vnd.in-toto+json ${payload.length} `,
  );
  const message = new Uint8Array([...head, ...payload]);
  return {
    digest: await sha256(payload),
    signatures: await Promise.all(
      signatures.map(async (sigObj) => {
        const { keyid, sig } = sigObj;
        const known = Object.hasOwn(keys, keyid) ? keys[keyid] : undefined;
        if (!known) return { keyid, check: "unknown-key" as const, party: null };
        const key = await crypto.subtle.importKey(
          "raw",
          fromBase64(known.publicKey),
          "Ed25519",
          false,
          ["verify"],
        );
        const isGood = await crypto.subtle.verify(
          "Ed25519",
          key,
          fromBase64(sig),
          message,
        );
        if (!isGood) {
          return { keyid, check: "broken" as const, party: known.party };
        }
        const isValidWindow = isKeyValidForSignature(
          known,
          sigObj,
          statement.predicate.recordedAt,
        );
        return {
          keyid,
          check: isValidWindow ? ("good" as const) : ("revoked" as const),
          party: known.party,
        };
      }),
    ),
  };
}

const fits = (schema: object, value: unknown) =>
  new Validator(schema as Schema, "2020-12").validate(value).valid;

/** The rules REFERENCE.md lists because a JSON Schema can't express them. */
function breaksRule(kind: string, predicate: Record<string, unknown>): boolean {
  const own = (...names: string[]) =>
    names.some((name) => predicate[name] !== undefined);
  const isBlank = (value: unknown): boolean =>
    typeof value === "string"
      ? value.trim() === ""
      : typeof value === "object" && value !== null
        ? Object.values(value).some(isBlank)
        : false;
  const isBadDay = Object.entries(predicate).some(
    ([name, value]) =>
      name.endsWith("On") &&
      typeof value === "string" &&
      /^\d{4}-\d\d-\d\d$/.test(value) &&
      new Date(`${value}T00:00:00Z`).toJSON()?.slice(0, 10) !== value,
  );
  if (isBadDay || isBlank(predicate)) return true;
  if (NEEDS_OWN_FIELD.has(kind)) {
    return !Object.keys(predicate).some((name) => !SHARED.includes(name));
  }
  switch (kind) {
    case "animal/parentage":
      return !own("parentId", "parentIdentifier", "parentName");
    case "case/custody":
      return predicate.action === "correction"
        ? !own("note")
        : ["transferred", "checked_out"].includes(String(predicate.action)) &&
            !own("to");
    case "core/checkpoint":
      return Number(predicate.sequence) > 1 && !own("previousCheckpoint");
    default:
      return false;
  }
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

interface Voice {
  party: string;
  roles: readonly string[];
  isProof: boolean;
}

/** Reads a record from anyone. Throws only when it isn't one at all. */
export async function readRecord(
  input: unknown,
  keys: Keys,
  schemas: Schemas,
): Promise<Reading> {
  const recordSchema = schemas[`${NAMESPACE}record/v0.1`];
  if (!recordSchema || !fits(recordSchema, input)) {
    throw new Error("This isn't a .hari record, or a part of it is missing.");
  }
  const record = input as HariRecord;
  const genesisType = `${NAMESPACE}${GENESIS}/v0.1`;
  const vocabulary = record.statements[0]?.statement.predicate?.vocabulary;
  const problems: Problem[] = [];
  const facts = new Map<string, Fact>();
  const factIndices = new Map<string, number>();

  const read = async (signed: Signed, index: number): Promise<Fact | string> => {
    const { statement } = signed;
    const subject = Array.isArray(statement.subject) ? statement.subject[0] : null;
    if (
      statement._type !== "https://in-toto.io/Statement/v1" ||
      Object.keys(statement).length !== 4 ||
      statement.subject?.length !== 1 ||
      typeof statement.predicateType !== "string" ||
      !isObject(statement.predicate)
    ) {
      return "It isn't a statement this page can read.";
    }
    const isFirst = index === 0;
    const kind = kindOf(statement.predicateType);
    const schema = Object.hasOwn(schemas, statement.predicateType)
      ? schemas[statement.predicateType]
      : undefined;
    if (!schema || kind === "record") {
      return `This page doesn't know the kind "${kind}", so it was skipped.`;
    }
    if (isFirst !== (statement.predicateType === genesisType)) {
      return "Only the first statement can start a record.";
    }
    const expected = isFirst ? "urn:hari:genesis" : record.id;
    const digest = isFirst
      ? "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
      : record.id.slice("urn:hari:sha256:".length);
    if (subject?.name !== expected || subject.digest?.sha256 !== digest) {
      return "It was signed about some other record.";
    }
    const family = kind.split("/")[0];
    if (family !== "core" && family !== vocabulary) {
      return `A fact about ${family} doesn't belong in this record.`;
    }
    if (
      !fits(schema, statement.predicate) ||
      breaksRule(kind, statement.predicate)
    ) {
      return `Its fields don't fit "${kind}".`;
    }
    try {
      const checked = await checkSigned(signed, keys);
      return {
        ...checked,
        kind,
        predicate: statement.predicate,
        level: 0,
        isDisputed: false,
        isRetracted: false,
      };
    } catch {
      return "It can't be written in canonical form, so nobody can have signed it.";
    }
  };

  const results = await Promise.all(record.statements.map(read));
  const [first] = results;
  if (typeof first !== "object") {
    throw new Error(`The first statement can't be read. ${first ?? ""}`);
  }
  if (`urn:hari:sha256:${first.digest}` !== record.id) {
    throw new Error(
      "The record's id isn't the fingerprint of its first statement, so nothing ties these facts together.",
    );
  }
  for (const [index, result] of results.entries()) {
    const reason =
      typeof result === "string"
        ? result
        : facts.has(result.digest)
          ? "It is in the file twice."
          : null;
    if (reason) problems.push({ statement: index + 1, reason });
    else if (typeof result === "object") {
      facts.set(result.digest, result);
      factIndices.set(result.digest, index + 1);
    }
  }

  const signersOf = (fact: Fact) =>
    fact.signatures.flatMap(({ keyid, check }) => {
      const key = keys[keyid];
      return check === "good" && key ? [key] : [];
    });

  const all = [...facts.values()];
  for (const fact of all) {
    if (fact.kind !== "core/retraction") continue;
    const target = facts.get(String(fact.predicate.statement));
    const isOwn =
      target &&
      signersOf(target).some(({ party }) =>
        signersOf(fact).some((signer) => signer.party === party),
      );
    if (isOwn && target.kind !== "core/retraction" && target.kind !== GENESIS) {
      target.isRetracted = true;
    }
  }

  const identifier = (value: unknown) =>
    isObject(value) ? JSON.stringify([value.scheme, value.value]) : "";
  // Latest non-retracted status per (scheme, value) determines active identifiers (M7).
  const latestIdentifierStatus = new Map<string, unknown>();
  for (const fact of all) {
    if (
      fact.kind !== "core/identifier" ||
      fact.isRetracted ||
      signersOf(fact).length === 0
    ) {
      continue;
    }
    const id = identifier(fact.predicate.identifier);
    if (id) latestIdentifierStatus.set(id, fact.predicate.status);
  }
  const known = new Set(
    [...latestIdentifierStatus.entries()]
      .filter(([, status]) => status !== "removed")
      .map(([id]) => id),
  );
  const voicesOf = (fact: Fact): Voice[] =>
    signersOf(fact).map(({ party, roles }) => ({
      party,
      roles,
      isProof:
        roles.includes("laboratory") &&
        fact.predicate.method === "laboratory" &&
        known.has(identifier(fact.predicate.identifierChecked)),
    }));

  const voices = new Map(all.map((fact) => [fact.digest, voicesOf(fact)]));
  for (const fact of all) {
    if (fact.kind !== "core/endorsement" || fact.isRetracted) continue;
    const target = facts.get(String(fact.predicate.statement));
    if (!target) continue;
    if (fact.predicate.verdict === "agrees") {
      voices.get(target.digest)?.push(...voicesOf(fact));
    } else if (signersOf(fact).length > 0) {
      target.isDisputed = true;
    }
  }

  const qualified = QUALIFIED[String(vocabulary)] ?? {};
  for (const fact of all) {
    const heard = voices.get(fact.digest) ?? [];
    if (heard.length === 0) continue;

    const authorityField = AUTHORITY_PARTY_FIELDS[fact.kind];
    const authorityObj = authorityField ? fact.predicate[authorityField] : undefined;
    const namedAuthorityId = isObject(authorityObj)
      ? typeof authorityObj.id === "string"
        ? authorityObj.id
        : undefined
      : undefined;

    const isQualified = heard.some(({ party, roles }) => {
      if (namedAuthorityId && party !== namedAuthorityId) {
        const isOversight =
          roles.includes("registry") || roles.includes("authority");
        if (!isOversight) return false;
      }
      return roles.some((role) => qualified[fact.kind]?.includes(role));
    });
    if (PROVABLE.includes(fact.kind) && heard.some(({ isProof }) => isProof)) {
      fact.level = 4;
    } else if (isQualified) fact.level = 3;
    else fact.level = new Set(heard.map(({ party }) => party)).size > 1 ? 2 : 1;
  }

  // Verify core/checkpoint completeness per signer (H6).
  // Count cryptographically valid signatures ("good" or "revoked") so retroactively
  // marking an old key compromised does not trigger false omission alarms.
  const cryptoPartiesOf = (fact: Fact): string[] => [
    ...new Set(
      fact.signatures
        .filter(({ check }) => check === "good" || check === "revoked")
        .map(({ party }) => party)
        .filter((party): party is string => Boolean(party)),
    ),
  ];

  const checkpointsByParty = new Map<string, { fact: Fact; pos: number }[]>();
  for (let pos = 0; pos < all.length; pos++) {
    const fact = all[pos]!;
    if (fact.kind !== "core/checkpoint" || fact.isRetracted) continue;
    for (const party of cryptoPartiesOf(fact)) {
      const list = checkpointsByParty.get(party) ?? [];
      list.push({ fact, pos });
      checkpointsByParty.set(party, list);
    }
  }

  const withheldSet = new Set(record.withheld ?? []);
  const sortStr = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

  for (const [party, list] of checkpointsByParty.entries()) {
    list.sort(
      (a, b) => Number(a.fact.predicate.sequence) - Number(b.fact.predicate.sequence),
    );
    let prevDigest: string | null = null;
    for (let i = 0; i < list.length; i++) {
      const { fact, pos } = list[i]!;
      const stmtNum = factIndices.get(fact.digest) ?? pos + 1;
      const sequence = Number(fact.predicate.sequence);
      const expectedCount = Number(fact.predicate.statementCount);
      if (sequence !== i + 1) {
        problems.push({
          statement: stmtNum,
          reason: `Checkpoint sequence gap for ${party}: expected ${i + 1}, got ${sequence}.`,
        });
        continue;
      }
      if (i > 0 && fact.predicate.previousCheckpoint !== prevDigest) {
        problems.push({
          statement: stmtNum,
          reason: `Checkpoint chain broken for ${party} at sequence ${sequence}.`,
        });
        continue;
      }
      prevDigest = fact.digest;

      const beforeDigests = all
        .slice(0, pos)
        .filter(
          (item) =>
            item.kind !== "core/checkpoint" &&
            cryptoPartiesOf(item).includes(party),
        )
        .map((item) => item.digest);
      const allPartyDigests =
        list.length === 1
          ? all
              .filter(
                (item) =>
                  item.kind !== "core/checkpoint" &&
                  cryptoPartiesOf(item).includes(party),
              )
              .map((item) => item.digest)
          : beforeDigests;
      const presentDigests =
        beforeDigests.length === expectedCount ? beforeDigests : allPartyDigests;

      if (presentDigests.length === expectedCount) {
        const sorted = [...presentDigests].sort(sortStr);
        const computed = await sha256(utf8.encode(sorted.join("\n")));
        if (computed !== fact.predicate.digestsHash) {
          problems.push({
            statement: stmtNum,
            reason: `Checkpoint digest mismatch for ${party} at sequence ${sequence}.`,
          });
        }
      } else if (presentDigests.length < expectedCount) {
        const missing = expectedCount - presentDigests.length;
        if (withheldSet.size < missing) {
          problems.push({
            statement: stmtNum,
            reason: `Silent omission detected for ${party}: checkpoint requires ${expectedCount} statements, only ${presentDigests.length} present and ${withheldSet.size} withheld.`,
          });
        } else if (withheldSet.size === missing) {
          const combined = [...presentDigests, ...withheldSet].sort(sortStr);
          const computed = await sha256(utf8.encode(combined.join("\n")));
          if (computed !== fact.predicate.digestsHash) {
            problems.push({
              statement: stmtNum,
              reason: `Checkpoint withheld digests mismatch for ${party} at sequence ${sequence}.`,
            });
          }
        }
      } else {
        problems.push({
          statement: stmtNum,
          reason: `Checkpoint count mismatch for ${party}: expected at most ${expectedCount}, found ${presentDigests.length}.`,
        });
      }
    }
  }

  return {
    id: record.id,
    vocabulary: String(vocabulary),
    facts: all,
    problems,
    withheld: record.withheld?.length ?? 0,
  };
}
