# animal/custody

> The animal came to, or went from, whoever looks after it.

Its address in a file is `https://w3id.org/hari/animal/custody/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/animal/custody/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `acquired`, `transferred`, `loaned`, `returned`, `released` | What sort of handover it was. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who had the animal before. Left out when that isn't known. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who has the animal now. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the Border Collie](https://hari.wiki/examples/dog.hari) ([open in browser](https://hari.wiki/open/?file=dog)).

```json
{
  "nonce": "348f24f73666adae654690907051619f",
  "recordedAt": "2020-06-21T12:00:00Z",
  "method": "observed",
  "event": "transferred",
  "from": {
    "id": "example-kennel",
    "kind": "organization"
  },
  "to": {
    "id": "example-handler",
    "kind": "person"
  },
  "occurredOn": "2020-06-20"
}
```
