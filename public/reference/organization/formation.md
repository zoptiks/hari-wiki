# organization/formation

> Incorporation, charter or registration details. It states at least one of these.

Its address in a file is `https://w3id.org/hari/organization/formation/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/organization/formation/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `legalForm` | word | no | `corporation`, `llc`, `nonprofit`, `cooperative`, `partnership`, `trust`, `association`, `public_body`, `other` | Legal structure. |
| `jurisdiction` | text, up to 200 | no |  | State, province or country of registration. |
| `formedOn` | day, month or year | no |  | Date formed or incorporated. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Registry number, EIN or LEI. |
| `summary` | text, up to 4000 | no |  | Purpose, charter scope or mission. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the cooperative](https://hari.wiki/examples/organization.hari) ([open in browser](https://hari.wiki/open/?file=organization)).

```json
{
  "nonce": "20100fe453354c52c7820d960a01dc92",
  "recordedAt": "2023-01-15T10:05:00Z",
  "method": "observed",
  "legalForm": "cooperative",
  "jurisdiction": "US-OR",
  "formedOn": "2023-01-10",
  "identifier": {
    "scheme": "us-or-sos",
    "value": "COOP-2023-90124"
  },
  "summary": "Willamette Data Cooperative — worker-owned open-infrastructure cooperative."
}
```
