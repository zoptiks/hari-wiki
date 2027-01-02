# property/description

> What the place is like. It states at least one thing.

Its address in a file is `https://w3id.org/hari/property/description/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/property/description/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `use` | word | no | `residential`, `commercial`, `mixed`, `agricultural`, `other` | What it is used for. |
| `type` | text, up to 200 | no |  | What sort of building or land it is, such as townhouse. |
| `bedrooms` | whole number | no | 0 or more | How many bedrooms. |
| `bathrooms` | number | no | 0 or more | How many bathrooms. A half bath counts as 0.5. |
| `builtOn` | day, month or year | no |  | The day, month or year it was built: only as much as is known. |
| `summary` | text, up to 4000 | no |  | A description in words. Nothing about the people who live there. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the mixed-use building](https://hari.wiki/examples/building.hari) ([open in browser](https://hari.wiki/open/?file=building)).

```json
{
  "nonce": "a6d2dd0eb26e2d080a0f84ceac9ad9e9",
  "recordedAt": "2024-02-05T14:00:00Z",
  "method": "observed",
  "use": "mixed",
  "type": "Three-story brick storefront with two upper flats",
  "bedrooms": 4,
  "bathrooms": 2.5,
  "builtOn": "1928",
  "summary": "Ground-floor retail bay plus two residential apartments"
}
```
