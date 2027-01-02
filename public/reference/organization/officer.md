# organization/officer

> Appointment, election or departure of a director, officer, trustee or fiduciary.

Its address in a file is `https://w3id.org/hari/organization/officer/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/organization/officer/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The person or entity, by id. Their name goes in core/party. |
| `role` | word | yes | `director`, `chair`, `ceo`, `president`, `secretary`, `treasurer`, `trustee`, `registered_agent`, `auditor`, `other` | Their governance role. |
| `event` | word | yes | `appointed`, `elected`, `reappointed`, `resigned`, `removed`, `term_ended` | What happened. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the cooperative](https://hari.wiki/examples/organization.hari) ([open in browser](https://hari.wiki/open/?file=organization)).

```json
{
  "nonce": "9c674e6f501096e9ca5ab78f5011ce46",
  "recordedAt": "2025-06-16T10:00:00Z",
  "method": "observed",
  "party": {
    "id": "example-coop-sec",
    "kind": "person"
  },
  "role": "secretary",
  "event": "elected",
  "occurredOn": "2025-06-15"
}
```
