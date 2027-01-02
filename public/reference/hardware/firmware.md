# hardware/firmware

> A firmware, BIOS, BMC or bootloader image installed or verified on the device.

Its address in a file is `https://w3id.org/hari/hardware/firmware/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/hardware/firmware/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `version` | text, up to 100 | yes |  | Firmware version string. |
| `imageSha256` | SHA-256 fingerprint | yes |  | SHA-256 digest of the installed firmware image. |
| `signedByVendor` | true or false | no |  | Whether the vendor signature on the image was verified. |
| `status` | word | yes | `installed`, `verified`, `rolled_back`, `rejected` | Status of the firmware update. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the HSM](https://hari.wiki/examples/hardware.hari) ([open in browser](https://hari.wiki/open/?file=hardware)).

```json
{
  "nonce": "a760694605d1b0761a729f8b3f115586",
  "recordedAt": "2025-05-15T10:00:00Z",
  "method": "observed",
  "version": "4.2.1-signed",
  "imageSha256": "bd1745c97768dda9f7c742279b78a8fe0ef68bb1cca0f3cee4e575a34350d97d",
  "signedByVendor": true,
  "status": "verified",
  "occurredOn": "2025-05-15"
}
```
