# research/preregistration

> Hypotheses, study design and analysis plan locked before data collection.

Its address in a file is `https://w3id.org/hari/research/preregistration/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/research/preregistration/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 500 | yes |  | The title of the planned study. |
| `design` | word | no | `randomized_trial`, `observational`, `experimental`, `computational`, `meta_analysis`, `qualitative`, `other` | The research design. |
| `hypotheses` | text, up to 4000 | yes |  | The primary hypotheses or research questions. |
| `samplePlan` | text, up to 1000 | no |  | Planned sample size, stopping rules or power calculation. |
| `registry` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The pre-registration id, such as OSF, AsPredicted or ClinicalTrials.gov. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the study](https://hari.wiki/examples/research.hari) ([open in browser](https://hari.wiki/open/?file=research)).

```json
{
  "nonce": "6b12c3d03472c8f40121ae7208cf7e8a",
  "recordedAt": "2025-01-15T09:10:00Z",
  "method": "observed",
  "title": "Low-Carbon Geopolymer Concrete Tensile Durability",
  "design": "experimental",
  "hypotheses": "Fly-ash geopolymer mixes retain >=95% tensile strength after 300 freeze-thaw cycles.",
  "occurredOn": "2025-01-15"
}
```
