# supply/specification

> What the batch or product is: composition, grade and packaging. It states at least one of these.

Its address in a file is `https://w3id.org/hari/supply/specification/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/supply/specification/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `agricultural`, `food`, `beverage`, `timber`, `mineral`, `textile`, `pharmaceutical`, `chemical`, `component`, `other` | What sort of good it is. |
| `name` | text, up to 300 | no |  | The product or material name. |
| `grade` | text, up to 200 | no |  | Commercial grade, purity or classification. |
| `packaging` | text, up to 200 | no |  | How it is packed, such as 60 kg jute bags or sealed vials. |
| `shelfLifeUntil` | day, month or year | no |  | Best-before or expiry date, if any. |
| `summary` | text, up to 4000 | no |  | Ingredients, composition or handling conditions. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the coffee lot](https://hari.wiki/examples/supply.hari) ([open in browser](https://hari.wiki/open/?file=supply)).

```json
{
  "nonce": "01aba5b5f4490c3e7d4588225c438a47",
  "recordedAt": "2026-01-20T08:10:00Z",
  "method": "observed",
  "category": "agricultural",
  "name": "Washed Pink Bourbon Green Coffee Lot #2601",
  "summary": "60 bags x 70 kg GrainPro-lined jute sacks, screen 16+.",
  "codes": [
    {
      "scheme": "hs",
      "value": "0901.11"
    }
  ]
}
```
