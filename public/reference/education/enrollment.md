# education/enrollment

> Joined, attended, paused or left a school, university or training program.

Its address in a file is `https://w3id.org/hari/education/enrollment/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/education/enrollment/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `institution` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The school, university or training provider, by id. |
| `program` | text, up to 300 | yes |  | The degree, diploma or training program. |
| `field` | text, up to 200 | no |  | The major, discipline or trade. |
| `level` | word | no | `primary`, `secondary`, `vocational`, `associate`, `bachelor`, `master`, `doctorate`, `postgraduate`, `continuing`, `other` | The level of study. |
| `event` | word | yes | `enrolled`, `transferred`, `leave`, `graduated`, `completed`, `withdrew`, `dismissed` | What happened. |
| `startedOn` | day, month or year | no |  | When attendance started. |
| `endedOn` | day, month or year | no |  | When it ended, if it has. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the graduate](https://hari.wiki/examples/learner.hari) ([open in browser](https://hari.wiki/open/?file=learner)).

```json
{
  "nonce": "713cab97aa83a927a5827cdb217cd82e",
  "recordedAt": "2026-05-20T10:00:00Z",
  "method": "observed",
  "institution": {
    "id": "example-state-uni",
    "kind": "organization"
  },
  "program": "Bachelor of Science in Civil Engineering",
  "level": "bachelor",
  "event": "graduated",
  "occurredOn": "2026-05-15"
}
```
