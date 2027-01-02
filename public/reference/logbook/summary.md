# logbook/summary

> Audited cumulative hours or sea-time totals attested at a career milestone.

Its address in a file is `https://w3id.org/hari/logbook/summary/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/logbook/summary/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `period` | text, up to 100 | yes |  | Period summarized, such as 2020-2026 or Career to 2026-12-31. |
| `totalHours` | number | yes | 0 or more | Total verified hours for the period. |
| `verifier` | [party](https://hari.wiki/reference/shared/#party) | no |  | The employer, chief pilot, master or authority attesting the total. |
| `breakdown` | text, up to 2000 | no |  | Breakdown by role, craft type or conditions. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the pilot logbook](https://hari.wiki/examples/logbook.hari) ([open in browser](https://hari.wiki/open/?file=logbook)).

```json
{
  "nonce": "c3851780c511527d119411f0f63a5f85",
  "recordedAt": "2026-04-01T10:00:00Z",
  "method": "observed",
  "period": "2025-Q1 through 2026-Q1",
  "totalHours": 1420.5,
  "verifier": {
    "id": "example-cfi",
    "kind": "person"
  },
  "breakdown": "PIC: 1,180.0 | Multi-Engine: 340.5 | Actual IMC: 165.0 | Night: 210.0"
}
```
