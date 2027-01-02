# logbook/entry

> A single logged flight, sea watch, voyage, dive or operational shift.

Its address in a file is `https://w3id.org/hari/logbook/entry/v0.1`. Check one against its [JSON Schema](https://hari.wiki/schema/logbook/entry/v0.1.json).

## Fields

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `flight`, `sea_service`, `dive`, `equipment_operation`, `simulator`, `training`, `instruction_given`, `maintenance_duty`, `other` | What sort of logged activity it was. |
| `title` | text, up to 300 | yes |  | Route, vessel, aircraft type or duty summary. |
| `craftRecord` | record id | no |  | Optional .hari record id of the aircraft, vessel or machine operated. |
| `craftIdentifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Tail number, IMO number or machine serial. |
| `role` | text, up to 100 | no |  | Capacity served, such as PIC, Second Officer or Lead Diver. |
| `hours` | number | yes | 0 or more | Duration in hours. |
| `distance` | number | no | 0 or more | Distance covered, if applicable. |
| `distanceUnit` | text, up to 20 | no |  | Distance unit, such as nmi, km or mi. |
| `locationFrom` | text, up to 100 | no |  | Departure airport, port or site code. |
| `locationTo` | text, up to 100 | no |  | Arrival airport, port or site code. |
| `supervisor` | [party](https://hari.wiki/reference/shared/#party) | no |  | Captain, instructor or employer signing off. |
| `holderCommitment` | [commitment](https://hari.wiki/reference/shared/#commitment) | no |  | Optional salted hash binding this entry to the practitioner. |

It also takes the [shared fields](https://hari.wiki/reference/shared.md#shared-fields), such as when it happened and any attachments.

## Example

From [the pilot logbook](https://hari.wiki/examples/logbook.hari) ([open in browser](https://hari.wiki/open/?file=logbook)).

```json
{
  "nonce": "8f9c151479ce05d4dad45cc1076b364f",
  "recordedAt": "2026-01-12T20:00:00Z",
  "method": "observed",
  "category": "flight",
  "title": "KPDX to KSEA — Actual IMC ILS RWY 16R",
  "hours": 1.8,
  "holderCommitment": {
    "alg": "sha256",
    "value": "cb78c826a28f8f68a8530600cefeeb1eb3cbaa5115a9e3a4fb9b277eb62a9793"
  },
  "occurredOn": "2026-01-12"
}
```
