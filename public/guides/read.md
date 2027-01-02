# Read one in your app

> Check the signatures in a .hari file, in JavaScript or Python.

To get at the facts, parse the file as JSON and go through `statements`. To
know whether to believe them, check the signatures too.

Try it on [clover.hari](https://hari.wiki/examples/clover.hari), with the example signers'
[keys.json](https://hari.wiki/examples/keys.json).

### Python

`check.py`

```python
# Checks every signature.   pip install cryptography rfc8785
# python check.py clover.hari keys.json
import base64
import hashlib
import json
import sys

import rfc8785
from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey

def no_repeats(pairs):
    fields = dict(pairs)
    if len(fields) != len(pairs):
        raise ValueError("A field appears twice")
    return fields

def load(path):
    with open(path, encoding="utf-8") as file:
        return json.load(file, object_pairs_hook=no_repeats)

def is_signed(message, signature, key):
    public_key = Ed25519PublicKey.from_public_bytes(base64.b64decode(key["publicKey"]))
    try:
        public_key.verify(base64.b64decode(signature["sig"]), message)
        return True
    except InvalidSignature:
        return False

record, keys = load(sys.argv[1]), load(sys.argv[2])

for index, entry in enumerate(record["statements"]):
    statement = entry["statement"]
    payload = rfc8785.dumps(statement)
    digest = hashlib.sha256(payload).hexdigest()
    if index == 0 and record["id"] != f"urn:hari:sha256:{digest}":
        raise ValueError("The id doesn't match the first statement")
    if index > 0 and statement["subject"][0]["name"] != record["id"]:
        raise ValueError("This statement is about another record")

    message = b"DSSEv1 28 application/vnd.in-toto+json %d " % len(payload) + payload
    signers = [
        keys[signature["keyid"]]["party"]
        for signature in entry["signatures"]
        if signature["keyid"] in keys
        and is_signed(message, signature, keys[signature["keyid"]])
    ]
    kind = statement["predicateType"].split("/hari/")[1]
    print(kind, "signed by", ", ".join(signers) or "nobody we know")
```

### JavaScript

`check.mjs`

```js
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
```

It should print:

```txt
core/genesis/v0.1 signed by example-farm
animal/identity/v0.1 signed by example-farm
core/identifier/v0.1 signed by example-farm
animal/health/v0.1 signed by example-vet
```

## What a full reader adds

These samples check signatures and nothing more. Before you say that your app
supports `.hari`, it also has to:

- **Refuse a repeated field.** The Python sample does. JavaScript's
  `JSON.parse` keeps the last one without a word, so you need a stricter
  parser. [This site's](https://github.com/zoptiks/hari-wiki/blob/main/src/reader/json.ts)
  is short, and free to copy.
- **Check the fields** of each fact against the schema for its kind.
- **Work out trust levels**, and show what was disputed, taken back or left
  out. See [who to trust](https://hari.wiki/guides/trust/).
- **Give the published answers** for every [example file](https://hari.wiki/examples/).

[How it is run](https://hari.wiki/governance/) has the whole list.
