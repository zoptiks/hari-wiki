# supply/recall

> A safety recall, quarantine or market withdrawal affecting the batch.

Its address in a file is `https://w3id.org/hari/supply/recall/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/supply/recall/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `status` | word | yes | `advisory`, `quarantined`, `recalled`, `cleared`, `destroyed` | Where the recall stands. |
| `severity` | word | no | `class_1`, `class_2`, `class_3`, `voluntary`, `other` | Severity classification. |
| `reason` | text, up to 300 | yes |  | Why it was recalled or quarantined. |
| `notice` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The regulatory recall or alert number. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live recall status. |
| `details` | text, up to 2000 | no |  | Affected units and disposal or remediation steps. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the coffee lot](https://hari.wiki/examples/supply.hari) ([open in browser](https://hari.wiki/open/?file=supply)).

```json
{
  "nonce": "8c783b9d2e13f6c62c3892104f317e6f",
  "recordedAt": "2026-03-05T09:00:00Z",
  "method": "observed",
  "status": "cleared",
  "severity": "voluntary",
  "reason": "Hold placed on 2 pallet units due to outer container moisture; inspected and cleared.",
  "notice": {
    "scheme": "fda-recall",
    "value": "ADV-2026-0042"
  },
  "statusCheck": "https://foodsafety.example.org/notices/ADV-2026-0042",
  "details": "Inner GrainPro liners intact; moisture re-test passed.",
  "occurredOn": "2026-03-04"
}
```
