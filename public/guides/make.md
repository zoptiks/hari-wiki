# Make your first record

> Write and sign a .hari file about a dog, in JavaScript.

You need [Node.js](https://nodejs.org) 20 or later.

1. In an empty folder, install the one library it uses. It writes JSON in the
   exact form that gets signed.

   ```sh
   npm install canonicalize
   ```

2. Save this as `make.mjs`.

   `make.mjs`

   ```js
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
   ```

3. Run it.

   ```sh
   node make.mjs
   ```

You now have `biscuit.hari`, a signed record, and `keys.json`, the public half
of your key. [Open the file here](https://hari.wiki/open/) and add `keys.json` under "Keys you
know". Each fact should say it was claimed by you.

Then open `biscuit.hari` in a text editor, change the name, and load it again.

## Before you build on this

- **Keep the private key.** This script throws its key away when it ends, so
  nobody can add to Biscuit's record as the same signer. A real app stores it.
- **Never edit a signed fact.** To correct one, add a
  [retraction](https://hari.wiki/reference/core/retraction/) and say it again.
- **Keep names out.** A person's name goes in
  [`core/party`](https://hari.wiki/reference/core/party/) and nowhere else, so that it can be
  left out of a copy.
- **Check your facts first.** Each kind has a JSON Schema, linked from
  [its page](https://hari.wiki/reference/).
