# logbook/checkride

> A practical test, checkride, medical fitness exam or statutory competency check.

Its address in a file is `https://w3id.org/hari/logbook/checkride/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/logbook/checkride/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `checkride`, `proficiency_check`, `medical_certificate`, `simulator_check`, `practical_exam`, `other` | What sort of check it was. |
| `title` | text, up to 300 | yes |  | The test or certificate, such as Class 1 Medical or Instrument Proficiency Check. |
| `examiner` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The designated examiner, medical examiner or authority. |
| `outcome` | word | yes | `pass`, `fail`, `deferred`, `restricted` | The outcome of the check. |
| `validUntil` | day, month or year | no |  | When the check or medical expires. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Certificate or checkride report number. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the pilot logbook](https://hari.wiki/examples/logbook.hari) ([open in browser](https://hari.wiki/open/?file=logbook)).

```json
{
  "nonce": "7c96dd6b15e68378a59812b088d12a25",
  "recordedAt": "2026-02-05T17:00:00Z",
  "method": "observed",
  "category": "proficiency_check",
  "title": "Instrument Proficiency Check (IPC)",
  "examiner": {
    "id": "example-dpe",
    "kind": "person"
  },
  "outcome": "pass",
  "occurredOn": "2026-02-05"
}
```
