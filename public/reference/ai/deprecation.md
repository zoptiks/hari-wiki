# ai/deprecation

> The model or system was deprecated, recalled or withdrawn from service.

Its address in a file is `https://w3id.org/hari/ai/deprecation/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/ai/deprecation/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `reason` | word | yes | `superseded`, `safety_recall`, `license_issue`, `end_of_support`, `other` | Why it was deprecated. |
| `effectiveOn` | day, month or year | no |  | When deprecation or shutdown takes effect. |
| `details` | text, up to 2000 | no |  | Migration path or shutdown guidance. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the AI model](https://hari.wiki/examples/ai.hari) ([open in browser](https://hari.wiki/open/?file=ai)).

```json
{
  "nonce": "73f5c239027aa9059666ab4ff5d42dd1",
  "recordedAt": "2026-10-01T10:00:00Z",
  "method": "observed",
  "reason": "superseded",
  "effectiveOn": "2026-12-31",
  "details": "Superseded by Horizon-8B-Instruct v2.0 with hardened system-prompt isolation."
}
```
