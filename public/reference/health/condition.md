# health/condition

> A diagnosis, chronic condition or clinical problem.

Its address in a file is `https://w3id.org/hari/health/condition/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/health/condition/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | The condition or diagnosis in plain words. |
| `clinicalStatus` | word | yes | `active`, `recurrence`, `relapse`, `inactive`, `remission`, `resolved` | Whether it is currently active or resolved. |
| `verificationStatus` | word | no | `provisional`, `differential`, `confirmed`, `refuted` | How certain the diagnosis is. |
| `severity` | word | no | `mild`, `moderate`, `severe` | How severe it is. |
| `onsetOn` | day, month or year | no |  | When it started, if known. |
| `resolvedOn` | day, month or year | no |  | When it resolved, if it has. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the patient summary](https://hari.wiki/examples/health.hari) ([open in browser](https://hari.wiki/open/?file=health)).

```json
{
  "nonce": "70e9d54ba69da8a0734c228506d5a96f",
  "recordedAt": "2025-01-10T09:10:00Z",
  "method": "observed",
  "title": "Essential primary hypertension",
  "clinicalStatus": "active",
  "verificationStatus": "confirmed",
  "severity": "mild",
  "onsetOn": "2023-06-01",
  "codes": [
    {
      "scheme": "snomedct",
      "value": "59621000"
    }
  ]
}
```
