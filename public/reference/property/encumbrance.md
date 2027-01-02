# property/encumbrance

> A claim or limit on the property, such as a mortgage. Amounts have no place here.

Its address in a file is `https://w3id.org/hari/property/encumbrance/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/property/encumbrance/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `mortgage`, `lien`, `easement`, `covenant`, `other` | What sort of claim or limit it is. |
| `status` | word | yes | `recorded`, `released` | Whether it now applies or has been lifted. |
| `title` | text, up to 300 | yes |  | What it is, in a few words. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The number of the recorded document. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the mixed-use building](https://hari.wiki/examples/building.hari) ([open in browser](https://hari.wiki/open/?file=building)).

```json
{
  "nonce": "5121d3ffaf02ec28065bbaec3fca3aad",
  "recordedAt": "2024-10-02T09:00:00Z",
  "method": "observed",
  "type": "easement",
  "status": "recorded",
  "title": "Shared alley utility and access easement",
  "instrument": {
    "scheme": "county-deed-book",
    "value": "2024-091844"
  },
  "occurredOn": "2024-10-01"
}
```
