# creative/rights

> Copyright, open license, resale royalty or usage terms. Private deal prices are omitted.

Its address in a file is `https://w3id.org/hari/creative/rights/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/creative/rights/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `copyright`, `open_license`, `commission`, `resale_royalty`, `public_domain`, `moral_rights`, `restriction`, `other` | What sort of rights statement it is. |
| `holder` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who holds the rights. |
| `license` | text, up to 150 | no |  | License identifier or name, such as CC-BY-NC-4.0 or All Rights Reserved. |
| `territory` | text, up to 200 | no |  | Where the terms apply, such as worldwide or EU. |
| `validUntil` | day, month or year | no |  | When the license or term ends, if it does. |
| `terms` | text, up to 2000 | no |  | Key permissions, attribution rules or restrictions. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the photograph](https://hari.wiki/examples/creative.hari) ([open in browser](https://hari.wiki/open/?file=creative)).

```json
{
  "nonce": "77a1a15f33721354cc5c080cc565c960",
  "recordedAt": "2024-09-06T10:00:00Z",
  "method": "observed",
  "category": "copyright",
  "license": "All Rights Reserved",
  "terms": "Exhibition and catalog reproduction permitted with credit; no commercial syndication."
}
```
