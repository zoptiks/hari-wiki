# organization/governance

> Bylaws, articles, charter, conflict-of-interest policy or governing rules.

Its address in a file is `https://w3id.org/hari/organization/governance/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/organization/governance/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `articles`, `bylaws`, `charter`, `operating_agreement`, `policy`, `code_of_conduct`, `other` | What sort of governing document it is. |
| `title` | text, up to 300 | yes |  | The title of the document. |
| `version` | text, up to 80 | no |  | Version or amendment number. |
| `status` | word | yes | `adopted`, `amended`, `superseded`, `repealed` | Where the document stands. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the cooperative](https://hari.wiki/examples/organization.hari) ([open in browser](https://hari.wiki/open/?file=organization)).

```json
{
  "nonce": "5be6887bdc6b92d16711a41e0b803937",
  "recordedAt": "2024-06-02T12:00:00Z",
  "method": "observed",
  "category": "bylaws",
  "title": "Amended and Restated Cooperative Bylaws",
  "version": "2.0",
  "status": "adopted",
  "occurredOn": "2024-06-01"
}
```
