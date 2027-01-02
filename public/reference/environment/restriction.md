# environment/restriction

> A conservation easement, protected designation or remediation covenant.

Its address in a file is `https://w3id.org/hari/environment/restriction/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/environment/restriction/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `conservation_easement`, `protected_area`, `remediation_order`, `water_right`, `buffer_covenant`, `other` | What sort of legal protection or limit it is. |
| `status` | word | yes | `recorded`, `amended`, `released` | Whether it currently applies. |
| `title` | text, up to 300 | yes |  | What it protects or restricts. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Deed, registry or statutory order number. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live registry status. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the forest project](https://hari.wiki/examples/environment.hari) ([open in browser](https://hari.wiki/open/?file=environment)).

```json
{
  "nonce": "d6649811bbec7355630d6b6cd4947f4a",
  "recordedAt": "2024-05-02T09:00:00Z",
  "method": "observed",
  "type": "conservation_easement",
  "status": "recorded",
  "title": "Perpetual timber-harvest prohibition easement",
  "instrument": {
    "scheme": "county-deed",
    "value": "CE-2024-05192"
  },
  "statusCheck": "https://landtrust.example.org/easements/CE-2024-05192",
  "occurredOn": "2024-05-01"
}
```
