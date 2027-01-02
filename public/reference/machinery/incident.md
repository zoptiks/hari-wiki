# machinery/incident

> Damage, failure, accident or safety event.

Its address in a file is `https://w3id.org/hari/machinery/incident/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/machinery/incident/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `failure`, `accident`, `damage`, `fire`, `flood`, `overload`, `near_miss`, `other` | What sort of incident it was. |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `severity` | word | no | `minor`, `moderate`, `major`, `total_loss` | How serious it was. |
| `details` | text, up to 4000 | no |  | What was affected and how it was left. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the CNC mill](https://hari.wiki/examples/machine.hari) ([open in browser](https://hari.wiki/open/?file=machine)).

```json
{
  "nonce": "b760a9d7e455670ab7029c3cf4b220fe",
  "recordedAt": "2025-06-04T09:00:00Z",
  "method": "observed",
  "category": "failure",
  "title": "Tool-changer carousel sensor fault during cycle",
  "severity": "minor",
  "details": "Proximity switch replaced; zero spindle contact.",
  "occurredOn": "2025-06-03"
}
```
