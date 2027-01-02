# education/assessment

> A standardized test, board exam, thesis defense or competency evaluation.

Its address in a file is `https://w3id.org/hari/education/assessment/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/education/assessment/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `body` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The examining board or organization. |
| `title` | text, up to 300 | yes |  | The exam or assessment, such as USMLE Step 1 or IELTS Academic. |
| `outcome` | word | yes | `pass`, `fail`, `scored`, `incomplete`, `invalidated` | The outcome of the assessment. |
| `score` | text, up to 100 | no |  | The score or band achieved. |
| `scale` | text, up to 100 | no |  | The scoring scale, such as 0-100 or 1.0-9.0. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The exam or candidate report number. |
| `validUntil` | day, month or year | no |  | When the score expires, if it does. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the graduate](https://hari.wiki/examples/learner.hari) ([open in browser](https://hari.wiki/open/?file=learner)).

```json
{
  "nonce": "8ce789e069ca0d4a8234711ea701bd4e",
  "recordedAt": "2026-06-18T12:00:00Z",
  "method": "observed",
  "title": "Fundamentals of Engineering (FE Civil) Exam",
  "body": {
    "id": "example-exam-board",
    "kind": "organization"
  },
  "outcome": "pass",
  "occurredOn": "2026-06-10"
}
```
