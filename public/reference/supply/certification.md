# supply/certification

> A sustainability, organic, fair-trade, conflict-free or regulatory certification.

Its address in a file is `https://w3id.org/hari/supply/certification/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/supply/certification/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `body` | [party](https://hari.wiki/reference/shared/#party) | no |  | The certification body or auditor. |
| `scheme` | text, up to 200 | yes |  | The certification program, such as FSC, Fairtrade, Organic or GMP. |
| `status` | word | yes | `certified`, `renewed`, `suspended`, `revoked`, `expired` | Where the certification stands. |
| `certificate` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The certificate or chain-of-custody number. |
| `validUntil` | day, month or year | no |  | When the certificate expires. |
| `details` | text, up to 2000 | no |  | Scope or audit notes. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the coffee lot](https://hari.wiki/examples/supply.hari) ([open in browser](https://hari.wiki/open/?file=supply)).

```json
{
  "nonce": "c20cdfa02782f665630d9b124c2628a1",
  "recordedAt": "2026-02-01T11:00:00Z",
  "method": "observed",
  "scheme": "USDA Organic / EU Organic",
  "body": {
    "id": "example-organic-cert",
    "kind": "organization"
  },
  "status": "certified",
  "details": "Transaction certificate TC-2026-88412.",
  "occurredOn": "2026-02-01"
}
```
