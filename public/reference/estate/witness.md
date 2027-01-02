# estate/witness

> A notarization or subscribing-witness attestation to an executed instrument.

Its address in a file is `https://w3id.org/hari/estate/witness/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/estate/witness/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `notarization`, `subscribing_witness`, `self_proving_affidavit`, `apostille`, `other` | What sort of execution attestation it is. |
| `witness` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The notary or witness, by id. |
| `target` | SHA-256 fingerprint | no |  | The digest of the estate/instrument statement witnessed, if any. |
| `jurisdiction` | text, up to 200 | no |  | Where notarization or witnessing took place. |
| `commission` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Notary commission or apostille number. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the estate](https://hari.wiki/examples/estate.hari) ([open in browser](https://hari.wiki/open/?file=estate)).

```json
{
  "nonce": "20fb393895c96ab88f06930188c81785",
  "recordedAt": "2026-01-20T10:10:00Z",
  "method": "observed",
  "category": "notarization",
  "witness": {
    "id": "example-notary",
    "kind": "person"
  },
  "target": "e303819ec5b274f213a968d497df2b307f4fa305ebec653fe0ed7d2039de2b55",
  "jurisdiction": "US-OR",
  "commission": {
    "scheme": "us-or-notary",
    "value": "OR-NOTARY-994102"
  },
  "occurredOn": "2022-08-14"
}
```
