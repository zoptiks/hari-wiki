# case/check

> A stored file was checked against its first fingerprint.

Its address in a file is `https://w3id.org/hari/case/check/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/case/check/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `statement` | SHA-256 fingerprint | yes |  | The fingerprint of the evidence statement for the file. |
| `sha256` | SHA-256 fingerprint | yes |  | The SHA-256 fingerprint found this time. |
| `isMatch` | true or false | yes |  | Whether the file is still the same. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the case](https://hari.wiki/examples/case.hari) ([open in browser](https://hari.wiki/open/?file=case)).

```json
{
  "nonce": "bb913365526350f91f402968b3b58d4b",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "statement": "4f0ffab31f656feccbf95943591bbf04955b89682cd0aebda4332c34dbd373d7",
  "sha256": "27a09c61fb1a27b06b5786cfc23e60a0776322fd971ad8d1e3c50f9b6f07cee2",
  "isMatch": true
}
```
