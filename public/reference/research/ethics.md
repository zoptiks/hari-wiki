# research/ethics

> Review and approval by an ethics board, IRB or animal-care committee.

Its address in a file is `https://w3id.org/hari/research/ethics/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/research/ethics/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `board` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The IRB, IACUC or ethics committee, by id. |
| `decision` | word | yes | `approved`, `exempt`, `conditional`, `amended`, `suspended`, `revoked`, `denied` | What the board decided. |
| `protocol` | text, up to 200 | no |  | The protocol title or short summary. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The ethics protocol or approval number. |
| `validUntil` | day, month or year | no |  | When the approval expires or requires renewal. |
| `details` | text, up to 2000 | no |  | Conditions, amendments or scope of approval. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the study](https://hari.wiki/examples/research.hari) ([open in browser](https://hari.wiki/open/?file=research)).

```json
{
  "nonce": "e90368557306a4f96530f23a11cfaa06",
  "recordedAt": "2025-01-21T11:00:00Z",
  "method": "observed",
  "protocol": "IRB-2025-0088",
  "board": {
    "id": "example-irb",
    "kind": "organization"
  },
  "decision": "exempt",
  "details": "No human subjects or animal testing involved.",
  "occurredOn": "2025-01-20"
}
```
