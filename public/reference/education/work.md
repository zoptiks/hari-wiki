# education/work

> A thesis, dissertation, capstone, publication or portfolio piece.

Its address in a file is `https://w3id.org/hari/education/work/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/education/work/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `thesis`, `dissertation`, `capstone`, `publication`, `project`, `exhibition`, `other` | What sort of work it is. |
| `title` | text, up to 500 | yes |  | The title of the work. |
| `institution` | [party](https://hari.wiki/reference/shared/#party) | no |  | The school or publisher that accepted it. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A DOI, ISBN, handle or repository id. |
| `summary` | text, up to 4000 | no |  | What the work is about. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the graduate](https://hari.wiki/examples/learner.hari) ([open in browser](https://hari.wiki/open/?file=learner)).

```json
{
  "nonce": "ea2dc83f1d59dc3644a76ba4acd3c0b3",
  "recordedAt": "2026-05-10T11:00:00Z",
  "method": "observed",
  "category": "capstone",
  "title": "Seismic Retrofit Feasibility Study for Timber Truss Spans",
  "institution": {
    "id": "example-state-uni",
    "kind": "organization"
  },
  "identifier": {
    "scheme": "hdl",
    "value": "10000/ce-2026-014"
  },
  "summary": "Finite-element comparison of base-isolation retrofits.",
  "occurredOn": "2026-05-01"
}
```
