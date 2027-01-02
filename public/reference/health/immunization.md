# health/immunization

> A vaccine dose given to the patient.

Its address in a file is `https://w3id.org/hari/health/immunization/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/health/immunization/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `vaccine` | text, up to 300 | yes |  | The vaccine given, such as Tetanus toxoid or Influenza. |
| `status` | word | yes | `completed`, `not_done`, `entered_in_error` | Whether the dose was given. |
| `product` | text, up to 200 | no |  | Brand or formulation name. |
| `lot` | text, up to 100 | no |  | Batch or lot number. |
| `doseNumber` | whole number | no | 0 or more | Dose number in the series, if applicable. |
| `nextDueOn` | day, month or year | no |  | When the next dose or booster is due. |
| `holderCommitment` | [commitment](https://hari.wiki/reference/shared/#commitment) | no |  | A salted hash binding this immunization to the patient without naming them here. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the patient summary](https://hari.wiki/examples/health.hari) ([open in browser](https://hari.wiki/open/?file=health)).

```json
{
  "nonce": "4fbf2ca41f282ee29b3e30dc5e3fbeae",
  "recordedAt": "2025-03-14T11:30:00Z",
  "method": "observed",
  "vaccine": "Tdap (Tetanus, Diphtheria, Pertussis)",
  "status": "completed",
  "lot": "TD-2025-441A",
  "holderCommitment": {
    "alg": "sha256",
    "value": "be8ff5a7e84eb95c357329e466f24e0a9605ec15b01615fe1d5ae1b5f6519130"
  },
  "codes": [
    {
      "scheme": "cvx",
      "value": "115"
    }
  ],
  "occurredOn": "2025-03-14"
}
```
