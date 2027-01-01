// Checks every signature.   npm install canonicalize
// node check.mjs clover.hari keys.json
import canonicalize from "canonicalize";
import { createHash, createPublicKey, verify } from "node:crypto";
import { readFileSync } from "node:fs";

const [record, keys] = process.argv
  .slice(2)
  .map((path) => JSON.parse(readFileSync(path, "utf8")));

const keyFor = (keyid) =>
  createPublicKey({
    format: "jwk",
    key: {
      kty: "OKP",
      crv: "Ed25519",
      x: Buffer.from(keys[keyid].publicKey, "base64").toString("base64url"),
    },
  });

for (const [index, { statement, signatures }] of record.statements.entries()) {
  const payload = Buffer.from(canonicalize(statement));
  const digest = createHash("sha256").update(payload).digest("hex");
  if (index === 0 && record.id !== `urn:hari:sha256:${digest}`) {
    throw new Error("The id doesn't match the first statement");
  }
  if (index > 0 && statement.subject[0].name !== record.id) {
    throw new Error("This statement is about another record");
  }
  const head = `DSSEv1 28 application/vnd.in-toto+json ${payload.length} `;
  const message = Buffer.concat([Buffer.from(head), payload]);
  const signers = signatures
    .filter(({ keyid }) => keys[keyid])
    .filter(({ keyid, sig }) =>
      verify(null, message, keyFor(keyid), Buffer.from(sig, "base64")),
    )
    .map(({ keyid }) => keys[keyid].party);
  const kind = statement.predicateType.split("/hari/")[1];
  console.log(kind, "signed by", signers.join(", ") || "nobody we know");
}
