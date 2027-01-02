# machinery/specification

> What the machine is: make, model, build and ratings. It states at least one of these.

Its address in a file is `https://w3id.org/hari/machinery/specification/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/machinery/specification/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `industrial`, `agricultural`, `construction`, `vehicle`, `aircraft`, `vessel`, `medical`, `laboratory`, `energy`, `other` | What sort of machine it is. |
| `make` | text, up to 200 | no |  | The manufacturer or builder. |
| `model` | text, up to 200 | no |  | The model name or number. |
| `variant` | text, up to 200 | no |  | The trim, series or configuration. |
| `builtOn` | day, month or year | no |  | The day, month or year it was built: only as much as is known. |
| `originCountry` | text | no | `^[A-Z]{2}$` | Where it was built, as two capital letters such as DE. |
| `summary` | text, up to 4000 | no |  | A description in words: capacity, fuel, power or materials. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the CNC mill](https://hari.wiki/examples/machine.hari) ([open in browser](https://hari.wiki/open/?file=machine)).

```json
{
  "nonce": "56de3bfe3c3df4428f87cd861a8f77e3",
  "recordedAt": "2022-03-01T08:10:00Z",
  "method": "observed",
  "category": "industrial",
  "make": "Apex Machine Tools",
  "model": "VF-2SS 5-Axis",
  "builtOn": "2022-02",
  "originCountry": "US",
  "summary": "High-speed vertical machining center, 12,000 RPM inline spindle",
  "codes": [
    {
      "scheme": "unspsc",
      "value": "23241600"
    }
  ]
}
```
