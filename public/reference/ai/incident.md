# ai/incident

> A safety failure, prompt-injection exploit, data leak or real-world harm event.

Its address in a file is `https://w3id.org/hari/ai/incident/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/ai/incident/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `safety_failure`, `security_exploit`, `privacy_leak`, `bias_harm`, `hallucination_harm`, `misuse`, `outage`, `other` | What sort of incident it was. |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `severity` | word | no | `low`, `moderate`, `high`, `critical` | How serious it was. |
| `details` | text, up to 4000 | no |  | Impact, root cause and mitigation applied. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the AI model](https://hari.wiki/examples/ai.hari) ([open in browser](https://hari.wiki/open/?file=ai)).

```json
{
  "nonce": "9679f377dea47d01a61f8c7e8a596214",
  "recordedAt": "2026-06-14T09:00:00Z",
  "method": "observed",
  "category": "security_exploit",
  "title": "Indirect prompt injection via malformed markdown table",
  "severity": "moderate",
  "details": "Mitigated in v1.1 tokenizer patch; no customer data exfiltrated.",
  "occurredOn": "2026-06-12"
}
```
