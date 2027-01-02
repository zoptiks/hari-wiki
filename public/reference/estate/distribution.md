# estate/distribution

> Handover of an heirloom, asset or bequest to a beneficiary. Monetary amounts are omitted.

Its address in a file is `https://w3id.org/hari/estate/distribution/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/estate/distribution/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `bequest_delivered`, `trust_transfer`, `charitable_gift`, `disclaimed`, `sold_for_estate`, `other` | What happened to the asset. |
| `recipient` | [party](https://hari.wiki/reference/shared/#party) | no |  | The beneficiary or recipient, by id. |
| `assetRecord` | record id | no |  | Optional .hari record id of the distributed asset. |
| `description` | text, up to 2000 | yes |  | What was handed over, without listing monetary amounts. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the estate](https://hari.wiki/examples/estate.hari) ([open in browser](https://hari.wiki/open/?file=estate)).

```json
{
  "nonce": "35b196d2c054ff233c73fdadf491076e",
  "recordedAt": "2026-09-12T11:00:00Z",
  "method": "observed",
  "event": "bequest_delivered",
  "recipient": {
    "id": "example-beneficiary-1",
    "kind": "person"
  },
  "assetRecord": "urn:hari:sha256:26bb5311d994d50a0afe864a91f21af028d42a61dbe310b1cd846b90d0929f9e",
  "description": "Deed of distribution transferring 100 Example Street residence per Article III.",
  "marks": [
    "confidential"
  ],
  "occurredOn": "2026-09-10"
}
```
