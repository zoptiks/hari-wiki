# animal/care

> How it is looked after day to day.

Its address in a file is `https://w3id.org/hari/animal/care/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/animal/care/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `diet`, `housing`, `enrichment`, `training`, `other` | What part of its care this is about. |
| `title` | text, up to 300 | yes |  | What was done or changed, in a few words. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the Border Collie](https://hari.wiki/examples/dog.hari) ([open in browser](https://hari.wiki/open/?file=dog)).

```json
{
  "nonce": "df5cd28368cd512dba8f7c6e9863f5c7",
  "recordedAt": "2021-03-15T09:00:00Z",
  "method": "observed",
  "category": "training",
  "title": "Herding instinct and recall foundation",
  "occurredOn": "2021-03-14"
}
```
