# ai/evaluation

> An automated benchmark, capability test, bias audit or red-team assessment.

Its address in a file is `https://w3id.org/hari/ai/evaluation/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/ai/evaluation/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `capability`, `safety`, `red_team`, `bias`, `privacy`, `robustness`, `cybersecurity`, `other` | What sort of evaluation it was. |
| `benchmark` | text, up to 300 | yes |  | The benchmark suite or evaluation protocol. |
| `standard` | text, up to 200 | no |  | Evaluation methodology or framework, such as NIST AI RMF. |
| `outcome` | word | yes | `pass`, `fail`, `scored`, `conditional`, `findings_noted` | Overall evaluation outcome. |
| `result` | text, up to 2000 | yes |  | Scores, pass rates or vulnerabilities discovered. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The evaluation report number or URI. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the AI model](https://hari.wiki/examples/ai.hari) ([open in browser](https://hari.wiki/open/?file=ai)).

```json
{
  "nonce": "aab62359c53511a39234fc4aec765078",
  "recordedAt": "2026-02-16T14:00:00Z",
  "method": "observed",
  "category": "red_team",
  "benchmark": "HarmBench + OWASP LLM Top 10 Suite",
  "outcome": "pass",
  "result": "99.1% hazardous refusal; zero critical jailbreak bypasses.",
  "attachments": [
    {
      "name": "redteam-eval-2026.txt",
      "mediaType": "text/plain",
      "sha256": "7aa5ad7cdd559f25076b7bf9e96732fdffc26cc95e1f0a35795856d17937a1cc"
    }
  ],
  "occurredOn": "2026-02-15"
}
```
