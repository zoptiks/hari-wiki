# hardware/seal

> A physical tamper-evident seal applied, inspected or broken on the enclosure.

Its address in a file is `https://w3id.org/hari/hardware/seal/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/hardware/seal/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `action` | word | yes | `applied`, `inspected`, `broken`, `replaced` | What happened to the seal. |
| `sealId` | text, up to 100 | yes |  | Serial number or code printed on the tamper-evident seal. |
| `intact` | true or false | no |  | Whether the seal was intact when checked. |
| `location` | text, up to 200 | no |  | Enclosure bay, port or chassis location. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the HSM](https://hari.wiki/examples/hardware.hari) ([open in browser](https://hari.wiki/open/?file=hardware)).

```json
{
  "nonce": "ba269c06788f01c41bbbf4c5f9e8ae9c",
  "recordedAt": "2025-05-20T14:00:00Z",
  "method": "observed",
  "action": "inspected",
  "sealId": "SEAL-TAMPER-88412",
  "intact": true,
  "location": "Top chassis bezel",
  "occurredOn": "2025-05-20"
}
```
