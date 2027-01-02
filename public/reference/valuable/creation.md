# valuable/creation

> Who made it, where it came from or what edition it belongs to. It states at least one of these.

Its address in a file is `https://w3id.org/hari/valuable/creation/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/valuable/creation/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `maker` | [party](https://hari.wiki/reference/shared/#party) | no |  | The jeweler, watchmaker, artist, mint or house that made it. |
| `origin` | text, up to 300 | no |  | Where it was made, mined or sourced. |
| `edition` | text, up to 100 | no |  | Its place in an edition or series, such as 12/50. |
| `style` | text, up to 200 | no |  | The period, movement or collection. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the sapphire ring](https://hari.wiki/examples/ring.hari) ([open in browser](https://hari.wiki/open/?file=ring)).

```json
{
  "nonce": "6ae12ea1da8daf08b7165a6aec27dc24",
  "recordedAt": "2023-05-01T10:15:00Z",
  "method": "observed",
  "maker": {
    "id": "example-jeweler",
    "kind": "organization"
  },
  "origin": "Zurich, Switzerland",
  "edition": "Unique piece 1/1",
  "style": "Art Deco revival",
  "occurredOn": "2023-04-20"
}
```
