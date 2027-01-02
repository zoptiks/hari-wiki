# media/publication

> Publication or broadcast of the story or media item.

Its address in a file is `https://w3id.org/hari/media/publication/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/media/publication/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 500 | yes |  | Headline or broadcast title. |
| `outlet` | text, up to 300 | no |  | Newsroom, wire service or broadcaster. |
| `publisher` | [party](https://hari.wiki/reference/shared/#party) | no |  | The publishing organization, by id. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Wire id, archive id or DOI. |
| `url` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL of the published piece. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the news capture](https://hari.wiki/examples/media.hari) ([open in browser](https://hari.wiki/open/?file=media)).

```json
{
  "nonce": "552c9b493205c510fe943af2ee8c1481",
  "recordedAt": "2026-04-02T13:00:00Z",
  "method": "observed",
  "title": "Early Morning Surge Tests South Harbor Floodwall",
  "outlet": "The Coastal Chronicle",
  "publisher": {
    "id": "example-newsroom",
    "kind": "organization"
  },
  "occurredOn": "2026-04-02"
}
```
