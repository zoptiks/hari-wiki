# organization/filing

> An annual report, tax-exempt return, charity registration or regulatory notice.

Its address in a file is `https://w3id.org/hari/organization/filing/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/organization/filing/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `annual_report`, `tax_exempt`, `registration`, `good_standing`, `regulatory_notice`, `other` | What sort of filing it is. |
| `title` | text, up to 300 | yes |  | Filing name. |
| `authority` | [party](https://hari.wiki/reference/shared/#party) | no |  | The registry or regulator filed with. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Filing or confirmation number. |
| `status` | word | yes | `submitted`, `accepted`, `good_standing`, `delinquent`, `revoked` | Status of the filing. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live entity standing. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the cooperative](https://hari.wiki/examples/organization.hari) ([open in browser](https://hari.wiki/open/?file=organization)).

```json
{
  "nonce": "6b211c0458880ed2dd3be3dc2fe934be",
  "recordedAt": "2026-01-13T11:00:00Z",
  "method": "observed",
  "category": "good_standing",
  "title": "2026 Annual Cooperative Report",
  "authority": {
    "id": "example-state-sos",
    "kind": "organization"
  },
  "identifier": {
    "scheme": "us-or-sos",
    "value": "COOP-2023-90124"
  },
  "status": "good_standing",
  "statusCheck": "https://sos.example.gov/entities/COOP-2023-90124",
  "occurredOn": "2026-01-12"
}
```
