# Shared fields and shapes

> The fields every kind takes, the shapes they share, and the record itself.

## Shared fields

Every kind takes these, except `core/genesis`.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `nonce` | text | yes | `^[0-9a-f]{32,}$` | Random characters, new for each statement, so nobody can guess a statement that was left out. |
| `recordedAt` | date and time (UTC) | yes |  | When it was written down, by the signer's own clock. |
| `method` | word | yes | `observed`, `reported`, `device`, `laboratory`, `imported` | How the signer came to know it. |
| `occurredOn` | day, month or year | no |  | The day, month or year it happened: only as much as is known. |
| `occurredAt` | date and time (UTC) | no |  | The exact moment it happened, when the time is known too. |
| `note` | text, up to 4000 | no |  | Anything else worth saying. Names, emails and addresses of people don't belong here. |
| `marks` | list of words, up to 3 | no | `privileged`, `confidential`, `work_product` | Who shouldn't see it. Statements marked privileged or work_product are left out of a copy for outsiders. |
| `attachments` | list of [attachment](https://hari.wiki/reference/shared/#attachment), up to 50 | no |  | Files that belong to this statement. |
| `codes` | list of [identifier](https://hari.wiki/reference/shared/#identifier), up to 20 | no |  | Optional standardized classification codes (such as ISCED, GIA, UNSPSC or ISO codes) alongside the plain-language fields. |


## Shared shapes

### party

A person or organization, by an id that gives nothing away.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `id` | text, up to 200 | yes |  | A made-up id. Never a name, email or phone number; a core/party statement may say who it is. |
| `kind` | word | yes | `person`, `organization` | Whether it is a person or an organization. |

### identifier

A number or code given by some outside system.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `scheme` | text, up to 80 | yes |  | The numbering system, such as iso11784 for microchips or us.parcel for land. |
| `value` | text, up to 200 | yes |  | The number or code itself. |
| `issuer` | text, up to 200 | no |  | The organization that gave out the number. |

### attachment

A file carried beside the record, such as a photo.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `sha256` | SHA-256 fingerprint | yes |  | The SHA-256 fingerprint of the file, which is also its name inside the .hari file. |
| `mediaType` | text | yes | `^[a-z]+\/[a-z0-9.+-]+$` | What sort of file it is, such as image/png. |
| `name` | text, up to 200 | yes |  | The file's name for people to read. It may be seen by anyone who gets this statement. |

### commitment

A salted hash binding a statement to a person without putting their name in the statement.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `alg` | word | yes | `sha256` | The hash algorithm used. |
| `value` | SHA-256 fingerprint | yes |  | The salted SHA-256 commitment to the holder's identity, checked out of band. |

### signed

One statement, and the signatures on it.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `statement` | group of fields | yes |  | The fact itself, as an in-toto statement: whose record it belongs to, its kind, and what it says. |
| `signatures` | list of groups of fields, up to 8 | yes |  | One signature for each key that signed it. Empty for a fact nobody has signed, which reads as level 0. |
| `signatures[].keyid` | text, up to 200 | yes |  | Which key signed it. |
| `signatures[].sig` | base64 | yes |  | The Ed25519 signature, in base64. |
| `signatures[].timestamp` | group of fields | no |  | Optional third-party timestamp proof showing the signature existed at or before this time. |
| `signatures[].timestamp.type` | word | yes | `rfc3161`, `rekor` | The timestamping protocol used. |
| `signatures[].timestamp.time` | date and time (UTC) | yes |  | The attested UTC time of the timestamp. |
| `signatures[].timestamp.proof` | base64 | yes |  | The base64-encoded RFC 3161 TimeStampToken or Rekor inclusion proof. |


## The record

What a `.hari` file holds. [JSON Schema](https://hari.wiki/schema/record/v0.1.json).

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `$schema` | word | no | `https://w3id.org/hari/record/v0.1` | Where the JSON Schema is, so an editor can check the file. |
| `format` | word | yes | `hari` | Says that this is a .hari record. |
| `specVersion` | word | yes | `0.1` | The version of the format it was written in. |
| `id` | record id | yes |  | The record's id: the fingerprint of its first statement. |
| `statements` | list of [signed](https://hari.wiki/reference/shared/#signed), up to 50000 | yes |  | The signed statements. The first is always core/genesis. |
| `withheld` | list of SHA-256 fingerprints, up to 50000 | no |  | Fingerprints of statements left out of this copy. |


## What the JSON Schemas can't check

A statement can fit its JSON Schema and still be refused. A reader checks these itself:

| Where | Rule |
| --- | --- |
| `occurredOn`, `bornOn` and other partial dates | A full date must be a real one. `2026-02-30` fits the pattern but isn't a day. |
| Every text field | Spaces at the ends are dropped first, so text of only spaces is empty. Lengths are counted in UTF-16 units, so an emoji counts as two or more. |
| `animal/identity` | Must state at least one of its own fields. |
| `animal/parentage` | Must have at least one of `parentId`, `parentIdentifier` and `parentName`. |
| `property/description` | Must state at least one of its own fields. |
| `case/custody` | `to` is required when `action` is `transferred` or `checked_out`, and `note` when it is `correction`. |
| `machinery/specification` | Must state at least one of its own fields. |
| `valuable/description` | Must state at least one of its own fields. |
| `valuable/creation` | Must state at least one of its own fields. |
| `core/genesis` | `vocabulary` and `subjectKind` must be a valid pair in `vocabularies.json` for known vocabularies. |
| `core/checkpoint` | `previousCheckpoint` is required when `sequence` is greater than 1; a reader checks `statementCount` and `digestsHash` against the signer's statements present plus `withheld`. |
| `curriculum/overview` | Must state at least one of its own fields. |
| `creative/work` | Must state at least one of its own fields. |
| `supply/specification` | Must state at least one of its own fields. |
| `infrastructure/design` | Must state at least one of its own fields. |
| `ai/model_card` | Must state at least one of its own fields. |
| `environment/site` | Must state at least one of its own fields. |
| `logbook/profile` | Must state at least one of its own fields. |
| `organization/formation` | Must state at least one of its own fields. |
| `hardware/build` | Must state at least one of its own fields. |

And these, about the record as a whole:

- The record's `id` is the SHA-256 of the first statement in canonical form, and the first statement is `core/genesis`. No later one is.
- Every other statement's `subject` is that `id`.
- A statement's kind is in `core` or in the vocabulary its genesis names.
- No statement appears twice, and no JSON object repeats a key.
- A retraction counts only when the party that made the statement signed it.
- When a statement names the authority that issued or created it (`issuer`, `institution`, `body` or `maker`), a qualified role only lifts it to level 3 if the signer's party matches that party id.
