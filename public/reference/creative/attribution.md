# creative/attribution

> An artist's estate, archive, authenticator or C2PA-style master-file attestation.

Its address in a file is `https://w3id.org/hari/creative/attribution/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/creative/attribution/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `artist_statement`, `estate_archive`, `catalogue_raisonne`, `master_file`, `forensic`, `other` | Basis of the attribution. |
| `verdict` | word | yes | `authentic`, `attributed`, `workshop`, `authorized_edition`, `disputed`, `unauthorized`, `inconclusive` | What was concluded. |
| `result` | text, up to 2000 | yes |  | Reasoning, archive reference or technical findings. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Archive certificate or catalogue entry number. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the photograph](https://hari.wiki/examples/creative.hari) ([open in browser](https://hari.wiki/open/?file=creative)).

```json
{
  "nonce": "d4712046aa66f021fc4f1fb0c7347878",
  "recordedAt": "2025-02-16T10:00:00Z",
  "method": "observed",
  "category": "master_file",
  "verdict": "authentic",
  "result": "Master TIFF checksum matches artist studio archive and museum acquisition record.",
  "attachments": [
    {
      "name": "solstice-tide-contact.txt",
      "mediaType": "text/plain",
      "sha256": "8cdb533a5934daf6133d79cfe79c21f10b010f09ec21ccab0056c25bca09de6d"
    }
  ],
  "occurredOn": "2025-02-15"
}
```
