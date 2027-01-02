# ai/training

> A pre-training, fine-tuning, alignment or post-training stage.

Its address in a file is `https://w3id.org/hari/ai/training/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/ai/training/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `stage` | word | yes | `pretraining`, `continued_pretraining`, `fine_tuning`, `rlhf`, `dpo`, `safety_tuning`, `pruning`, `quantization`, `other` | What training stage it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `computeSummary` | text, up to 500 | no |  | Hardware, training duration or estimated FLOPs/energy. |
| `summary` | text, up to 4000 | no |  | Objectives, hyperparameters or guardrails applied. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the AI model](https://hari.wiki/examples/ai.hari) ([open in browser](https://hari.wiki/open/?file=ai)).

```json
{
  "nonce": "6684598d4ca6dff04497065eb06f5f24",
  "recordedAt": "2026-02-01T10:15:00Z",
  "method": "observed",
  "stage": "dpo",
  "title": "Direct Preference Optimization safety & helpfulness alignment",
  "computeSummary": "128x H100 GPUs for 18 hours",
  "summary": "Trained on 140k curated human preference pairs with synthetic refusal hardening.",
  "occurredOn": "2026-01-25"
}
```
