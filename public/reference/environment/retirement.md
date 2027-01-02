# environment/retirement

> Permanent retirement or cancellation of issued credits so they cannot be reused.

Its address in a file is `https://w3id.org/hari/environment/retirement/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/environment/retirement/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `quantity` | number | yes | 0 or more | Number of credits permanently retired. |
| `unit` | text, up to 40 | yes |  | Unit, such as tCO2e. |
| `beneficiary` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who retired the credits, by id. |
| `reason` | text, up to 300 | no |  | Claim or purpose of retirement. |
| `certificate` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Registry retirement certificate or serial number. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the forest project](https://hari.wiki/examples/environment.hari) ([open in browser](https://hari.wiki/open/?file=environment)).

```json
{
  "nonce": "f8be46d188471a72154fb832417d4922",
  "recordedAt": "2026-02-10T14:00:00Z",
  "method": "observed",
  "quantity": 2500,
  "unit": "tCO2e",
  "beneficiary": {
    "id": "example-climate-buyer",
    "kind": "organization"
  },
  "reason": "FY2025 corporate residual emissions neutralization",
  "certificate": {
    "scheme": "vcs-retire",
    "value": "VCS-RET-2026-00912"
  },
  "occurredOn": "2026-02-10"
}
```
