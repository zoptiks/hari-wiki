# machinery/calibration

> Checked and adjusted against a known standard.

Its address in a file is `https://w3id.org/hari/machinery/calibration/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/machinery/calibration/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `standard` | text, up to 200 | yes |  | The standard or reference used, such as ISO/IEC 17025. |
| `title` | text, up to 300 | yes |  | What was calibrated, in a few words. |
| `result` | word | yes | `pass`, `adjusted`, `fail`, `out_of_tolerance` | What the calibration found. |
| `details` | text, up to 2000 | no |  | Readings, tolerances and what was adjusted. |
| `validUntil` | day, month or year | no |  | When the calibration expires. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The serial number or plate read when it was calibrated. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the CNC mill](https://hari.wiki/examples/machine.hari) ([open in browser](https://hari.wiki/open/?file=machine)).

```json
{
  "nonce": "1def2a26aac2b4bc91c55ef79425b4b2",
  "recordedAt": "2025-09-12T15:00:00Z",
  "method": "observed",
  "title": "3-axis laser interferometer positioning calibration",
  "standard": "ISO 230-2",
  "result": "pass",
  "details": "Max bidirectional positioning error 0.002 mm",
  "identifierChecked": {
    "scheme": "serial",
    "value": "VF2-2022-08419"
  },
  "attachments": [
    {
      "name": "iso17025-calibration.txt",
      "mediaType": "text/plain",
      "sha256": "5efd5bdb4df57a4bf9be07d4f9a919a522cc1e8726b425777b6d3d757f171090"
    }
  ],
  "occurredOn": "2025-09-12"
}
```
