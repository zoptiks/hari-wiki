# animal/parentage

> Who one of its parents is. It names the parent in at least one way.

Its address in a file is `https://w3id.org/hari/animal/parentage/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/animal/parentage/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `role` | word | yes | `dam`, `sire`, `parent` | Mother (dam), father (sire), or a parent whose sex isn't known. |
| `parentId` | record id | no |  | The id of the parent's own record, when it has one. |
| `parentIdentifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A chip, tag or registration number of the parent. |
| `parentName` | text, up to 200 | no |  | The parent's name, for an animal only known by name. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The chip or tag read when the sample was taken. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the Border Collie](https://hari.wiki/examples/dog.hari) ([open in browser](https://hari.wiki/open/?file=dog)).

```json
{
  "nonce": "792ebd752b838292351fae97e716dbcc",
  "recordedAt": "2020-06-01T14:00:00Z",
  "method": "laboratory",
  "role": "sire",
  "parentIdentifier": {
    "scheme": "akc",
    "value": "DN51234501"
  },
  "parentName": "Highland Moss",
  "attachments": [
    {
      "name": "pippin-dna-profile.txt",
      "mediaType": "text/plain",
      "sha256": "9df6fb670c15b6cc0be5f92f39c712c3aaf1e05a79160f4c9c5c5156f0885ce4"
    }
  ]
}
```
