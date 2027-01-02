# media/fact_check

> An independent editorial rating of a specific public claim.

Its address in a file is `https://w3id.org/hari/media/fact_check/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/media/fact_check/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `claim` | text, up to 1000 | yes |  | The exact claim evaluated. |
| `verdict` | word | yes | `true`, `mostly_true`, `mixed`, `misleading`, `false`, `unproven`, `out_of_context` | The fact-checker's verdict. |
| `standard` | text, up to 200 | no |  | Methodology or code followed, such as IFCN principles. |
| `summary` | text, up to 4000 | yes |  | Evidence supporting the rating. |
| `url` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL of the published fact-check article. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the news capture](https://hari.wiki/examples/media.hari) ([open in browser](https://hari.wiki/open/?file=media)).

```json
{
  "nonce": "9560dcdfea17c5dadb9f334304c44465",
  "recordedAt": "2026-04-03T12:00:00Z",
  "method": "observed",
  "claim": "Viral post claiming the Pier 9 floodwall image was AI-generated or from 2019",
  "verdict": "false",
  "standard": "IFCN Code of Principles",
  "summary": "C2PA camera signature and independent shadow chronolocation confirm authentic 2026 capture.",
  "url": "https://factcheck.example.org/2026/pier-9-floodwall",
  "occurredOn": "2026-04-03"
}
```
