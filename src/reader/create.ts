import { strToU8, zipSync } from "fflate";

import { canonical } from "./json.ts";
import { NAMESPACE, sha256 } from "./read.ts";

import type { HariRecord, Keys, KnownKey, Signed, Statement } from "./read.ts";

const EMPTY_SHA256 =
  "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
const STATEMENT_TYPE = "https://in-toto.io/Statement/v1";
const PAYLOAD_TYPE = "application/vnd.in-toto+json";
const ZIP_MIME = "application/vnd.zoptiks.hari+zip";
const RECORD_SCHEMA = `${NAMESPACE}record/v0.1`;

export interface BrowserSigner {
  keyid: string;
  privateKey: CryptoKey;
  knownKey: KnownKey;
}

export interface DraftFact {
  kind: string;
  predicate: Record<string, unknown>;
}

export interface CreatedAttachment {
  name: string;
  mediaType: string;
  sha256: string;
  bytes: Uint8Array;
}

export interface CreatedBundle {
  record: HariRecord & {
    $schema: string;
    format: "hari";
    specVersion: "0.1";
  };
  keys: Keys;
  attachments: CreatedAttachment[];
}

export interface StarterPreset {
  id: string;
  label: string;
  vocabulary: string;
  subjectKind: string;
  party: string;
  roles: string[];
  facts: DraftFact[];
}

export const STARTER_PRESETS: readonly StarterPreset[] = [
  {
    id: "dog",
    label: "A dog",
    vocabulary: "animal",
    subjectKind: "individual",
    party: "oak-hollow-vet",
    roles: ["vet"],
    facts: [
      {
        kind: "animal/identity",
        predicate: {
          callName: "Biscuit",
          scientificName: "Canis lupus familiaris",
          bornOn: "2024-04-12",
          sex: "female",
        },
      },
      {
        kind: "core/identifier",
        predicate: {
          identifier: { scheme: "iso11784", value: "985112009912345" },
          status: "read",
        },
      },
      {
        kind: "animal/health",
        predicate: {
          category: "vaccination",
          title: "Rabies 3-year booster",
          result: "Administered subcutaneously, no adverse reaction",
          occurredOn: "2026-05-10",
        },
      },
    ],
  },
  {
    id: "house",
    label: "A house",
    vocabulary: "property",
    subjectKind: "property",
    party: "harbor-inspections",
    roles: ["inspector"],
    facts: [
      {
        kind: "property/location",
        predicate: {
          street: "42 Maple Street",
          city: "Portland",
          region: "ME",
          postalCode: "04101",
          country: "US",
        },
      },
      {
        kind: "property/description",
        predicate: {
          use: "residential",
          type: "Single-family house",
          bedrooms: 3,
          bathrooms: 2,
          builtOn: "1928",
          summary: "Two-story timber-frame house with stone cellar",
        },
      },
      {
        kind: "property/inspection",
        predicate: {
          category: "general",
          title: "Pre-sale structural and envelope inspection",
          result: "Roof sound; minor efflorescence on north cellar wall",
          occurredOn: "2026-08-19",
        },
      },
    ],
  },
  {
    id: "machine",
    label: "A CNC mill",
    vocabulary: "machinery",
    subjectKind: "machine",
    party: "precision-metrology-lab",
    roles: ["laboratory"],
    facts: [
      {
        kind: "machinery/specification",
        predicate: {
          category: "industrial",
          make: "Haas Automation",
          model: "VF-2SS",
          builtOn: "2023",
          summary: "3-axis vertical machining center, 12,000 RPM spindle",
        },
      },
      {
        kind: "machinery/calibration",
        predicate: {
          standard: "ISO 230-4",
          title: "Annual laser ballbar accuracy check",
          result: "pass",
          details: "Circularity deviation within +/- 0.004 mm across XY plane",
          occurredOn: "2026-09-04",
        },
      },
    ],
  },
  {
    id: "valuable",
    label: "A sapphire ring",
    vocabulary: "valuable",
    subjectKind: "jewelry",
    party: "veritas-gem-lab",
    roles: ["authenticator"],
    facts: [
      {
        kind: "valuable/description",
        predicate: {
          category: "ring",
          title: "Ceylon Blue Sapphire Solitaire Ring",
          materials: "Platinum 950 and natural Ceylon blue sapphire",
          summary: "2.14 ct oval sapphire set in platinum four-prong mount",
        },
      },
      {
        kind: "valuable/authentication",
        predicate: {
          category: "gem_grading",
          verdict: "authentic",
          result: "Natural unheated corundum; origin consistent with Sri Lanka",
          occurredOn: "2026-06-15",
        },
      },
    ],
  },
  {
    id: "education",
    label: "A degree",
    vocabulary: "education",
    subjectKind: "learner",
    party: "northstar-university",
    roles: ["institution"],
    facts: [
      {
        kind: "education/credential",
        predicate: {
          issuer: { id: "northstar-university", kind: "organization" },
          category: "degree",
          level: "bachelor",
          title: "Bachelor of Science in Computer Science",
          field: "Computer Science",
          honors: "magna cum laude",
          occurredOn: "2026-05-22",
        },
      },
    ],
  },
  {
    id: "ai",
    label: "An AI model",
    vocabulary: "ai",
    subjectKind: "model",
    party: "open-eval-institute",
    roles: ["auditor"],
    facts: [
      {
        kind: "ai/model_card",
        predicate: {
          category: "foundation_model",
          name: "Compass-7B-Instruct",
          version: "1.2.0",
          license: "Apache-2.0",
          summary: "7B parameter open-weights instruction-tuned language model",
        },
      },
      {
        kind: "ai/evaluation",
        predicate: {
          category: "red_team",
          benchmark: "HarmBench-2026",
          outcome: "pass",
          result: "99.1% refusal accuracy across prompt-injection and adversarial suites",
          occurredOn: "2026-10-02",
        },
      },
    ],
  },
];

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function randomHex(byteCount = 16): string {
  const bytes = new Uint8Array(byteCount);
  globalThis.crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Generates a fresh Ed25519 keypair in the browser via WebCrypto. */
export async function generateSignerKey(
  party: string,
  roles: readonly string[] = [],
  keyid?: string,
): Promise<BrowserSigner> {
  const pair = (await globalThis.crypto.subtle.generateKey(
    "Ed25519",
    false,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  const rawPub = new Uint8Array(
    await globalThis.crypto.subtle.exportKey("raw", pair.publicKey),
  );
  const fingerprint = (await sha256(rawPub)).slice(0, 12);
  return {
    keyid: keyid?.trim() || `browser-ed25519-${fingerprint}`,
    privateKey: pair.privateKey,
    knownKey: {
      publicKey: bytesToBase64(rawPub),
      party: party.trim() || "me",
      roles: [...roles],
    },
  };
}

/** Hashes a File or Uint8Array so it can be referenced in a fact's `attachments` array. */
export async function prepareAttachment(
  name: string,
  mediaType: string,
  bytes: Uint8Array<ArrayBuffer>,
): Promise<CreatedAttachment> {
  return {
    name,
    mediaType: mediaType || "application/octet-stream",
    sha256: await sha256(bytes),
    bytes,
  };
}

async function signStatement(
  statement: Statement,
  signer: BrowserSigner,
): Promise<Signed> {
  const encoder = new TextEncoder();
  const payload = encoder.encode(canonical(statement));
  const head = encoder.encode(
    `DSSEv1 ${PAYLOAD_TYPE.length} ${PAYLOAD_TYPE} ${payload.byteLength} `,
  );
  const pae = new Uint8Array(head.byteLength + payload.byteLength);
  pae.set(head, 0);
  pae.set(payload, head.byteLength);
  const signature = new Uint8Array(
    await globalThis.crypto.subtle.sign("Ed25519", signer.privateKey, pae),
  );
  return {
    statement,
    signatures: [{ keyid: signer.keyid, sig: bytesToBase64(signature) }],
  };
}

/** Builds a complete, signed `.hari` record and matching `keys.json` locally. */
export async function buildAndSignRecord(
  options: {
    vocabulary: string;
    subjectKind: string;
    facts: readonly DraftFact[];
    recordedAt?: string;
    attachments?: readonly CreatedAttachment[];
  },
  signer: BrowserSigner,
): Promise<CreatedBundle> {
  const recordedAt =
    options.recordedAt ?? new Date().toISOString().replace(/\.\d{3}Z$/, "Z");

  const genesisStatement: Statement = {
    _type: STATEMENT_TYPE,
    subject: [{ name: "urn:hari:genesis", digest: { sha256: EMPTY_SHA256 } }],
    predicateType: `${NAMESPACE}core/genesis/v0.1`,
    predicate: {
      nonce: randomHex(16),
      recordedAt,
      method: "observed",
      vocabulary: options.vocabulary,
      subjectKind: options.subjectKind,
    },
  };
  const genesisDigest = await sha256(
    new TextEncoder().encode(canonical(genesisStatement)),
  );
  const id = `urn:hari:sha256:${genesisDigest}`;
  const subject = { name: id, digest: { sha256: genesisDigest } };

  const statements: Signed[] = [await signStatement(genesisStatement, signer)];

  for (const draft of options.facts) {
    const predicate: Record<string, unknown> = {
      recordedAt,
      method: "observed",
      ...draft.predicate,
      // Always generate a fresh random nonce per statement (GOVERNANCE.md writer rule 1).
      nonce: randomHex(16),
    };
    const statement: Statement = {
      _type: STATEMENT_TYPE,
      subject: [subject],
      predicateType: `${NAMESPACE}${draft.kind}/v0.1`,
      predicate,
    };
    statements.push(await signStatement(statement, signer));
  }

  return {
    record: {
      $schema: RECORD_SCHEMA,
      format: "hari",
      specVersion: "0.1",
      id,
      statements,
    },
    keys: { [signer.keyid]: signer.knownKey },
    attachments: [...(options.attachments ?? [])],
  };
}

/** Packs a `.hari` record and any attachments into a spec-compliant `.hari.zip`. */
export function packHariZip(
  record: CreatedBundle["record"],
  attachments: readonly CreatedAttachment[] = [],
): Uint8Array<ArrayBuffer> {
  const entries: Record<string, Uint8Array | [Uint8Array, { level: 0 }]> = {
    mimetype: [strToU8(ZIP_MIME), { level: 0 }],
    "record.hari": strToU8(`${JSON.stringify(record, null, 2)}\n`),
  };
  for (const file of attachments) {
    entries[`attachments/${file.sha256}`] = file.bytes;
  }
  const zipped = zipSync(entries);
  const out = new Uint8Array(new ArrayBuffer(zipped.byteLength));
  out.set(zipped);
  return out;
}
