# case/participant

> Someone joined or left the case.

Its address in a file is `https://w3id.org/hari/case/participant/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/case/participant/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | Who it is, by id. The name goes in a core/party statement. |
| `role` | word | yes | `plaintiff`, `defendant`, `petitioner`, `respondent`, `third_party`, `attorney`, `judge`, `witness`, `expert`, `court_reporter`, `guardian`, `other` | What they are in the case. |
| `event` | word | yes | `joined`, `left` | Whether they joined or left. |
| `represents` | [party](https://hari.wiki/reference/shared/#party) | no |  | Whom an attorney or guardian acts for. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the case](https://hari.wiki/examples/case.hari) ([open in browser](https://hari.wiki/open/?file=case)).

```json
{
  "nonce": "8793950385c26752b3e9962f13f26128",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "party": {
    "id": "party-1",
    "kind": "person"
  },
  "role": "plaintiff",
  "event": "joined"
}
```
