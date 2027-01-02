# property/inspection

> Someone looked it over and wrote down what they found.

Its address in a file is `https://w3id.org/hari/property/inspection/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/property/inspection/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `general`, `structural`, `roof`, `electrical`, `plumbing`, `pest`, `septic`, `environmental`, `energy`, `safety`, `other` | What was inspected. |
| `title` | text, up to 300 | yes |  | The inspection, in a few words. |
| `standard` | text, up to 200 | no |  | The standard or checklist followed. |
| `result` | text, up to 2000 | yes |  | What the inspector found. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the house](https://hari.wiki/examples/house.hari) ([open in browser](https://hari.wiki/open/?file=house)).

```json
{
  "nonce": "5f47cceee1723f2c53287a2d3a23a75e",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "attachments": [
    {
      "sha256": "d3dd5860fbf97fe801507c3ed467b87139ba74989af55152edebbc2ca93d2c59",
      "mediaType": "text/plain",
      "name": "inspection.txt"
    }
  ],
  "category": "general",
  "title": "Pre-sale inspection",
  "result": "Water marks in the cellar"
}
```
