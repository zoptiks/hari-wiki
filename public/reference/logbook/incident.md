# logbook/incident

> A reportable operational safety occurrence or deviation.

Its address in a file is `https://w3id.org/hari/logbook/incident/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/logbook/incident/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `near_miss`, `mechanical`, `weather`, `navigation`, `injury`, `regulatory`, `other` | What sort of occurrence it was. |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `severity` | word | no | `minor`, `moderate`, `major`, `critical` | How serious it was. |
| `details` | text, up to 4000 | no |  | Context and corrective action. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the pilot logbook](https://hari.wiki/examples/logbook.hari) ([open in browser](https://hari.wiki/open/?file=logbook)).

```json
{
  "nonce": "0f6bcf8defa68630be2b0486c8c136ca",
  "recordedAt": "2026-03-11T19:00:00Z",
  "method": "observed",
  "category": "mechanical",
  "title": "Alternator offline warning in climb — precautionary return to KPDX",
  "severity": "minor",
  "details": "Landed uneventfully on battery; voltage regulator replaced by A&P.",
  "occurredOn": "2026-03-11"
}
```
