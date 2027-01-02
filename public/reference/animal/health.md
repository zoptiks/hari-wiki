# animal/health

> Something a vet, owner or keeper did or found about its health.

Its address in a file is `https://w3id.org/hari/animal/health/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/animal/health/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `vaccination`, `examination`, `diagnosis`, `treatment`, `medication`, `surgery`, `test`, `necropsy` | What sort of health event it was. |
| `title` | text, up to 300 | yes |  | What was done or found, in a few words. |
| `product` | text, up to 300 | no |  | The medicine or vaccine used. |
| `batch` | text, up to 100 | no |  | The batch or lot number on the package. |
| `dose` | text, up to 200 | no |  | How much was given. |
| `result` | text, up to 1000 | no |  | What came of it. |
| `nextDueOn` | day, month or year | no |  | When it should be done again. |
| `withdrawals` | list of groups of fields | no |  | For farm animals: what can't be sold for a while after a medicine. |
| `withdrawals[].product` | word | yes | `meat`, `milk`, `eggs`, `honey`, `other` | What can't be sold. |
| `withdrawals[].until` | day | yes |  | The last day it can't be sold. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The chip or tag read at the time, to be sure it was this animal. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the cow](https://hari.wiki/examples/clover.hari) ([open in browser](https://hari.wiki/open/?file=clover)).

```json
{
  "nonce": "439780b1507ef6fd2c8d700786cfd70e",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "occurredOn": "2026-12-02",
  "attachments": [
    {
      "sha256": "4c9f7061f38025a6511239e9a0d87020f78ba8a6df8f4fffbe9ba931dd08b0e5",
      "mediaType": "text/plain",
      "name": "certificate.txt"
    }
  ],
  "category": "vaccination",
  "title": "BVD vaccine"
}
```
