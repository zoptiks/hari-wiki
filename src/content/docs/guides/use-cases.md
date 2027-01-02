---
title: Use cases & comparisons
description: Where .hari shines—property handovers, equipment logbooks, animal records, portable credentials, AI audits, legal custody—and why choose it over PDFs, SaaS portals, blockchains, or single-claim VCs.
---

`.hari` is built for one recurring problem: **proving the history of something
that changes hands, outlives software vendors, and involves multiple
independent parties who do not share a database**—without a blockchain, a
central registry, or cloud lock-in.

## Where `.hari` shines

### 1. Real estate, homes & civil infrastructure (`property`, `infrastructure`)

When a home or commercial building changes hands, maintenance records, roof
warranties, permits, radon tests, and inspection findings usually vanish into
scattered PDFs or retired software accounts.

With `.hari`, contractors, inspectors, and municipalities each sign their own
facts onto one portable `house.hari.zip` that passes cleanly to the next owner.
Tenant names, rents, and commercial invoices have no place in the schema, so
the record stays portable across decades of ownership. The same model covers
bridges, elevators, boilers, dams, and fire-suppression systems whose safety
inspections must survive operator handovers.

Try the live examples: [the house](/open/?file=house),
[the mixed-use building](/open/?file=building),
[the bridge](/open/?file=infrastructure).

### 2. Equipment logbooks & luxury provenance (`machinery`, `valuable`, `creative`)

- **Aircraft, industrial machines & fleets (`machinery`):** Mechanics,
  calibration labs, and inspectors sign service history, hours, and overhauls
  directly onto the asset's record. A buyer checks the entire maintenance chain
  offline in seconds.
- **Jewelry, watches, fine art & collectibles (`valuable`, `creative`):**
  Makers, gem labs, conservators, and galleries sign provenance, editions, and
  authentication reports. Appraisals live in their own statement so a seller
  can withhold private valuation figures when sharing with a buyer.

Try the live examples: [the CNC mill](/open/?file=machine),
[the sapphire ring](/open/?file=ring), [the photograph](/open/?file=creative).

### 3. Animals, livestock & conservation (`animal`)

Breeders, pet owners, equine registries, zoos, and livestock operations move
animals across clinics, borders, and owners. Veterinarians sign vaccinations
and surgeries (Level 3 `Authoritative`), DNA laboratories sign parentage and
clear genetic panels tied to an ISO microchip (Level 4 `Proven`), and custody
transfers stay intact alongside them.

Try the live examples: [the cow](/open/?file=clover),
[the Border Collie](/open/?file=dog).

### 4. Portable credentials, trade logbooks & health summaries (`education`, `logbook`, `health`)

- **Degrees, licenses & professional logbooks (`education`, `logbook`):**
  Universities, examiners, flight instructors, and trade boards sign
  credentials and logged hours onto a file the person holds. Personal names
  stay isolated in [`core/party`](/reference/core/party/), and salted
  [`holderCommitment`](/guides/privacy/) prevents records from being swapped
  between people while letting the holder redact what an employer doesn't need.
- **Patient-held clinical summaries (`health`):** Patients switching hospital
  networks or traveling carry a signed summary of allergies, medications,
  immunizations, and labs—coded with SNOMED CT, LOINC, RxNorm, or ICD-11—that
  any clinician can verify offline without portal integration.

Try the live examples: [the graduate](/open/?file=learner),
[the pilot logbook](/open/?file=logbook),
[the patient summary](/open/?file=health).

### 5. AI governance, open science & journalism (`ai`, `research`, `media`)

- **AI model accountability (`ai`):** Model developers sign model cards and
  training lineage, while independent red-teamers, safety evaluators, and
  regulators append evaluations and incident reports without overwriting
  earlier claims.
- **Scientific studies & journalism (`research`, `media`):** Researchers chain
  pre-registrations, ethics approvals, peer reviews, replications, and
  retractions into one tamper-evident record; newsrooms sign capture hashes and
  forensic checks while withholding confidential sources cleanly.

Try the live examples: [the AI model](/open/?file=ai),
[the study](/open/?file=research), [the news capture](/open/?file=media).

### 6. Legal custody, supply chains, carbon MRV & estates (`case`, `supply`, `environment`, `hardware`, `organization`, `estate`)

- **Chain of custody (`case`, `hardware`, `supply`):** Cryptographically signed
  handoffs for digital and physical evidence (supporting hash certification
  such as US FRE 902(14)), HSM/voting hardware firmware and SBOM digests, and
  supply-chain lot origin, lab assays, and recalls.
- **Environmental MRV (`environment`):** Independent auditors sign baselines,
  field verifications, reversals, and credit retirements—making retroactive
  edits or silent omissions visible.
- **Minute books & estates (`organization`, `estate`):** Board resolutions,
  compliance audits, and trust archives that link out to property or valuable
  `.hari` files via [`core/link`](/reference/core/link/) and let each
  beneficiary receive only what applies to them.

Try the live examples: [the case](/open/?file=case),
[the coffee lot](/open/?file=supply),
[the forest project](/open/?file=environment),
[the HSM](/open/?file=hardware), [the estate](/open/?file=estate).

---

## Why `.hari` instead of alternatives?

| Alternative | Where `.hari` wins |
| --- | --- |
| **PDFs & folders** | Tamper-evident, machine-readable, multi-party signed, and validated against strict JSON Schemas instead of static documents anyone can edit. |
| **SaaS portals (Carfax, EHRs, vertical registries)** | Verifies offline forever with `$0` hosting or lock-in. Records outlive vendors, and the holder controls selective redaction. |
| **Blockchains & NFTs** | Zero gas fees, zero public PII leakage, and private by default—plain `.hari` JSON or `.hari.zip` files you can email, back up, or store on a drive. |
| **Single-claim Verifiable Credentials (W3C VCs)** | VCs model one isolated credential at a time. `.hari` models an entire **longitudinal, multi-issuer history** with retractions, disputes, completeness checkpoints, and hashed attachments in one file. |

## Try it yourself

- [Create & sign a record](/create/) in your browser across any of the 19 domain vocabularies.
- [Open a file](/open/) to inspect all 25 signed examples covering all 165 kinds.
- [How a .hari file works](/guides/architecture/) to see the cryptographic format underneath.
