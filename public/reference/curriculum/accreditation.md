# curriculum/accreditation

> Recognition by an accrediting body or ministry of education.

Its address in a file is `https://w3id.org/hari/curriculum/accreditation/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/curriculum/accreditation/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `body` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The accrediting agency or regulator. |
| `standard` | text, up to 200 | no |  | The accreditation standard or criteria, such as ABET EAC. |
| `status` | word | yes | `accredited`, `provisional`, `probation`, `renewed`, `denied`, `withdrawn`, `expired` | Where the accreditation stands. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The accreditation or approval number. |
| `validUntil` | day, month or year | no |  | When accreditation expires or comes up for review. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live accreditation status. |
| `details` | text, up to 2000 | no |  | Conditions, commendations or scope. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the curriculum](https://hari.wiki/examples/curriculum.hari) ([open in browser](https://hari.wiki/open/?file=curriculum)).

```json
{
  "nonce": "777b63728cf5261f27e94d26f940660e",
  "recordedAt": "2024-08-16T10:00:00Z",
  "method": "observed",
  "body": {
    "id": "example-accreditor",
    "kind": "organization"
  },
  "standard": "ABET EAC Criteria 2024",
  "status": "accredited",
  "details": "Full six-year accreditation cycle with zero deficiencies.",
  "statusCheck": "https://accreditor.example.org/programs/CE-2024",
  "occurredOn": "2024-08-15"
}
```
