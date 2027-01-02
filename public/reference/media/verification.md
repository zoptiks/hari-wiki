# media/verification

> Geolocation, chronolocation, metadata or forensic authenticity check.

Its address in a file is `https://w3id.org/hari/media/verification/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/media/verification/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `geolocation`, `chronolocation`, `forensic`, `metadata`, `chain_check`, `synthetic_detection`, `other` | What sort of check it was. |
| `methodSummary` | text, up to 500 | no |  | Tools, landmarks, shadows or cross-references checked. |
| `verdict` | word | yes | `verified`, `likely_authentic`, `inconclusive`, `altered`, `misattributed`, `synthetic` | What the verifier concluded. |
| `result` | text, up to 2000 | yes |  | Detailed verification findings. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the news capture](https://hari.wiki/examples/media.hari) ([open in browser](https://hari.wiki/open/?file=media)).

```json
{
  "nonce": "e8f562e596a20d2b65c90d43f5f3f63d",
  "recordedAt": "2026-04-02T10:30:00Z",
  "method": "observed",
  "category": "geolocation",
  "methodSummary": "Matched Pier 9 crane silhouette, tidal shadows, and AIS ship positions.",
  "verdict": "verified",
  "result": "Confirmed captured at Pier 9 between 07:00 and 07:05 UTC on 2026-04-02.",
  "occurredOn": "2026-04-02"
}
```
