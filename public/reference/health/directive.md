# health/directive

> An advance healthcare directive, resuscitation preference or healthcare proxy.

Its address in a file is `https://w3id.org/hari/health/directive/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/health/directive/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `living_will`, `healthcare_proxy`, `resuscitation`, `organ_donation`, `other` | What sort of directive it is. |
| `status` | word | yes | `active`, `superseded`, `revoked` | Whether the directive currently applies. |
| `proxy` | [party](https://hari.wiki/reference/shared/#party) | no |  | Designated decision-maker, by id. Their name goes in core/party. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check an official directive registry. |
| `summary` | text, up to 2000 | no |  | Core instructions. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the patient summary](https://hari.wiki/examples/health.hari) ([open in browser](https://hari.wiki/open/?file=health)).

```json
{
  "nonce": "f66597572bb30ba00cd3c14924ed25be",
  "recordedAt": "2025-05-02T10:00:00Z",
  "method": "observed",
  "category": "healthcare_proxy",
  "status": "active",
  "proxy": {
    "id": "example-proxy-party",
    "kind": "person"
  },
  "statusCheck": "https://directives.example.org/status/DIR-8841",
  "summary": "Durable power of attorney for healthcare registered on file.",
  "occurredOn": "2025-05-01"
}
```
