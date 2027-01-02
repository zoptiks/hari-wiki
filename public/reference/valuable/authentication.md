# valuable/authentication

> A laboratory report, assay, grading or expert opinion on what it is.

Its address in a file is `https://w3id.org/hari/valuable/authentication/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/valuable/authentication/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `gem_grading`, `assay`, `hallmark`, `horology`, `attribution`, `scientific_analysis`, `other` | What sort of examination it was. |
| `standard` | text, up to 200 | no |  | The grading system or method used, such as GIA or a hallmarking act. |
| `verdict` | word | yes | `authentic`, `attributed`, `altered`, `synthetic`, `reproduction`, `inconclusive`, `not_authentic` | What the examiner concluded. |
| `grade` | text, up to 300 | no |  | The grade or fineness, such as VVS1 / D / Excellent or 750. |
| `result` | text, up to 2000 | yes |  | What the examination found. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The certificate or report number. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The inscription, serial or hallmark read at the time. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the sapphire ring](https://hari.wiki/examples/ring.hari) ([open in browser](https://hari.wiki/open/?file=ring)).

```json
{
  "nonce": "cea922240c2bb88b3b8bac7229e702a0",
  "recordedAt": "2023-05-11T14:00:00Z",
  "method": "observed",
  "category": "gem_grading",
  "verdict": "authentic",
  "result": "Natural corundum (sapphire), Sri Lanka origin, standard thermal enhancement detected",
  "identifierChecked": {
    "scheme": "hallmark",
    "value": "PT950-ATELIER-442"
  },
  "attachments": [
    {
      "name": "gem-report-7721.txt",
      "mediaType": "text/plain",
      "sha256": "7f2e4391fc767be3a2a88444ea17ccc56224f3390ec74f72c5a64bb282293a31"
    }
  ],
  "occurredOn": "2023-05-10"
}
```
