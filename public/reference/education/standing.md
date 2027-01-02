# education/standing

> Academic or professional standing, such as good standing, probation or reinstatement.

Its address in a file is `https://w3id.org/hari/education/standing/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/education/standing/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `institution` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The school or board recording the standing. |
| `status` | word | yes | `good_standing`, `deans_list`, `probation`, `suspended`, `dismissed`, `reinstated`, `other` | The standing recorded. |
| `term` | text, up to 100 | no |  | The term or period it covers. |
| `details` | text, up to 2000 | no |  | Context, without naming other students. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the graduate](https://hari.wiki/examples/learner.hari) ([open in browser](https://hari.wiki/open/?file=learner)).

```json
{
  "nonce": "6a3945d1fff94b88c7448e3b86fe13e2",
  "recordedAt": "2026-05-21T10:00:00Z",
  "method": "observed",
  "institution": {
    "id": "example-state-uni",
    "kind": "organization"
  },
  "status": "deans_list",
  "term": "Spring 2026",
  "details": "Term GPA 3.92.",
  "marks": [
    "confidential"
  ]
}
```
