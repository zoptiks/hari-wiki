# valuable/provenance

> A change of ownership, custody or public exhibition. Prices have no place here.

Its address in a file is `https://w3id.org/hari/valuable/provenance/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/valuable/provenance/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `sale`, `auction`, `gift`, `inheritance`, `loan`, `exhibition`, `consignment`, `returned`, `other` | What sort of handover or showing it was. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who held it before. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who holds it now. |
| `venue` | text, up to 300 | no |  | The auction house, gallery or museum, when public. |
| `reference` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A lot number, catalog number or export permit. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the sapphire ring](https://hari.wiki/examples/ring.hari) ([open in browser](https://hari.wiki/open/?file=ring)).

```json
{
  "nonce": "b218954726bfe05491886fce34870580",
  "recordedAt": "2024-11-15T10:00:00Z",
  "method": "observed",
  "event": "auction",
  "venue": "Geneva Fine Jewels Sale",
  "occurredOn": "2024-11-14"
}
```
