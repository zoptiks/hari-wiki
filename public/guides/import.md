# Take a record in

> Import and merge .hari files into an app, preserve external codes and unknown fields, and migrate legacy records.

Two files with the same `id` are the same record, whoever sent them and however
the JSON is laid out. That makes importing and merging multi-party updates
idempotent.

## Import checklist

1. **Check it first.** Parse strictly (rejecting duplicate keys), verify
   signatures, check key lifecycles and `core/checkpoint` chains, and compute
   trust levels. Show people what they are about to take in.
2. **Look up the `id`.** If you don't have it yet, save the record as received.
3. **If you do, merge by statement digest.** Keep every statement from both
   copies (deduplicated by SHA-256 digest) and merge the union of `signatures`
   on each statement.
4. **Clear arrived digests from `withheld`.** Once a previously withheld
   statement arrives, remove its digest from `withheld`.

Importing the same file twice then changes nothing.

## Keep the original signed statement

Store each received `statement` verbatim alongside whatever normalized columns
your own database needs.

- If you reconstruct a statement from database columns and a field, date
  format, or `codes` entry comes out differently, its signature breaks.
- Unknown fields and unfamiliar `codes` schemes are still part of the signed
  canonical bytes—preserve them untouched.

## Handling `statusCheck` on import

Some statements (`education/license`, `valuable/loss`, `machinery/encumbrance`,
`curriculum/accreditation`, `infrastructure/permit`, `ai/compliance`,
`organization/filing`) carry an optional HTTPS `statusCheck` URL.

- Never auto-fetch `statusCheck` silently in a privacy-sensitive viewer without
  telling the user (a request can leak to the issuer that the record is being
  inspected).
- When displaying offline, show the fact as current *as of `recordedAt`* and
  offer an explicit option to check live status when needed.

## Don't match on a name or identifier alone

Two records can share a name, a serial number, or even a microchip: chips get
misread, moved, and cloned. Offer a suspected match to a person rather than
auto-merging two distinct `id`s. Version 0.1 has no automatic record merge;
use [`core/link`](https://hari.wiki/reference/core/link/) when two records relate to each other.

## Importing from legacy systems and Open Badges

`signatures` may be empty (`[]`), so spreadsheets, legacy EHR/LMS exports, or
converted credentials can still be represented as `.hari` at level 0
(**Unverified**). When someone takes responsibility for those imported facts,
they sign statements with `method: "imported"`.

If you are migrating from Open Badges 3.0 or W3C Verifiable Credentials, see
`convert-openbadges.mjs` in [CLI tools & migration](https://hari.wiki/guides/tooling/).
