# machinery/modification

> A change to the original design, a retrofit or a recall action.

Its address in a file is `https://w3id.org/hari/machinery/modification/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/machinery/modification/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `retrofit`, `upgrade`, `recall`, `service_bulletin`, `conversion`, `de_rating`, `other` | What sort of change it was. |
| `title` | text, up to 300 | yes |  | What was changed, in a few words. |
| `status` | word | yes | `planned`, `applied`, `reversed` | Where the change stands. |
| `reference` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The recall, bulletin or approval number. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who made the change. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the CNC mill](https://hari.wiki/examples/machine.hari) ([open in browser](https://hari.wiki/open/?file=machine)).

```json
{
  "nonce": "302dea68c3786bb179678a3fa07be313",
  "recordedAt": "2024-06-11T10:00:00Z",
  "method": "observed",
  "category": "retrofit",
  "title": "Through-spindle high-pressure coolant kit installation",
  "status": "applied",
  "reference": {
    "scheme": "oem-sb",
    "value": "SB-2024-118"
  },
  "by": {
    "id": "example-oem",
    "kind": "organization"
  },
  "occurredOn": "2024-06-10"
}
```
