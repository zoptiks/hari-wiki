# hardware/decommission

> Cryptographic zeroization, sanitization, destruction or recycling of the device.

Its address in a file is `https://w3id.org/hari/hardware/decommission/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/hardware/decommission/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `zeroized` | true or false | yes |  | Whether keys and non-volatile storage were cryptographically wiped. |
| `details` | text, up to 2000 | no |  | Standard followed, such as NIST SP 800-88, and witness notes. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the HSM](https://hari.wiki/examples/hardware.hari) ([open in browser](https://hari.wiki/open/?file=hardware)).

```json
{
  "nonce": "71c91910337dca72ede746e67354fb19",
  "recordedAt": "2026-11-30T17:00:00Z",
  "method": "zeroized_reused",
  "zeroized": true,
  "details": "Cryptographic zeroization triggered and verified prior to RMA retirement.",
  "occurredOn": "2026-11-30"
}
```
