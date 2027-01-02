# ai/disclosure

> A structured transparency answer about training data, watermarking or known risks.

Its address in a file is `https://w3id.org/hari/ai/disclosure/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/ai/disclosure/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `subject` | word | yes | `copyrighted_data`, `personal_data`, `synthetic_data`, `watermarking`, `human_oversight`, `known_bias`, `dual_use`, `other` | What the question is about. |
| `answer` | word | yes | `yes`, `no`, `unknown` | Whether it applies. Unknown is an honest answer. |
| `details` | text, up to 4000 | no |  | Context, opt-out mechanisms or safeguards. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the AI model](https://hari.wiki/examples/ai.hari) ([open in browser](https://hari.wiki/open/?file=ai)).

```json
{
  "nonce": "e8a642fb622fcf83a925cc81ff6e18e1",
  "recordedAt": "2026-02-20T10:00:00Z",
  "method": "observed",
  "subject": "copyrighted_data",
  "answer": "yes",
  "details": "Published public training-data summary per EU AI Act Art. 53(1)(d).",
  "occurredOn": "2026-02-20"
}
```
