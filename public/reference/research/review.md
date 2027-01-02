# research/review

> A signed peer review, statistical audit or methodological evaluation.

Its address in a file is `https://w3id.org/hari/research/review/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/research/review/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `peer_review`, `statistical_audit`, `code_audit`, `ethics_audit`, `editorial`, `other` | What sort of review it was. |
| `recommendation` | word | yes | `accept`, `minor_revision`, `major_revision`, `reject`, `comment`, `verified` | The reviewer's overall recommendation. |
| `target` | SHA-256 fingerprint | no |  | The digest of the specific publication or artifact statement reviewed, if any. |
| `summary` | text, up to 4000 | yes |  | Key findings, strengths and concerns. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the study](https://hari.wiki/examples/research.hari) ([open in browser](https://hari.wiki/open/?file=research)).

```json
{
  "nonce": "5a55be6c3d8f9d92dfce0a91ac891644",
  "recordedAt": "2025-10-13T09:00:00Z",
  "method": "observed",
  "category": "peer_review",
  "recommendation": "accept",
  "target": "0ff07614231321a2112d5fd477e331bcfc97885a90f96fd13566950e7d88eb70",
  "summary": "Independent double-blind review verified statistical power and raw CSV reproducibility.",
  "occurredOn": "2025-10-12"
}
```
