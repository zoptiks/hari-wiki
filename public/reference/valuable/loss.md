# valuable/loss

> The piece was lost, stolen, recovered or destroyed.

Its address in a file is `https://w3id.org/hari/valuable/loss/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/valuable/loss/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `lost`, `stolen`, `recovered`, `destroyed` | What happened to the piece. |
| `location` | text, up to 300 | no |  | The city or region where it happened. No street addresses. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The police, customs or stolen-art registry report number. |
| `details` | text, up to 2000 | no |  | What happened, without naming people. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live revocation, lien or loss status. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the sapphire ring](https://hari.wiki/examples/ring.hari) ([open in browser](https://hari.wiki/open/?file=ring)).

```json
{
  "nonce": "b48e15ad2f2200b032aeff8b9f72e337",
  "recordedAt": "2026-02-16T09:00:00Z",
  "method": "observed",
  "event": "recovered",
  "location": "Zurich Airport Lost Property",
  "report": {
    "scheme": "police-case",
    "value": "ZH-2026-0911"
  },
  "details": "Reported misplaced during transit and recovered sealed 48 hours later.",
  "statusCheck": "https://artloss.example.org/status/ZH-2026-0911",
  "occurredOn": "2026-02-14"
}
```
