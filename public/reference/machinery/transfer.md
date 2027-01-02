# machinery/transfer

> The machine changed owners or custodians. The price has no place here.

Its address in a file is `https://w3id.org/hari/machinery/transfer/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/machinery/transfer/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `sale`, `lease`, `return`, `loan`, `gift`, `import`, `export`, `other` | How it changed hands. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who had it before. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who has it now. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The bill of sale, title or registration number. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the CNC mill](https://hari.wiki/examples/machine.hari) ([open in browser](https://hari.wiki/open/?file=machine)).

```json
{
  "nonce": "a05eb8f0a4fdf6bf321a2759ca42b7ef",
  "recordedAt": "2025-11-02T10:00:00Z",
  "method": "observed",
  "event": "sale",
  "from": {
    "id": "example-factory-a",
    "kind": "organization"
  },
  "to": {
    "id": "example-factory-b",
    "kind": "organization"
  },
  "instrument": {
    "scheme": "bill-of-sale",
    "value": "BOS-2025-991"
  },
  "occurredOn": "2025-11-01"
}
```
