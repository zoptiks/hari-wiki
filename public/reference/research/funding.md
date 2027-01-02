# research/funding

> A grant, sponsor or conflict-of-interest disclosure. Dollar amounts are omitted.

Its address in a file is `https://w3id.org/hari/research/funding/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/research/funding/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `funder` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The granting agency, foundation or sponsor. |
| `title` | text, up to 300 | no |  | The grant or program name. |
| `grant` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The grant or award number. |
| `disclosure` | word | no | `none`, `financial`, `advisory`, `employment`, `patent`, `other` | Any declared conflict of interest. |
| `details` | text, up to 2000 | no |  | Role of the funder or conflict details. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the study](https://hari.wiki/examples/research.hari) ([open in browser](https://hari.wiki/open/?file=research)).

```json
{
  "nonce": "8c5a30667d7e5f9fefe020af8220587d",
  "recordedAt": "2025-01-22T10:00:00Z",
  "method": "observed",
  "funder": {
    "id": "example-national-science",
    "kind": "organization"
  },
  "title": "Sustainable Infrastructure Materials Initiative",
  "grant": {
    "scheme": "grant",
    "value": "NSF-2025-77412"
  },
  "disclosure": "none",
  "details": "No commercial conflicts of interest declared."
}
```
