# machinery/service

> Maintenance, repair, overhaul or part replacement. What it cost has no place here.

Its address in a file is `https://w3id.org/hari/machinery/service/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/machinery/service/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `maintenance`, `repair`, `overhaul`, `replacement`, `lubrication`, `software_update`, `other` | What sort of service it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `status` | word | yes | `reported`, `started`, `finished` | How far the work has got. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who did the work. |
| `nextDueOn` | day, month or year | no |  | When it should be done again. |
| `warrantyUntil` | day, month or year | no |  | When the warranty on the work ends. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The serial number or plate read at the time, to be sure it was this machine. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the CNC mill](https://hari.wiki/examples/machine.hari) ([open in browser](https://hari.wiki/open/?file=machine)).

```json
{
  "nonce": "34d9ed96d83c463ec306916762d10c7f",
  "recordedAt": "2025-02-14T16:00:00Z",
  "method": "observed",
  "category": "maintenance",
  "title": "4,000-hour ballscrew lubrication and way-wiper replacement",
  "status": "finished",
  "occurredOn": "2025-02-14"
}
```
