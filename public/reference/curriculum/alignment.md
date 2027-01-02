# curriculum/alignment

> How this curriculum maps to an external national, regional or industry framework.

Its address in a file is `https://w3id.org/hari/curriculum/alignment/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/curriculum/alignment/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `framework` | text, up to 200 | yes |  | The external framework, such as EQF, ISCED, ESCO or NICE. |
| `target` | text, up to 300 | yes |  | The specific level, competency or occupation aligned to. |
| `relation` | word | no | `matches`, `supports`, `prepares_for`, `extends`, `part_of` | How the curriculum relates to the target. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The standard or competency URI or code. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the curriculum](https://hari.wiki/examples/curriculum.hari) ([open in browser](https://hari.wiki/open/?file=curriculum)).

```json
{
  "nonce": "10cb7af1c2ae9affa3a40530c2742f5b",
  "recordedAt": "2024-08-16T10:05:00Z",
  "method": "observed",
  "framework": "Washington Accord",
  "target": "WA-GA-3 Design/Development of Solutions",
  "relation": "matches",
  "identifier": {
    "scheme": "iea-wa",
    "value": "GA-3"
  }
}
```
