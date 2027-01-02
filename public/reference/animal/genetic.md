# animal/genetic

> A DNA test and its result.

Its address in a file is `https://w3id.org/hari/animal/genetic/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/animal/genetic/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `test` | text, up to 300 | yes |  | The name of the test. |
| `result` | text, up to 1000 | yes |  | What the test found. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The chip or tag read when the sample was taken. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the Border Collie](https://hari.wiki/examples/dog.hari) ([open in browser](https://hari.wiki/open/?file=dog)).

```json
{
  "nonce": "cba0e510a6d1a5d61cd2d0d40a8bf4cb",
  "recordedAt": "2020-06-01T14:05:00Z",
  "method": "laboratory",
  "test": "Collie Eye Anomaly (NHEJ1)",
  "result": "clear",
  "identifierChecked": {
    "scheme": "iso11784",
    "value": "985112009912345"
  },
  "attachments": [
    {
      "name": "pippin-dna-profile.txt",
      "mediaType": "text/plain",
      "sha256": "9df6fb670c15b6cc0be5f92f39c712c3aaf1e05a79160f4c9c5c5156f0885ce4"
    }
  ]
}
```
