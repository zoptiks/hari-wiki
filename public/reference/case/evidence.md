# case/evidence

> An item of evidence. This statement's fingerprint is how others point to the item.

Its address in a file is `https://w3id.org/hari/case/evidence/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/case/evidence/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `document`, `photo`, `video`, `audio`, `physical`, `digital`, `other` | What sort of item it is. |
| `title` | text, up to 255 | yes |  | What it is, in a few words. |
| `description` | text, up to 8000 | no |  | More about the item. |
| `exhibitNumber` | text, up to 50 | no |  | Its exhibit number or letter. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A serial number or other mark that tells it from similar items. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the case](https://hari.wiki/examples/case.hari) ([open in browser](https://hari.wiki/open/?file=case)).

```json
{
  "nonce": "a4afeeaac3b18d3c652986df38671343",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "attachments": [
    {
      "sha256": "27a09c61fb1a27b06b5786cfc23e60a0776322fd971ad8d1e3c50f9b6f07cee2",
      "mediaType": "text/plain",
      "name": "fence.txt"
    }
  ],
  "type": "photo",
  "title": "Broken fence",
  "exhibitNumber": "A"
}
```
