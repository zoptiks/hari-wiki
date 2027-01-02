# valuable/disclosure

> Something the next owner or insurer should be told, such as treatments or replaced parts.

Its address in a file is `https://w3id.org/hari/valuable/disclosure/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/valuable/disclosure/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `subject` | word | yes | `treatment`, `enhancement`, `synthetic_part`, `replacement_part`, `restoration`, `damage`, `export_restriction`, `conflict_origin`, `other` | What the question is about. |
| `answer` | word | yes | `yes`, `no`, `unknown` | Whether it applies. Unknown is an honest answer. |
| `details` | text, up to 4000 | no |  | More about it: what was treated, replaced or restricted. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the sapphire ring](https://hari.wiki/examples/ring.hari) ([open in browser](https://hari.wiki/open/?file=ring)).

```json
{
  "nonce": "93bded87ff66442872bd26b950038e94",
  "recordedAt": "2024-11-01T12:00:00Z",
  "method": "observed",
  "subject": "treatment",
  "answer": "no",
  "details": "Seller stated sapphire is unheated.",
  "occurredOn": "2024-11-01"
}
```
