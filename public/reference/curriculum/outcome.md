# curriculum/outcome

> A skill, knowledge area or competency a graduate is expected to demonstrate.

Its address in a file is `https://w3id.org/hari/curriculum/outcome/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/curriculum/outcome/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `code` | text, up to 80 | no |  | Outcome identifier, such as ABET-SO-1 or LO-3. |
| `category` | word | no | `knowledge`, `skill`, `competency`, `disposition`, `safety`, `other` | What sort of outcome it is. |
| `title` | text, up to 300 | yes |  | The outcome, in a few words. |
| `description` | text, up to 2000 | no |  | How mastery is demonstrated. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the curriculum](https://hari.wiki/examples/curriculum.hari) ([open in browser](https://hari.wiki/open/?file=curriculum)).

```json
{
  "nonce": "dc70dea4affcf6dfceb653d6b62df2c5",
  "recordedAt": "2024-06-01T09:10:00Z",
  "method": "observed",
  "category": "skill",
  "title": "Design safe civil structures under seismic and wind load codes",
  "description": "Graduates apply ASCE 7 and AISC standards to structural systems."
}
```
