# ai/model_card

> What the model or AI system is: architecture, modalities and license. It states at least one of these.

Its address in a file is `https://w3id.org/hari/ai/model_card/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/ai/model_card/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `foundation_model`, `fine_tune`, `classifier`, `generative`, `agent`, `dataset`, `other` | What sort of AI artifact it is. |
| `name` | text, up to 300 | no |  | The model or system name. |
| `version` | text, up to 100 | no |  | Version or checkpoint label. |
| `developer` | [party](https://hari.wiki/reference/shared/#party) | no |  | The organization or team that trained or built it. |
| `architecture` | text, up to 200 | no |  | Model family or architecture, such as transformer decoder. |
| `modality` | text, up to 200 | no |  | Input and output modalities, such as text, image or audio. |
| `license` | text, up to 150 | no |  | SPDX or model license name, such as Apache-2.0 or OpenRAIL. |
| `weightsSha256` | SHA-256 fingerprint | no |  | SHA-256 digest of the published weights archive or manifest, if applicable. |
| `summary` | text, up to 4000 | no |  | Intended use, scope and known limitations. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the AI model](https://hari.wiki/examples/ai.hari) ([open in browser](https://hari.wiki/open/?file=ai)).

```json
{
  "nonce": "ab09af5bd90ca7f226804b66e03f548a",
  "recordedAt": "2026-02-01T10:05:00Z",
  "method": "observed",
  "category": "foundation_model",
  "name": "Horizon-8B-Instruct",
  "developer": {
    "id": "example-ai-dev",
    "kind": "organization"
  },
  "summary": "8-billion parameter open-weights instruction model for enterprise document analysis."
}
```
