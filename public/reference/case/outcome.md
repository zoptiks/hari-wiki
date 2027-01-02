# case/outcome

> How the case, or a part of it, ended.

Its address in a file is `https://w3id.org/hari/case/outcome/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/case/outcome/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `judgment`, `settled`, `dismissed`, `withdrawn`, `transferred`, `other` | How it ended. |
| `title` | text, up to 500 | yes |  | The result, in a few words. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the civil suit](https://hari.wiki/examples/suit.hari) ([open in browser](https://hari.wiki/open/?file=suit)).

```json
{
  "nonce": "08b2f106e9ddbbc507114d9164fd9da9",
  "recordedAt": "2026-05-22T15:00:00Z",
  "method": "observed",
  "category": "settled",
  "title": "Stipulated dismissal with prejudice",
  "attachments": [
    {
      "name": "final-judgment.txt",
      "mediaType": "text/plain",
      "sha256": "8119a8b358b6d9f16b9d1043ae2a0a4b9ca4c41e32304f8e9c26a460f5fdf00e"
    }
  ],
  "occurredOn": "2026-05-22"
}
```
