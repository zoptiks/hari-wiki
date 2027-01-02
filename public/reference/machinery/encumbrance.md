# machinery/encumbrance

> A claim or limit on the machine, such as a lien or finance charge. Amounts have no place here.

Its address in a file is `https://w3id.org/hari/machinery/encumbrance/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/machinery/encumbrance/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `lien`, `security_interest`, `lease`, `restriction`, `other` | What sort of claim or limit it is. |
| `status` | word | yes | `recorded`, `released` | Whether it now applies or has been lifted. |
| `title` | text, up to 300 | yes |  | What it is, in a few words. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The filing or registration number. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live revocation, lien or loss status. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the CNC mill](https://hari.wiki/examples/machine.hari) ([open in browser](https://hari.wiki/open/?file=machine)).

```json
{
  "nonce": "01e76485e8a9f978967f92d15f694665",
  "recordedAt": "2025-10-01T12:00:00Z",
  "method": "observed",
  "type": "security_interest",
  "status": "released",
  "title": "Equipment financing security interest released",
  "instrument": {
    "scheme": "us-ucc",
    "value": "UCC-2022-774102"
  },
  "statusCheck": "https://registry.example.org/ucc/UCC-2022-774102",
  "occurredOn": "2025-10-01"
}
```
