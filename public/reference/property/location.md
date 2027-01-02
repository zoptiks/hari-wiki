# property/location

> Where it is. Kept apart, so a copy can leave it out.

Its address in a file is `https://w3id.org/hari/property/location/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/property/location/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `street` | text, up to 300 | no |  | House number and street. |
| `unit` | text, up to 100 | no |  | Apartment or unit number. |
| `city` | text, up to 200 | yes |  | The town or city. |
| `region` | text, up to 200 | no |  | The state, province or county. |
| `postalCode` | text, up to 20 | no |  | The postal or ZIP code. |
| `country` | text | yes | `^[A-Z]{2}$` | The country, as two capital letters such as US. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the house](https://hari.wiki/examples/house.hari) ([open in browser](https://hari.wiki/open/?file=house)).

```json
{
  "nonce": "ce70b3abfc4ff67462921875efe35680",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "street": "100 Example Street",
  "city": "Springfield",
  "country": "US"
}
```
