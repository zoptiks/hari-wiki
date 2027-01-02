# health/observation

> A laboratory test result, vital sign panel or imaging summary.

Its address in a file is `https://w3id.org/hari/health/observation/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/health/observation/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `laboratory`, `vital_signs`, `imaging`, `pathology`, `exam`, `screening`, `other` | What sort of observation it is. |
| `title` | text, up to 300 | yes |  | What was measured or tested, such as Hemoglobin A1c. |
| `result` | text, up to 1000 | yes |  | The value or finding, with units. |
| `referenceRange` | text, up to 200 | no |  | Normal reference range, if applicable. |
| `interpretation` | word | no | `normal`, `abnormal`, `high`, `low`, `critical`, `positive`, `negative`, `indeterminate` | Clinical interpretation. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the patient summary](https://hari.wiki/examples/health.hari) ([open in browser](https://hari.wiki/open/?file=health)).

```json
{
  "nonce": "f989d6547ab82fefe1c8e550db91045f",
  "recordedAt": "2026-01-16T08:00:00Z",
  "method": "observed",
  "category": "laboratory",
  "title": "Hemoglobin A1c",
  "result": "5.4 %",
  "codes": [
    {
      "scheme": "loinc",
      "value": "4548-4"
    }
  ],
  "attachments": [
    {
      "name": "a1c-lab-report.txt",
      "mediaType": "text/plain",
      "sha256": "ae55bad6100f9ee1acb548ede1b42fc2f823fe5e7de406f72fa15eb793eaeaec"
    }
  ],
  "occurredOn": "2026-01-15"
}
```
