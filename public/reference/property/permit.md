# property/permit

> An official permission for work or use.

Its address in a file is `https://w3id.org/hari/property/permit/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/property/permit/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | yes |  | The permit number. |
| `title` | text, up to 300 | yes |  | What it allows, in a few words. |
| `status` | word | yes | `applied`, `issued`, `closed`, `expired`, `refused` | Where the permit stands. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the mixed-use building](https://hari.wiki/examples/building.hari) ([open in browser](https://hari.wiki/open/?file=building)).

```json
{
  "nonce": "fc985013cd3c2bd23af8fca0288dc30b",
  "recordedAt": "2024-09-20T11:00:00Z",
  "method": "observed",
  "identifier": {
    "scheme": "us-or-pdx-permit",
    "value": "BP-2024-8821"
  },
  "title": "Rooftop photovoltaic array and seismic parapet bracing",
  "status": "closed",
  "attachments": [
    {
      "name": "solar-permit-2024.txt",
      "mediaType": "text/plain",
      "sha256": "605871918055332b28c524c78ba9712ea08fc70ae1d300fc9c12a0c023b32f76"
    }
  ],
  "occurredOn": "2024-09-18"
}
```
