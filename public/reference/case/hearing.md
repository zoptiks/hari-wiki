# case/hearing

> A hearing, trial, deposition or meeting.

Its address in a file is `https://w3id.org/hari/case/hearing/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/case/hearing/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `hearing`, `trial`, `deposition`, `mediation`, `conference`, `other` | What sort of session it is. |
| `title` | text, up to 300 | yes |  | What it is about, in a few words. |
| `status` | word | yes | `scheduled`, `held`, `postponed`, `cancelled` | Whether it is planned, done, moved or called off. |
| `startsAt` | date and time (UTC) | no |  | When it starts. |
| `location` | text, up to 500 | no |  | Where it is held. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the civil suit](https://hari.wiki/examples/suit.hari) ([open in browser](https://hari.wiki/open/?file=suit)).

```json
{
  "nonce": "166ec4b8742623267a8d715fd20b055a",
  "recordedAt": "2026-05-12T17:30:00Z",
  "method": "observed",
  "category": "mediation",
  "title": "Court-annexed settlement conference",
  "status": "held",
  "startsAt": "2026-05-12T14:00:00Z",
  "location": "Room 3B, Civil Courthouse"
}
```
