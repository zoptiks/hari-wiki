// Makes a signed record of one animal.   npm install canonicalize
import canonicalize from "canonicalize";
import { createHash, generateKeyPairSync, randomBytes, sign } from "node:crypto";
import { writeFileSync } from "node:fs";

// Use one key for everything you sign, and keep it somewhere safe.
const { privateKey, publicKey } = generateKeyPairSync("ed25519");
const keyid = "my-first-key";

const digestOf = (statement) =>
  createHash("sha256").update(canonicalize(statement)).digest("hex");

function signed(subject, kind, facts) {
  const statement = {
    _type: "https://in-toto.io/Statement/v1",
    subject: [subject],
    predicateType: `https://w3id.org/hari/${kind}/v0.1`,
    predicate: {
      nonce: randomBytes(16).toString("hex"),
      recordedAt: new Date().toISOString(),
      method: "observed",
      ...facts,
    },
  };
  const payload = Buffer.from(canonicalize(statement));
  const head = `DSSEv1 28 application/vnd.in-toto+json ${payload.length} `;
  const sig = sign(null, Buffer.concat([Buffer.from(head), payload]), privateKey);
  return { statement, signatures: [{ keyid, sig: sig.toString("base64") }] };
}

// The first statement starts the record. Its digest becomes the record's id.
const nothing = createHash("sha256").digest("hex");
const genesis = signed(
  { name: "urn:hari:genesis", digest: { sha256: nothing } },
  "core/genesis",
  { vocabulary: "animal", subjectKind: "individual" },
);
const digest = digestOf(genesis.statement);
const id = `urn:hari:sha256:${digest}`;
const subject = { name: id, digest: { sha256: digest } };

const record = {
  $schema: "https://w3id.org/hari/record/v0.1",
  format: "hari",
  specVersion: "0.1",
  id,
  statements: [
    genesis,
    signed(subject, "animal/identity", {
      callName: "Biscuit",
      scientificName: "Canis lupus familiaris",
      bornOn: "2026-09",
    }),
    signed(subject, "core/identifier", {
      identifier: { scheme: "iso11784", value: "985112003456789" },
      status: "read",
    }),
  ],
};
writeFileSync("biscuit.hari", JSON.stringify(record, null, 2));

// Give this to anyone who should be able to check your signature.
const raw = Buffer.from(publicKey.export({ format: "jwk" }).x, "base64url");
const keys = { [keyid]: { publicKey: raw.toString("base64"), party: "me", roles: [] } };
writeFileSync("keys.json", JSON.stringify(keys, null, 2));
