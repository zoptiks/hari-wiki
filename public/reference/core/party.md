# core/party

> Says who an id stands for, apart from everything else.

Its address in a file is `https://w3id.org/hari/core/party/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/core/party/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The id used in other statements. |
| `name` | text, up to 300 | yes |  | The real name. This is the one field meant for it, so it can be left out of a copy. |
| `capacity` | text, up to 200 | no |  | What they are here as, such as attending vet. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the case](https://hari.wiki/examples/case.hari) ([open in browser](https://hari.wiki/open/?file=case)).

```json
{
  "nonce": "507c717db9215f627152c2da74dcde8c",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "party": {
    "id": "party-1",
    "kind": "person"
  },
  "name": "Pat Example"
}
```
