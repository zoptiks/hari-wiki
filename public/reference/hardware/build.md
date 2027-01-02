# hardware/build

> Factory build details, hardware revision and linked SBOM digest. It states at least one of these.

Its address in a file is `https://w3id.org/hari/hardware/build/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/hardware/build/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `server`, `hsm`, `voting_machine`, `network_appliance`, `medical_device`, `iot`, `sensor`, `embedded`, `other` | What sort of hardware device it is. |
| `make` | text, up to 200 | no |  | Manufacturer. |
| `model` | text, up to 200 | no |  | Model name or part number. |
| `revision` | text, up to 100 | no |  | Board or hardware revision. |
| `builtOn` | day, month or year | no |  | Manufacturing date. |
| `originCountry` | text | no | `^[A-Z]{2}$` | Country of manufacture, as two capital letters such as TW. |
| `sbomSha256` | SHA-256 fingerprint | no |  | SHA-256 digest of an accompanying CycloneDX/SPDX SBOM or HBOM attachment. |
| `summary` | text, up to 4000 | no |  | Hardware components, security modules or specifications. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the HSM](https://hari.wiki/examples/hardware.hari) ([open in browser](https://hari.wiki/open/?file=hardware)).

```json
{
  "nonce": "5930681c7738d00d414a136ca336997e",
  "recordedAt": "2025-05-01T08:05:00Z",
  "method": "observed",
  "make": "VaultCore Security",
  "model": "VC-HSM-400",
  "revision": "Rev B",
  "builtOn": "2025-04-28",
  "originCountry": "DE",
  "sbomSha256": "68ca8f81596e8a858f70247e69777066d1ac7f8e2385ee84571e53cdde5f5bd5",
  "summary": "Network-attached PCIe FIPS 140-3 Level 3 hardware security module.",
  "attachments": [
    {
      "name": "hsm-hbom-cdx.json",
      "mediaType": "application/json",
      "sha256": "68ca8f81596e8a858f70247e69777066d1ac7f8e2385ee84571e53cdde5f5bd5"
    }
  ]
}
```
