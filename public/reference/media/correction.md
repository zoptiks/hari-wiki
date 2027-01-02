# media/correction

> An editorial correction, clarification, editor's note or retraction.

Its address in a file is `https://w3id.org/hari/media/correction/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/media/correction/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `correction`, `clarification`, `editors_note`, `retraction`, `update` | What sort of editorial notice it is. |
| `title` | text, up to 300 | yes |  | What changed, in a few words. |
| `target` | SHA-256 fingerprint | no |  | The digest of the statement being corrected, if any. |
| `details` | text, up to 4000 | no |  | What was wrong and what was corrected. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the news capture](https://hari.wiki/examples/media.hari) ([open in browser](https://hari.wiki/open/?file=media)).

```json
{
  "nonce": "dc09224a8237de12353e3f135a783d4b",
  "recordedAt": "2026-04-03T09:00:00Z",
  "method": "observed",
  "category": "clarification",
  "title": "Clarified tide-gauge datum reference",
  "target": "c2200ee1ded912327bf1084f9f7bc86ec6a7482e2358d5807bf1e0bd3f533a04",
  "details": "Specified that the 4.1 m reading is measured above Mean Lower Low Water (MLLW).",
  "occurredOn": "2026-04-03"
}
```
