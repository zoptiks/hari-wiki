# infrastructure/incident

> A failure, impact, earthquake, flood, entrapment or safety event.

Its address in a file is `https://w3id.org/hari/infrastructure/incident/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/infrastructure/incident/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `structural_damage`, `mechanical_failure`, `impact`, `weather_event`, `fire`, `entrapment`, `near_miss`, `other` | What sort of incident it was. |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `severity` | word | no | `minor`, `moderate`, `major`, `critical` | How serious it was. |
| `details` | text, up to 4000 | no |  | Damage observed and immediate protective measures. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the bridge](https://hari.wiki/examples/infrastructure.hari) ([open in browser](https://hari.wiki/open/?file=infrastructure)).

```json
{
  "nonce": "c2c8d4b41631d5eaf83120827a1e7878",
  "recordedAt": "2026-01-20T13:00:00Z",
  "method": "observed",
  "category": "impact",
  "title": "Over-height vehicle scrape on west fascia girder flange",
  "severity": "minor",
  "details": "Superficial patina scrape only; ultrasonic inspection confirmed zero section loss.",
  "occurredOn": "2026-01-19"
}
```
