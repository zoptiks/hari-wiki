# media/custody

> Handover or archival ingest of original unedited media files.

Its address in a file is `https://w3id.org/hari/media/custody/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/media/custody/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `ingested`, `transferred`, `archived`, `published`, `embargoed`, `released` | What happened to the media asset. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who handed it over. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who received it. |
| `location` | text, up to 200 | no |  | Newsroom, bureau or archive location. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the news capture](https://hari.wiki/examples/media.hari) ([open in browser](https://hari.wiki/open/?file=media)).

```json
{
  "nonce": "6b7eec36e3ceca453e0469284924c352",
  "recordedAt": "2026-04-02T14:00:00Z",
  "method": "observed",
  "event": "archived",
  "from": {
    "id": "example-photojourno",
    "kind": "person"
  },
  "to": {
    "id": "example-newsroom",
    "kind": "organization"
  },
  "location": "Coastal Chronicle WORM Archive",
  "occurredOn": "2026-04-02"
}
```
