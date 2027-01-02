# education/coursework

> A course, module, rotation or residency taken.

Its address in a file is `https://w3id.org/hari/education/coursework/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/education/coursework/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `institution` | [party](https://hari.wiki/reference/shared/#party) | yes |  | Where it was taken. |
| `code` | text, up to 80 | no |  | The course or module code, such as CS101. |
| `title` | text, up to 300 | yes |  | The name of the course or module. |
| `term` | text, up to 100 | no |  | The term or year, such as Fall 2025. |
| `status` | word | yes | `in_progress`, `completed`, `passed`, `failed`, `withdrawn`, `audited`, `transferred` | Where the course stands. |
| `grade` | text, up to 50 | no |  | The grade or mark awarded, if any. |
| `credits` | number | no | 0 or more | The credit value. |
| `creditSystem` | text, up to 80 | no |  | The credit system, such as ECTS or US semester. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the graduate](https://hari.wiki/examples/learner.hari) ([open in browser](https://hari.wiki/open/?file=learner)).

```json
{
  "nonce": "a3ec14b84769a00987eec20fbe2f3cbd",
  "recordedAt": "2025-12-20T10:00:00Z",
  "method": "observed",
  "institution": {
    "id": "example-state-uni",
    "kind": "organization"
  },
  "code": "CE-410",
  "title": "Structural Steel Design",
  "term": "Fall 2025",
  "status": "completed",
  "grade": "A",
  "credits": 4,
  "creditSystem": "US semester"
}
```
