# estate/probate

> A probate court filing, letters testamentary or judicial order.

Its address in a file is `https://w3id.org/hari/estate/probate/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/estate/probate/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `petition`, `letters_testamentary`, `letters_of_administration`, `notice_to_creditors`, `order`, `final_decree`, `other` | What sort of court action it is. |
| `title` | text, up to 300 | yes |  | Summary of the filing or order. |
| `court` | text, up to 300 | no |  | The probate or surrogate court. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Court docket or order number. |
| `status` | word | yes | `filed`, `issued`, `approved`, `contested`, `closed` | Where the action stands. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the estate](https://hari.wiki/examples/estate.hari) ([open in browser](https://hari.wiki/open/?file=estate)).

```json
{
  "nonce": "ef37b652389b1e63cf6d2b14412749be",
  "recordedAt": "2026-02-06T09:15:00Z",
  "method": "observed",
  "category": "letters_testamentary",
  "title": "Letters Testamentary Issued — Case PR-2026-0194",
  "status": "issued",
  "occurredOn": "2026-02-05"
}
```
