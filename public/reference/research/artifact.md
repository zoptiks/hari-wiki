# research/artifact

> A dataset, codebase, instrument configuration, protocol or specimen tied to the study.

Its address in a file is `https://w3id.org/hari/research/artifact/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/research/artifact/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `dataset`, `code`, `protocol`, `model`, `specimen`, `materials`, `notebook`, `other` | What sort of artifact it is. |
| `title` | text, up to 300 | yes |  | What the artifact is, in a few words. |
| `version` | text, up to 80 | no |  | Version label or commit tag. |
| `license` | text, up to 100 | no |  | SPDX license identifier or access condition, such as CC-BY-4.0 or Apache-2.0. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A DOI, Zenodo record, accession number or repository id. |
| `summary` | text, up to 4000 | no |  | What it contains and how it was produced. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the study](https://hari.wiki/examples/research.hari) ([open in browser](https://hari.wiki/open/?file=research)).

```json
{
  "nonce": "4eb91b96ee1f29a9519d3bcde4152b1a",
  "recordedAt": "2025-08-10T14:00:00Z",
  "method": "observed",
  "category": "dataset",
  "title": "Freeze-thaw tensile test measurements (CSV)",
  "license": "CC-BY-4.0",
  "attachments": [
    {
      "name": "tensile-results.csv",
      "mediaType": "text/csv",
      "sha256": "9af506c8445c253c86899a11e23c56f852cae8d5d20e4b2718674eed70d385f7"
    }
  ]
}
```
