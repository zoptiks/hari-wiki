# core/endorsement

> Someone's word on a statement already made.

Its address in a file is `https://w3id.org/hari/core/endorsement/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/core/endorsement/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `statement` | SHA-256 fingerprint | yes |  | The fingerprint of the statement being judged. |
| `verdict` | word | yes | `agrees`, `disputes` | Whether the signer agrees with it or disputes it. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The chip, tag or other number the signer read to be sure of the subject. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the house](https://hari.wiki/examples/house.hari) ([open in browser](https://hari.wiki/open/?file=house)).

```json
{
  "nonce": "cbe6c60d477bf8975737bb20b1b43e3e",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "statement": "ecd2238ac33361225475492d7153015da31520f8a40253d6ac59e98faaf92f3f",
  "verdict": "disputes"
}
```
