# case/filing

> A document filed with the court, or issued by it.

Its address in a file is `https://w3id.org/hari/case/filing/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/case/filing/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `complaint`, `answer`, `motion`, `brief`, `notice`, `order`, `judgment`, `other` | What sort of document it is. |
| `title` | text, up to 500 | yes |  | The document's title. |
| `filedBy` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who filed it. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Its number on the court's docket. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the case](https://hari.wiki/examples/case.hari) ([open in browser](https://hari.wiki/open/?file=case)).

```json
{
  "nonce": "44ed493a543331b1d8bc9612c1116770",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "category": "order",
  "title": "Scheduling order"
}
```
