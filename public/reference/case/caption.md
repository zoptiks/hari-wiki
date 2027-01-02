# case/caption

> What the case is called, and where it is heard. Its docket number is a core/identifier.

Its address in a file is `https://w3id.org/hari/case/caption/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/case/caption/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 500 | yes |  | The name of the case. |
| `type` | word | no | `litigation`, `transactional`, `regulatory`, `appellate`, `mediation`, `arbitration`, `other` | What sort of matter it is. |
| `court` | text, up to 300 | no |  | The court or body hearing it. |
| `jurisdiction` | text, up to 200 | no |  | The state, country or area whose law applies. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the case](https://hari.wiki/examples/case.hari) ([open in browser](https://hari.wiki/open/?file=case)).

```json
{
  "nonce": "7aae9cbff0b3b6a6ef8ff9cec518fd2d",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "title": "Example v. Sample",
  "type": "litigation",
  "court": "Example County Court"
}
```
