# logbook/currency

> Recency of experience, safety drill or recurrent training milestone.

Its address in a file is `https://w3id.org/hari/logbook/currency/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/logbook/currency/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `takeoff_landing`, `instrument`, `safety_drill`, `survival_training`, `firefighting`, `first_aid`, `other` | What currency requirement it satisfies. |
| `title` | text, up to 300 | yes |  | What was completed. |
| `status` | word | yes | `current`, `lapsed`, `renewed` | Currency status. |
| `validUntil` | day, month or year | no |  | When recency lapses. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the pilot logbook](https://hari.wiki/examples/logbook.hari) ([open in browser](https://hari.wiki/open/?file=logbook)).

```json
{
  "nonce": "db3c5a71987b6d99a1ce75e003896dd9",
  "recordedAt": "2026-02-05T17:10:00Z",
  "method": "observed",
  "category": "instrument",
  "title": "6-month IFR approach & holding currency (14 CFR 61.57(c))",
  "status": "current",
  "validUntil": "2026-08-05",
  "occurredOn": "2026-02-05"
}
```
