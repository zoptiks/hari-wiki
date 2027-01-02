# creative/derivative

> An adaptation, translation, remix, restoration or work derived from another.

Its address in a file is `https://w3id.org/hari/creative/derivative/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/creative/derivative/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `relation` | word | yes | `adaptation`, `translation`, `remix`, `restoration`, `reissue`, `sample`, `based_on`, `other` | How this work relates to the source. |
| `sourceRecord` | record id | no |  | The record id of the source work, when it has a .hari record. |
| `sourceIdentifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | An external id of the source work, such as an ISBN or ISRC. |
| `details` | text, up to 2000 | no |  | What was adapted, translated or changed. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the photograph](https://hari.wiki/examples/creative.hari) ([open in browser](https://hari.wiki/open/?file=creative)).

```json
{
  "nonce": "6fa339590b38d314955df6019271052f",
  "recordedAt": "2026-01-12T15:00:00Z",
  "method": "observed",
  "relation": "reissue",
  "sourceIdentifier": {
    "scheme": "studio-neg",
    "value": "CF-2024-0621-04"
  },
  "details": "Duotone plate edition prepared for retrospective catalog.",
  "occurredOn": "2026-01-12"
}
```
