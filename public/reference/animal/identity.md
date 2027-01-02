# animal/identity

> What the animal is: species, breed, sex, birth and looks. It states at least one of these.

Its address in a file is `https://w3id.org/hari/animal/identity/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/animal/identity/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `scientificName` | text, up to 200 | no |  | The species in Latin, such as Canis lupus familiaris. |
| `breed` | text, up to 200 | no |  | The breed, when it has one. |
| `sex` | word | no | `female`, `male`, `hermaphrodite`, `unknown` | The animal's sex. |
| `bornOn` | day, month or year | no |  | The day, month or year of birth: only as much as is known. |
| `birthType` | word | no | `captive`, `wild`, `unknown` | Whether it was born in human care or in the wild. |
| `callName` | text, up to 200 | no |  | What people call it. |
| `markings` | text, up to 1000 | no |  | Colors, patterns and scars that help tell it apart. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The chip or tag read when the sample was taken. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the cow](https://hari.wiki/examples/clover.hari) ([open in browser](https://hari.wiki/open/?file=clover)).

```json
{
  "nonce": "c8d3bf95a81edee4087b51ba8f3aafa8",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "scientificName": "Bos taurus",
  "sex": "female",
  "bornOn": "2024-03-02",
  "callName": "Clover"
}
```
