# core/genesis

> The first statement, which starts a record. Its fingerprint is the record's id, for good.

Its address in a file is `https://w3id.org/hari/core/genesis/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/core/genesis/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `nonce` | text | yes | `^[0-9a-f]{32,}$` | Random characters, new for each statement, so nobody can guess a statement that was left out. |
| `recordedAt` | date and time (UTC) | yes |  | When it was written down, by the signer's own clock. |
| `method` | word | yes | `observed`, `reported`, `device`, `laboratory`, `imported` | How the signer came to know it. |
| `vocabulary` | text | yes | `^[a-z][a-z0-9_-]{1,39}$` | What the record is about, which decides the kinds of statement it can hold. Known values are listed in vocabularies.json. |
| `subjectKind` | text | yes | `^[a-z][a-z0-9_-]{1,39}$` | What sort of subject this record is about. Allowed values per vocabulary are listed in vocabularies.json. |

These are all its fields: it takes none of the shared ones below. Known `vocabulary` and `subjectKind` pairs (from `vocabularies.json`): `animal`: `individual`, `group`; `property`: `property`, `building`, `unit`, `land`; `case`: `matter`; `machinery`: `machine`, `vehicle`, `aircraft`, `vessel`, `component`; `valuable`: `jewelry`, `gemstone`, `watch`, `artwork`, `collectible`, `item`; `education`: `learner`; `research`: `study`, `paper`, `dataset`, `artifact`, `trial`; `curriculum`: `program`, `course`, `module`, `framework`, `qualification`; `creative`: `artwork`, `edition`, `music`, `film`, `literature`, `photography`, `design`, `digital_work`; `supply`: `batch`, `lot`, `product`, `shipment`, `material`; `infrastructure`: `bridge`, `elevator`, `boiler`, `utility`, `structure`, `system`; `health`: `patient`; `ai`: `model`, `checkpoint`, `dataset`, `system`, `agent`; `environment`: `project`, `site`, `credit_batch`, `easement`, `watershed`; `media`: `capture`, `report`, `broadcast`, `claim`, `archive`; `logbook`: `pilot`, `mariner`, `operator`, `practitioner`; `organization`: `company`, `nonprofit`, `cooperative`, `association`, `hoa`; `hardware`: `device`, `server`, `hsm`, `voting_machine`, `iot`, `sensor`; `estate`: `estate`, `trust`, `archive`, `heirloom_collection`.

## Example

From [the cow](https://hari.wiki/examples/clover.hari) ([open in browser](https://hari.wiki/open/?file=clover)).

```json
{
  "nonce": "f6052d9374161e36e1121f957b4a6365",
  "recordedAt": "2027-01-01T12:00:00Z",
  "method": "observed",
  "vocabulary": "animal",
  "subjectKind": "individual"
}
```
