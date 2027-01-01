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
