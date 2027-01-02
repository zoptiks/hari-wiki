# environment/audit

> An independent monitoring, reporting and verification (MRV) or field audit.

Its address in a file is `https://w3id.org/hari/environment/audit/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/environment/audit/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `validation`, `verification`, `remote_sensing`, `soil_sampling`, `biodiversity`, `remediation`, `other` | What sort of audit it was. |
| `standard` | text, up to 200 | no |  | Audit standard followed, such as ISO 14064-3. |
| `body` | [party](https://hari.wiki/reference/shared/#party) | no |  | The accredited verification body. |
| `verdict` | word | yes | `verified`, `qualified`, `adverse`, `inconclusive` | The auditor's conclusion. |
| `validUntil` | day, month or year | no |  | When the verification period ends. |
| `result` | text, up to 2000 | yes |  | Findings, buffer deductions or non-conformities. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the forest project](https://hari.wiki/examples/environment.hari) ([open in browser](https://hari.wiki/open/?file=environment)).

```json
{
  "nonce": "3529a50ec765889ca5bb80b290477d5f",
  "recordedAt": "2025-12-05T15:00:00Z",
  "method": "observed",
  "category": "verification",
  "body": {
    "id": "example-mrv-auditor",
    "kind": "organization"
  },
  "verdict": "verified",
  "result": "Reasonable assurance verified 12,400 tCO2e net removals for vintage 2025.",
  "attachments": [
    {
      "name": "iso14064-mrv-2025.txt",
      "mediaType": "text/plain",
      "sha256": "20c3d07fcb6bfcad20c848d20098e21bab279d173a3f2dcedfe828a7943f518d"
    }
  ],
  "occurredOn": "2025-12-01"
}
```
