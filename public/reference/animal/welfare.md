# animal/welfare

> How well it is doing, judged by a named method.

Its address in a file is `https://w3id.org/hari/animal/welfare/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/animal/welfare/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `framework` | text, up to 200 | yes |  | The method used to judge, such as Five Domains. |
| `result` | text, up to 1000 | yes |  | What the assessment found. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the Border Collie](https://hari.wiki/examples/dog.hari) ([open in browser](https://hari.wiki/open/?file=dog)).

```json
{
  "nonce": "7f178a963448f878efc97c644a18dcc9",
  "recordedAt": "2022-05-02T11:00:00Z",
  "method": "observed",
  "framework": "Five Domains Assessment",
  "result": "Exceeds baseline across nutrition, environment, and behavior",
  "occurredOn": "2022-05-01"
}
```
