# property/transfer

> The property changed owners. The price has no place here.

Its address in a file is `https://w3id.org/hari/property/transfer/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/property/transfer/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `sale`, `gift`, `inheritance`, `foreclosure`, `other` | How it changed hands. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who owned it before. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who owns it now. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The number of the recorded deed. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the mixed-use building](https://hari.wiki/examples/building.hari) ([open in browser](https://hari.wiki/open/?file=building)).

```json
{
  "nonce": "ba2929216270309639be5d7a560f662c",
  "recordedAt": "2025-01-16T16:00:00Z",
  "method": "observed",
  "event": "sale",
  "from": {
    "id": "example-seller",
    "kind": "person"
  },
  "to": {
    "id": "example-buyer",
    "kind": "person"
  },
  "instrument": {
    "scheme": "county-deed-book",
    "value": "2025-004120"
  },
  "occurredOn": "2025-01-15"
}
```
