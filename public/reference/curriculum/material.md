# curriculum/material

> A syllabus, textbook, lab manual or open educational resource.

Its address in a file is `https://w3id.org/hari/curriculum/material/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/curriculum/material/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `syllabus`, `textbook`, `manual`, `oer`, `dataset`, `software`, `reading`, `other` | What sort of material it is. |
| `title` | text, up to 300 | yes |  | The title of the material. |
| `requirement` | word | no | `required`, `recommended`, `optional` | Whether learners must use it. |
| `license` | text, up to 100 | no |  | SPDX license identifier when openly licensed, such as CC-BY-SA-4.0. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | An ISBN, DOI or catalog number. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the curriculum](https://hari.wiki/examples/curriculum.hari) ([open in browser](https://hari.wiki/open/?file=curriculum)).

```json
{
  "nonce": "973092f8f0a0eb8abddb615a381e3e57",
  "recordedAt": "2024-06-01T09:20:00Z",
  "method": "observed",
  "category": "syllabus",
  "title": "2024 Civil Engineering Program Syllabus",
  "license": "CC-BY-4.0",
  "attachments": [
    {
      "name": "ce-2024-syllabus.txt",
      "mediaType": "text/plain",
      "sha256": "c8e6c1a4643ebf9e50a6a85864810fc78a2789a683531fdfe4eea9885bb14a0c"
    }
  ]
}
```
