# research/contributor

> Someone who authored, designed, analyzed or supported the work, using CRediT-style roles.

Its address in a file is `https://w3id.org/hari/research/contributor/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/research/contributor/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The contributor, by id. Their name goes in a core/party statement. |
| `role` | word | yes | `conceptualization`, `methodology`, `software`, `validation`, `formal_analysis`, `investigation`, `data_curation`, `writing_original`, `writing_review`, `supervision`, `funding_acquisition`, `principal_investigator`, `other` | What they contributed. |
| `event` | word | yes | `added`, `removed` | Whether they were added or removed. |
| `affiliation` | [party](https://hari.wiki/reference/shared/#party) | no |  | Their institution at the time of the work. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the study](https://hari.wiki/examples/research.hari) ([open in browser](https://hari.wiki/open/?file=research)).

```json
{
  "nonce": "f05ed5224722fa3b7bc3f72c2fa978df",
  "recordedAt": "2025-01-22T10:05:00Z",
  "method": "observed",
  "party": {
    "id": "example-pi-1",
    "kind": "person"
  },
  "role": "methodology",
  "event": "added",
  "affiliation": {
    "id": "example-research-uni",
    "kind": "organization"
  }
}
```
