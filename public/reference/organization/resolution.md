# organization/resolution

> A formal board, member, shareholder or committee resolution.

Its address in a file is `https://w3id.org/hari/organization/resolution/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/organization/resolution/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `board`, `shareholder`, `member`, `committee`, `written_consent`, `other` | Which body voted. |
| `title` | text, up to 300 | yes |  | What the resolution decides, in a few words. |
| `outcome` | word | yes | `passed`, `rejected`, `tabled`, `rescinded` | Result of the vote. |
| `votesFor` | whole number | no | 0 or more | Votes in favor, if recorded. |
| `votesAgainst` | whole number | no | 0 or more | Votes against, if recorded. |
| `votesAbstain` | whole number | no | 0 or more | Abstentions, if recorded. |
| `effectiveOn` | day, month or year | no |  | When the resolution takes effect. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the cooperative](https://hari.wiki/examples/organization.hari) ([open in browser](https://hari.wiki/open/?file=organization)).

```json
{
  "nonce": "714f3044a6780dc4852d9a139402f91a",
  "recordedAt": "2025-02-13T09:00:00Z",
  "method": "observed",
  "category": "board",
  "title": "Board Resolution 2025-04: Mandatory Hardware MFA & Annual SOC 2",
  "outcome": "passed",
  "occurredOn": "2025-02-12"
}
```
