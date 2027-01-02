# environment/reversal

> A wildfire, drought, illegal clearing, spill or other loss of stored carbon or habitat.

Its address in a file is `https://w3id.org/hari/environment/reversal/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/environment/reversal/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `wildfire`, `drought`, `pest`, `clearing`, `flood`, `contamination`, `other` | What caused the reversal. |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `severity` | word | no | `minor`, `moderate`, `major`, `total_loss` | Scale of the loss. |
| `quantityAffected` | number | no | 0 or more | Estimated credits or area affected. |
| `unit` | text, up to 40 | no |  | Unit, such as tCO2e or ha. |
| `details` | text, up to 4000 | no |  | Assessment of loss and buffer-pool actions. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the forest project](https://hari.wiki/examples/environment.hari) ([open in browser](https://hari.wiki/open/?file=environment)).

```json
{
  "nonce": "a782960fb97ac6f9ea7016cd4e165dcd",
  "recordedAt": "2026-08-22T10:00:00Z",
  "method": "observed",
  "category": "wildfire",
  "title": "Lightning-ignited brush fire across 14-hectare north buffer",
  "severity": "moderate",
  "details": "Buffer pool compensated 420 tCO2e loss; core watershed unaffected.",
  "occurredOn": "2026-08-19"
}
```
