# animal/reproduction

> Mating, pregnancy, birth and birth control.

Its address in a file is `https://w3id.org/hari/animal/reproduction/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/animal/reproduction/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `mating`, `pregnancy`, `birth`, `egg_laid`, `hatch`, `contraception`, `sterilization` | What happened. |
| `offspring` | whole number | no | 0 or more | How many young or eggs there were. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the Border Collie](https://hari.wiki/examples/dog.hari) ([open in browser](https://hari.wiki/open/?file=dog)).

```json
{
  "nonce": "82eed641399394da37f267c39ca558a3",
  "recordedAt": "2023-02-19T08:30:00Z",
  "method": "observed",
  "event": "birth",
  "offspring": 5,
  "occurredOn": "2023-02-18"
}
```
