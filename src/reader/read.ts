import { Validator, type Schema } from "@cfworker/json-schema";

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

/** A key the reader knows: whose it is, and what they are qualified to say. */
export interface KnownKey {
  publicKey: string;
  party: string;
  roles: readonly string[];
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
export interface Signed {
  statement: Statement;
  signatures: { keyid: string; sig: string }[];
}
export interface HariRecord {
  id: string;
  statements: Signed[];
  withheld?: string[];
}

export type Check = "good" | "broken" | "unknown-key";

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

/** Who is qualified for what: the table under "Trust levels". */
const QUALIFIED: Record<string, Record<string, readonly string[]>> = {
  animal: {
    "core/identifier": ["vet", "registry", "authority"],
    "animal/identity": ["vet", "registry", "authority"],
    "animal/parentage": ["registry", "laboratory"],
    "animal/health": ["vet"],
    "animal/genetic": ["laboratory"],
    "animal/reproduction": ["vet"],
    "animal/welfare": ["vet", "authority"],
    "animal/custody": ["registry", "authority"],
    "animal/death": ["vet", "authority"],
  },
  property: {
    "core/identifier": ["registry", "surveyor", "authority"],
    "property/location": ["registry", "surveyor", "authority"],
    "property/description": ["inspector", "surveyor", "authority"],
    "property/work": ["inspector", "authority"],
    "property/permit": ["authority"],
    "property/inspection": ["inspector", "authority"],
    "property/disclosure": ["inspector", "laboratory", "authority"],
    "property/transfer": ["registry"],
    "property/encumbrance": ["registry"],
  },
  case: {
    "core/identifier": ["court"],
    "case/caption": ["court"],
    "case/participant": ["court"],
    "case/filing": ["court"],
    "case/hearing": ["court"],
    "case/outcome": ["court"],
  },
};
const PROVABLE = ["animal/identity", "animal/parentage", "animal/genetic"];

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
      signatures.map(async ({ keyid, sig }) => {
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
        return {
          keyid,
          check: isGood ? ("good" as const) : ("broken" as const),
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
  switch (kind) {
    case "animal/identity":
    case "property/description":
      return !Object.keys(predicate).some((name) => !SHARED.includes(name));
    case "animal/parentage":
      return !own("parentId", "parentIdentifier", "parentName");
    case "case/custody":
      return predicate.action === "correction"
        ? !own("note")
        : ["transferred", "checked_out"].includes(String(predicate.action)) &&
            !own("to");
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
    else if (typeof result === "object") facts.set(result.digest, result);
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
  const known = new Set(
    all
      .filter(
        (fact) =>
          fact.kind === "core/identifier" &&
          fact.predicate.status !== "removed" &&
          !fact.isRetracted &&
          signersOf(fact).length > 0,
      )
      .map((fact) => identifier(fact.predicate.identifier)),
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
    const isQualified = heard.some(({ roles }) =>
      roles.some((role) => qualified[fact.kind]?.includes(role)),
    );
    if (PROVABLE.includes(fact.kind) && heard.some(({ isProof }) => isProof)) {
      fact.level = 4;
    } else if (isQualified) fact.level = 3;
    else fact.level = new Set(heard.map(({ party }) => party)).size > 1 ? 2 : 1;
  }

  return {
    id: record.id,
    vocabulary: String(vocabulary),
    facts: all,
    problems,
    withheld: record.withheld?.length ?? 0,
  };
}
