# infrastructure/load_rating

> A stamped engineering rating of maximum safe load, pressure, speed or occupancy.

Its address in a file is `https://w3id.org/hari/infrastructure/load_rating/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/infrastructure/load_rating/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `rating` | text, up to 300 | yes |  | The rated limit, such as 40 t gross vehicle weight or 10 bar MAWP. |
| `standard` | text, up to 200 | no |  | Calculation standard used. |
| `status` | word | yes | `unrestricted`, `posted_limit`, `restricted`, `closed` | Operational status under this rating. |
| `validUntil` | day, month or year | no |  | When the rating must be re-evaluated. |
| `details` | text, up to 2000 | no |  | Assumptions, governing members or restrictions. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the bridge](https://hari.wiki/examples/infrastructure.hari) ([open in browser](https://hari.wiki/open/?file=infrastructure)).

```json
{
  "nonce": "b1b08fa8b6dc52d5ba21e37f986700c5",
  "recordedAt": "2019-10-16T10:00:00Z",
  "method": "observed",
  "rating": "HL-93 RF 1.42",
  "status": "unrestricted",
  "details": "Stamped LRFR inventory and operating load rating.",
  "occurredOn": "2019-10-15"
}
```
