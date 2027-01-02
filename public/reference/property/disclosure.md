# property/disclosure

> Something the next owner should be told.

Its address in a file is `https://w3id.org/hari/property/disclosure/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/property/disclosure/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `subject` | word | yes | `flood`, `fire`, `lead_paint`, `asbestos`, `mold`, `radon`, `pests`, `foundation`, `roof`, `water`, `boundary`, `other` | What the question is about. |
| `answer` | word | yes | `yes`, `no`, `unknown` | Whether it applies. Unknown is an honest answer. |
| `details` | text, up to 4000 | no |  | More about it: when, where and what was done. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the house](https://hari.wiki/examples/house.hari) ([open in browser](https://hari.wiki/open/?file=house)).

```json
{
  "nonce": "3478dc3e2354dd997d2e776f2afa4284",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "subject": "flood",
  "answer": "no"
}
```
