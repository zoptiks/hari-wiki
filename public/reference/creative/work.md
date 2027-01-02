# creative/work

> What the creative work is: title, medium, form and completion date. It states at least one of these.

Its address in a file is `https://w3id.org/hari/creative/work/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/creative/work/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `visual_art`, `photography`, `sculpture`, `print`, `music`, `film`, `literature`, `architecture`, `design`, `digital`, `performance`, `other` | What sort of creative work it is. |
| `title` | text, up to 300 | no |  | The title of the work. |
| `medium` | text, up to 300 | no |  | Medium, format or instrumentation, such as archival pigment print or 35mm film. |
| `createdOn` | day, month or year | no |  | When the work was completed: only as much as is known. |
| `language` | text, up to 40 | no |  | Language of the work as a BCP 47 tag, if applicable. |
| `catalogueRef` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A catalogue raisonne, ISRC, ISWC, ISBN or archive number. |
| `summary` | text, up to 4000 | no |  | A description of the work, themes or dimensions. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the photograph](https://hari.wiki/examples/creative.hari) ([open in browser](https://hari.wiki/open/?file=creative)).

```json
{
  "nonce": "76ab5d07047846574bdc3b4fe363adc7",
  "recordedAt": "2024-09-01T10:05:00Z",
  "method": "observed",
  "category": "photography",
  "title": "Solstice Tide, Cape Flattery",
  "medium": "Archival pigment print on Hahnemuhle Photo Rag",
  "occurredOn": "2024-06-21"
}
```
