# environment/stewardship

> Reforestation, wetland restoration, controlled burn, remediation or monitoring work.

Its address in a file is `https://w3id.org/hari/environment/stewardship/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/environment/stewardship/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `planting`, `restoration`, `fire_management`, `remediation`, `invasive_control`, `monitoring`, `other` | What sort of action it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `status` | word | yes | `planned`, `in_progress`, `completed` | Where the work stands. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who carried out the work. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the forest project](https://hari.wiki/examples/environment.hari) ([open in browser](https://hari.wiki/open/?file=environment)).

```json
{
  "nonce": "92508435aad15b5852faff6e115e821f",
  "recordedAt": "2024-11-22T10:00:00Z",
  "method": "observed",
  "category": "planting",
  "title": "Native Douglas fir and western redcedar planting (180,000 seedlings)",
  "status": "completed",
  "by": {
    "id": "example-forest-steward",
    "kind": "organization"
  },
  "occurredOn": "2024-11-20"
}
```
