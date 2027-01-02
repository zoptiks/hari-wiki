# education/honor

> An award, scholarship, fellowship or academic distinction.

Its address in a file is `https://w3id.org/hari/education/honor/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/education/honor/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `issuer` | [party](https://hari.wiki/reference/shared/#party) | yes |  | Who granted it. |
| `title` | text, up to 300 | yes |  | The name of the honor or award. |
| `details` | text, up to 2000 | no |  | What it was given for. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the graduate](https://hari.wiki/examples/learner.hari) ([open in browser](https://hari.wiki/open/?file=learner)).

```json
{
  "nonce": "e27aafdb834bf3b21c31dbfa3f190281",
  "recordedAt": "2025-04-15T10:00:00Z",
  "method": "observed",
  "issuer": {
    "id": "example-state-uni",
    "kind": "organization"
  },
  "title": "Tau Beta Pi Engineering Honor Society",
  "details": "Inducted top eighth of junior civil engineering class.",
  "occurredOn": "2025-04-12"
}
```
