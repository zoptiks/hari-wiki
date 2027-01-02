# Vocabularies & domains

> All 20 vocabularies in .hari—3 draft domains, 16 proposal domains, and core—plus maturity stages and external classification codes.

Every `.hari` record declares one domain vocabulary in its
[`core/genesis`](https://hari.wiki/reference/core/genesis/) statement. Inside that record,
statements may use any [`core`](https://hari.wiki/reference/#core) kind plus any kind from the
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

- [`core/genesis`](https://hari.wiki/reference/core/genesis/) — Starts the record and fixes its
  `id`, `vocabulary`, and `subjectKind`.
- [`core/identifier`](https://hari.wiki/reference/core/identifier/) — External IDs (microchips,
  parcel numbers, serial numbers, VINs, DOIs, ORCIDs, dockets).
- [`core/measurement`](https://hari.wiki/reference/core/measurement/) — Quantitative readings
  with units (hours, weights, tolerances, lab metrics).
- [`core/party`](https://hari.wiki/reference/core/party/) — Names and capacities for opaque
  party IDs, isolated so PII can be withheld cleanly.
- [`core/link`](https://hari.wiki/reference/core/link/) — Directed pointer to another `.hari`
  record or specific statement digest.
- [`core/endorsement`](https://hari.wiki/reference/core/endorsement/) — Independent agreement or
  dispute referencing an earlier statement.
- [`core/retraction`](https://hari.wiki/reference/core/retraction/) — Self-retraction by the
  party that signed an earlier statement.
- [`core/checkpoint`](https://hari.wiki/reference/core/checkpoint/) — Per-signer monotonic hash
  commitment to catch silent omissions.

## All 19 domain vocabularies

### Physical assets & real-world objects

| Vocabulary | Status | Subject kinds | Example |
| --- | --- | --- | --- |
| [`animal`](https://hari.wiki/reference/#animals) | `draft` | `individual`, `group` | [Clover the cow](https://hari.wiki/open/?file=clover) |
| [`property`](https://hari.wiki/reference/#property) | `draft` | `property`, `building`, `unit`, `land` | [A house](https://hari.wiki/open/?file=house) |
| [`machinery`](https://hari.wiki/reference/#machinery) | `proposal` | `machine`, `vehicle`, `aircraft`, `vessel`, `component` | [CNC mill](https://hari.wiki/open/?file=machine) |
| [`valuable`](https://hari.wiki/reference/#valuables) | `proposal` | `jewelry`, `gemstone`, `watch`, `artwork`, `collectible`, `item` | [Sapphire ring](https://hari.wiki/open/?file=ring) |
| [`infrastructure`](https://hari.wiki/reference/#infrastructure) | `proposal` | `bridge`, `elevator`, `boiler`, `utility`, `structure`, `system` | [Highway bridge](https://hari.wiki/open/?file=infrastructure) |
| [`hardware`](https://hari.wiki/reference/#hardware) | `proposal` | `device`, `server`, `hsm`, `voting_machine`, `iot`, `sensor` | [FIPS HSM](https://hari.wiki/open/?file=hardware) |
| [`supply`](https://hari.wiki/reference/#supply-chain) | `proposal` | `batch`, `lot`, `product`, `shipment`, `material` | [Coffee lot](https://hari.wiki/open/?file=supply) |

*Design rule:* Records that pass between owners (`property`, `machinery`,
`valuable`, `infrastructure`, `supply`) omit purchase prices and contract costs
so technical, safety, and provenance history travels freely. When a valuation is
needed (`valuable/valuation`), it lives in its own statement so a copy for a
buyer can leave it out.

### People, learning & health

| Vocabulary | Status | Subject kinds | Example |
| --- | --- | --- | --- |
| [`education`](https://hari.wiki/reference/#education) | `proposal` | `learner` | [Graduate record](https://hari.wiki/open/?file=learner) |
| [`health`](https://hari.wiki/reference/#health) | `proposal` | `patient` | [Patient summary](https://hari.wiki/open/?file=health) |
| [`logbook`](https://hari.wiki/reference/#logbooks) | `proposal` | `pilot`, `mariner`, `operator`, `practitioner` | [Pilot logbook](https://hari.wiki/open/?file=logbook) |

*Design rule:* Person-centered records never embed names in individual facts—names
stay in `core/party`, billing has no place in `health`, and credentials,
allergies, immunizations, and log entries support salted `holderCommitment` so
one person cannot present another's signed statement. See
[Privacy & holder commitments](https://hari.wiki/guides/privacy/).

### Knowledge, culture & AI

| Vocabulary | Status | Subject kinds | Example |
| --- | --- | --- | --- |
| [`research`](https://hari.wiki/reference/#research) | `proposal` | `study`, `paper`, `dataset`, `artifact`, `trial` | [Materials study](https://hari.wiki/open/?file=research) |
| [`curriculum`](https://hari.wiki/reference/#curriculum) | `proposal` | `program`, `course`, `module`, `framework`, `qualification` | [Civil Eng B.S.](https://hari.wiki/open/?file=curriculum) |
| [`creative`](https://hari.wiki/reference/#creative-works) | `proposal` | `artwork`, `edition`, `music`, `film`, `literature`, `photography`, `design`, `digital_work` | [Numbered photo](https://hari.wiki/open/?file=creative) |
| [`ai`](https://hari.wiki/reference/#ai-models) | `proposal` | `model`, `checkpoint`, `dataset`, `system`, `agent` | [AI model](https://hari.wiki/open/?file=ai) |
| [`media`](https://hari.wiki/reference/#media) | `proposal` | `capture`, `report`, `broadcast`, `claim`, `archive` | [News capture](https://hari.wiki/open/?file=media) |

### Law, organizations & environment

| Vocabulary | Status | Subject kinds | Example |
| --- | --- | --- | --- |
| [`case`](https://hari.wiki/reference/#legal-cases) | `draft` | `matter` | [Legal case](https://hari.wiki/open/?file=case) |
| [`organization`](https://hari.wiki/reference/#organizations) | `proposal` | `company`, `nonprofit`, `cooperative`, `association`, `hoa` | [Cooperative](https://hari.wiki/open/?file=organization) |
| [`estate`](https://hari.wiki/reference/#estates) | `proposal` | `estate`, `trust`, `archive`, `heirloom_collection` | [Family estate](https://hari.wiki/open/?file=estate) |
| [`environment`](https://hari.wiki/reference/#environment) | `proposal` | `project`, `site`, `credit_batch`, `easement`, `watershed` | [Forest project](https://hari.wiki/open/?file=environment) |

## Attaching external classification codes

Every non-genesis statement accepts an optional `codes` array using the shared
[`identifier`](https://hari.wiki/reference/shared/#identifier) shape (`{ scheme, value }`). Use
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

Browse every kind and field in [Every kind of fact](https://hari.wiki/reference/).
