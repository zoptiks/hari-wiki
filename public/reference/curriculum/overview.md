# curriculum/overview

> What the program, course or framework is. It states at least one of these.

Its address in a file is `https://w3id.org/hari/curriculum/overview/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/curriculum/overview/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | no |  | The name of the program, course or framework. |
| `code` | text, up to 80 | no |  | Catalog or curriculum code, such as BS-CE-2025. |
| `provider` | [party](https://hari.wiki/reference/shared/#party) | no |  | The school, university or standards body that owns it. |
| `field` | text, up to 200 | no |  | The discipline, subject or trade. |
| `level` | word | no | `primary`, `secondary`, `vocational`, `associate`, `bachelor`, `master`, `doctorate`, `postgraduate`, `continuing`, `other` | The level of study. |
| `language` | text, up to 40 | no |  | Primary language of instruction as a BCP 47 tag, such as en or es. |
| `credits` | number | no | 0 or more | Total credit value. |
| `creditSystem` | text, up to 80 | no |  | The credit system, such as ECTS or US semester. |
| `summary` | text, up to 4000 | no |  | What the curriculum covers and who it is for. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the curriculum](https://hari.wiki/examples/curriculum.hari) ([open in browser](https://hari.wiki/open/?file=curriculum)).

```json
{
  "nonce": "74c72b8de01a580ddb05b5bc5a7ad66d",
  "recordedAt": "2024-06-01T09:05:00Z",
  "method": "observed",
  "title": "B.S. Civil Engineering (2024 Catalog)",
  "level": "bachelor",
  "provider": {
    "id": "example-curr-uni",
    "kind": "organization"
  },
  "summary": "Four-year accredited undergraduate civil and structural engineering program.",
  "codes": [
    {
      "scheme": "isced",
      "value": "0732"
    }
  ]
}
```
