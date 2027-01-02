# curriculum/retirement

> The program or course was retired, replaced or placed in teach-out.

Its address in a file is `https://w3id.org/hari/curriculum/retirement/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/curriculum/retirement/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `reason` | word | yes | `superseded`, `merged`, `discontinued`, `accreditation_ended`, `other` | Why it was retired. |
| `teachOutUntil` | day, month or year | no |  | The last date enrolled learners can finish. |
| `details` | text, up to 2000 | no |  | Transition or teach-out notes. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the curriculum](https://hari.wiki/examples/curriculum.hari) ([open in browser](https://hari.wiki/open/?file=curriculum)).

```json
{
  "nonce": "e6608f81ae25afe2e38a4f82a350b831",
  "recordedAt": "2026-10-02T09:00:00Z",
  "method": "observed",
  "reason": "superseded",
  "teachOutUntil": "2029-06-01",
  "details": "Replaced by 2027 catalog; enrolled cohorts supported through 2029.",
  "occurredOn": "2026-10-01"
}
```
