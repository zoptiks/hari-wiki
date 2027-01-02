# case/custody

> One entry in an item's chain of custody: who has it and where it is.

Its address in a file is `https://w3id.org/hari/case/custody/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/case/custody/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `statement` | SHA-256 fingerprint | yes |  | The fingerprint of the evidence statement for the item. |
| `action` | word | yes | `collected`, `received`, `transferred`, `checked_out`, `returned`, `stored`, `examined`, `copied`, `sealed`, `unsealed`, `correction` | What happened to the item. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who handed it over. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who took it. Needed when it was transferred or checked out. |
| `location` | text, up to 255 | no |  | Where it is now. |
| `seal` | text, up to 100 | no |  | The number on its seal or bag. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the case](https://hari.wiki/examples/case.hari) ([open in browser](https://hari.wiki/open/?file=case)).

```json
{
  "nonce": "18666dcbe792083b70346ff07669b400",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "statement": "4f0ffab31f656feccbf95943591bbf04955b89682cd0aebda4332c34dbd373d7",
  "action": "received"
}
```
