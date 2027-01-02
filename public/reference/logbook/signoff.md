# logbook/signoff

> An instructor, master or supervisor sign-off granting a specific operational privilege.

Its address in a file is `https://w3id.org/hari/logbook/signoff/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/logbook/signoff/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `solo`, `type_rating`, `night`, `instrument`, `watchkeeping`, `equipment_checkout`, `recurrent`, `other` | What sort of privilege or sign-off it is. |
| `title` | text, up to 300 | yes |  | What the practitioner is endorsed to do. |
| `instructor` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The certifying instructor, master or supervisor. |
| `validUntil` | day, month or year | no |  | When the endorsement expires, if it does. |
| `holderCommitment` | [commitment](https://hari.wiki/reference/shared/#commitment) | no |  | Optional salted hash binding this sign-off to the practitioner. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the pilot logbook](https://hari.wiki/examples/logbook.hari) ([open in browser](https://hari.wiki/open/?file=logbook)).

```json
{
  "nonce": "7b462ab7f063d6cf75c8a9bdf88c1716",
  "recordedAt": "2025-11-08T18:00:00Z",
  "method": "observed",
  "category": "instrument",
  "title": "High-altitude pressurized aircraft endorsement (14 CFR 61.31(g))",
  "instructor": {
    "id": "example-cfi",
    "kind": "person"
  },
  "holderCommitment": {
    "alg": "sha256",
    "value": "cb78c826a28f8f68a8530600cefeeb1eb3cbaa5115a9e3a4fb9b277eb62a9793"
  },
  "occurredOn": "2025-11-08"
}
```
