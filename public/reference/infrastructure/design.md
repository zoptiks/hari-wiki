# infrastructure/design

> What the structure or system is built to do: engineering code, materials and capacity. It states at least one of these.

Its address in a file is `https://w3id.org/hari/infrastructure/design/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/infrastructure/design/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `bridge`, `tunnel`, `dam`, `elevator`, `escalator`, `boiler`, `pressure_vessel`, `fire_suppression`, `electrical_grid`, `water_system`, `other` | What sort of structure or system it is. |
| `title` | text, up to 300 | no |  | Name or designation of the asset. |
| `standard` | text, up to 200 | no |  | Design code followed, such as ASME BPVC, AASHTO or EN 81. |
| `engineer` | [party](https://hari.wiki/reference/shared/#party) | no |  | The engineer or firm of record. |
| `builtOn` | day, month or year | no |  | When construction or installation finished. |
| `location` | text, up to 300 | no |  | City, corridor, site or coordinates. |
| `summary` | text, up to 4000 | no |  | Materials, spans, pressure rating or system overview. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the bridge](https://hari.wiki/examples/infrastructure.hari) ([open in browser](https://hari.wiki/open/?file=infrastructure)).

```json
{
  "nonce": "b311a0dd9e2aab01453e810dea9c85fc",
  "recordedAt": "2018-04-01T09:10:00Z",
  "method": "observed",
  "category": "bridge",
  "title": "Alder Creek Composite Steel-Girder Span",
  "engineer": {
    "id": "example-bridge-pe",
    "kind": "person"
  },
  "summary": "Two-span 84 m weathering-steel girder bridge with reinforced concrete deck.",
  "occurredOn": "2018-03-15"
}
```
