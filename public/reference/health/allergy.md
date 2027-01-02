# health/allergy

> An allergy or adverse intolerance to a drug, food or substance.

Its address in a file is `https://w3id.org/hari/health/allergy/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/health/allergy/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `substance` | text, up to 300 | yes |  | The medicine, food or material. |
| `category` | word | yes | `medication`, `food`, `environment`, `biologic`, `other` | What sort of allergen it is. |
| `criticality` | word | no | `low`, `high`, `unable_to_assess` | Potential risk on exposure. |
| `reaction` | text, up to 1000 | no |  | Symptoms or reaction observed, such as anaphylaxis or rash. |
| `status` | word | no | `active`, `inactive`, `resolved` | Whether the allergy still applies. |
| `holderCommitment` | [commitment](https://hari.wiki/reference/shared/#commitment) | no |  | A salted hash binding this record to the patient without naming them here. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the patient summary](https://hari.wiki/examples/health.hari) ([open in browser](https://hari.wiki/open/?file=health)).

```json
{
  "nonce": "b7b945422c97acabbff945f5197ec4bf",
  "recordedAt": "2025-01-10T09:15:00Z",
  "method": "observed",
  "category": "medication",
  "substance": "Penicillin G",
  "criticality": "high",
  "reaction": "Urticaria and angioedema",
  "holderCommitment": {
    "alg": "sha256",
    "value": "be8ff5a7e84eb95c357329e466f24e0a9605ec15b01615fe1d5ae1b5f6519130"
  },
  "codes": [
    {
      "scheme": "rxnorm",
      "value": "7980"
    }
  ]
}
```
