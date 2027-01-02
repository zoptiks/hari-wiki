# valuable/encumbrance

> A claim, restriction or loan security on the piece. Amounts have no place here.

Its address in a file is `https://w3id.org/hari/valuable/encumbrance/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/valuable/encumbrance/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `lien`, `pledge`, `export_ban`, `cultural_heritage`, `cites`, `other` | What sort of claim or restriction it is. |
| `status` | word | yes | `recorded`, `released` | Whether it now applies or has been lifted. |
| `title` | text, up to 300 | yes |  | What it is, in a few words. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The filing, permit or registry number. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the sapphire ring](https://hari.wiki/examples/ring.hari) ([open in browser](https://hari.wiki/open/?file=ring)).

```json
{
  "nonce": "c0c234331cc3868869142776895e963f",
  "recordedAt": "2024-11-20T16:00:00Z",
  "method": "observed",
  "type": "pledge",
  "status": "released",
  "title": "Gallery consignment lien released",
  "instrument": {
    "scheme": "gallery-ref",
    "value": "CON-2024-18"
  },
  "occurredOn": "2024-11-20"
}
```
