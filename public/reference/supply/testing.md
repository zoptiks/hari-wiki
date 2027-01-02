# supply/testing

> Quality, purity, safety or residue testing on a sample from the batch.

Its address in a file is `https://w3id.org/hari/supply/testing/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/supply/testing/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `test` | text, up to 300 | yes |  | What was tested, such as pesticide residue or potency assay. |
| `standard` | text, up to 200 | no |  | Test method or standard, such as ISO/IEC 17025 or USP. |
| `result` | word | yes | `pass`, `fail`, `conditional`, `detected`, `not_detected`, `inconclusive` | The test outcome. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The lab report or certificate of analysis number. |
| `details` | text, up to 2000 | no |  | Measured values, limits and findings. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the coffee lot](https://hari.wiki/examples/supply.hari) ([open in browser](https://hari.wiki/open/?file=supply)).

```json
{
  "nonce": "ac9ac770c5cc7f6f1e6b9489d1be642e",
  "recordedAt": "2026-01-29T14:00:00Z",
  "method": "observed",
  "test": "Ochratoxin A & water activity assay",
  "result": "pass",
  "details": "Ochratoxin A < 0.5 ppb; aw = 0.56.",
  "attachments": [
    {
      "name": "lot-coa-2026.txt",
      "mediaType": "text/plain",
      "sha256": "4b91fe551db3add5bfffc87bdacf6826aa08be262f854b2f091c23e009fe341e"
    }
  ],
  "occurredOn": "2026-01-28"
}
```
