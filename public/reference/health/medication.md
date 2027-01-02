# health/medication

> A prescription or over-the-counter medicine started, changed or stopped.

Its address in a file is `https://w3id.org/hari/health/medication/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/health/medication/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `name` | text, up to 300 | yes |  | The medicine name, generic or brand. |
| `status` | word | yes | `active`, `on_hold`, `completed`, `stopped` | Whether the patient is still taking it. |
| `dosage` | text, up to 300 | no |  | Dose, route and schedule, such as 10 mg oral once daily. |
| `reason` | text, up to 300 | no |  | What it is taken for. |
| `startedOn` | day, month or year | no |  | When it was started. |
| `endedOn` | day, month or year | no |  | When it was stopped. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the patient summary](https://hari.wiki/examples/health.hari) ([open in browser](https://hari.wiki/open/?file=health)).

```json
{
  "nonce": "3e1239ece43aa952ecc7d5ffcb15da29",
  "recordedAt": "2025-01-10T09:20:00Z",
  "method": "observed",
  "name": "Lisinopril 10 mg oral tablet",
  "status": "active",
  "dosage": "10 mg once daily",
  "reason": "Blood pressure control",
  "startedOn": "2023-06-05",
  "codes": [
    {
      "scheme": "rxnorm",
      "value": "314076"
    }
  ]
}
```
