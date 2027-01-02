# supply/origin

> Where the batch or material was grown, harvested, mined or manufactured.

Its address in a file is `https://w3id.org/hari/supply/origin/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/supply/origin/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `producer` | [party](https://hari.wiki/reference/shared/#party) | no |  | The farm, mine, factory or producer, by id. |
| `country` | text | yes | `^[A-Z]{2}$` | Country of origin, as two capital letters such as CO. |
| `region` | text, up to 200 | no |  | State, appellation, mine or growing region. |
| `harvestedOn` | day, month or year | no |  | When it was harvested, extracted or produced. |
| `details` | text, up to 2000 | no |  | Variety, cultivar, seam or production method. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the coffee lot](https://hari.wiki/examples/supply.hari) ([open in browser](https://hari.wiki/open/?file=supply)).

```json
{
  "nonce": "f0385949a413ec9982079191d0b4ef72",
  "recordedAt": "2026-01-20T08:05:00Z",
  "method": "observed",
  "country": "CO",
  "region": "Huila, Pitalito",
  "details": "High-altitude smallholder washed Arabica harvest (1,850 m).",
  "occurredOn": "2026-01-10"
}
```
