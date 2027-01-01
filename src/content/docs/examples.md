---
title: Example files
description: All 22 signed .hari and .hari.zip test vectors—covering every vocabulary plus key lifecycle, checkpoints, and cross-issuer trust rules.
---

Everyone and everything in these **22 files** is made up. The private keys
weren't kept, so nobody can add to them. Click any record name to inspect it
directly in the browser with [Open a file](/open/).

## Draft vocabularies

| Record | Vocabulary | What it shows | Files |
| --- | --- | --- | --- |
| [Clover, a cow](/open/?file=clover) | `animal` | An ear tag and a vet-signed vaccination with certificate | [.hari](/examples/clover.hari), [.hari.zip](/examples/clover.hari.zip), [expected](/examples/clover.expected.json) |
| [A house](/open/?file=house) | `property` | A repair, an inspection, and a flood answer the inspector disputes | [.hari](/examples/house.hari), [.hari.zip](/examples/house.hari.zip), [expected](/examples/house.expected.json) |
| [A legal case](/open/?file=case) | `case` | Exhibit custody, links to the two records above, and one privileged fact withheld | [.hari](/examples/case.hari), [.hari.zip](/examples/case.hari.zip), [expected](/examples/case.expected.json) |

## Proposal vocabularies (16 domains)

| Record | Vocabulary | What it shows | Files |
| --- | --- | --- | --- |
| [CNC mill](/open/?file=machine) | `machinery` | Maker spec, operating hours, service, and ISO/IEC 17025 lab calibration | [.hari](/examples/machine.hari), [.hari.zip](/examples/machine.hari.zip), [expected](/examples/machine.expected.json) |
| [Sapphire ring](/open/?file=ring) | `valuable` | Gem-lab grading, confidential appraisal, provenance, and disputed disclosure | [.hari](/examples/ring.hari), [.hari.zip](/examples/ring.hari.zip), [expected](/examples/ring.expected.json) |
| [Graduate](/open/?file=learner) | `education` | Issuer-bound party & `holderCommitment`, degree, board exam, license, withheld course | [.hari](/examples/learner.hari), [.hari.zip](/examples/learner.hari.zip), [expected](/examples/learner.expected.json) |
| [Materials study](/open/?file=research) | `research` | Pre-registration, IRB exemption, CSV dataset, publication, and lab replication | [.hari](/examples/research.hari), [.hari.zip](/examples/research.hari.zip), [expected](/examples/research.expected.json) |
| [Civil Eng B.S.](/open/?file=curriculum) | `curriculum` | ISCED-coded overview, learning outcomes, syllabus, and accreditation with `statusCheck` | [.hari](/examples/curriculum.hari), [.hari.zip](/examples/curriculum.hari.zip), [expected](/examples/curriculum.expected.json) |
| [Numbered photo](/open/?file=creative) | `creative` | Work details, contributor credit, edition size, rights, exhibition, and master attribution | [.hari](/examples/creative.hari), [.hari.zip](/examples/creative.hari.zip), [expected](/examples/creative.expected.json) |
| [Coffee lot](/open/?file=supply) | `supply` | Origin, HS-coded spec, lab COA, organic certification, and sealed custody | [.hari](/examples/supply.hari), [.hari.zip](/examples/supply.hari.zip), [expected](/examples/supply.expected.json) |
| [Highway bridge](/open/?file=infrastructure) | `infrastructure` | Stamped design, HL-93 load rating, biennial inspection, and DOT permit with `statusCheck` | [.hari](/examples/infrastructure.hari), [.hari.zip](/examples/infrastructure.hari.zip), [expected](/examples/infrastructure.expected.json) |
| [Patient summary](/open/?file=health) | `health` | Clinician-bound party, `holderCommitment` allergy & vaccine, LOINC A1c, withheld condition | [.hari](/examples/health.hari), [.hari.zip](/examples/health.hari.zip), [expected](/examples/health.expected.json) |
| [AI model](/open/?file=ai) | `ai` | Model card, independent red-team evaluation, disclosure, and EU AI Act conformity | [.hari](/examples/ai.hari), [.hari.zip](/examples/ai.hari.zip), [expected](/examples/ai.expected.json) |
| [Forest project](/open/?file=environment) | `environment` | Site baseline, carbon credit issuance, ISO 14064-3 MRV audit, and wildfire reversal | [.hari](/examples/environment.hari), [.hari.zip](/examples/environment.hari.zip), [expected](/examples/environment.expected.json) |
| [News capture](/open/?file=media) | `media` | Capture with C2PA summary, geolocation verification, publication, and withheld source | [.hari](/examples/media.hari), [.hari.zip](/examples/media.hari.zip), [expected](/examples/media.expected.json) |
| [Pilot logbook](/open/?file=logbook) | `logbook` | Examiner-bound party, IFR flight entry with `holderCommitment`, and checkride | [.hari](/examples/logbook.hari), [.hari.zip](/examples/logbook.hari.zip), [expected](/examples/logbook.expected.json) |
| [Cooperative](/open/?file=organization) | `organization` | Formation, board security resolution, and independent SOC 2 Type II audit | [.hari](/examples/organization.hari), [.hari.zip](/examples/organization.hari.zip), [expected](/examples/organization.expected.json) |
| [FIPS HSM](/open/?file=hardware) | `hardware` | Factory build with CycloneDX HBOM, FIPS 140-3 attestation, firmware, tamper seal, VEX | [.hari](/examples/hardware.hari), [.hari.zip](/examples/hardware.hari.zip), [expected](/examples/hardware.expected.json) |
| [Family estate](/open/?file=estate) | `estate` | Executed will, notarized witness, inventory linked to `house.hari`, and probate order | [.hari](/examples/estate.hari), [.hari.zip](/examples/estate.hari.zip), [expected](/examples/estate.expected.json) |

## Protocol & security vectors

| Record | What it tests | Files |
| --- | --- | --- |
| [Cross-issuer check](/open/?file=cross-issuer) | **Signer-to-party binding:** a trusted `institution` signing a degree claiming another `issuer` stays at level 1 instead of rising to level 3 | [.hari](/examples/cross-issuer.hari), [.hari.zip](/examples/cross-issuer.hari.zip), [expected](/examples/cross-issuer.expected.json) |
| [Checkpoint check](/open/?file=checkpoint) | **Completeness:** `core/checkpoint`, `codes`, and `statusCheck` on a machinery record so silent omission by a holder is caught | [.hari](/examples/checkpoint.hari), [.hari.zip](/examples/checkpoint.hari.zip), [expected](/examples/checkpoint.expected.json) |
| [Key lifecycle](/open/?file=key-lifecycle) | **Rotation & compromise:** a rotated key with a pre-rotation RFC 3161 timestamp stays level 3; an untimestamped compromised key drops to level 0 | [.hari](/examples/key-lifecycle.hari), [.hari.zip](/examples/key-lifecycle.hari.zip), [expected](/examples/key-lifecycle.expected.json) |

Each `.hari.zip` also carries any attachments its record names.

## Check your reader

1. Load the signers and key lifecycles from [keys.json](/examples/keys.json).
2. Read all 22 vectors, both as `.hari` and as `.hari.zip`.
3. Compare against every `*.expected.json` linked above.

Each expected answer lists the record's `id`, `vocabulary`, `withheld` count,
packed `attachments`, and every fact's `digest`, trust `level`, valid
`signedBy`, `isDisputed`, and `isRetracted`. A reader that differs on any of
them isn't finished.

The example files can change until version 1.
