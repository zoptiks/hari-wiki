# ai/lineage

> Links a model to its base model, training datasets or parent research records.

Its address in a file is `https://w3id.org/hari/ai/lineage/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/ai/lineage/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `relation` | word | yes | `trained_on`, `fine_tuned_from`, `distilled_from`, `merged_from`, `quantized_from`, `evaluated_on`, `other` | How this AI record relates to the source. |
| `sourceRecord` | record id | no |  | The .hari record id of the base model, dataset or research study. |
| `sourceIdentifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | An external id such as a Hugging Face repo, DOI or dataset hash. |
| `details` | text, up to 2000 | no |  | Data filtering, split, weighting or adaptation notes. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the AI model](https://hari.wiki/examples/ai.hari) ([open in browser](https://hari.wiki/open/?file=ai)).

```json
{
  "nonce": "a6ce586bc9161bd095d7aef776e7735b",
  "recordedAt": "2026-02-01T10:10:00Z",
  "method": "observed",
  "relation": "fine_tuned_from",
  "sourceIdentifier": {
    "scheme": "hf-repo",
    "value": "example-ai/Horizon-8B-Base@v1.0"
  },
  "details": "Supervised fine-tuning and preference optimization on base checkpoint."
}
```
