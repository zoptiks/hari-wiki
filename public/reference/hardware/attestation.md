# hardware/attestation

> A TPM, HSM, FIPS or secure-enclave attestation or certification.

Its address in a file is `https://w3id.org/hari/hardware/attestation/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/hardware/attestation/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `tpm`, `hsm_fips`, `secure_boot`, `enclave`, `supply_chain`, `electromagnetic`, `other` | What sort of attestation it is. |
| `standard` | text, up to 200 | no |  | Standard followed, such as FIPS 140-3 Level 3 or Common Criteria. |
| `verdict` | word | yes | `verified`, `failed`, `inconclusive` | Outcome of the check. |
| `measurement` | text, up to 500 | no |  | PCR quote, endorsement key fingerprint or measurement summary. |
| `details` | text, up to 2000 | no |  | Verification context and findings. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the HSM](https://hari.wiki/examples/hardware.hari) ([open in browser](https://hari.wiki/open/?file=hardware)).

```json
{
  "nonce": "9ba0279515a8376b3b9514cd58345afb",
  "recordedAt": "2025-05-12T12:00:00Z",
  "method": "observed",
  "category": "hsm_fips",
  "standard": "FIPS 140-3 Level 3",
  "verdict": "verified",
  "details": "Tamper-responsive enclosure and DRBG entropy validation passed.",
  "occurredOn": "2025-05-10"
}
```
