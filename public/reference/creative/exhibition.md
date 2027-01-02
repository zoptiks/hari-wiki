# creative/exhibition

> A public showing, screening, concert or museum loan.

Its address in a file is `https://w3id.org/hari/creative/exhibition/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/creative/exhibition/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | The name of the exhibition, festival or concert. |
| `venue` | text, up to 300 | yes |  | The museum, gallery, hall or institution. |
| `city` | text, up to 200 | no |  | The city where it was shown. |
| `country` | text | no | `^[A-Z]{2}$` | The country, as two capital letters such as FR. |
| `startedOn` | day, month or year | no |  | When it opened. |
| `endedOn` | day, month or year | no |  | When it closed. |
| `catalogNumber` | text, up to 100 | no |  | Exhibition catalog or program number. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the photograph](https://hari.wiki/examples/creative.hari) ([open in browser](https://hari.wiki/open/?file=creative)).

```json
{
  "nonce": "c0891a123bcb444cd9da264ba1b9ad2c",
  "recordedAt": "2025-02-02T14:00:00Z",
  "method": "observed",
  "title": "Coastlines in Transition",
  "venue": "Pacific Modern Art Museum",
  "occurredOn": "2025-02-01"
}
```
