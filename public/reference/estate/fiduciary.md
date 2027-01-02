# estate/fiduciary

> An executor, trustee, guardian or agent named, qualified or discharged.

Its address in a file is `https://w3id.org/hari/estate/fiduciary/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/estate/fiduciary/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The person or institution, by id. Their name goes in core/party. |
| `role` | word | yes | `executor`, `co_executor`, `trustee`, `successor_trustee`, `guardian`, `agent`, `counsel`, `other` | Their fiduciary role. |
| `event` | word | yes | `named`, `qualified`, `accepted`, `declined`, `resigned`, `removed`, `discharged` | What happened. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the estate](https://hari.wiki/examples/estate.hari) ([open in browser](https://hari.wiki/open/?file=estate)).

```json
{
  "nonce": "68ca9979e7d1219b2955b30479f64493",
  "recordedAt": "2026-02-06T09:00:00Z",
  "method": "observed",
  "party": {
    "id": "example-executor",
    "kind": "person"
  },
  "role": "executor",
  "event": "qualified",
  "occurredOn": "2026-02-05"
}
```
