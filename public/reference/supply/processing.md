# supply/processing

> A transformation step such as milling, roasting, refining, smelting or bottling.

Its address in a file is `https://w3id.org/hari/supply/processing/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/supply/processing/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `step` | word | yes | `harvest`, `washing`, `drying`, `milling`, `roasting`, `refining`, `blending`, `packaging`, `sterilization`, `assembly`, `other` | What processing stage it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `facility` | [party](https://hari.wiki/reference/shared/#party) | no |  | The mill, refinery or plant where it took place. |
| `details` | text, up to 2000 | no |  | Conditions, inputs or yield notes. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the coffee lot](https://hari.wiki/examples/supply.hari) ([open in browser](https://hari.wiki/open/?file=supply)).

```json
{
  "nonce": "4e4468dc2d54826554caccb029a808c4",
  "recordedAt": "2026-01-20T08:15:00Z",
  "method": "observed",
  "step": "washing",
  "title": "36-hour submerged fermentation and raised-bed solar drying",
  "facility": {
    "id": "example-coffee-coop",
    "kind": "organization"
  },
  "details": "Dried to 10.8% moisture over 14 days.",
  "occurredOn": "2026-01-18"
}
```
