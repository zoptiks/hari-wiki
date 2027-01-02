# property/occupancy

> Whether someone lives there. Never who.

Its address in a file is `https://w3id.org/hari/property/occupancy/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/property/occupancy/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `status` | word | yes | `owner_occupied`, `let`, `vacant` | Lived in by the owner, let to someone, or empty. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the mixed-use building](https://hari.wiki/examples/building.hari) ([open in browser](https://hari.wiki/open/?file=building)).

```json
{
  "nonce": "e3dd81067e05dc29769fb202b91dd51f",
  "recordedAt": "2025-02-02T09:00:00Z",
  "method": "observed",
  "status": "let",
  "occurredOn": "2025-02-01"
}
```
