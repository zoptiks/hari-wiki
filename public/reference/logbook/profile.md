# logbook/profile

> What profession, craft class or trade this logbook covers. It states at least one of these.

Its address in a file is `https://w3id.org/hari/logbook/profile/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/logbook/profile/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `profession` | text, up to 200 | no |  | The profession, such as Commercial Pilot, Master Mariner or Tower Crane Operator. |
| `category` | word | no | `aviation`, `maritime`, `diving`, `heavy_equipment`, `industrial`, `clinical`, `trade`, `other` | The operational domain. |
| `summary` | text, up to 2000 | no |  | Ratings, craft classes or scope of this logbook. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the pilot logbook](https://hari.wiki/examples/logbook.hari) ([open in browser](https://hari.wiki/open/?file=logbook)).

```json
{
  "nonce": "0be84ef1c40947c03bd46a830b1d8f65",
  "recordedAt": "2025-06-01T08:10:00Z",
  "method": "observed",
  "category": "aviation",
  "profession": "Commercial Multi-Engine Instrument Pilot",
  "summary": "Part 91/135 turbine and piston logbook."
}
```
