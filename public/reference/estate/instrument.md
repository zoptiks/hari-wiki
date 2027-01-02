# estate/instrument

> A will, trust agreement, codicil or power of attorney.

Its address in a file is `https://w3id.org/hari/estate/instrument/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/estate/instrument/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `will`, `codicil`, `trust`, `trust_amendment`, `power_of_attorney`, `letter_of_wishes`, `other` | What sort of instrument it is. |
| `title` | text, up to 300 | yes |  | The title of the instrument. |
| `jurisdiction` | text, up to 200 | no |  | State, province or country whose law governs it. |
| `status` | word | yes | `executed`, `amended`, `probated`, `superseded`, `revoked` | Where the instrument stands. |
| `executedOn` | day, month or year | no |  | When it was signed and executed. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Registry, vault or court filing number. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the estate](https://hari.wiki/examples/estate.hari) ([open in browser](https://hari.wiki/open/?file=estate)).

```json
{
  "nonce": "461cd828dc173145674ec3ffd0334e3b",
  "recordedAt": "2026-01-20T10:05:00Z",
  "method": "observed",
  "category": "will",
  "title": "Last Will and Testament of E. Vance",
  "status": "executed",
  "occurredOn": "2022-08-14"
}
```
