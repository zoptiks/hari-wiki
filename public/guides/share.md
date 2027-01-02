# Share part of a record

> Leave facts out of a copy without breaking the rest, without giving away what is missing, and without triggering false checkpoint alarms.

Each fact is signed on its own, so a holder can share some statements and leave
others out while every remaining signature still checks out.

## How to make a partial copy

1. Take the statements you want to keep. Always keep statement 1
   ([`core/genesis`](https://hari.wiki/reference/core/genesis/)): without it, the record has no
   `id`.
2. Put the SHA-256 digest of each omitted statement in the top-level `withheld`
   array.
3. Pack only the attachments that the remaining statements name.

The recipient sees how many facts are missing, not what they were.

## Leave out what gives it away

What remains can leak information about what you removed. Exclude these too:

- every endorsement, file check, and custody entry pointing at an omitted
  statement;
- earlier versions of an omitted statement, and the retractions between them;
- an original statement whose retraction you left out, or it will look as if it
  still stands;
- any [`core/party`](https://hari.wiki/reference/core/party/) statement for someone nothing else
  in the copy mentions;
- any statement your app doesn't recognize, because you can't tell what it says.

## Checkpoints and `withheld`

If a signer appended a [`core/checkpoint`](https://hari.wiki/reference/core/checkpoint/) to the
record, listing omitted digests in `withheld` is not optional: a reader compares
the checkpoint's `statementCount` against the signer's remaining statements plus
`withheld`.

- **Honest redaction:** Every omitted statement's digest appears in `withheld`.
  The checkpoint passes, and the recipient knows facts were intentionally left
  out.
- **Silent omission:** Dropping a statement without listing it in `withheld`
  causes the checkpoint check to fail.

See [Keys, rotation & checkpoints](https://hari.wiki/guides/keys-and-lifecycle/) for details.

## Sharing across sensitive domains

Many vocabularies use `marks` (`privileged`, `work_product`, `confidential`) so
export tools can build safe default copies:

| Domain | Typical partial copy |
| --- | --- |
| **Legal cases (`case`)** | Exclude everything marked `privileged` or `work_product` (and anything referencing it) when producing for opposing counsel. |
| **Valuables (`valuable`)** | Share lab authentication and provenance with a buyer while withholding `valuable/valuation` (marked `confidential`) and past owners' `core/party` names. |
| **Education (`education`)** | Share a degree (`education/credential`) and license with an employer while withholding individual `education/coursework` or `education/standing`. |
| **Health (`health`)** | Share allergies, immunizations, and active medications with a new clinic while withholding sensitive `health/condition` entries. |
| **Media (`media`)** | Publish capture hashes, C2PA summaries, and verifications openly while withholding `media/source` entries marked `privileged`. |
| **Estates (`estate`)** | Give each beneficiary only their own `estate/distribution` and linked asset records. |

> **Warning:**
>
> Marks do not read free text. An unmarked `note` that quotes a privileged letter
> or confidential diagnosis still goes out with the rest, and a shared copy cannot
> be recalled. Have a person review partial copies before sending them.
See [Privacy & holder commitments](https://hari.wiki/guides/privacy/) for identity binding and
PII isolation, and [The specification](https://hari.wiki/spec/#leaving-something-out) for the
normative redaction rules.
