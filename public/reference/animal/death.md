# animal/death

> The animal died.

Its address in a file is `https://w3id.org/hari/animal/death/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/animal/death/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `cause` | text, up to 1000 | no |  | What it died of, if known. |
| `manner` | word | no | `natural`, `euthanasia`, `accident`, `slaughter`, `unknown` | How it came about. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the Border Collie](https://hari.wiki/examples/dog.hari) ([open in browser](https://hari.wiki/open/?file=dog)).

```json
{
  "nonce": "150a29a555669583b9cbe5ec8d229c45",
  "recordedAt": "2026-11-13T15:00:00Z",
  "method": "observed",
  "manner": "natural",
  "cause": "Age-related cardiac arrest",
  "occurredOn": "2026-11-12"
}
```
