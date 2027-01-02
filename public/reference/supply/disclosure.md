# supply/disclosure

> A due-diligence answer on allergens, forced labor, deforestation or restricted substances.

Its address in a file is `https://w3id.org/hari/supply/disclosure/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/supply/disclosure/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `subject` | word | yes | `allergen`, `conflict_mineral`, `deforestation_free`, `forced_labor_free`, `gmo`, `hazardous_substance`, `animal_testing`, `other` | What the disclosure is about. |
| `answer` | word | yes | `yes`, `no`, `unknown` | Whether it applies. Unknown is an honest answer. |
| `details` | text, up to 4000 | no |  | Evidence, audit reference or exceptions. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the coffee lot](https://hari.wiki/examples/supply.hari) ([open in browser](https://hari.wiki/open/?file=supply)).

```json
{
  "nonce": "f535c22a692dcf40ece2714d8afabde2",
  "recordedAt": "2026-02-05T10:00:00Z",
  "method": "observed",
  "subject": "deforestation_free",
  "answer": "yes",
  "details": "Polygon coordinates verified deforestation-free post-2020 under EUDR.",
  "occurredOn": "2026-02-05"
}
```
