# estate/inventory

> A non-priced catalog entry pointing to an asset or linked .hari record.

Its address in a file is `https://w3id.org/hari/estate/inventory/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/estate/inventory/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `real_property`, `valuable`, `creative_work`, `machinery`, `digital_archive`, `heirloom`, `account_reference`, `other` | What sort of asset it is. |
| `title` | text, up to 300 | yes |  | Short description of the item or asset. |
| `assetRecord` | record id | no |  | Optional .hari record id of the property, valuable, machine or creative work. |
| `locationHint` | text, up to 300 | no |  | General safekeeping location without private security codes. |
| `summary` | text, up to 2000 | no |  | Identifying details or provenance notes. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the estate](https://hari.wiki/examples/estate.hari) ([open in browser](https://hari.wiki/open/?file=estate)).

```json
{
  "nonce": "d932ab64ba6ca2609875411c99eda2f1",
  "recordedAt": "2026-02-18T14:00:00Z",
  "method": "observed",
  "category": "real_property",
  "title": "100 Example Street residence",
  "assetRecord": "urn:hari:sha256:26bb5311d994d50a0afe864a91f21af028d42a61dbe310b1cd846b90d0929f9e",
  "occurredOn": "2026-02-18"
}
```
