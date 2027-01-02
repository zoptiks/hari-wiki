# valuable/condition

> The piece's physical state at a point in time.

Its address in a file is `https://w3id.org/hari/valuable/condition/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/valuable/condition/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `grade` | word | yes | `mint`, `excellent`, `very_good`, `good`, `fair`, `poor`, `damaged` | The overall physical condition. |
| `summary` | text, up to 2000 | yes |  | Wear, flaws, inclusions or damage noted. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The inscription, serial or hallmark read at the time. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the sapphire ring](https://hari.wiki/examples/ring.hari) ([open in browser](https://hari.wiki/open/?file=ring)).

```json
{
  "nonce": "737275a944d7b096e0a16a5313168107",
  "recordedAt": "2025-04-02T11:00:00Z",
  "method": "observed",
  "grade": "excellent",
  "summary": "Prongs tight, crisp facet junctions, negligible band wear",
  "identifierChecked": {
    "scheme": "hallmark",
    "value": "PT950-ATELIER-442"
  },
  "occurredOn": "2025-04-02"
}
```
