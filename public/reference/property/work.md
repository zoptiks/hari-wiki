# property/work

> Something done to the place. What it cost has no place here.

Its address in a file is `https://w3id.org/hari/property/work/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/property/work/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `repair`, `maintenance`, `improvement`, `installation`, `addition`, `demolition` | What sort of work it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `status` | word | yes | `reported`, `started`, `finished` | How far the work has got. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who did the work. |
| `warrantyUntil` | day, month or year | no |  | When the warranty on the work ends. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the house](https://hari.wiki/examples/house.hari) ([open in browser](https://hari.wiki/open/?file=house)).

```json
{
  "nonce": "3a3651bc4d8201c5704108971d138c9d",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "occurredOn": "2026-05",
  "category": "repair",
  "title": "Pasture fence replaced",
  "status": "finished"
}
```
