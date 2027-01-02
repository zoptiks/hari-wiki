# core/measurement

> Something measured, with its unit.

Its address in a file is `https://w3id.org/hari/core/measurement/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/core/measurement/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `quantity` | text, up to 80 | yes |  | What was measured, such as weight. |
| `value` | number | yes |  | The number that was read. |
| `unit` | text, up to 40 | yes |  | The unit, as a UCUM code such as kg, Cel or [sft_i]. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the CNC mill](https://hari.wiki/examples/machine.hari) ([open in browser](https://hari.wiki/open/?file=machine)).

```json
{
  "nonce": "755a4fc5a1dae641786ea29b58f5637c",
  "recordedAt": "2025-09-10T17:00:00Z",
  "method": "observed",
  "quantity": "spindle_hours",
  "value": 4820,
  "unit": "h",
  "occurredOn": "2025-09-10"
}
```
