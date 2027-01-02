# infrastructure/maintenance

> Repairs, rehabilitation, retrofits or preventive maintenance. Costs have no place here.

Its address in a file is `https://w3id.org/hari/infrastructure/maintenance/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/infrastructure/maintenance/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `preventive`, `repair`, `rehabilitation`, `retrofit`, `replacement`, `testing`, `other` | What sort of work it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `status` | word | yes | `reported`, `started`, `finished` | How far the work has got. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who carried out the work. |
| `nextDueOn` | day, month or year | no |  | When follow-up maintenance is due. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the bridge](https://hari.wiki/examples/infrastructure.hari) ([open in browser](https://hari.wiki/open/?file=infrastructure)).

```json
{
  "nonce": "6adc76a0f97b0db6363576f8b2ba7e7f",
  "recordedAt": "2025-09-10T15:00:00Z",
  "method": "observed",
  "category": "preventive",
  "title": "Compression joint seal replacement and deck silane sealing",
  "status": "finished",
  "by": {
    "id": "example-dot",
    "kind": "organization"
  },
  "nextDueOn": "2030-08-01",
  "occurredOn": "2025-09-08"
}
```
