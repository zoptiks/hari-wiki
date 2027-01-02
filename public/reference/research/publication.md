# research/publication

> A preprint, journal article, conference paper or technical report.

Its address in a file is `https://w3id.org/hari/research/publication/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/research/publication/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `preprint`, `journal_article`, `conference_paper`, `book_chapter`, `monograph`, `report`, `dataset_paper`, `other` | What sort of publication it is. |
| `title` | text, up to 500 | yes |  | The published title. |
| `venue` | text, up to 300 | no |  | The journal, conference or preprint server. |
| `publisher` | [party](https://hari.wiki/reference/shared/#party) | no |  | The publisher or hosting organization. |
| `version` | text, up to 80 | no |  | Version or edition, such as v2 or Version of Record. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A DOI, arXiv id, PubMed id or ISBN. |
| `license` | text, up to 100 | no |  | SPDX license identifier, such as CC-BY-4.0. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the study](https://hari.wiki/examples/research.hari) ([open in browser](https://hari.wiki/open/?file=research)).

```json
{
  "nonce": "d21efe58d26f7b2339db883e5c9a4cfc",
  "recordedAt": "2025-11-01T12:00:00Z",
  "method": "observed",
  "category": "journal_article",
  "title": "Low-Carbon Geopolymer Concrete Tensile Durability Under 300 Freeze-Thaw Cycles",
  "venue": "Journal of Open Materials",
  "publisher": {
    "id": "example-journal",
    "kind": "organization"
  },
  "codes": [
    {
      "scheme": "doi",
      "value": "10.5555/jom.2025.0418"
    }
  ],
  "occurredOn": "2025-11-01"
}
```
