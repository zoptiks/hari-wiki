# machinery/retirement

> The machine was taken out of service, scrapped or destroyed.

Its address in a file is `https://w3id.org/hari/machinery/retirement/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/machinery/retirement/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `reason` | word | yes | `end_of_life`, `damaged`, `obsolete`, `scrapped`, `destroyed`, `lost`, `other` | Why it left service. |
| `details` | text, up to 2000 | no |  | How it was retired or disposed of. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the CNC mill](https://hari.wiki/examples/machine.hari) ([open in browser](https://hari.wiki/open/?file=machine)).

```json
{
  "nonce": "e3364e422a92dd7537746d5ecaf23b75",
  "recordedAt": "2026-12-01T16:00:00Z",
  "method": "observed",
  "reason": "obsolete",
  "details": "Decommissioned from production floor for parts salvage.",
  "occurredOn": "2026-12-01"
}
```
