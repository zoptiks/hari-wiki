# Privacy & holder commitments

> Keeping personal data isolated in core/party, preventing credential swapping with holderCommitment, and redacting sensitive facts cleanly.

Records about people—learners, patients, licensed pilots, litigants, and estate
beneficiaries—outlive any single employer, hospital, or school. `.hari` is
designed so facts can be verified cryptographically while keeping personally
identifiable information (PII) isolated and redactable.

## Keep PII in `core/party` only

Statements refer to people and organizations by opaque party IDs (such as
`urn:party:learner-1` or `patient-01`), never by full name, email, or home
address.

Human-readable names live only in [`core/party`](https://hari.wiki/reference/core/party/)
statements:

```json
{
  "party": { "id": "example-learner", "kind": "person" },
  "name": "Maya Lin",
  "method": "observed",
  "recordedAt": "2026-05-15T10:00:00Z",
  "nonce": "3b91a2c4d5e6f708192a3b4c5d6e7f80"
}
```

Why this matters:

- **Anonymized sharing:** Drop the `core/party` statement (listing its digest in
  `withheld`), and every remaining fact still verifies without revealing who it
  is about.
- **Right to erasure (GDPR):** Because `.hari` files are local and decentralized,
  an app can delete a `core/party` statement or avoid writing one altogether
  (for example, in a child's pet record or a de-identified clinical research
  export).
- **Never leak PII in `note`:** Free-text `note` fields are signed as part of
  the statement and cannot be stripped without dropping the whole statement.
  Keep names and contact details out of notes.

## Stopping credential swapping with `holderCommitment`

Copying a single signed degree into another record already fails signature
verification because every statement is bound to its original record `id`.
However, if a degree contains no name, what stops Alice from presenting **Bob's
entire anonymized `.hari` file** (with Bob's `core/party` withheld) as if it
were hers?

`.hari` solves this two ways:

1. **Issuer-signed `core/party`:** The university, clinician, or examiner signs
   the subject's `core/party` statement with the same trusted key.
2. **Salted `holderCommitment`:** Credentials, licenses, allergies,
   immunizations, and logbook entries accept an optional
   [`commitment`](https://hari.wiki/reference/shared/#commitment) object:

```json
{
  "holderCommitment": {
    "alg": "sha256",
    "value": "7c4a8d09ca3762af61e59520943dc26494f8941b2c7c19e1a0f3b8f91d2e3a4b"
  }
}
```

A common pattern is for the issuer to generate a high-entropy random salt (at
least 128 bits, kept secret and given only to the holder), compute
`SHA-256(salt || ":" || normalized-holder-identifier)` (such as legal name +
date of birth or government ID), and embed the digest in
`holderCommitment.value`. *(The exact preimage convention is agreed between
issuer and verifier; the format standardizes the `{ alg, value }` container.)*

- **No PII on disk:** With a secret, high-entropy random salt, anyone reading
  the `.hari` file sees only a salted hash and cannot brute-force who the
  holder is.
- **Instant verification:** When the holder presents the file alongside their
  ID and salt to an employer, airline, or clinic, the verifier hashes the
  presented ID with the salt and confirms it matches `value`.
- **Anti-swap protection:** Bob's credential will never match Alice's identity.

See `holderCommitment` in action in [the graduate example](https://hari.wiki/open/?file=learner),
[the patient summary](https://hari.wiki/open/?file=health), and
[the pilot logbook](https://hari.wiki/open/?file=logbook).

## Sensitivity marks (`marks`)

Any non-genesis statement can carry a `marks` array tagging how it must be
handled during sharing:

| Mark | Typical use |
| --- | --- |
| `privileged` | Attorney-client communications, confidential journalist sources (`media/source`). |
| `work_product` | Litigation preparation notes and expert drafts in `case` records. |
| `confidential` | Valuations (`valuable/valuation`), sensitive clinical conditions (`health/condition`), academic standing (`education/standing`), private estate distributions (`estate/distribution`). |

When creating a shared copy:

1. Exclude statements carrying marks that the recipient should not see.
2. Add each excluded digest to `withheld`.
3. Exclude dependent statements (endorsements, retractions, custody entries)
   that point to an excluded statement, plus any `core/party` no longer
   referenced.
4. Pack only the attachments referenced by the remaining statements.

> **Human review still required:**
>
> Marks are metadata labels, not a content scanner. An unmarked statement whose
> `note` quotes a confidential finding will still go out in a shared copy. Always
> review partial copies before sending them.
## Domain-specific privacy patterns

- **Valuables:** Share provenance and gem-lab grading with a buyer while
  withholding `valuable/valuation` (marked `confidential`) and past owners'
  `core/party` names.
- **Education:** Share a signed degree (`education/credential`) and board
  license (`education/license`) while withholding individual grades
  (`education/coursework`) or `education/standing`.
- **Health:** Share allergies, immunizations, and current medications with a
  new clinic while withholding sensitive `health/condition` entries.
- **Media:** Publish capture hashes, C2PA summaries, and forensic checks openly
  while withholding `media/source` statements marked `privileged`.
- **Estates:** Give each beneficiary only the `estate/distribution` and linked
  asset records relevant to them, withholding other beneficiaries' shares.

Read the step-by-step redaction rules in
[Share part of a record](https://hari.wiki/guides/share/).
