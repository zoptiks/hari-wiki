---
title: Vocabularies & domains
description: All 20 vocabularies in .hari—3 draft domains, 16 proposal domains, and core—plus maturity stages and external classification codes.
---

Every `.hari` record declares one domain vocabulary in its
[`core/genesis`](/reference/core/genesis/) statement. Inside that record,
statements may use any [`core`](/reference/#core) kind plus any kind from the
record's own vocabulary. One reader handles all of them using the same rules.

## Maturity stages

Vocabularies move through three maturity stages recorded in
[`vocabularies.json`](https://github.com/zoptiks/hari/blob/main/vocabularies.json):

| Stage | Meaning |
| --- | --- |
| **`draft`** | Core protocol (`core`) and the three original reference domains (`animal`, `property`, `case`). Exercised by full test suites and subject to v0.1 feedback. |
| **`proposal`** | Sixteen additional domains sharing the same v0.1 core envelope, schemas, role bindings, and signed test vectors. Open for real-world review before promotion to `draft`. |
| **`1.0`** | Frozen schemas and compatibility guarantees (planned after real-world pilots across vocabularies). |

Because `core/genesis` validates vocabulary names against `vocabularies.json`
rather than a hardcoded enum, new domains can be added without republishing the
core genesis schema.

## Core vocabulary (`draft`)

Eight universal kinds available in every record:

- [`core/genesis`](/reference/core/genesis/) — Starts the record and fixes its
  `id`, `vocabulary`, and `subjectKind`.
- [`core/identifier`](/reference/core/identifier/) — External IDs (microchips,
  parcel numbers, serial numbers, VINs, DOIs, ORCIDs, dockets).
- [`core/measurement`](/reference/core/measurement/) — Quantitative readings
  with units (hours, weights, tolerances, lab metrics).
- [`core/party`](/reference/core/party/) — Names and capacities for opaque
  party IDs, isolated so PII can be withheld cleanly.
- [`core/link`](/reference/core/link/) — Directed pointer to another `.hari`
  record or specific statement digest.
- [`core/endorsement`](/reference/core/endorsement/) — Independent agreement or
  dispute referencing an earlier statement.
- [`core/retraction`](/reference/core/retraction/) — Self-retraction by the
  party that signed an earlier statement.
- [`core/checkpoint`](/reference/core/checkpoint/) — Per-signer monotonic hash
  commitment to catch silent omissions.

## All 19 domain vocabularies

### Physical assets & real-world objects

| Vocabulary | Status | Subject kinds | Example |
| --- | --- | --- | --- |
| [`animal`](/reference/#animals) | `draft` | `individual`, `group` | [Clover the cow](/open/?file=clover) |
| [`property`](/reference/#property) | `draft` | `property`, `building`, `unit`, `land` | [A house](/open/?file=house) |
| [`machinery`](/reference/#machinery) | `proposal` | `machine`, `vehicle`, `aircraft`, `vessel`, `component` | [CNC mill](/open/?file=machine) |
| [`valuable`](/reference/#valuables) | `proposal` | `jewelry`, `gemstone`, `watch`, `artwork`, `collectible`, `item` | [Sapphire ring](/open/?file=ring) |
| [`infrastructure`](/reference/#infrastructure) | `proposal` | `bridge`, `elevator`, `boiler`, `utility`, `structure`, `system` | [Highway bridge](/open/?file=infrastructure) |
| [`hardware`](/reference/#hardware) | `proposal` | `device`, `server`, `hsm`, `voting_machine`, `iot`, `sensor` | [FIPS HSM](/open/?file=hardware) |
| [`supply`](/reference/#supply-chain) | `proposal` | `batch`, `lot`, `product`, `shipment`, `material` | [Coffee lot](/open/?file=supply) |

*Design rule:* Records that pass between owners (`property`, `machinery`,
`valuable`, `infrastructure`, `supply`) omit purchase prices and contract costs
so technical, safety, and provenance history travels freely. When a valuation is
needed (`valuable/valuation`), it lives in its own statement so a copy for a
buyer can leave it out.

### People, learning & health

| Vocabulary | Status | Subject kinds | Example |
| --- | --- | --- | --- |
| [`education`](/reference/#education) | `proposal` | `learner` | [Graduate record](/open/?file=learner) |
| [`health`](/reference/#health) | `proposal` | `patient` | [Patient summary](/open/?file=health) |
| [`logbook`](/reference/#logbooks) | `proposal` | `pilot`, `mariner`, `operator`, `practitioner` | [Pilot logbook](/open/?file=logbook) |

*Design rule:* Person-centered records never embed names in individual facts—names
stay in `core/party`, billing has no place in `health`, and credentials,
allergies, immunizations, and log entries support salted `holderCommitment` so
one person cannot present another's signed statement. See
[Privacy & holder commitments](/guides/privacy/).

### Knowledge, culture & AI

| Vocabulary | Status | Subject kinds | Example |
| --- | --- | --- | --- |
| [`research`](/reference/#research) | `proposal` | `study`, `paper`, `dataset`, `artifact`, `trial` | [Materials study](/open/?file=research) |
| [`curriculum`](/reference/#curriculum) | `proposal` | `program`, `course`, `module`, `framework`, `qualification` | [Civil Eng B.S.](/open/?file=curriculum) |
| [`creative`](/reference/#creative-works) | `proposal` | `artwork`, `edition`, `music`, `film`, `literature`, `photography`, `design`, `digital_work` | [Numbered photo](/open/?file=creative) |
| [`ai`](/reference/#ai-models) | `proposal` | `model`, `checkpoint`, `dataset`, `system`, `agent` | [AI model](/open/?file=ai) |
| [`media`](/reference/#media) | `proposal` | `capture`, `report`, `broadcast`, `claim`, `archive` | [News capture](/open/?file=media) |

### Law, organizations & environment

| Vocabulary | Status | Subject kinds | Example |
| --- | --- | --- | --- |
| [`case`](/reference/#legal-cases) | `draft` | `matter` | [Legal case](/open/?file=case) |
| [`organization`](/reference/#organizations) | `proposal` | `company`, `nonprofit`, `cooperative`, `association`, `hoa` | [Cooperative](/open/?file=organization) |
| [`estate`](/reference/#estates) | `proposal` | `estate`, `trust`, `archive`, `heirloom_collection` | [Family estate](/open/?file=estate) |
| [`environment`](/reference/#environment) | `proposal` | `project`, `site`, `credit_batch`, `easement`, `watershed` | [Forest project](/open/?file=environment) |

## Attaching external classification codes

Every non-genesis statement accepts an optional `codes` array using the shared
[`identifier`](/reference/shared/#identifier) shape (`{ scheme, value }`). Use
`codes` to connect plain-language `.hari` facts to industry taxonomies without
bloating core schemas:

```json
{
  "title": "Hemoglobin A1c",
  "result": "5.4 %",
  "codes": [
    { "scheme": "loinc", "value": "4548-4" },
    { "scheme": "snomedct", "value": "43396009" }
  ]
}
```

Common schemes across domains:

- **Health:** `snomedct`, `loinc`, `rxnorm`, `icd11`, `cvx`
- **Education & curriculum:** `isced`, `cip`, `esco`, `onet`
- **Supply & machinery:** `hs`, `unspsc`, `gtin`, `iso3166-2`
- **Research & creative:** `doi`, `orcid`, `isni`, `issn`, `spdx`
- **Hardware & AI:** `cve`, `cwe`, `cpe`, `purl`

## Machine-readable registry (`vocabularies.json`)

Generic viewers and validators don't need to hardcode domain logic.
[`vocabularies.json`](https://github.com/zoptiks/hari/blob/main/vocabularies.json)
publishes four tables for all 20 vocabularies:

1. **`vocabularies`** — Status, summary, allowed `subjectKinds`, and `kinds`.
2. **`roles`** — Which trust-policy roles qualify for level 3 on each
   `vocabulary:kind`.
3. **`authorityPartyFields`** — Which predicate field (`issuer`, `institution`,
   `maker`, `body`, `publisher`, etc.) must match the signer's party to earn
   level 3.
4. **`display`** — Generic UI hints (`label`, `titleField`, `categoryField`,
   `statusField`, `summaryField`) so any viewer can render unfamiliar domains
   cleanly.

Browse every kind and field in [Every kind of fact](/reference/).
