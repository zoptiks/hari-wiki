# education/experience

> Supervised practice, apprenticeship, clinical rotation or fieldwork counted toward qualification.

Its address in a file is `https://w3id.org/hari/education/experience/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/education/experience/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `host` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The hospital, employer, lab or workshop where it took place. |
| `category` | word | yes | `apprenticeship`, `internship`, `clinical`, `practicum`, `residency`, `fieldwork`, `teaching`, `research`, `other` | What sort of supervised experience it was. |
| `title` | text, up to 300 | yes |  | The role or placement. |
| `hours` | number | no | 0 or more | Hours completed. |
| `supervisor` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who supervised the work. |
| `startedOn` | day, month or year | no |  | When it started. |
| `endedOn` | day, month or year | no |  | When it ended. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the graduate](https://hari.wiki/examples/learner.hari) ([open in browser](https://hari.wiki/open/?file=learner)).

```json
{
  "nonce": "783c8e8ffe5879dc554c20877ff3b89a",
  "recordedAt": "2025-08-25T16:00:00Z",
  "method": "observed",
  "category": "internship",
  "host": {
    "id": "example-eng-firm",
    "kind": "organization"
  },
  "title": "Bridge Inspection Summer Intern",
  "hours": 480,
  "occurredOn": "2025-08-22"
}
```
