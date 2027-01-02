# case/event

> Something that happened, for the timeline.

Its address in a file is `https://w3id.org/hari/case/event/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/case/event/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `description` | text, up to 8000 | no |  | More about it. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the civil suit](https://hari.wiki/examples/suit.hari) ([open in browser](https://hari.wiki/open/?file=suit)).

```json
{
  "nonce": "54e237c49f2d127397185f021bfb0b44",
  "recordedAt": "2026-05-18T16:15:00Z",
  "method": "observed",
  "title": "Parties executed written settlement stipulation",
  "description": "Both counsel lodged executed settlement terms following mediation.",
  "occurredOn": "2026-05-18"
}
```
