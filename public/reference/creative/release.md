# creative/release

> First publication, premiere, unveiling or distribution of the work.

Its address in a file is `https://w3id.org/hari/creative/release/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/creative/release/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `premiere`, `publication`, `release`, `unveiling`, `broadcast`, `minting`, `other` | What sort of release it was. |
| `title` | text, up to 300 | yes |  | Release title or event name. |
| `venue` | text, up to 300 | no |  | The publisher, festival, label, gallery or platform. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | An ISBN, ISRC, catalog number or release URI. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the photograph](https://hari.wiki/examples/creative.hari) ([open in browser](https://hari.wiki/open/?file=creative)).

```json
{
  "nonce": "d204e92e9330cec8a19a61b58c55be5d",
  "recordedAt": "2024-10-11T12:00:00Z",
  "method": "observed",
  "category": "unveiling",
  "title": "Pacific Northwest Monograph Portfolio Release",
  "venue": "Cascade Editions, Seattle",
  "identifier": {
    "scheme": "isbn",
    "value": "978-0-00-000001-7"
  },
  "occurredOn": "2024-10-10"
}
```
