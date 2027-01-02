# environment/site

> What and where the environmental project or protected site is. It states at least one of these.

Its address in a file is `https://w3id.org/hari/environment/site/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/environment/site/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `forest`, `wetland`, `soil`, `ocean`, `direct_air_capture`, `renewable_energy`, `remediation`, `watershed`, `habitat`, `other` | What sort of ecological project or site it is. |
| `title` | text, up to 300 | no |  | The name of the project or site. |
| `country` | text | no | `^[A-Z]{2}$` | Country, as two capital letters such as BR. |
| `region` | text, up to 200 | no |  | State, basin, biome or administrative region. |
| `areaHectares` | number | no | 0 or more | Protected or project area in hectares. |
| `summary` | text, up to 4000 | no |  | Ecosystem, boundaries and stewardship objectives. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the forest project](https://hari.wiki/examples/environment.hari) ([open in browser](https://hari.wiki/open/?file=environment)).

```json
{
  "nonce": "18e8e32029e9dc617f892b809f9004e0",
  "recordedAt": "2024-03-01T09:05:00Z",
  "method": "observed",
  "category": "forest",
  "title": "Upper Cascade Watershed Native Conifer Restoration",
  "region": "WA, US",
  "codes": [
    {
      "scheme": "iso3166-2",
      "value": "US-WA"
    }
  ]
}
```
