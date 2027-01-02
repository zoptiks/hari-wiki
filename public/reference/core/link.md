# core/link

> Points at another record: the home a case is about, say.

Its address in a file is `https://w3id.org/hari/core/link/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/core/link/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `relation` | word | yes | `concerns`, `part_of`, `continues`, `related` | How this record relates to the other one. |
| `record` | record id | yes |  | The other record's id. |
| `statements` | list of SHA-256 fingerprints, up to 500 | no |  | Fingerprints of particular statements in the other record, when only those are meant. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the case](https://hari.wiki/examples/case.hari) ([open in browser](https://hari.wiki/open/?file=case)).

```json
{
  "nonce": "632c08abe2c5073265bcda5b9a6270f9",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "relation": "concerns",
  "record": "urn:hari:sha256:26bb5311d994d50a0afe864a91f21af028d42a61dbe310b1cd846b90d0929f9e",
  "statements": [
    "3c8a9087eff39387204cb4f9fbab32f1adc69f103cebb18c47b0387e66a65029"
  ]
}
```
