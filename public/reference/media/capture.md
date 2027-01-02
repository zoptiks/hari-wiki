# media/capture

> Provenance of an original photograph, video, audio recording or field capture.

Its address in a file is `https://w3id.org/hari/media/capture/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/media/capture/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `photo`, `video`, `audio`, `document_scan`, `satellite`, `sensor`, `other` | What sort of media capture it is. |
| `title` | text, up to 300 | yes |  | Short description of what was captured. |
| `capturedOn` | day, month or year | no |  | When it was captured: only as much as is known. |
| `location` | text, up to 300 | no |  | City, region or general area captured. |
| `deviceSummary` | text, up to 300 | no |  | Camera, recorder or capture pipeline without personal device serials. |
| `c2paManifestSha256` | SHA-256 fingerprint | no |  | SHA-256 digest of an accompanying C2PA Content Credentials manifest, if present. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the news capture](https://hari.wiki/examples/media.hari) ([open in browser](https://hari.wiki/open/?file=media)).

```json
{
  "nonce": "13eb54c7ffcea9b36731101b71b52de8",
  "recordedAt": "2026-04-02T07:18:00Z",
  "method": "observed",
  "category": "photo",
  "title": "Dawn floodwall breach inspection at South Harbor",
  "location": "South Harbor, Pier 9",
  "attachments": [
    {
      "name": "capture-c2pa-summary.txt",
      "mediaType": "text/plain",
      "sha256": "9b081e2e348dddf315cfc5144e146d203ebb89db7885fe04667e521ae6a0c1d4"
    }
  ],
  "occurredAt": "2026-04-02T07:02:11Z"
}
```
