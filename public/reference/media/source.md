# media/source

> A journalistic source or corroboration record, usually marked privileged or confidential so public copies leave it out.

Its address in a file is `https://w3id.org/hari/media/source/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/media/source/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `eyewitness`, `document`, `official`, `whistleblower`, `data`, `expert`, `other` | What sort of source it is. |
| `reliability` | word | no | `primary`, `corroborated`, `uncorroborated`, `disputed` | Editorial assessment of reliability. |
| `corroborated` | true or false | no |  | Whether at least one independent source corroborated it. |
| `summary` | text, up to 4000 | yes |  | What the source established, without naming protected people outside core/party. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the news capture](https://hari.wiki/examples/media.hari) ([open in browser](https://hari.wiki/open/?file=media)).

```json
{
  "nonce": "33ea2b6be661d318db14a0578f433e8d",
  "recordedAt": "2026-04-02T08:00:00Z",
  "method": "observed",
  "category": "official",
  "reliability": "corroborated",
  "corroborated": true,
  "summary": "Port Authority tide-gauge telemetry log confirming 4.1 m surge."
}
```
