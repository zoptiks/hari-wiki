# research/replication

> An independent attempt to reproduce or replicate the study's findings.

Its address in a file is `https://w3id.org/hari/research/replication/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/research/replication/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `direct`, `conceptual`, `computational`, `partial` | What kind of replication was attempted. |
| `outcome` | word | yes | `replicated`, `partially_replicated`, `not_replicated`, `inconclusive` | What the replication found. |
| `target` | SHA-256 fingerprint | no |  | The digest of the publication or artifact statement being replicated, if any. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | The laboratory or group that ran the replication. |
| `summary` | text, up to 4000 | yes |  | Methods, deviations and comparison with the original results. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the study](https://hari.wiki/examples/research.hari) ([open in browser](https://hari.wiki/open/?file=research)).

```json
{
  "nonce": "4e927461e968d59d4417cf4a3d23631d",
  "recordedAt": "2026-04-20T15:00:00Z",
  "method": "observed",
  "type": "direct",
  "outcome": "replicated",
  "summary": "Independent lab reproduced 96.2% tensile retention across 40 test cylinders.",
  "occurredOn": "2026-04-18"
}
```
