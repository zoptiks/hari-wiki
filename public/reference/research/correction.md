# research/correction

> An erratum, addendum, expression of concern or publisher retraction notice.

Its address in a file is `https://w3id.org/hari/research/correction/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/research/correction/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `erratum`, `corrigendum`, `addendum`, `expression_of_concern`, `editorial_retraction` | What sort of notice it is. |
| `title` | text, up to 300 | yes |  | What changed or is under review, in a few words. |
| `target` | SHA-256 fingerprint | no |  | The digest of the publication or artifact statement it applies to, if any. |
| `issuer` | [party](https://hari.wiki/reference/shared/#party) | no |  | The publisher, editor or institution issuing the notice. |
| `details` | text, up to 4000 | no |  | What was corrected or questioned. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the study](https://hari.wiki/examples/research.hari) ([open in browser](https://hari.wiki/open/?file=research)).

```json
{
  "nonce": "81ee2419f480b527aba514d025b2a2b3",
  "recordedAt": "2026-05-02T11:00:00Z",
  "method": "observed",
  "category": "erratum",
  "title": "Table 2 curing humidity unit typo corrected",
  "target": "0ff07614231321a2112d5fd477e331bcfc97885a90f96fd13566950e7d88eb70",
  "issuer": {
    "id": "example-journal",
    "kind": "organization"
  },
  "details": "Corrected label from 'RH' to '% RH'; numerical values unchanged.",
  "occurredOn": "2026-05-02"
}
```
