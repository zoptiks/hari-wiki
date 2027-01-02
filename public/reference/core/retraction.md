# core/retraction

> Takes back the signer's own statement. The original stays in the record.

Its address in a file is `https://w3id.org/hari/core/retraction/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/core/retraction/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `statement` | SHA-256 fingerprint | yes |  | The fingerprint of the statement being taken back. It must be the signer's own. |
| `replacedBy` | SHA-256 fingerprint | no |  | The fingerprint of the corrected statement, if there is one. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the Border Collie](https://hari.wiki/examples/dog.hari) ([open in browser](https://hari.wiki/open/?file=dog)).

```json
{
  "nonce": "a7d533e48204ac637296e1b0fbf09266",
  "recordedAt": "2020-04-10T10:13:00Z",
  "method": "observed",
  "statement": "dd488f0ad99e8230d68ebe655f91e85326e16f1cf04d1fa8fd1b672b76317108",
  "replacedBy": "ea762ffee9f568cde78a9bed07b57ab7ca366302e7351c10c272b43c62d3057e",
  "note": "Corrected call name spelling."
}
```
