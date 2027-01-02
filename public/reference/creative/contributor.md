# creative/contributor

> An artist, composer, author, photographer, studio or producer credited on the work.

Its address in a file is `https://w3id.org/hari/creative/contributor/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/creative/contributor/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The creator or collaborator, by id. Their name goes in a core/party statement. |
| `role` | word | yes | `artist`, `author`, `composer`, `performer`, `director`, `photographer`, `designer`, `producer`, `editor`, `foundry`, `publisher`, `other` | Their creative role. |
| `event` | word | yes | `credited`, `removed` | Whether the credit was added or removed. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the photograph](https://hari.wiki/examples/creative.hari) ([open in browser](https://hari.wiki/open/?file=creative)).

```json
{
  "nonce": "4fec51649b15ecd404a7addccd72f45c",
  "recordedAt": "2024-09-01T10:10:00Z",
  "method": "observed",
  "party": {
    "id": "example-artist",
    "kind": "person"
  },
  "role": "photographer",
  "event": "credited"
}
```
