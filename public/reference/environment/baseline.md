# environment/baseline

> Initial carbon stock, biodiversity, water or soil contamination baseline.

Its address in a file is `https://w3id.org/hari/environment/baseline/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/environment/baseline/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | What was measured as the baseline. |
| `standard` | text, up to 200 | no |  | Methodology or protocol, such as Verra VM0047 or ISO 14064. |
| `result` | text, up to 2000 | yes |  | Baseline quantities, uncertainty and date. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the forest project](https://hari.wiki/examples/environment.hari) ([open in browser](https://hari.wiki/open/?file=environment)).

```json
{
  "nonce": "c3be151d0f5ec424a415027d319c27d4",
  "recordedAt": "2024-04-20T12:00:00Z",
  "method": "observed",
  "title": "2024 LiDAR canopy and soil organic carbon baseline",
  "standard": "ISO 14064-2",
  "result": "18.4 tC/ha pre-restoration biomass baseline across 620 hectares.",
  "occurredOn": "2024-04-15"
}
```
