# health/care_plan

> Ongoing treatment goals, rehabilitation steps or follow-up instructions.

Its address in a file is `https://w3id.org/hari/health/care_plan/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/health/care_plan/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | What the plan addresses. |
| `status` | word | yes | `active`, `on_hold`, `completed`, `revoked` | Where the plan stands. |
| `validUntil` | day, month or year | no |  | Next review or target end date. |
| `details` | text, up to 4000 | no |  | Goals, exercises, monitoring or precautions. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the patient summary](https://hari.wiki/examples/health.hari) ([open in browser](https://hari.wiki/open/?file=health)).

```json
{
  "nonce": "34951c2173ccc20d6555aab10d4ba7ff",
  "recordedAt": "2026-01-15T16:10:00Z",
  "method": "observed",
  "title": "Cardiovascular preventive maintenance plan",
  "status": "active",
  "validUntil": "2027-01-15",
  "details": "Home BP log weekly, annual metabolic panel and lipid profile."
}
```
