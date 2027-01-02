# infrastructure/commissioning

> Acceptance testing and sign-off placing the asset into service.

Its address in a file is `https://w3id.org/hari/infrastructure/commissioning/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/infrastructure/commissioning/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | What was tested or accepted. |
| `standard` | text, up to 200 | no |  | Commissioning standard or test protocol. |
| `result` | word | yes | `accepted`, `conditional`, `failed` | Outcome of acceptance testing. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who conducted or witnessed commissioning. |
| `details` | text, up to 2000 | no |  | Test conditions, punch-list items or limits. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the bridge](https://hari.wiki/examples/infrastructure.hari) ([open in browser](https://hari.wiki/open/?file=infrastructure)).

```json
{
  "nonce": "f4d805033d57c9694b1974fcbf0817c9",
  "recordedAt": "2019-10-15T14:00:00Z",
  "method": "observed",
  "title": "Initial load test and opening acceptance",
  "standard": "AASHTO LRFD",
  "result": "accepted",
  "by": {
    "id": "example-bridge-pe",
    "kind": "person"
  },
  "details": "Static deflection measurements within 3% of finite-element predictions.",
  "occurredOn": "2019-10-12"
}
```
