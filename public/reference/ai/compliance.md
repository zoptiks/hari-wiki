# ai/compliance

> A regulatory conformity assessment or governance sign-off.

Its address in a file is `https://w3id.org/hari/ai/compliance/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/ai/compliance/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `framework` | text, up to 200 | yes |  | The law or standard, such as EU AI Act or ISO/IEC 42001. |
| `riskClass` | text, up to 100 | no |  | Risk tier or classification, such as high_risk or minimal. |
| `status` | word | yes | `assessed`, `conformant`, `conditional`, `non_conformant`, `suspended`, `withdrawn` | Compliance status. |
| `body` | [party](https://hari.wiki/reference/shared/#party) | no |  | The notified body, auditor or regulator. |
| `validUntil` | day, month or year | no |  | When the assessment expires. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live conformity status. |
| `details` | text, up to 2000 | no |  | Scope, conditions or required mitigations. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the AI model](https://hari.wiki/examples/ai.hari) ([open in browser](https://hari.wiki/open/?file=ai)).

```json
{
  "nonce": "9f8c972a9112f2488db62de44893cfca",
  "recordedAt": "2026-03-02T11:00:00Z",
  "method": "observed",
  "framework": "EU AI Act GPAI Transparency",
  "body": {
    "id": "example-ai-regulator",
    "kind": "organization"
  },
  "status": "conformant",
  "riskClass": "general_purpose",
  "statusCheck": "https://airegistry.example.eu/models/horizon-8b-v1",
  "occurredOn": "2026-03-01"
}
```
