# education/license

> A professional license, registration or regulated credential.

Its address in a file is `https://w3id.org/hari/education/license/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/education/license/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `issuer` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The licensing board or regulator. |
| `title` | text, up to 300 | yes |  | The license or registration, such as Registered Nurse or Professional Engineer. |
| `jurisdiction` | text, up to 200 | no |  | The state, country or region where it applies. |
| `status` | word | yes | `granted`, `renewed`, `inactive`, `suspended`, `revoked`, `expired`, `surrendered` | Where the license stands. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | yes |  | The license or registration number. |
| `validUntil` | day, month or year | no |  | When it expires or needs renewal. |
| `holderCommitment` | [commitment](https://hari.wiki/reference/shared/#commitment) | no |  | A salted hash binding this license to the holder without putting their name here. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live revocation, lien or loss status. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the graduate](https://hari.wiki/examples/learner.hari) ([open in browser](https://hari.wiki/open/?file=learner)).

```json
{
  "nonce": "d654204e435880e22e0a8e7fb5677acd",
  "recordedAt": "2026-07-02T09:00:00Z",
  "method": "observed",
  "identifier": {
    "scheme": "us-or-osbeels",
    "value": "EIT-99214"
  },
  "title": "Engineer-in-Training (EIT) Certification",
  "issuer": {
    "id": "example-exam-board",
    "kind": "organization"
  },
  "status": "granted",
  "jurisdiction": "US-OR",
  "holderCommitment": {
    "alg": "sha256",
    "value": "1186e0def5cae73986500729e9c0df833c438a8db6f1b8489ee202778d022ff1"
  },
  "statusCheck": "https://board.example.org/license/EIT-99214",
  "occurredOn": "2026-07-01"
}
```
