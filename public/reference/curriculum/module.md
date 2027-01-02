# curriculum/module

> A unit, required course, lab or elective inside the curriculum.

Its address in a file is `https://w3id.org/hari/curriculum/module/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/curriculum/module/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `code` | text, up to 80 | no |  | Course or unit code, such as CE-301. |
| `title` | text, up to 300 | yes |  | The name of the module or course. |
| `requirement` | word | no | `required`, `elective`, `prerequisite`, `capstone`, `clinical`, `other` | How it fits into the program. |
| `hours` | number | no | 0 or more | Instructional or contact hours. |
| `credits` | number | no | 0 or more | Credit value. |
| `summary` | text, up to 2000 | no |  | Topics and prerequisites. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the curriculum](https://hari.wiki/examples/curriculum.hari) ([open in browser](https://hari.wiki/open/?file=curriculum)).

```json
{
  "nonce": "a94051d40a45e49bf94468ae1c76d7d0",
  "recordedAt": "2024-06-01T09:15:00Z",
  "method": "observed",
  "code": "CE-410",
  "title": "Structural Steel Design",
  "requirement": "required",
  "hours": 60,
  "credits": 4,
  "summary": "LRFD design of tension members, columns, beams, and bolted connections."
}
```
