# creative/edition

> A numbered print run, pressing, casting or limited digital release.

Its address in a file is `https://w3id.org/hari/creative/edition/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/creative/edition/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `label` | text, up to 100 | yes |  | Edition name or numbering, such as First Edition or 1-25 + 3 AP. |
| `editionSize` | whole number | no | 0 or more | Total numbered copies in the edition. |
| `artistProofs` | whole number | no | 0 or more | Number of artist proofs, if any. |
| `fabricator` | [party](https://hari.wiki/reference/shared/#party) | no |  | The printer, foundry, press or mint that produced the edition. |
| `details` | text, up to 2000 | no |  | Paper, casting specs, signing method or release notes. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the photograph](https://hari.wiki/examples/creative.hari) ([open in browser](https://hari.wiki/open/?file=creative)).

```json
{
  "nonce": "caf0d328bc09ea1e0bbde6befe3642d7",
  "recordedAt": "2024-09-05T11:00:00Z",
  "method": "observed",
  "label": "Edition of 10 + 2 AP",
  "editionSize": 10,
  "artistProofs": 2,
  "fabricator": {
    "id": "example-print-studio",
    "kind": "organization"
  },
  "details": "Signed and numbered verso on 24x36 inch baryta paper."
}
```
