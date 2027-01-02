# machinery/inspection

> Someone looked it over or tested it for safety, compliance or condition.

Its address in a file is `https://w3id.org/hari/machinery/inspection/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/machinery/inspection/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `safety`, `airworthiness`, `seaworthiness`, `emissions`, `structural`, `electrical`, `pre_purchase`, `regulatory`, `other` | What was inspected. |
| `title` | text, up to 300 | yes |  | The inspection, in a few words. |
| `standard` | text, up to 200 | no |  | The standard, code or checklist followed. |
| `result` | text, up to 2000 | yes |  | What the inspector found. |
| `validUntil` | day, month or year | no |  | When the inspection or certificate expires. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The serial number or plate read at the time. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the CNC mill](https://hari.wiki/examples/machine.hari) ([open in browser](https://hari.wiki/open/?file=machine)).

```json
{
  "nonce": "8cec8653e0dac3eb6fc40bc233606c77",
  "recordedAt": "2025-09-15T14:00:00Z",
  "method": "observed",
  "category": "safety",
  "title": "Annual guarding interlock and E-stop compliance inspection",
  "standard": "OSHA 1910.212",
  "result": "Pass — all interlocks and light curtains verified",
  "validUntil": "2026-09-15",
  "identifierChecked": {
    "scheme": "serial",
    "value": "VF2-2022-08419"
  },
  "occurredOn": "2025-09-15"
}
```
