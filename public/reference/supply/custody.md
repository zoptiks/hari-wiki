# supply/custody

> Shipment, receipt, customs clearance or storage handover. Prices have no place here.

Its address in a file is `https://w3id.org/hari/supply/custody/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/supply/custody/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `shipped`, `received`, `stored`, `customs_cleared`, `split`, `merged`, `delivered`, `returned` | What happened to the batch. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who handed it over. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who took custody. |
| `location` | text, up to 200 | no |  | Port, warehouse city or region. |
| `document` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Bill of lading, customs entry or waybill number. |
| `seal` | text, up to 100 | no |  | Container or Tamper-evident seal number. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the coffee lot](https://hari.wiki/examples/supply.hari) ([open in browser](https://hari.wiki/open/?file=supply)).

```json
{
  "nonce": "19b86e1c5943d2ceeca171254ab307d6",
  "recordedAt": "2026-02-10T16:00:00Z",
  "method": "observed",
  "event": "shipped",
  "location": "Port of Buenaventura — Container MSCU-481920",
  "occurredOn": "2026-02-10"
}
```
