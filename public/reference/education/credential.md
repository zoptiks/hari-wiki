# education/credential

> A degree, diploma, certificate or badge awarded.

Its address in a file is `https://w3id.org/hari/education/credential/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/education/credential/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `issuer` | [party](https://hari.wiki/reference/shared/#party) | yes |  | Who awarded it. |
| `category` | word | yes | `diploma`, `degree`, `certificate`, `microcredential`, `fellowship`, `apprenticeship`, `other` | What sort of credential it is. |
| `title` | text, up to 300 | yes |  | The full title of the credential, such as Bachelor of Science in Civil Engineering. |
| `field` | text, up to 200 | no |  | The subject or discipline. |
| `level` | word | no | `primary`, `secondary`, `vocational`, `associate`, `bachelor`, `master`, `doctorate`, `postgraduate`, `continuing`, `other` | The level of the credential. |
| `honors` | text, up to 200 | no |  | Distinction or honors, such as Magna Cum Laude. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The diploma or registry number. |
| `expiresOn` | day, month or year | no |  | When it expires, if it does. |
| `holderCommitment` | [commitment](https://hari.wiki/reference/shared/#commitment) | no |  | A salted hash binding this credential to the learner without putting their name here. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the graduate](https://hari.wiki/examples/learner.hari) ([open in browser](https://hari.wiki/open/?file=learner)).

```json
{
  "nonce": "b3c04c84b11c2a62645128ce35a5b942",
  "recordedAt": "2026-05-20T10:10:00Z",
  "method": "observed",
  "category": "degree",
  "title": "Bachelor of Science in Civil Engineering",
  "issuer": {
    "id": "example-state-uni",
    "kind": "organization"
  },
  "honors": "Cum Laude",
  "holderCommitment": {
    "alg": "sha256",
    "value": "1186e0def5cae73986500729e9c0df833c438a8db6f1b8489ee202778d022ff1"
  },
  "codes": [
    {
      "scheme": "isced",
      "value": "6"
    }
  ],
  "attachments": [
    {
      "name": "bs-civil-diploma.txt",
      "mediaType": "text/plain",
      "sha256": "1b2348c3c39eb84ac4b508dd385a352e56b717c4f24384f67e40ca88bc55348b"
    }
  ],
  "occurredOn": "2026-05-15"
}
```
