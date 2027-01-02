# health/encounter

> A clinical visit, hospital admission or telehealth consultation.

Its address in a file is `https://w3id.org/hari/health/encounter/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/health/encounter/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `outpatient`, `inpatient`, `emergency`, `telehealth`, `home_health`, `rehabilitation`, `other` | Setting of the visit. |
| `facility` | [party](https://hari.wiki/reference/shared/#party) | no |  | The clinic or hospital, by id. |
| `reason` | text, up to 300 | no |  | Reason for visit, in a few words. |
| `startedOn` | day, month or year | no |  | When the visit or admission started. |
| `endedOn` | day, month or year | no |  | When it ended or discharge occurred. |
| `summary` | text, up to 4000 | no |  | Discharge or visit summary, without naming other patients. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the patient summary](https://hari.wiki/examples/health.hari) ([open in browser](https://hari.wiki/open/?file=health)).

```json
{
  "nonce": "e119eadacf5b13fba5405bf5c481359b",
  "recordedAt": "2026-01-15T16:00:00Z",
  "method": "observed",
  "category": "outpatient",
  "facility": {
    "id": "example-clinic",
    "kind": "organization"
  },
  "reason": "Annual preventive physical and hypertension follow-up",
  "startedOn": "2026-01-15",
  "endedOn": "2026-01-15",
  "summary": "BP 122/78 mmHg on Lisinopril; continue current regimen."
}
```
