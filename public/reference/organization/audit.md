# organization/audit

> An independent financial, security (SOC 2 / ISO 27001), privacy or impact audit.

Its address in a file is `https://w3id.org/hari/organization/audit/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/organization/audit/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `financial`, `security`, `privacy`, `quality`, `impact`, `regulatory`, `other` | What sort of audit it was. |
| `standard` | text, up to 200 | no |  | Audit standard, such as SOC 2 Type II, ISO/IEC 27001 or GAAP. |
| `auditor` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The independent auditing firm or assessor. |
| `opinion` | word | yes | `unqualified`, `qualified`, `adverse`, `disclaimer`, `certified`, `non_conformant` | The auditor's opinion or result. |
| `period` | text, up to 100 | no |  | Period covered, such as FY2026. |
| `validUntil` | day, month or year | no |  | When the attestation or certificate expires. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Audit report or certificate number. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the cooperative](https://hari.wiki/examples/organization.hari) ([open in browser](https://hari.wiki/open/?file=organization)).

```json
{
  "nonce": "6a319fa3868deaaf2195faaa1f1a6ed5",
  "recordedAt": "2026-02-01T14:00:00Z",
  "method": "observed",
  "category": "security",
  "standard": "SOC 2 Type II",
  "auditor": {
    "id": "example-soc2-auditor",
    "kind": "organization"
  },
  "opinion": "unqualified",
  "attachments": [
    {
      "name": "soc2-type2-2025.txt",
      "mediaType": "text/plain",
      "sha256": "0800833f73a2f3c9a684817e70a065fd675b1c79ad12f1c5f92b5c551fa664e8"
    }
  ],
  "occurredOn": "2026-01-30"
}
```
