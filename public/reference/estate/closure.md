# estate/closure

> Final settlement, discharge of fiduciaries and closure of the estate or trust.

Its address in a file is `https://w3id.org/hari/estate/closure/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/estate/closure/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `outcome` | word | yes | `settled`, `distributed`, `terminated`, `transferred`, `other` | How the estate or trust closed. |
| `closedOn` | day, month or year | no |  | Date of final closure or discharge. |
| `details` | text, up to 2000 | no |  | Final accounting approval or archival notes. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the estate](https://hari.wiki/examples/estate.hari) ([open in browser](https://hari.wiki/open/?file=estate)).

```json
{
  "nonce": "5c23662d8411cf210bf389afb42c9a1f",
  "recordedAt": "2026-10-16T15:00:00Z",
  "method": "observed",
  "outcome": "distributed",
  "closedOn": "2026-10-15",
  "details": "Final accounting approved and estate administration closed."
}
```
