# environment/issuance

> Carbon or biodiversity credits formally issued by a registry.

Its address in a file is `https://w3id.org/hari/environment/issuance/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/environment/issuance/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `registry` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The carbon or environmental registry. |
| `standard` | text, up to 200 | yes |  | Program or methodology standard. |
| `vintageYear` | whole number | no | 0 or more | Vintage year of the credited reductions or removals. |
| `quantity` | number | yes | 0 or more | Number of credits or units issued. |
| `unit` | text, up to 40 | yes |  | Unit, such as tCO2e or biodiversity_unit. |
| `serialRange` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Registry batch or serial range. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the forest project](https://hari.wiki/examples/environment.hari) ([open in browser](https://hari.wiki/open/?file=environment)).

```json
{
  "nonce": "f42aad46e20d87b886e3051f937ebedb",
  "recordedAt": "2025-12-15T12:00:00Z",
  "method": "observed",
  "standard": "Verra VCS",
  "registry": {
    "id": "example-carbon-registry",
    "kind": "organization"
  },
  "quantity": 12400,
  "unit": "tCO2e",
  "occurredOn": "2025-12-15"
}
```
