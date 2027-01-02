# infrastructure/permit

> An operating certificate, pressure-vessel permit or regulatory authorization.

Its address in a file is `https://w3id.org/hari/infrastructure/permit/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/infrastructure/permit/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | yes |  | The certificate or permit number. |
| `title` | text, up to 300 | yes |  | What the permit authorizes. |
| `status` | word | yes | `issued`, `renewed`, `suspended`, `revoked`, `expired`, `closed` | Where the permit stands. |
| `validUntil` | day, month or year | no |  | When it expires. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live permit status. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the bridge](https://hari.wiki/examples/infrastructure.hari) ([open in browser](https://hari.wiki/open/?file=infrastructure)).

```json
{
  "nonce": "f61ac2f0edf4a68a34ea97efc5c69e82",
  "recordedAt": "2025-08-01T10:00:00Z",
  "method": "observed",
  "identifier": {
    "scheme": "us-or-dot-bridge",
    "value": "OR-4412"
  },
  "title": "State Highway Structure Operating Permit",
  "status": "renewed",
  "statusCheck": "https://dot.example.gov/bridges/OR-4412",
  "occurredOn": "2025-08-01"
}
```
