# curriculum/assessment

> How learners are evaluated and what counts as passing.

Its address in a file is `https://w3id.org/hari/curriculum/assessment/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/curriculum/assessment/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `exam`, `practical`, `project`, `portfolio`, `thesis`, `oral_defense`, `continuous`, `other` | What sort of evaluation it is. |
| `title` | text, up to 300 | yes |  | The assessment, in a few words. |
| `weightPercent` | number | no | 0 or more | Share of the final grade, from 0 to 100. |
| `criteria` | text, up to 2000 | no |  | Rubric, passing threshold or mastery rule. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the curriculum](https://hari.wiki/examples/curriculum.hari) ([open in browser](https://hari.wiki/open/?file=curriculum)).

```json
{
  "nonce": "451ef78f8971c195d59742ef4eb099e9",
  "recordedAt": "2024-06-01T09:25:00Z",
  "method": "observed",
  "category": "project",
  "title": "Senior Bridge Design Capstone",
  "weightPercent": 30,
  "criteria": "Stamped calculation package, seismic load analysis, and public defense."
}
```
