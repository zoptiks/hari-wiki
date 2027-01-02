# core/checkpoint

> A signer's signed count and digest of every statement they have made on this record so far, so silent omissions by a holder are caught.

Its address in a file is `https://w3id.org/hari/core/checkpoint/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/core/checkpoint/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `sequence` | whole number | yes |  | Monotonic counter (1, 2, 3...) for checkpoints signed by this party on this record. |
| `statementCount` | whole number | yes |  | Total number of non-checkpoint statements this signer has made on this record up to this checkpoint. |
| `digestsHash` | SHA-256 fingerprint | yes |  | SHA-256 of the sorted, newline-separated SHA-256 digests of every non-checkpoint statement this signer has made on this record so far. |
| `previousCheckpoint` | SHA-256 fingerprint | no |  | The SHA-256 digest of this signer's immediately preceding core/checkpoint statement, when sequence is greater than 1. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [checkpoint check](https://hari.wiki/examples/checkpoint.hari) ([open in browser](https://hari.wiki/open/?file=checkpoint)).

```json
{
  "nonce": "9b400d73c19fd65ea783061b9f4c141f",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "sequence": 1,
  "statementCount": 3,
  "digestsHash": "7901b983799d6ed40ddbdd193846254e1d10dfb5719bc2bd59d0e354ebc21348"
}
```
