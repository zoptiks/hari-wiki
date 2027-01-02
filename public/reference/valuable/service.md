# valuable/service

> Cleaning, setting, repair, overhaul or conservation work. What it cost has no place here.

Its address in a file is `https://w3id.org/hari/valuable/service/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/valuable/service/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `cleaning`, `repair`, `resetting`, `resizing`, `overhaul`, `conservation`, `restoration`, `re_polishing`, `other` | What sort of work it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who did the work. |
| `reversible` | true or false | no |  | Whether the treatment can be undone without harming the piece. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The inscription, serial or hallmark read at the time. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the sapphire ring](https://hari.wiki/examples/ring.hari) ([open in browser](https://hari.wiki/open/?file=ring)).

```json
{
  "nonce": "0bd79b6a8eb7d16404aafda243f6866c",
  "recordedAt": "2025-04-05T15:00:00Z",
  "method": "observed",
  "category": "cleaning",
  "title": "Ultrasonic cleaning and prong retipping check",
  "by": {
    "id": "example-jeweler",
    "kind": "organization"
  },
  "reversible": true,
  "identifierChecked": {
    "scheme": "hallmark",
    "value": "PT950-ATELIER-442"
  },
  "occurredOn": "2025-04-05"
}
```
