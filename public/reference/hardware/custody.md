# hardware/custody

> Physical chain of custody from factory to vault, rack or field site.

Its address in a file is `https://w3id.org/hari/hardware/custody/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/hardware/custody/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `shipped`, `received`, `vaulted`, `deployed`, `returned`, `rma`, `seized` | What happened to the device. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who handed it over. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who took custody. |
| `location` | text, up to 200 | no |  | Data center, warehouse, polling place or vault. |
| `sealId` | text, up to 100 | no |  | Transit container or tamper seal id. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the HSM](https://hari.wiki/examples/hardware.hari) ([open in browser](https://hari.wiki/open/?file=hardware)).

```json
{
  "nonce": "3c6bdb8f43bec169ba2b9145dbed6a1c",
  "recordedAt": "2025-05-21T11:00:00Z",
  "method": "observed",
  "event": "vaulted",
  "from": {
    "id": "example-hsm-oem",
    "kind": "organization"
  },
  "to": {
    "id": "example-dc-ops",
    "kind": "organization"
  },
  "location": "Tier-IV Cage 14, Rack B2",
  "sealId": "SEAL-TAMPER-88412",
  "occurredOn": "2025-05-21"
}
```
