# core/identifier

> A number that tells the subject apart: a chip, tag, parcel or docket number.

Its address in a file is `https://w3id.org/hari/core/identifier/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/core/identifier/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | yes |  | The number or code. |
| `status` | word | yes | `applied`, `read`, `removed` | Whether it was given to the subject, read on it, or taken away. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the cow](https://hari.wiki/examples/clover.hari) ([open in browser](https://hari.wiki/open/?file=clover)).

```json
{
  "nonce": "2e3f2c3d0efe078fe18de3afe16e54a5",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "identifier": {
    "scheme": "uk.cts.eartag",
    "value": "UK123456700001"
  },
  "status": "applied"
}
```
