# health/procedure

> A surgery, diagnostic procedure, therapy or clinical intervention.

Its address in a file is `https://w3id.org/hari/health/procedure/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/health/procedure/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `surgery`, `diagnostic`, `imaging`, `therapy`, `dental`, `preventive`, `other` | What sort of procedure it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `status` | word | yes | `planned`, `in_progress`, `completed`, `stopped`, `not_done` | Where the procedure stands. |
| `bodySite` | text, up to 200 | no |  | Anatomical site, if relevant. |
| `outcome` | text, up to 1000 | no |  | Result or follow-up findings. |
| `facility` | [party](https://hari.wiki/reference/shared/#party) | no |  | The hospital or clinic, by id. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the patient summary](https://hari.wiki/examples/health.hari) ([open in browser](https://hari.wiki/open/?file=health)).

```json
{
  "nonce": "eea2489216ba75f2f5d0487770823027",
  "recordedAt": "2025-09-12T15:00:00Z",
  "method": "observed",
  "category": "diagnostic",
  "title": "12-lead resting electrocardiogram",
  "status": "completed",
  "bodySite": "Cardiac",
  "outcome": "Normal sinus rhythm, rate 68 bpm",
  "facility": {
    "id": "example-clinic",
    "kind": "organization"
  },
  "occurredOn": "2025-09-12"
}
```
