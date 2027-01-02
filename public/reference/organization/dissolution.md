# organization/dissolution

> Wind-up, merger, conversion or legal dissolution of the organization.

Its address in a file is `https://w3id.org/hari/organization/dissolution/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/organization/dissolution/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `reason` | word | yes | `voluntary`, `merger`, `acquisition`, `conversion`, `administrative`, `insolvency`, `other` | Why it ended. |
| `effectiveOn` | day, month or year | no |  | Effective date of dissolution or merger. |
| `details` | text, up to 2000 | no |  | Successor entity or asset handover notes. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the cooperative](https://hari.wiki/examples/organization.hari) ([open in browser](https://hari.wiki/open/?file=organization)).

```json
{
  "nonce": "37f82669a840d1ea0ad64e5d1d82128f",
  "recordedAt": "2026-12-15T10:00:00Z",
  "method": "observed",
  "reason": "conversion",
  "effectiveOn": "2026-12-31",
  "details": "Converted to public benefit cooperative under successor charter."
}
```
