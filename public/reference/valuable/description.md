# valuable/description

> What the piece is like: materials, form and distinguishing marks. It states at least one of these.

Its address in a file is `https://w3id.org/hari/valuable/description/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/valuable/description/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `ring`, `necklace`, `bracelet`, `earring`, `brooch`, `loose_stone`, `watch`, `painting`, `sculpture`, `print`, `coin`, `manuscript`, `other` | What sort of piece it is. |
| `title` | text, up to 300 | no |  | What the piece is called. |
| `materials` | text, up to 500 | no |  | Metals, stones, pigments or other materials, such as 18k yellow gold and natural diamond. |
| `markings` | text, up to 1000 | no |  | Hallmarks, signatures, engravings or inscriptions that help tell it apart. |
| `madeOn` | day, month or year | no |  | The day, month or year it was made: only as much as is known. |
| `summary` | text, up to 4000 | no |  | A description in words. Nothing about the people who own it. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the sapphire ring](https://hari.wiki/examples/ring.hari) ([open in browser](https://hari.wiki/open/?file=ring)).

```json
{
  "nonce": "2761b7aa122489e81469d3b62ab81ca2",
  "recordedAt": "2023-05-01T10:10:00Z",
  "method": "observed",
  "category": "ring",
  "title": "2.42 ct Ceylon Blue Sapphire Platinum Ring",
  "materials": "Platinum 950, natural blue sapphire, baguette diamonds",
  "summary": "Cushion-cut natural blue sapphire flanked by tapered baguette diamonds"
}
```
