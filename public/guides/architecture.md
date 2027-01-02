# How a .hari file works

> The anatomy of a .hari file and .hari.zip bundle—in-toto statements, RFC 8785 canonical JSON, DSSEv1 signatures, and cross-record links.

A `.hari` file is an append-only log of signed JSON statements about one
subject. It uses three existing open standards—[in-toto Statement v1](https://github.com/in-toto/attestation/blob/main/spec/v1/statement.md),
[DSSE](https://github.com/secure-systems-lab/dsse), and
[RFC 8785](https://www.rfc-editor.org/rfc/rfc8785) (JCS)—so any language with
JSON and Ed25519 can read, verify, and emit records with almost no dependencies.

## Anatomy of a record

Every `.hari` file is a UTF-8 JSON document (`application/vnd.zoptiks.hari+json`)
with four top-level fields:

```json
{
  "$schema": "https://w3id.org/hari/record/v0.1",
  "format": "hari",
  "specVersion": "0.1",
  "id": "urn:hari:sha256:<64 hex digits>",
  "statements": [
    {
      "statement": {
        "_type": "https://in-toto.io/Statement/v1",
        "subject": [
          { "name": "urn:hari:sha256:…", "digest": { "sha256": "…" } }
        ],
        "predicateType": "https://w3id.org/hari/machinery/calibration/v0.1",
        "predicate": {
          "nonce": "f4b8…",
          "recordedAt": "2027-01-01T12:00:00Z",
          "method": "laboratory",
          "title": "Spindle runout calibration",
          "result": "pass"
        }
      },
      "signatures": [
        { "keyid": "example-cal-lab", "sig": "<base64 Ed25519>" }
      ]
    }
  ],
  "withheld": ["<digest of a statement omitted from this copy>"]
}
```

| Part | Role |
| --- | --- |
| `id` | `urn:hari:sha256:<digest>` where `<digest>` is the SHA-256 of the canonical first (`core/genesis`) statement. |
| `statements` | Ordered array of `{ statement, signatures }` entries. Statement 1 is always [`core/genesis`](https://hari.wiki/reference/core/genesis/). |
| `statement` | An in-toto Statement v1 binding `subject` (this record's `id`) to a typed `predicate`. |
| `signatures` | Zero or more Ed25519 signatures over the DSSEv1 pre-authentication encoding of `statement`, with optional third-party `timestamp` proofs. |
| `withheld` | Optional list of digests for statements intentionally omitted from a shared copy. |

## Why the record ID needs no server

A physical subject—a horse, a house, a CNC mill, a learner—has no built-in hash.
Instead, `.hari` anchors the record to its first statement:

1. Write a [`core/genesis`](https://hari.wiki/reference/core/genesis/) statement declaring the
   `vocabulary` (for example `machinery`), `subjectKind` (`machine`),
   `recordedAt`, and a random 128-bit `nonce`.
2. Canonicalize that statement with RFC 8785 (JCS) and compute its SHA-256
   digest `D`.
3. The record's permanent ID is `urn:hari:sha256:D`.
4. Every later statement names `urn:hari:sha256:D` in its `subject` field.

Because `id` is derived from `core/genesis`, nobody can move a signed fact from
one record into another without breaking its signature, and no central registry
is needed to mint IDs.

## Canonical JSON and DSSEv1 signing

Two programs formatting JSON differently (whitespace, key order, indentation)
must still produce the exact same signature bytes. Every reader and writer
follows the same four steps:

1. **Strict parse.** Reject duplicate object keys, unpaired UTF-16 surrogates,
   non-finite numbers, and `__proto__` keys before touching any field.
2. **Canonicalize.** Serialize `statement` using RFC 8785 (JCS): UTF-8, sorted
   object keys, no extra whitespace. Keep unknown fields intact.
3. **Digest.** Compute `SHA-256(payload)`. This 64-character hex digest
   identifies the statement in endorsements, retractions, checkpoints, and
   `withheld`.
4. **Sign or verify.** Prepend the DSSEv1 PAE prefix and sign with Ed25519:

```txt
DSSEv1 28 application/vnd.in-toto+json <byte-length> <canonical-statement-bytes>
```

Because this matches DSSEv1 exactly, any `.hari` statement converts to a
standard DSSE envelope for in-toto tools without re-signing.

## Packing attachments in `.hari.zip`

Photos, PDFs, lab reports, SBOMs, and court filings never get base64-encoded
inside the JSON. Instead, a statement references each attachment by its SHA-256
digest, filename, media type, and byte size.

When you want to travel with the files attached, bundle them in a `.hari.zip`
container (`application/vnd.zoptiks.hari+zip`):

```txt
mimetype                 application/vnd.zoptiks.hari+zip (stored uncompressed, first entry)
record.hari              the JSON record
attachments/<sha256>     one entry per referenced file, keyed by its SHA-256 hex digest
```

- Readers verify that every file under `attachments/<sha256>` hashes to its own
  filename.
- Unlisted paths inside the ZIP are ignored, and archives unpacking past 250 MB
  are rejected.
- If a holder shares a partial copy, they pack only the attachments referenced
  by the remaining statements.

## Append-only history and corrections

Statements are never edited in place. Changes accumulate as new statements:

- **Agree or dispute:** Add a [`core/endorsement`](https://hari.wiki/reference/core/endorsement/)
  pointing at a statement's digest with `verdict: "agrees"` or `"disputes"`.
- **Take back:** Only the original signer's party can retract a statement by
  appending a [`core/retraction`](https://hari.wiki/reference/core/retraction/) pointing at its
  digest. Both stay in the log, and readers mark the original as retracted.
- **Anchor completeness:** A signer can append a
  [`core/checkpoint`](https://hari.wiki/reference/core/checkpoint/) committing to all statements
  they have signed so far so silent omissions are caught.

## Linking records together

Records stay small and focused on one subject, then link to each other through
[`core/link`](https://hari.wiki/reference/core/link/):

- An [`estate`](https://hari.wiki/reference/#estates) inventory links to separate
  [`property`](https://hari.wiki/reference/#property) and [`valuable`](https://hari.wiki/reference/#valuables)
  records without duplicating their histories.
- An [`education`](https://hari.wiki/reference/#education) learner record links to a published
  [`curriculum`](https://hari.wiki/reference/#curriculum) record to prove what a degree required
  when it was earned.
- A [`case`](https://hari.wiki/reference/#legal-cases) record links to an
  [`animal`](https://hari.wiki/reference/#animals) or [`property`](https://hari.wiki/reference/#property) record
  without polluting the asset's own file with litigation metadata.

## Next steps

- Explore all 20 domains in [Vocabularies & domains](https://hari.wiki/guides/vocabularies/).
- Learn how readers score trust in [Who to trust](https://hari.wiki/guides/trust/).
- Dive into the normative rules in [Specification](https://hari.wiki/spec/).
