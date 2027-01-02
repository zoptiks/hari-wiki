# valuable/valuation

> An appraisal or insured valuation. Kept apart, and usually marked confidential, so a copy for a buyer can leave it out.

Its address in a file is `https://w3id.org/hari/valuable/valuation/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/valuable/valuation/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `currency` | text | yes | `^[A-Z]{3}$` | The currency, as three capital letters such as USD or EUR. |
| `amount` | number | yes | 0 or more | The appraised or insured amount. |
| `basis` | word | yes | `replacement`, `fair_market`, `insurance`, `auction_estimate`, `estate`, `other` | What sort of valuation it is. |
| `validUntil` | day, month or year | no |  | When the appraisal expires, if it does. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The appraisal report number. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The inscription, serial or hallmark read at the time. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the sapphire ring](https://hari.wiki/examples/ring.hari) ([open in browser](https://hari.wiki/open/?file=ring)).

```json
{
  "nonce": "9080148a7a19f63e3c1e9c77f022a953",
  "recordedAt": "2025-04-02T12:00:00Z",
  "method": "observed",
  "currency": "USD",
  "amount": 18500,
  "basis": "insurance",
  "validUntil": "2027-04-02",
  "report": {
    "scheme": "appraisal-id",
    "value": "APP-2025-331"
  },
  "identifierChecked": {
    "scheme": "hallmark",
    "value": "PT950-ATELIER-442"
  },
  "marks": [
    "confidential"
  ],
  "occurredOn": "2025-04-02"
}
```
