# curriculum/revision

> A versioned update to the curriculum, effective for a stated term or cohort.

Its address in a file is `https://w3id.org/hari/curriculum/revision/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/curriculum/revision/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `version` | text, up to 80 | yes |  | Version or catalog year, such as 2025-2026. |
| `effectiveTerm` | text, up to 100 | no |  | When the revision takes effect, such as Fall 2025. |
| `summary` | text, up to 4000 | yes |  | What changed and why. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the curriculum](https://hari.wiki/examples/curriculum.hari) ([open in browser](https://hari.wiki/open/?file=curriculum)).

```json
{
  "nonce": "feeb38ca320139628478b2486256a459",
  "recordedAt": "2025-03-02T09:00:00Z",
  "method": "observed",
  "version": "2025.1",
  "effectiveTerm": "Fall 2025",
  "summary": "Added mandatory 2-credit lifecycle carbon accounting module.",
  "occurredOn": "2025-03-01"
}
```
