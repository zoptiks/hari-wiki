# infrastructure/decommissioning

> The structure or system was closed, dismantled or replaced.

Its address in a file is `https://w3id.org/hari/infrastructure/decommissioning/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/infrastructure/decommissioning/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `reason` | word | yes | `end_of_life`, `replaced`, `unsafe`, `damaged`, `obsolete`, `other` | Why it left service. |
| `details` | text, up to 2000 | no |  | Closure, demolition or environmental handover notes. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the bridge](https://hari.wiki/examples/infrastructure.hari) ([open in browser](https://hari.wiki/open/?file=infrastructure)).

```json
{
  "nonce": "ce20af4b6d6aa963b2041e48758b3bd7",
  "recordedAt": "2026-11-01T10:00:00Z",
  "method": "observed",
  "reason": "replaced",
  "details": "Planned future replacement corridor designated for 2068 lifecycle.",
  "occurredOn": "2026-11-01"
}
```
