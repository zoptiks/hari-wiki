# infrastructure/inspection

> A periodic statutory, structural, non-destructive or safety inspection.

Its address in a file is `https://w3id.org/hari/infrastructure/inspection/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/infrastructure/inspection/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `routine`, `structural`, `ndt`, `pressure`, `safety`, `electrical`, `underwater`, `post_incident`, `other` | What sort of inspection it was. |
| `title` | text, up to 300 | yes |  | The inspection, in a few words. |
| `standard` | text, up to 200 | no |  | Inspection code or checklist followed. |
| `condition` | word | no | `good`, `satisfactory`, `fair`, `poor`, `critical`, `out_of_service` | Overall condition rating. |
| `result` | text, up to 2000 | yes |  | Defects, corrosion, wear or clearance noted. |
| `nextDueOn` | day, month or year | no |  | When the next inspection is due. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the bridge](https://hari.wiki/examples/infrastructure.hari) ([open in browser](https://hari.wiki/open/?file=infrastructure)).

```json
{
  "nonce": "601ad721835bef47df8d5badc099a2ce",
  "recordedAt": "2025-07-25T11:00:00Z",
  "method": "observed",
  "category": "routine",
  "title": "Biennial NBIS fracture-critical and deck inspection",
  "condition": "good",
  "result": "No active fatigue cracks; expansion joint seals due for routine replacement.",
  "attachments": [
    {
      "name": "nbis-inspection-2025.txt",
      "mediaType": "text/plain",
      "sha256": "343dad8fab3da815d5fa02ef5e6af38b6cb88bcdcdab6de8092f4d369cd64d8a"
    }
  ],
  "occurredOn": "2025-07-22"
}
```
