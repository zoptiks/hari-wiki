# `.hari` reference, v0.1 (draft)

<!-- Generated from schema/ and vocabularies.json by scripts/generate-reference.mjs. Do not edit by hand. -->

Every kind of statement and every field: 165 kinds, 796 fields of their own and 9 shared ones. How the format works is in [SPEC.md](https://hari.wiki/spec/).

## `core`

Kinds that any record can hold, whatever it is about.

### `core/genesis`

The first statement, which starts a record. Its fingerprint is the record's id, for good.

[JSON Schema](https://hari.wiki/schema/core/genesis/v0.1.json) · `https://w3id.org/hari/core/genesis/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `nonce` | text | yes | `^[0-9a-f]{32,}$` | Random characters, new for each statement, so nobody can guess a statement that was left out. |
| `recordedAt` | date and time (UTC) | yes |  | When it was written down, by the signer's own clock. |
| `method` | word | yes | `observed`, `reported`, `device`, `laboratory`, `imported` | How the signer came to know it. |
| `vocabulary` | text | yes | `^[a-z][a-z0-9_-]{1,39}$` | What the record is about, which decides the kinds of statement it can hold. Known values are listed in vocabularies.json. |
| `subjectKind` | text | yes | `^[a-z][a-z0-9_-]{1,39}$` | What sort of subject this record is about. Allowed values per vocabulary are listed in vocabularies.json. |

These are all its fields: it takes none of the shared ones below. Known `vocabulary` and `subjectKind` pairs (from `vocabularies.json`): `animal`: `individual`, `group`; `property`: `property`, `building`, `unit`, `land`; `case`: `matter`; `machinery`: `machine`, `vehicle`, `aircraft`, `vessel`, `component`; `valuable`: `jewelry`, `gemstone`, `watch`, `artwork`, `collectible`, `item`; `education`: `learner`; `research`: `study`, `paper`, `dataset`, `artifact`, `trial`; `curriculum`: `program`, `course`, `module`, `framework`, `qualification`; `creative`: `artwork`, `edition`, `music`, `film`, `literature`, `photography`, `design`, `digital_work`; `supply`: `batch`, `lot`, `product`, `shipment`, `material`; `infrastructure`: `bridge`, `elevator`, `boiler`, `utility`, `structure`, `system`; `health`: `patient`; `ai`: `model`, `checkpoint`, `dataset`, `system`, `agent`; `environment`: `project`, `site`, `credit_batch`, `easement`, `watershed`; `media`: `capture`, `report`, `broadcast`, `claim`, `archive`; `logbook`: `pilot`, `mariner`, `operator`, `practitioner`; `organization`: `company`, `nonprofit`, `cooperative`, `association`, `hoa`; `hardware`: `device`, `server`, `hsm`, `voting_machine`, `iot`, `sensor`; `estate`: `estate`, `trust`, `archive`, `heirloom_collection`.

### `core/identifier`

A number that tells the subject apart: a chip, tag, parcel or docket number.

[JSON Schema](https://hari.wiki/schema/core/identifier/v0.1.json) · `https://w3id.org/hari/core/identifier/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | yes |  | The number or code. |
| `status` | word | yes | `applied`, `read`, `removed` | Whether it was given to the subject, read on it, or taken away. |

### `core/measurement`

Something measured, with its unit.

[JSON Schema](https://hari.wiki/schema/core/measurement/v0.1.json) · `https://w3id.org/hari/core/measurement/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `quantity` | text, up to 80 | yes |  | What was measured, such as weight. |
| `value` | number | yes |  | The number that was read. |
| `unit` | text, up to 40 | yes |  | The unit, as a UCUM code such as kg, Cel or [sft_i]. |

### `core/party`

Says who an id stands for, apart from everything else.

[JSON Schema](https://hari.wiki/schema/core/party/v0.1.json) · `https://w3id.org/hari/core/party/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The id used in other statements. |
| `name` | text, up to 300 | yes |  | The real name. This is the one field meant for it, so it can be left out of a copy. |
| `capacity` | text, up to 200 | no |  | What they are here as, such as attending vet. |

### `core/link`

Points at another record: the home a case is about, say.

[JSON Schema](https://hari.wiki/schema/core/link/v0.1.json) · `https://w3id.org/hari/core/link/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `relation` | word | yes | `concerns`, `part_of`, `continues`, `related` | How this record relates to the other one. |
| `record` | record id | yes |  | The other record's id. |
| `statements` | list of SHA-256 fingerprints, up to 500 | no |  | Fingerprints of particular statements in the other record, when only those are meant. |

### `core/endorsement`

Someone's word on a statement already made.

[JSON Schema](https://hari.wiki/schema/core/endorsement/v0.1.json) · `https://w3id.org/hari/core/endorsement/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `statement` | SHA-256 fingerprint | yes |  | The fingerprint of the statement being judged. |
| `verdict` | word | yes | `agrees`, `disputes` | Whether the signer agrees with it or disputes it. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The chip, tag or other number the signer read to be sure of the subject. |

### `core/retraction`

Takes back the signer's own statement. The original stays in the record.

[JSON Schema](https://hari.wiki/schema/core/retraction/v0.1.json) · `https://w3id.org/hari/core/retraction/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `statement` | SHA-256 fingerprint | yes |  | The fingerprint of the statement being taken back. It must be the signer's own. |
| `replacedBy` | SHA-256 fingerprint | no |  | The fingerprint of the corrected statement, if there is one. |

### `core/checkpoint`

A signer's signed count and digest of every statement they have made on this record so far, so silent omissions by a holder are caught.

[JSON Schema](https://hari.wiki/schema/core/checkpoint/v0.1.json) · `https://w3id.org/hari/core/checkpoint/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `sequence` | whole number | yes |  | Monotonic counter (1, 2, 3...) for checkpoints signed by this party on this record. |
| `statementCount` | whole number | yes |  | Total number of non-checkpoint statements this signer has made on this record up to this checkpoint. |
| `digestsHash` | SHA-256 fingerprint | yes |  | SHA-256 of the sorted, newline-separated SHA-256 digests of every non-checkpoint statement this signer has made on this record so far. |
| `previousCheckpoint` | SHA-256 fingerprint | no |  | The SHA-256 digest of this signer's immediately preceding core/checkpoint statement, when sequence is greater than 1. |

## `animal`

An animal's life. In a zoo, on a farm, with a breeder or at home.

### `animal/identity`

What the animal is: species, breed, sex, birth and looks. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/animal/identity/v0.1.json) · `https://w3id.org/hari/animal/identity/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `scientificName` | text, up to 200 | no |  | The species in Latin, such as Canis lupus familiaris. |
| `breed` | text, up to 200 | no |  | The breed, when it has one. |
| `sex` | word | no | `female`, `male`, `hermaphrodite`, `unknown` | The animal's sex. |
| `bornOn` | day, month or year | no |  | The day, month or year of birth: only as much as is known. |
| `birthType` | word | no | `captive`, `wild`, `unknown` | Whether it was born in human care or in the wild. |
| `callName` | text, up to 200 | no |  | What people call it. |
| `markings` | text, up to 1000 | no |  | Colors, patterns and scars that help tell it apart. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The chip or tag read when the sample was taken. |

### `animal/parentage`

Who one of its parents is. It names the parent in at least one way.

[JSON Schema](https://hari.wiki/schema/animal/parentage/v0.1.json) · `https://w3id.org/hari/animal/parentage/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `role` | word | yes | `dam`, `sire`, `parent` | Mother (dam), father (sire), or a parent whose sex isn't known. |
| `parentId` | record id | no |  | The id of the parent's own record, when it has one. |
| `parentIdentifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A chip, tag or registration number of the parent. |
| `parentName` | text, up to 200 | no |  | The parent's name, for an animal only known by name. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The chip or tag read when the sample was taken. |

### `animal/health`

Something a vet, owner or keeper did or found about its health.

[JSON Schema](https://hari.wiki/schema/animal/health/v0.1.json) · `https://w3id.org/hari/animal/health/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `vaccination`, `examination`, `diagnosis`, `treatment`, `medication`, `surgery`, `test`, `necropsy` | What sort of health event it was. |
| `title` | text, up to 300 | yes |  | What was done or found, in a few words. |
| `product` | text, up to 300 | no |  | The medicine or vaccine used. |
| `batch` | text, up to 100 | no |  | The batch or lot number on the package. |
| `dose` | text, up to 200 | no |  | How much was given. |
| `result` | text, up to 1000 | no |  | What came of it. |
| `nextDueOn` | day, month or year | no |  | When it should be done again. |
| `withdrawals` | list of groups of fields | no |  | For farm animals: what can't be sold for a while after a medicine. |
| `withdrawals[].product` | word | yes | `meat`, `milk`, `eggs`, `honey`, `other` | What can't be sold. |
| `withdrawals[].until` | day | yes |  | The last day it can't be sold. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The chip or tag read at the time, to be sure it was this animal. |

### `animal/genetic`

A DNA test and its result.

[JSON Schema](https://hari.wiki/schema/animal/genetic/v0.1.json) · `https://w3id.org/hari/animal/genetic/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `test` | text, up to 300 | yes |  | The name of the test. |
| `result` | text, up to 1000 | yes |  | What the test found. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The chip or tag read when the sample was taken. |

### `animal/care`

How it is looked after day to day.

[JSON Schema](https://hari.wiki/schema/animal/care/v0.1.json) · `https://w3id.org/hari/animal/care/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `diet`, `housing`, `enrichment`, `training`, `other` | What part of its care this is about. |
| `title` | text, up to 300 | yes |  | What was done or changed, in a few words. |

### `animal/welfare`

How well it is doing, judged by a named method.

[JSON Schema](https://hari.wiki/schema/animal/welfare/v0.1.json) · `https://w3id.org/hari/animal/welfare/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `framework` | text, up to 200 | yes |  | The method used to judge, such as Five Domains. |
| `result` | text, up to 1000 | yes |  | What the assessment found. |

### `animal/reproduction`

Mating, pregnancy, birth and birth control.

[JSON Schema](https://hari.wiki/schema/animal/reproduction/v0.1.json) · `https://w3id.org/hari/animal/reproduction/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `mating`, `pregnancy`, `birth`, `egg_laid`, `hatch`, `contraception`, `sterilization` | What happened. |
| `offspring` | whole number | no | 0 or more | How many young or eggs there were. |

### `animal/custody`

The animal came to, or went from, whoever looks after it.

[JSON Schema](https://hari.wiki/schema/animal/custody/v0.1.json) · `https://w3id.org/hari/animal/custody/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `acquired`, `transferred`, `loaned`, `returned`, `released` | What sort of handover it was. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who had the animal before. Left out when that isn't known. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who has the animal now. |

### `animal/death`

The animal died.

[JSON Schema](https://hari.wiki/schema/animal/death/v0.1.json) · `https://w3id.org/hari/animal/death/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `cause` | text, up to 1000 | no |  | What it died of, if known. |
| `manner` | word | no | `natural`, `euthanasia`, `accident`, `slaughter`, `unknown` | How it came about. |

## `property`

A home, building or piece of land. There is nowhere to put a tenant's name, rent or costs, because the file passes to the next owner.

### `property/location`

Where it is. Kept apart, so a copy can leave it out.

[JSON Schema](https://hari.wiki/schema/property/location/v0.1.json) · `https://w3id.org/hari/property/location/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `street` | text, up to 300 | no |  | House number and street. |
| `unit` | text, up to 100 | no |  | Apartment or unit number. |
| `city` | text, up to 200 | yes |  | The town or city. |
| `region` | text, up to 200 | no |  | The state, province or county. |
| `postalCode` | text, up to 20 | no |  | The postal or ZIP code. |
| `country` | text | yes | `^[A-Z]{2}$` | The country, as two capital letters such as US. |

### `property/description`

What the place is like. It states at least one thing.

[JSON Schema](https://hari.wiki/schema/property/description/v0.1.json) · `https://w3id.org/hari/property/description/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `use` | word | no | `residential`, `commercial`, `mixed`, `agricultural`, `other` | What it is used for. |
| `type` | text, up to 200 | no |  | What sort of building or land it is, such as townhouse. |
| `bedrooms` | whole number | no | 0 or more | How many bedrooms. |
| `bathrooms` | number | no | 0 or more | How many bathrooms. A half bath counts as 0.5. |
| `builtOn` | day, month or year | no |  | The day, month or year it was built: only as much as is known. |
| `summary` | text, up to 4000 | no |  | A description in words. Nothing about the people who live there. |

### `property/work`

Something done to the place. What it cost has no place here.

[JSON Schema](https://hari.wiki/schema/property/work/v0.1.json) · `https://w3id.org/hari/property/work/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `repair`, `maintenance`, `improvement`, `installation`, `addition`, `demolition` | What sort of work it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `status` | word | yes | `reported`, `started`, `finished` | How far the work has got. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who did the work. |
| `warrantyUntil` | day, month or year | no |  | When the warranty on the work ends. |

### `property/permit`

An official permission for work or use.

[JSON Schema](https://hari.wiki/schema/property/permit/v0.1.json) · `https://w3id.org/hari/property/permit/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | yes |  | The permit number. |
| `title` | text, up to 300 | yes |  | What it allows, in a few words. |
| `status` | word | yes | `applied`, `issued`, `closed`, `expired`, `refused` | Where the permit stands. |

### `property/inspection`

Someone looked it over and wrote down what they found.

[JSON Schema](https://hari.wiki/schema/property/inspection/v0.1.json) · `https://w3id.org/hari/property/inspection/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `general`, `structural`, `roof`, `electrical`, `plumbing`, `pest`, `septic`, `environmental`, `energy`, `safety`, `other` | What was inspected. |
| `title` | text, up to 300 | yes |  | The inspection, in a few words. |
| `standard` | text, up to 200 | no |  | The standard or checklist followed. |
| `result` | text, up to 2000 | yes |  | What the inspector found. |

### `property/disclosure`

Something the next owner should be told.

[JSON Schema](https://hari.wiki/schema/property/disclosure/v0.1.json) · `https://w3id.org/hari/property/disclosure/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `subject` | word | yes | `flood`, `fire`, `lead_paint`, `asbestos`, `mold`, `radon`, `pests`, `foundation`, `roof`, `water`, `boundary`, `other` | What the question is about. |
| `answer` | word | yes | `yes`, `no`, `unknown` | Whether it applies. Unknown is an honest answer. |
| `details` | text, up to 4000 | no |  | More about it: when, where and what was done. |

### `property/transfer`

The property changed owners. The price has no place here.

[JSON Schema](https://hari.wiki/schema/property/transfer/v0.1.json) · `https://w3id.org/hari/property/transfer/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `sale`, `gift`, `inheritance`, `foreclosure`, `other` | How it changed hands. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who owned it before. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who owns it now. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The number of the recorded deed. |

### `property/encumbrance`

A claim or limit on the property, such as a mortgage. Amounts have no place here.

[JSON Schema](https://hari.wiki/schema/property/encumbrance/v0.1.json) · `https://w3id.org/hari/property/encumbrance/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `mortgage`, `lien`, `easement`, `covenant`, `other` | What sort of claim or limit it is. |
| `status` | word | yes | `recorded`, `released` | Whether it now applies or has been lifted. |
| `title` | text, up to 300 | yes |  | What it is, in a few words. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The number of the recorded document. |

### `property/occupancy`

Whether someone lives there. Never who.

[JSON Schema](https://hari.wiki/schema/property/occupancy/v0.1.json) · `https://w3id.org/hari/property/occupancy/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `status` | word | yes | `owner_occupied`, `let`, `vacant` | Lived in by the owner, let to someone, or empty. |

## `case`

A legal matter and its evidence.

### `case/caption`

What the case is called, and where it is heard. Its docket number is a core/identifier.

[JSON Schema](https://hari.wiki/schema/case/caption/v0.1.json) · `https://w3id.org/hari/case/caption/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 500 | yes |  | The name of the case. |
| `type` | word | no | `litigation`, `transactional`, `regulatory`, `appellate`, `mediation`, `arbitration`, `other` | What sort of matter it is. |
| `court` | text, up to 300 | no |  | The court or body hearing it. |
| `jurisdiction` | text, up to 200 | no |  | The state, country or area whose law applies. |

### `case/participant`

Someone joined or left the case.

[JSON Schema](https://hari.wiki/schema/case/participant/v0.1.json) · `https://w3id.org/hari/case/participant/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | Who it is, by id. The name goes in a core/party statement. |
| `role` | word | yes | `plaintiff`, `defendant`, `petitioner`, `respondent`, `third_party`, `attorney`, `judge`, `witness`, `expert`, `court_reporter`, `guardian`, `other` | What they are in the case. |
| `event` | word | yes | `joined`, `left` | Whether they joined or left. |
| `represents` | [party](https://hari.wiki/reference/shared/#party) | no |  | Whom an attorney or guardian acts for. |

### `case/filing`

A document filed with the court, or issued by it.

[JSON Schema](https://hari.wiki/schema/case/filing/v0.1.json) · `https://w3id.org/hari/case/filing/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `complaint`, `answer`, `motion`, `brief`, `notice`, `order`, `judgment`, `other` | What sort of document it is. |
| `title` | text, up to 500 | yes |  | The document's title. |
| `filedBy` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who filed it. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Its number on the court's docket. |

### `case/hearing`

A hearing, trial, deposition or meeting.

[JSON Schema](https://hari.wiki/schema/case/hearing/v0.1.json) · `https://w3id.org/hari/case/hearing/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `hearing`, `trial`, `deposition`, `mediation`, `conference`, `other` | What sort of session it is. |
| `title` | text, up to 300 | yes |  | What it is about, in a few words. |
| `status` | word | yes | `scheduled`, `held`, `postponed`, `cancelled` | Whether it is planned, done, moved or called off. |
| `startsAt` | date and time (UTC) | no |  | When it starts. |
| `location` | text, up to 500 | no |  | Where it is held. |

### `case/evidence`

An item of evidence. This statement's fingerprint is how others point to the item.

[JSON Schema](https://hari.wiki/schema/case/evidence/v0.1.json) · `https://w3id.org/hari/case/evidence/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `document`, `photo`, `video`, `audio`, `physical`, `digital`, `other` | What sort of item it is. |
| `title` | text, up to 255 | yes |  | What it is, in a few words. |
| `description` | text, up to 8000 | no |  | More about the item. |
| `exhibitNumber` | text, up to 50 | no |  | Its exhibit number or letter. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A serial number or other mark that tells it from similar items. |

### `case/custody`

One entry in an item's chain of custody: who has it and where it is.

[JSON Schema](https://hari.wiki/schema/case/custody/v0.1.json) · `https://w3id.org/hari/case/custody/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `statement` | SHA-256 fingerprint | yes |  | The fingerprint of the evidence statement for the item. |
| `action` | word | yes | `collected`, `received`, `transferred`, `checked_out`, `returned`, `stored`, `examined`, `copied`, `sealed`, `unsealed`, `correction` | What happened to the item. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who handed it over. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who took it. Needed when it was transferred or checked out. |
| `location` | text, up to 255 | no |  | Where it is now. |
| `seal` | text, up to 100 | no |  | The number on its seal or bag. |

### `case/check`

A stored file was checked against its first fingerprint.

[JSON Schema](https://hari.wiki/schema/case/check/v0.1.json) · `https://w3id.org/hari/case/check/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `statement` | SHA-256 fingerprint | yes |  | The fingerprint of the evidence statement for the file. |
| `sha256` | SHA-256 fingerprint | yes |  | The SHA-256 fingerprint found this time. |
| `isMatch` | true or false | yes |  | Whether the file is still the same. |

### `case/event`

Something that happened, for the timeline.

[JSON Schema](https://hari.wiki/schema/case/event/v0.1.json) · `https://w3id.org/hari/case/event/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `description` | text, up to 8000 | no |  | More about it. |

### `case/outcome`

How the case, or a part of it, ended.

[JSON Schema](https://hari.wiki/schema/case/outcome/v0.1.json) · `https://w3id.org/hari/case/outcome/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `judgment`, `settled`, `dismissed`, `withdrawn`, `transferred`, `other` | How it ended. |
| `title` | text, up to 500 | yes |  | The result, in a few words. |

## `machinery` *(proposal)*

A machine, vehicle, aircraft, vessel or industrial component. Purchase prices and repair costs have no place here, because the file passes to the next owner.

### `machinery/specification`

What the machine is: make, model, build and ratings. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/machinery/specification/v0.1.json) · `https://w3id.org/hari/machinery/specification/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `industrial`, `agricultural`, `construction`, `vehicle`, `aircraft`, `vessel`, `medical`, `laboratory`, `energy`, `other` | What sort of machine it is. |
| `make` | text, up to 200 | no |  | The manufacturer or builder. |
| `model` | text, up to 200 | no |  | The model name or number. |
| `variant` | text, up to 200 | no |  | The trim, series or configuration. |
| `builtOn` | day, month or year | no |  | The day, month or year it was built: only as much as is known. |
| `originCountry` | text | no | `^[A-Z]{2}$` | Where it was built, as two capital letters such as DE. |
| `summary` | text, up to 4000 | no |  | A description in words: capacity, fuel, power or materials. |

### `machinery/service`

Maintenance, repair, overhaul or part replacement. What it cost has no place here.

[JSON Schema](https://hari.wiki/schema/machinery/service/v0.1.json) · `https://w3id.org/hari/machinery/service/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `maintenance`, `repair`, `overhaul`, `replacement`, `lubrication`, `software_update`, `other` | What sort of service it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `status` | word | yes | `reported`, `started`, `finished` | How far the work has got. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who did the work. |
| `nextDueOn` | day, month or year | no |  | When it should be done again. |
| `warrantyUntil` | day, month or year | no |  | When the warranty on the work ends. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The serial number or plate read at the time, to be sure it was this machine. |

### `machinery/calibration`

Checked and adjusted against a known standard.

[JSON Schema](https://hari.wiki/schema/machinery/calibration/v0.1.json) · `https://w3id.org/hari/machinery/calibration/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `standard` | text, up to 200 | yes |  | The standard or reference used, such as ISO/IEC 17025. |
| `title` | text, up to 300 | yes |  | What was calibrated, in a few words. |
| `result` | word | yes | `pass`, `adjusted`, `fail`, `out_of_tolerance` | What the calibration found. |
| `details` | text, up to 2000 | no |  | Readings, tolerances and what was adjusted. |
| `validUntil` | day, month or year | no |  | When the calibration expires. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The serial number or plate read when it was calibrated. |

### `machinery/inspection`

Someone looked it over or tested it for safety, compliance or condition.

[JSON Schema](https://hari.wiki/schema/machinery/inspection/v0.1.json) · `https://w3id.org/hari/machinery/inspection/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `safety`, `airworthiness`, `seaworthiness`, `emissions`, `structural`, `electrical`, `pre_purchase`, `regulatory`, `other` | What was inspected. |
| `title` | text, up to 300 | yes |  | The inspection, in a few words. |
| `standard` | text, up to 200 | no |  | The standard, code or checklist followed. |
| `result` | text, up to 2000 | yes |  | What the inspector found. |
| `validUntil` | day, month or year | no |  | When the inspection or certificate expires. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The serial number or plate read at the time. |

### `machinery/modification`

A change to the original design, a retrofit or a recall action.

[JSON Schema](https://hari.wiki/schema/machinery/modification/v0.1.json) · `https://w3id.org/hari/machinery/modification/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `retrofit`, `upgrade`, `recall`, `service_bulletin`, `conversion`, `de_rating`, `other` | What sort of change it was. |
| `title` | text, up to 300 | yes |  | What was changed, in a few words. |
| `status` | word | yes | `planned`, `applied`, `reversed` | Where the change stands. |
| `reference` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The recall, bulletin or approval number. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who made the change. |

### `machinery/incident`

Damage, failure, accident or safety event.

[JSON Schema](https://hari.wiki/schema/machinery/incident/v0.1.json) · `https://w3id.org/hari/machinery/incident/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `failure`, `accident`, `damage`, `fire`, `flood`, `overload`, `near_miss`, `other` | What sort of incident it was. |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `severity` | word | no | `minor`, `moderate`, `major`, `total_loss` | How serious it was. |
| `details` | text, up to 4000 | no |  | What was affected and how it was left. |

### `machinery/transfer`

The machine changed owners or custodians. The price has no place here.

[JSON Schema](https://hari.wiki/schema/machinery/transfer/v0.1.json) · `https://w3id.org/hari/machinery/transfer/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `sale`, `lease`, `return`, `loan`, `gift`, `import`, `export`, `other` | How it changed hands. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who had it before. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who has it now. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The bill of sale, title or registration number. |

### `machinery/encumbrance`

A claim or limit on the machine, such as a lien or finance charge. Amounts have no place here.

[JSON Schema](https://hari.wiki/schema/machinery/encumbrance/v0.1.json) · `https://w3id.org/hari/machinery/encumbrance/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `lien`, `security_interest`, `lease`, `restriction`, `other` | What sort of claim or limit it is. |
| `status` | word | yes | `recorded`, `released` | Whether it now applies or has been lifted. |
| `title` | text, up to 300 | yes |  | What it is, in a few words. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The filing or registration number. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live revocation, lien or loss status. |

### `machinery/retirement`

The machine was taken out of service, scrapped or destroyed.

[JSON Schema](https://hari.wiki/schema/machinery/retirement/v0.1.json) · `https://w3id.org/hari/machinery/retirement/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `reason` | word | yes | `end_of_life`, `damaged`, `obsolete`, `scrapped`, `destroyed`, `lost`, `other` | Why it left service. |
| `details` | text, up to 2000 | no |  | How it was retired or disposed of. |

## `valuable` *(proposal)*

A piece of jewelry, gemstone, watch, artwork or collectible. Purchase prices have no place here; appraisals live in their own statement so a copy for a buyer can leave them out.

### `valuable/description`

What the piece is like: materials, form and distinguishing marks. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/valuable/description/v0.1.json) · `https://w3id.org/hari/valuable/description/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `ring`, `necklace`, `bracelet`, `earring`, `brooch`, `loose_stone`, `watch`, `painting`, `sculpture`, `print`, `coin`, `manuscript`, `other` | What sort of piece it is. |
| `title` | text, up to 300 | no |  | What the piece is called. |
| `materials` | text, up to 500 | no |  | Metals, stones, pigments or other materials, such as 18k yellow gold and natural diamond. |
| `markings` | text, up to 1000 | no |  | Hallmarks, signatures, engravings or inscriptions that help tell it apart. |
| `madeOn` | day, month or year | no |  | The day, month or year it was made: only as much as is known. |
| `summary` | text, up to 4000 | no |  | A description in words. Nothing about the people who own it. |

### `valuable/creation`

Who made it, where it came from or what edition it belongs to. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/valuable/creation/v0.1.json) · `https://w3id.org/hari/valuable/creation/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `maker` | [party](https://hari.wiki/reference/shared/#party) | no |  | The jeweler, watchmaker, artist, mint or house that made it. |
| `origin` | text, up to 300 | no |  | Where it was made, mined or sourced. |
| `edition` | text, up to 100 | no |  | Its place in an edition or series, such as 12/50. |
| `style` | text, up to 200 | no |  | The period, movement or collection. |

### `valuable/authentication`

A laboratory report, assay, grading or expert opinion on what it is.

[JSON Schema](https://hari.wiki/schema/valuable/authentication/v0.1.json) · `https://w3id.org/hari/valuable/authentication/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `gem_grading`, `assay`, `hallmark`, `horology`, `attribution`, `scientific_analysis`, `other` | What sort of examination it was. |
| `standard` | text, up to 200 | no |  | The grading system or method used, such as GIA or a hallmarking act. |
| `verdict` | word | yes | `authentic`, `attributed`, `altered`, `synthetic`, `reproduction`, `inconclusive`, `not_authentic` | What the examiner concluded. |
| `grade` | text, up to 300 | no |  | The grade or fineness, such as VVS1 / D / Excellent or 750. |
| `result` | text, up to 2000 | yes |  | What the examination found. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The certificate or report number. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The inscription, serial or hallmark read at the time. |

### `valuable/condition`

The piece's physical state at a point in time.

[JSON Schema](https://hari.wiki/schema/valuable/condition/v0.1.json) · `https://w3id.org/hari/valuable/condition/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `grade` | word | yes | `mint`, `excellent`, `very_good`, `good`, `fair`, `poor`, `damaged` | The overall physical condition. |
| `summary` | text, up to 2000 | yes |  | Wear, flaws, inclusions or damage noted. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The inscription, serial or hallmark read at the time. |

### `valuable/service`

Cleaning, setting, repair, overhaul or conservation work. What it cost has no place here.

[JSON Schema](https://hari.wiki/schema/valuable/service/v0.1.json) · `https://w3id.org/hari/valuable/service/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `cleaning`, `repair`, `resetting`, `resizing`, `overhaul`, `conservation`, `restoration`, `re_polishing`, `other` | What sort of work it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who did the work. |
| `reversible` | true or false | no |  | Whether the treatment can be undone without harming the piece. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The inscription, serial or hallmark read at the time. |

### `valuable/provenance`

A change of ownership, custody or public exhibition. Prices have no place here.

[JSON Schema](https://hari.wiki/schema/valuable/provenance/v0.1.json) · `https://w3id.org/hari/valuable/provenance/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `sale`, `auction`, `gift`, `inheritance`, `loan`, `exhibition`, `consignment`, `returned`, `other` | What sort of handover or showing it was. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who held it before. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who holds it now. |
| `venue` | text, up to 300 | no |  | The auction house, gallery or museum, when public. |
| `reference` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A lot number, catalog number or export permit. |

### `valuable/disclosure`

Something the next owner or insurer should be told, such as treatments or replaced parts.

[JSON Schema](https://hari.wiki/schema/valuable/disclosure/v0.1.json) · `https://w3id.org/hari/valuable/disclosure/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `subject` | word | yes | `treatment`, `enhancement`, `synthetic_part`, `replacement_part`, `restoration`, `damage`, `export_restriction`, `conflict_origin`, `other` | What the question is about. |
| `answer` | word | yes | `yes`, `no`, `unknown` | Whether it applies. Unknown is an honest answer. |
| `details` | text, up to 4000 | no |  | More about it: what was treated, replaced or restricted. |

### `valuable/encumbrance`

A claim, restriction or loan security on the piece. Amounts have no place here.

[JSON Schema](https://hari.wiki/schema/valuable/encumbrance/v0.1.json) · `https://w3id.org/hari/valuable/encumbrance/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `lien`, `pledge`, `export_ban`, `cultural_heritage`, `cites`, `other` | What sort of claim or restriction it is. |
| `status` | word | yes | `recorded`, `released` | Whether it now applies or has been lifted. |
| `title` | text, up to 300 | yes |  | What it is, in a few words. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The filing, permit or registry number. |

### `valuable/valuation`

An appraisal or insured valuation. Kept apart, and usually marked confidential, so a copy for a buyer can leave it out.

[JSON Schema](https://hari.wiki/schema/valuable/valuation/v0.1.json) · `https://w3id.org/hari/valuable/valuation/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `currency` | text | yes | `^[A-Z]{3}$` | The currency, as three capital letters such as USD or EUR. |
| `amount` | number | yes | 0 or more | The appraised or insured amount. |
| `basis` | word | yes | `replacement`, `fair_market`, `insurance`, `auction_estimate`, `estate`, `other` | What sort of valuation it is. |
| `validUntil` | day, month or year | no |  | When the appraisal expires, if it does. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The appraisal report number. |
| `identifierChecked` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The inscription, serial or hallmark read at the time. |

### `valuable/loss`

The piece was lost, stolen, recovered or destroyed.

[JSON Schema](https://hari.wiki/schema/valuable/loss/v0.1.json) · `https://w3id.org/hari/valuable/loss/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `lost`, `stolen`, `recovered`, `destroyed` | What happened to the piece. |
| `location` | text, up to 300 | no |  | The city or region where it happened. No street addresses. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The police, customs or stolen-art registry report number. |
| `details` | text, up to 2000 | no |  | What happened, without naming people. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live revocation, lien or loss status. |

## `education` *(proposal)*

A learner's education, training and licensing history. The learner is named only in core/party, and credentials can carry a salted holderCommitment so records cannot be swapped between people.

### `education/enrollment`

Joined, attended, paused or left a school, university or training program.

[JSON Schema](https://hari.wiki/schema/education/enrollment/v0.1.json) · `https://w3id.org/hari/education/enrollment/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `institution` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The school, university or training provider, by id. |
| `program` | text, up to 300 | yes |  | The degree, diploma or training program. |
| `field` | text, up to 200 | no |  | The major, discipline or trade. |
| `level` | word | no | `primary`, `secondary`, `vocational`, `associate`, `bachelor`, `master`, `doctorate`, `postgraduate`, `continuing`, `other` | The level of study. |
| `event` | word | yes | `enrolled`, `transferred`, `leave`, `graduated`, `completed`, `withdrew`, `dismissed` | What happened. |
| `startedOn` | day, month or year | no |  | When attendance started. |
| `endedOn` | day, month or year | no |  | When it ended, if it has. |

### `education/coursework`

A course, module, rotation or residency taken.

[JSON Schema](https://hari.wiki/schema/education/coursework/v0.1.json) · `https://w3id.org/hari/education/coursework/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `institution` | [party](https://hari.wiki/reference/shared/#party) | yes |  | Where it was taken. |
| `code` | text, up to 80 | no |  | The course or module code, such as CS101. |
| `title` | text, up to 300 | yes |  | The name of the course or module. |
| `term` | text, up to 100 | no |  | The term or year, such as Fall 2025. |
| `status` | word | yes | `in_progress`, `completed`, `passed`, `failed`, `withdrawn`, `audited`, `transferred` | Where the course stands. |
| `grade` | text, up to 50 | no |  | The grade or mark awarded, if any. |
| `credits` | number | no | 0 or more | The credit value. |
| `creditSystem` | text, up to 80 | no |  | The credit system, such as ECTS or US semester. |

### `education/credential`

A degree, diploma, certificate or badge awarded.

[JSON Schema](https://hari.wiki/schema/education/credential/v0.1.json) · `https://w3id.org/hari/education/credential/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `issuer` | [party](https://hari.wiki/reference/shared/#party) | yes |  | Who awarded it. |
| `category` | word | yes | `diploma`, `degree`, `certificate`, `microcredential`, `fellowship`, `apprenticeship`, `other` | What sort of credential it is. |
| `title` | text, up to 300 | yes |  | The full title of the credential, such as Bachelor of Science in Civil Engineering. |
| `field` | text, up to 200 | no |  | The subject or discipline. |
| `level` | word | no | `primary`, `secondary`, `vocational`, `associate`, `bachelor`, `master`, `doctorate`, `postgraduate`, `continuing`, `other` | The level of the credential. |
| `honors` | text, up to 200 | no |  | Distinction or honors, such as Magna Cum Laude. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The diploma or registry number. |
| `expiresOn` | day, month or year | no |  | When it expires, if it does. |
| `holderCommitment` | [commitment](https://hari.wiki/reference/shared/#commitment) | no |  | A salted hash binding this credential to the learner without putting their name here. |

### `education/assessment`

A standardized test, board exam, thesis defense or competency evaluation.

[JSON Schema](https://hari.wiki/schema/education/assessment/v0.1.json) · `https://w3id.org/hari/education/assessment/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `body` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The examining board or organization. |
| `title` | text, up to 300 | yes |  | The exam or assessment, such as USMLE Step 1 or IELTS Academic. |
| `outcome` | word | yes | `pass`, `fail`, `scored`, `incomplete`, `invalidated` | The outcome of the assessment. |
| `score` | text, up to 100 | no |  | The score or band achieved. |
| `scale` | text, up to 100 | no |  | The scoring scale, such as 0-100 or 1.0-9.0. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The exam or candidate report number. |
| `validUntil` | day, month or year | no |  | When the score expires, if it does. |

### `education/license`

A professional license, registration or regulated credential.

[JSON Schema](https://hari.wiki/schema/education/license/v0.1.json) · `https://w3id.org/hari/education/license/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `issuer` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The licensing board or regulator. |
| `title` | text, up to 300 | yes |  | The license or registration, such as Registered Nurse or Professional Engineer. |
| `jurisdiction` | text, up to 200 | no |  | The state, country or region where it applies. |
| `status` | word | yes | `granted`, `renewed`, `inactive`, `suspended`, `revoked`, `expired`, `surrendered` | Where the license stands. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | yes |  | The license or registration number. |
| `validUntil` | day, month or year | no |  | When it expires or needs renewal. |
| `holderCommitment` | [commitment](https://hari.wiki/reference/shared/#commitment) | no |  | A salted hash binding this license to the holder without putting their name here. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live revocation, lien or loss status. |

### `education/experience`

Supervised practice, apprenticeship, clinical rotation or fieldwork counted toward qualification.

[JSON Schema](https://hari.wiki/schema/education/experience/v0.1.json) · `https://w3id.org/hari/education/experience/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `host` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The hospital, employer, lab or workshop where it took place. |
| `category` | word | yes | `apprenticeship`, `internship`, `clinical`, `practicum`, `residency`, `fieldwork`, `teaching`, `research`, `other` | What sort of supervised experience it was. |
| `title` | text, up to 300 | yes |  | The role or placement. |
| `hours` | number | no | 0 or more | Hours completed. |
| `supervisor` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who supervised the work. |
| `startedOn` | day, month or year | no |  | When it started. |
| `endedOn` | day, month or year | no |  | When it ended. |

### `education/work`

A thesis, dissertation, capstone, publication or portfolio piece.

[JSON Schema](https://hari.wiki/schema/education/work/v0.1.json) · `https://w3id.org/hari/education/work/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `thesis`, `dissertation`, `capstone`, `publication`, `project`, `exhibition`, `other` | What sort of work it is. |
| `title` | text, up to 500 | yes |  | The title of the work. |
| `institution` | [party](https://hari.wiki/reference/shared/#party) | no |  | The school or publisher that accepted it. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A DOI, ISBN, handle or repository id. |
| `summary` | text, up to 4000 | no |  | What the work is about. |

### `education/honor`

An award, scholarship, fellowship or academic distinction.

[JSON Schema](https://hari.wiki/schema/education/honor/v0.1.json) · `https://w3id.org/hari/education/honor/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `issuer` | [party](https://hari.wiki/reference/shared/#party) | yes |  | Who granted it. |
| `title` | text, up to 300 | yes |  | The name of the honor or award. |
| `details` | text, up to 2000 | no |  | What it was given for. |

### `education/standing`

Academic or professional standing, such as good standing, probation or reinstatement.

[JSON Schema](https://hari.wiki/schema/education/standing/v0.1.json) · `https://w3id.org/hari/education/standing/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `institution` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The school or board recording the standing. |
| `status` | word | yes | `good_standing`, `deans_list`, `probation`, `suspended`, `dismissed`, `reinstated`, `other` | The standing recorded. |
| `term` | text, up to 100 | no |  | The term or period it covers. |
| `details` | text, up to 2000 | no |  | Context, without naming other students. |

## `research` *(proposal)*

A scientific study, paper, dataset, clinical trial or research artifact. Pre-registrations, ethics approvals, peer reviews and independent replications stay on the record alongside corrections.

### `research/preregistration`

Hypotheses, study design and analysis plan locked before data collection.

[JSON Schema](https://hari.wiki/schema/research/preregistration/v0.1.json) · `https://w3id.org/hari/research/preregistration/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 500 | yes |  | The title of the planned study. |
| `design` | word | no | `randomized_trial`, `observational`, `experimental`, `computational`, `meta_analysis`, `qualitative`, `other` | The research design. |
| `hypotheses` | text, up to 4000 | yes |  | The primary hypotheses or research questions. |
| `samplePlan` | text, up to 1000 | no |  | Planned sample size, stopping rules or power calculation. |
| `registry` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The pre-registration id, such as OSF, AsPredicted or ClinicalTrials.gov. |

### `research/ethics`

Review and approval by an ethics board, IRB or animal-care committee.

[JSON Schema](https://hari.wiki/schema/research/ethics/v0.1.json) · `https://w3id.org/hari/research/ethics/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `board` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The IRB, IACUC or ethics committee, by id. |
| `decision` | word | yes | `approved`, `exempt`, `conditional`, `amended`, `suspended`, `revoked`, `denied` | What the board decided. |
| `protocol` | text, up to 200 | no |  | The protocol title or short summary. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The ethics protocol or approval number. |
| `validUntil` | day, month or year | no |  | When the approval expires or requires renewal. |
| `details` | text, up to 2000 | no |  | Conditions, amendments or scope of approval. |

### `research/funding`

A grant, sponsor or conflict-of-interest disclosure. Dollar amounts are omitted.

[JSON Schema](https://hari.wiki/schema/research/funding/v0.1.json) · `https://w3id.org/hari/research/funding/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `funder` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The granting agency, foundation or sponsor. |
| `title` | text, up to 300 | no |  | The grant or program name. |
| `grant` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The grant or award number. |
| `disclosure` | word | no | `none`, `financial`, `advisory`, `employment`, `patent`, `other` | Any declared conflict of interest. |
| `details` | text, up to 2000 | no |  | Role of the funder or conflict details. |

### `research/contributor`

Someone who authored, designed, analyzed or supported the work, using CRediT-style roles.

[JSON Schema](https://hari.wiki/schema/research/contributor/v0.1.json) · `https://w3id.org/hari/research/contributor/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The contributor, by id. Their name goes in a core/party statement. |
| `role` | word | yes | `conceptualization`, `methodology`, `software`, `validation`, `formal_analysis`, `investigation`, `data_curation`, `writing_original`, `writing_review`, `supervision`, `funding_acquisition`, `principal_investigator`, `other` | What they contributed. |
| `event` | word | yes | `added`, `removed` | Whether they were added or removed. |
| `affiliation` | [party](https://hari.wiki/reference/shared/#party) | no |  | Their institution at the time of the work. |

### `research/artifact`

A dataset, codebase, instrument configuration, protocol or specimen tied to the study.

[JSON Schema](https://hari.wiki/schema/research/artifact/v0.1.json) · `https://w3id.org/hari/research/artifact/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `dataset`, `code`, `protocol`, `model`, `specimen`, `materials`, `notebook`, `other` | What sort of artifact it is. |
| `title` | text, up to 300 | yes |  | What the artifact is, in a few words. |
| `version` | text, up to 80 | no |  | Version label or commit tag. |
| `license` | text, up to 100 | no |  | SPDX license identifier or access condition, such as CC-BY-4.0 or Apache-2.0. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A DOI, Zenodo record, accession number or repository id. |
| `summary` | text, up to 4000 | no |  | What it contains and how it was produced. |

### `research/review`

A signed peer review, statistical audit or methodological evaluation.

[JSON Schema](https://hari.wiki/schema/research/review/v0.1.json) · `https://w3id.org/hari/research/review/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `peer_review`, `statistical_audit`, `code_audit`, `ethics_audit`, `editorial`, `other` | What sort of review it was. |
| `recommendation` | word | yes | `accept`, `minor_revision`, `major_revision`, `reject`, `comment`, `verified` | The reviewer's overall recommendation. |
| `target` | SHA-256 fingerprint | no |  | The digest of the specific publication or artifact statement reviewed, if any. |
| `summary` | text, up to 4000 | yes |  | Key findings, strengths and concerns. |

### `research/publication`

A preprint, journal article, conference paper or technical report.

[JSON Schema](https://hari.wiki/schema/research/publication/v0.1.json) · `https://w3id.org/hari/research/publication/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `preprint`, `journal_article`, `conference_paper`, `book_chapter`, `monograph`, `report`, `dataset_paper`, `other` | What sort of publication it is. |
| `title` | text, up to 500 | yes |  | The published title. |
| `venue` | text, up to 300 | no |  | The journal, conference or preprint server. |
| `publisher` | [party](https://hari.wiki/reference/shared/#party) | no |  | The publisher or hosting organization. |
| `version` | text, up to 80 | no |  | Version or edition, such as v2 or Version of Record. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A DOI, arXiv id, PubMed id or ISBN. |
| `license` | text, up to 100 | no |  | SPDX license identifier, such as CC-BY-4.0. |

### `research/replication`

An independent attempt to reproduce or replicate the study's findings.

[JSON Schema](https://hari.wiki/schema/research/replication/v0.1.json) · `https://w3id.org/hari/research/replication/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `direct`, `conceptual`, `computational`, `partial` | What kind of replication was attempted. |
| `outcome` | word | yes | `replicated`, `partially_replicated`, `not_replicated`, `inconclusive` | What the replication found. |
| `target` | SHA-256 fingerprint | no |  | The digest of the publication or artifact statement being replicated, if any. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | The laboratory or group that ran the replication. |
| `summary` | text, up to 4000 | yes |  | Methods, deviations and comparison with the original results. |

### `research/correction`

An erratum, addendum, expression of concern or publisher retraction notice.

[JSON Schema](https://hari.wiki/schema/research/correction/v0.1.json) · `https://w3id.org/hari/research/correction/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `erratum`, `corrigendum`, `addendum`, `expression_of_concern`, `editorial_retraction` | What sort of notice it is. |
| `title` | text, up to 300 | yes |  | What changed or is under review, in a few words. |
| `target` | SHA-256 fingerprint | no |  | The digest of the publication or artifact statement it applies to, if any. |
| `issuer` | [party](https://hari.wiki/reference/shared/#party) | no |  | The publisher, editor or institution issuing the notice. |
| `details` | text, up to 4000 | no |  | What was corrected or questioned. |

## `curriculum` *(proposal)*

A degree program, course, module or competency framework. Learner records in education can link here through core/link to prove what a program required when it was taken.

### `curriculum/overview`

What the program, course or framework is. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/curriculum/overview/v0.1.json) · `https://w3id.org/hari/curriculum/overview/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | no |  | The name of the program, course or framework. |
| `code` | text, up to 80 | no |  | Catalog or curriculum code, such as BS-CE-2025. |
| `provider` | [party](https://hari.wiki/reference/shared/#party) | no |  | The school, university or standards body that owns it. |
| `field` | text, up to 200 | no |  | The discipline, subject or trade. |
| `level` | word | no | `primary`, `secondary`, `vocational`, `associate`, `bachelor`, `master`, `doctorate`, `postgraduate`, `continuing`, `other` | The level of study. |
| `language` | text, up to 40 | no |  | Primary language of instruction as a BCP 47 tag, such as en or es. |
| `credits` | number | no | 0 or more | Total credit value. |
| `creditSystem` | text, up to 80 | no |  | The credit system, such as ECTS or US semester. |
| `summary` | text, up to 4000 | no |  | What the curriculum covers and who it is for. |

### `curriculum/outcome`

A skill, knowledge area or competency a graduate is expected to demonstrate.

[JSON Schema](https://hari.wiki/schema/curriculum/outcome/v0.1.json) · `https://w3id.org/hari/curriculum/outcome/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `code` | text, up to 80 | no |  | Outcome identifier, such as ABET-SO-1 or LO-3. |
| `category` | word | no | `knowledge`, `skill`, `competency`, `disposition`, `safety`, `other` | What sort of outcome it is. |
| `title` | text, up to 300 | yes |  | The outcome, in a few words. |
| `description` | text, up to 2000 | no |  | How mastery is demonstrated. |

### `curriculum/module`

A unit, required course, lab or elective inside the curriculum.

[JSON Schema](https://hari.wiki/schema/curriculum/module/v0.1.json) · `https://w3id.org/hari/curriculum/module/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `code` | text, up to 80 | no |  | Course or unit code, such as CE-301. |
| `title` | text, up to 300 | yes |  | The name of the module or course. |
| `requirement` | word | no | `required`, `elective`, `prerequisite`, `capstone`, `clinical`, `other` | How it fits into the program. |
| `hours` | number | no | 0 or more | Instructional or contact hours. |
| `credits` | number | no | 0 or more | Credit value. |
| `summary` | text, up to 2000 | no |  | Topics and prerequisites. |

### `curriculum/material`

A syllabus, textbook, lab manual or open educational resource.

[JSON Schema](https://hari.wiki/schema/curriculum/material/v0.1.json) · `https://w3id.org/hari/curriculum/material/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `syllabus`, `textbook`, `manual`, `oer`, `dataset`, `software`, `reading`, `other` | What sort of material it is. |
| `title` | text, up to 300 | yes |  | The title of the material. |
| `requirement` | word | no | `required`, `recommended`, `optional` | Whether learners must use it. |
| `license` | text, up to 100 | no |  | SPDX license identifier when openly licensed, such as CC-BY-SA-4.0. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | An ISBN, DOI or catalog number. |

### `curriculum/assessment`

How learners are evaluated and what counts as passing.

[JSON Schema](https://hari.wiki/schema/curriculum/assessment/v0.1.json) · `https://w3id.org/hari/curriculum/assessment/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `exam`, `practical`, `project`, `portfolio`, `thesis`, `oral_defense`, `continuous`, `other` | What sort of evaluation it is. |
| `title` | text, up to 300 | yes |  | The assessment, in a few words. |
| `weightPercent` | number | no | 0 or more | Share of the final grade, from 0 to 100. |
| `criteria` | text, up to 2000 | no |  | Rubric, passing threshold or mastery rule. |

### `curriculum/accreditation`

Recognition by an accrediting body or ministry of education.

[JSON Schema](https://hari.wiki/schema/curriculum/accreditation/v0.1.json) · `https://w3id.org/hari/curriculum/accreditation/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `body` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The accrediting agency or regulator. |
| `standard` | text, up to 200 | no |  | The accreditation standard or criteria, such as ABET EAC. |
| `status` | word | yes | `accredited`, `provisional`, `probation`, `renewed`, `denied`, `withdrawn`, `expired` | Where the accreditation stands. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The accreditation or approval number. |
| `validUntil` | day, month or year | no |  | When accreditation expires or comes up for review. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live accreditation status. |
| `details` | text, up to 2000 | no |  | Conditions, commendations or scope. |

### `curriculum/alignment`

How this curriculum maps to an external national, regional or industry framework.

[JSON Schema](https://hari.wiki/schema/curriculum/alignment/v0.1.json) · `https://w3id.org/hari/curriculum/alignment/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `framework` | text, up to 200 | yes |  | The external framework, such as EQF, ISCED, ESCO or NICE. |
| `target` | text, up to 300 | yes |  | The specific level, competency or occupation aligned to. |
| `relation` | word | no | `matches`, `supports`, `prepares_for`, `extends`, `part_of` | How the curriculum relates to the target. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The standard or competency URI or code. |

### `curriculum/revision`

A versioned update to the curriculum, effective for a stated term or cohort.

[JSON Schema](https://hari.wiki/schema/curriculum/revision/v0.1.json) · `https://w3id.org/hari/curriculum/revision/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `version` | text, up to 80 | yes |  | Version or catalog year, such as 2025-2026. |
| `effectiveTerm` | text, up to 100 | no |  | When the revision takes effect, such as Fall 2025. |
| `summary` | text, up to 4000 | yes |  | What changed and why. |

### `curriculum/retirement`

The program or course was retired, replaced or placed in teach-out.

[JSON Schema](https://hari.wiki/schema/curriculum/retirement/v0.1.json) · `https://w3id.org/hari/curriculum/retirement/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `reason` | word | yes | `superseded`, `merged`, `discontinued`, `accreditation_ended`, `other` | Why it was retired. |
| `teachOutUntil` | day, month or year | no |  | The last date enrolled learners can finish. |
| `details` | text, up to 2000 | no |  | Transition or teach-out notes. |

## `creative` *(proposal)*

A creative work such as fine art, photography, music, film, literature or digital art. Focuses on authorship, editions, rights and exhibitions; individual physical copies can also carry a valuable record linked through core/link.

### `creative/work`

What the creative work is: title, medium, form and completion date. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/creative/work/v0.1.json) · `https://w3id.org/hari/creative/work/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `visual_art`, `photography`, `sculpture`, `print`, `music`, `film`, `literature`, `architecture`, `design`, `digital`, `performance`, `other` | What sort of creative work it is. |
| `title` | text, up to 300 | no |  | The title of the work. |
| `medium` | text, up to 300 | no |  | Medium, format or instrumentation, such as archival pigment print or 35mm film. |
| `createdOn` | day, month or year | no |  | When the work was completed: only as much as is known. |
| `language` | text, up to 40 | no |  | Language of the work as a BCP 47 tag, if applicable. |
| `catalogueRef` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | A catalogue raisonne, ISRC, ISWC, ISBN or archive number. |
| `summary` | text, up to 4000 | no |  | A description of the work, themes or dimensions. |

### `creative/contributor`

An artist, composer, author, photographer, studio or producer credited on the work.

[JSON Schema](https://hari.wiki/schema/creative/contributor/v0.1.json) · `https://w3id.org/hari/creative/contributor/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The creator or collaborator, by id. Their name goes in a core/party statement. |
| `role` | word | yes | `artist`, `author`, `composer`, `performer`, `director`, `photographer`, `designer`, `producer`, `editor`, `foundry`, `publisher`, `other` | Their creative role. |
| `event` | word | yes | `credited`, `removed` | Whether the credit was added or removed. |

### `creative/edition`

A numbered print run, pressing, casting or limited digital release.

[JSON Schema](https://hari.wiki/schema/creative/edition/v0.1.json) · `https://w3id.org/hari/creative/edition/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `label` | text, up to 100 | yes |  | Edition name or numbering, such as First Edition or 1-25 + 3 AP. |
| `editionSize` | whole number | no | 0 or more | Total numbered copies in the edition. |
| `artistProofs` | whole number | no | 0 or more | Number of artist proofs, if any. |
| `fabricator` | [party](https://hari.wiki/reference/shared/#party) | no |  | The printer, foundry, press or mint that produced the edition. |
| `details` | text, up to 2000 | no |  | Paper, casting specs, signing method or release notes. |

### `creative/rights`

Copyright, open license, resale royalty or usage terms. Private deal prices are omitted.

[JSON Schema](https://hari.wiki/schema/creative/rights/v0.1.json) · `https://w3id.org/hari/creative/rights/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `copyright`, `open_license`, `commission`, `resale_royalty`, `public_domain`, `moral_rights`, `restriction`, `other` | What sort of rights statement it is. |
| `holder` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who holds the rights. |
| `license` | text, up to 150 | no |  | License identifier or name, such as CC-BY-NC-4.0 or All Rights Reserved. |
| `territory` | text, up to 200 | no |  | Where the terms apply, such as worldwide or EU. |
| `validUntil` | day, month or year | no |  | When the license or term ends, if it does. |
| `terms` | text, up to 2000 | no |  | Key permissions, attribution rules or restrictions. |

### `creative/release`

First publication, premiere, unveiling or distribution of the work.

[JSON Schema](https://hari.wiki/schema/creative/release/v0.1.json) · `https://w3id.org/hari/creative/release/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `premiere`, `publication`, `release`, `unveiling`, `broadcast`, `minting`, `other` | What sort of release it was. |
| `title` | text, up to 300 | yes |  | Release title or event name. |
| `venue` | text, up to 300 | no |  | The publisher, festival, label, gallery or platform. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | An ISBN, ISRC, catalog number or release URI. |

### `creative/exhibition`

A public showing, screening, concert or museum loan.

[JSON Schema](https://hari.wiki/schema/creative/exhibition/v0.1.json) · `https://w3id.org/hari/creative/exhibition/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | The name of the exhibition, festival or concert. |
| `venue` | text, up to 300 | yes |  | The museum, gallery, hall or institution. |
| `city` | text, up to 200 | no |  | The city where it was shown. |
| `country` | text | no | `^[A-Z]{2}$` | The country, as two capital letters such as FR. |
| `startedOn` | day, month or year | no |  | When it opened. |
| `endedOn` | day, month or year | no |  | When it closed. |
| `catalogNumber` | text, up to 100 | no |  | Exhibition catalog or program number. |

### `creative/attribution`

An artist's estate, archive, authenticator or C2PA-style master-file attestation.

[JSON Schema](https://hari.wiki/schema/creative/attribution/v0.1.json) · `https://w3id.org/hari/creative/attribution/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `artist_statement`, `estate_archive`, `catalogue_raisonne`, `master_file`, `forensic`, `other` | Basis of the attribution. |
| `verdict` | word | yes | `authentic`, `attributed`, `workshop`, `authorized_edition`, `disputed`, `unauthorized`, `inconclusive` | What was concluded. |
| `result` | text, up to 2000 | yes |  | Reasoning, archive reference or technical findings. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Archive certificate or catalogue entry number. |

### `creative/derivative`

An adaptation, translation, remix, restoration or work derived from another.

[JSON Schema](https://hari.wiki/schema/creative/derivative/v0.1.json) · `https://w3id.org/hari/creative/derivative/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `relation` | word | yes | `adaptation`, `translation`, `remix`, `restoration`, `reissue`, `sample`, `based_on`, `other` | How this work relates to the source. |
| `sourceRecord` | record id | no |  | The record id of the source work, when it has a .hari record. |
| `sourceIdentifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | An external id of the source work, such as an ISBN or ISRC. |
| `details` | text, up to 2000 | no |  | What was adapted, translated or changed. |

## `supply` *(proposal)*

A batch, lot, product or raw material moving through a supply chain. Origin, lab assays, certifications, custody and recalls stay intact without exposing commercial prices.

### `supply/origin`

Where the batch or material was grown, harvested, mined or manufactured.

[JSON Schema](https://hari.wiki/schema/supply/origin/v0.1.json) · `https://w3id.org/hari/supply/origin/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `producer` | [party](https://hari.wiki/reference/shared/#party) | no |  | The farm, mine, factory or producer, by id. |
| `country` | text | yes | `^[A-Z]{2}$` | Country of origin, as two capital letters such as CO. |
| `region` | text, up to 200 | no |  | State, appellation, mine or growing region. |
| `harvestedOn` | day, month or year | no |  | When it was harvested, extracted or produced. |
| `details` | text, up to 2000 | no |  | Variety, cultivar, seam or production method. |

### `supply/specification`

What the batch or product is: composition, grade and packaging. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/supply/specification/v0.1.json) · `https://w3id.org/hari/supply/specification/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `agricultural`, `food`, `beverage`, `timber`, `mineral`, `textile`, `pharmaceutical`, `chemical`, `component`, `other` | What sort of good it is. |
| `name` | text, up to 300 | no |  | The product or material name. |
| `grade` | text, up to 200 | no |  | Commercial grade, purity or classification. |
| `packaging` | text, up to 200 | no |  | How it is packed, such as 60 kg jute bags or sealed vials. |
| `shelfLifeUntil` | day, month or year | no |  | Best-before or expiry date, if any. |
| `summary` | text, up to 4000 | no |  | Ingredients, composition or handling conditions. |

### `supply/processing`

A transformation step such as milling, roasting, refining, smelting or bottling.

[JSON Schema](https://hari.wiki/schema/supply/processing/v0.1.json) · `https://w3id.org/hari/supply/processing/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `step` | word | yes | `harvest`, `washing`, `drying`, `milling`, `roasting`, `refining`, `blending`, `packaging`, `sterilization`, `assembly`, `other` | What processing stage it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `facility` | [party](https://hari.wiki/reference/shared/#party) | no |  | The mill, refinery or plant where it took place. |
| `details` | text, up to 2000 | no |  | Conditions, inputs or yield notes. |

### `supply/testing`

Quality, purity, safety or residue testing on a sample from the batch.

[JSON Schema](https://hari.wiki/schema/supply/testing/v0.1.json) · `https://w3id.org/hari/supply/testing/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `test` | text, up to 300 | yes |  | What was tested, such as pesticide residue or potency assay. |
| `standard` | text, up to 200 | no |  | Test method or standard, such as ISO/IEC 17025 or USP. |
| `result` | word | yes | `pass`, `fail`, `conditional`, `detected`, `not_detected`, `inconclusive` | The test outcome. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The lab report or certificate of analysis number. |
| `details` | text, up to 2000 | no |  | Measured values, limits and findings. |

### `supply/certification`

A sustainability, organic, fair-trade, conflict-free or regulatory certification.

[JSON Schema](https://hari.wiki/schema/supply/certification/v0.1.json) · `https://w3id.org/hari/supply/certification/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `body` | [party](https://hari.wiki/reference/shared/#party) | no |  | The certification body or auditor. |
| `scheme` | text, up to 200 | yes |  | The certification program, such as FSC, Fairtrade, Organic or GMP. |
| `status` | word | yes | `certified`, `renewed`, `suspended`, `revoked`, `expired` | Where the certification stands. |
| `certificate` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The certificate or chain-of-custody number. |
| `validUntil` | day, month or year | no |  | When the certificate expires. |
| `details` | text, up to 2000 | no |  | Scope or audit notes. |

### `supply/custody`

Shipment, receipt, customs clearance or storage handover. Prices have no place here.

[JSON Schema](https://hari.wiki/schema/supply/custody/v0.1.json) · `https://w3id.org/hari/supply/custody/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `shipped`, `received`, `stored`, `customs_cleared`, `split`, `merged`, `delivered`, `returned` | What happened to the batch. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who handed it over. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who took custody. |
| `location` | text, up to 200 | no |  | Port, warehouse city or region. |
| `document` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Bill of lading, customs entry or waybill number. |
| `seal` | text, up to 100 | no |  | Container or Tamper-evident seal number. |

### `supply/recall`

A safety recall, quarantine or market withdrawal affecting the batch.

[JSON Schema](https://hari.wiki/schema/supply/recall/v0.1.json) · `https://w3id.org/hari/supply/recall/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `status` | word | yes | `advisory`, `quarantined`, `recalled`, `cleared`, `destroyed` | Where the recall stands. |
| `severity` | word | no | `class_1`, `class_2`, `class_3`, `voluntary`, `other` | Severity classification. |
| `reason` | text, up to 300 | yes |  | Why it was recalled or quarantined. |
| `notice` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The regulatory recall or alert number. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live recall status. |
| `details` | text, up to 2000 | no |  | Affected units and disposal or remediation steps. |

### `supply/disclosure`

A due-diligence answer on allergens, forced labor, deforestation or restricted substances.

[JSON Schema](https://hari.wiki/schema/supply/disclosure/v0.1.json) · `https://w3id.org/hari/supply/disclosure/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `subject` | word | yes | `allergen`, `conflict_mineral`, `deforestation_free`, `forced_labor_free`, `gmo`, `hazardous_substance`, `animal_testing`, `other` | What the disclosure is about. |
| `answer` | word | yes | `yes`, `no`, `unknown` | Whether it applies. Unknown is an honest answer. |
| `details` | text, up to 4000 | no |  | Evidence, audit reference or exceptions. |

## `infrastructure` *(proposal)*

A civil structure or building safety system such as a bridge, elevator, boiler, dam or fire-suppression system. Contract costs are omitted so engineering and safety history survives operator handovers.

### `infrastructure/design`

What the structure or system is built to do: engineering code, materials and capacity. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/infrastructure/design/v0.1.json) · `https://w3id.org/hari/infrastructure/design/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `bridge`, `tunnel`, `dam`, `elevator`, `escalator`, `boiler`, `pressure_vessel`, `fire_suppression`, `electrical_grid`, `water_system`, `other` | What sort of structure or system it is. |
| `title` | text, up to 300 | no |  | Name or designation of the asset. |
| `standard` | text, up to 200 | no |  | Design code followed, such as ASME BPVC, AASHTO or EN 81. |
| `engineer` | [party](https://hari.wiki/reference/shared/#party) | no |  | The engineer or firm of record. |
| `builtOn` | day, month or year | no |  | When construction or installation finished. |
| `location` | text, up to 300 | no |  | City, corridor, site or coordinates. |
| `summary` | text, up to 4000 | no |  | Materials, spans, pressure rating or system overview. |

### `infrastructure/commissioning`

Acceptance testing and sign-off placing the asset into service.

[JSON Schema](https://hari.wiki/schema/infrastructure/commissioning/v0.1.json) · `https://w3id.org/hari/infrastructure/commissioning/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | What was tested or accepted. |
| `standard` | text, up to 200 | no |  | Commissioning standard or test protocol. |
| `result` | word | yes | `accepted`, `conditional`, `failed` | Outcome of acceptance testing. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who conducted or witnessed commissioning. |
| `details` | text, up to 2000 | no |  | Test conditions, punch-list items or limits. |

### `infrastructure/inspection`

A periodic statutory, structural, non-destructive or safety inspection.

[JSON Schema](https://hari.wiki/schema/infrastructure/inspection/v0.1.json) · `https://w3id.org/hari/infrastructure/inspection/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `routine`, `structural`, `ndt`, `pressure`, `safety`, `electrical`, `underwater`, `post_incident`, `other` | What sort of inspection it was. |
| `title` | text, up to 300 | yes |  | The inspection, in a few words. |
| `standard` | text, up to 200 | no |  | Inspection code or checklist followed. |
| `condition` | word | no | `good`, `satisfactory`, `fair`, `poor`, `critical`, `out_of_service` | Overall condition rating. |
| `result` | text, up to 2000 | yes |  | Defects, corrosion, wear or clearance noted. |
| `nextDueOn` | day, month or year | no |  | When the next inspection is due. |

### `infrastructure/load_rating`

A stamped engineering rating of maximum safe load, pressure, speed or occupancy.

[JSON Schema](https://hari.wiki/schema/infrastructure/load_rating/v0.1.json) · `https://w3id.org/hari/infrastructure/load_rating/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `rating` | text, up to 300 | yes |  | The rated limit, such as 40 t gross vehicle weight or 10 bar MAWP. |
| `standard` | text, up to 200 | no |  | Calculation standard used. |
| `status` | word | yes | `unrestricted`, `posted_limit`, `restricted`, `closed` | Operational status under this rating. |
| `validUntil` | day, month or year | no |  | When the rating must be re-evaluated. |
| `details` | text, up to 2000 | no |  | Assumptions, governing members or restrictions. |

### `infrastructure/maintenance`

Repairs, rehabilitation, retrofits or preventive maintenance. Costs have no place here.

[JSON Schema](https://hari.wiki/schema/infrastructure/maintenance/v0.1.json) · `https://w3id.org/hari/infrastructure/maintenance/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `preventive`, `repair`, `rehabilitation`, `retrofit`, `replacement`, `testing`, `other` | What sort of work it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `status` | word | yes | `reported`, `started`, `finished` | How far the work has got. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who carried out the work. |
| `nextDueOn` | day, month or year | no |  | When follow-up maintenance is due. |

### `infrastructure/incident`

A failure, impact, earthquake, flood, entrapment or safety event.

[JSON Schema](https://hari.wiki/schema/infrastructure/incident/v0.1.json) · `https://w3id.org/hari/infrastructure/incident/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `structural_damage`, `mechanical_failure`, `impact`, `weather_event`, `fire`, `entrapment`, `near_miss`, `other` | What sort of incident it was. |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `severity` | word | no | `minor`, `moderate`, `major`, `critical` | How serious it was. |
| `details` | text, up to 4000 | no |  | Damage observed and immediate protective measures. |

### `infrastructure/permit`

An operating certificate, pressure-vessel permit or regulatory authorization.

[JSON Schema](https://hari.wiki/schema/infrastructure/permit/v0.1.json) · `https://w3id.org/hari/infrastructure/permit/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | yes |  | The certificate or permit number. |
| `title` | text, up to 300 | yes |  | What the permit authorizes. |
| `status` | word | yes | `issued`, `renewed`, `suspended`, `revoked`, `expired`, `closed` | Where the permit stands. |
| `validUntil` | day, month or year | no |  | When it expires. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live permit status. |

### `infrastructure/decommissioning`

The structure or system was closed, dismantled or replaced.

[JSON Schema](https://hari.wiki/schema/infrastructure/decommissioning/v0.1.json) · `https://w3id.org/hari/infrastructure/decommissioning/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `reason` | word | yes | `end_of_life`, `replaced`, `unsafe`, `damaged`, `obsolete`, `other` | Why it left service. |
| `details` | text, up to 2000 | no |  | Closure, demolition or environmental handover notes. |

## `health` *(proposal)*

A patient-held longitudinal clinical summary. The patient is named only in core/party, billing has no place here, and statements can carry holderCommitment and clinical codes (SNOMED CT, LOINC, RxNorm, ICD-11).

### `health/condition`

A diagnosis, chronic condition or clinical problem.

[JSON Schema](https://hari.wiki/schema/health/condition/v0.1.json) · `https://w3id.org/hari/health/condition/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | The condition or diagnosis in plain words. |
| `clinicalStatus` | word | yes | `active`, `recurrence`, `relapse`, `inactive`, `remission`, `resolved` | Whether it is currently active or resolved. |
| `verificationStatus` | word | no | `provisional`, `differential`, `confirmed`, `refuted` | How certain the diagnosis is. |
| `severity` | word | no | `mild`, `moderate`, `severe` | How severe it is. |
| `onsetOn` | day, month or year | no |  | When it started, if known. |
| `resolvedOn` | day, month or year | no |  | When it resolved, if it has. |

### `health/allergy`

An allergy or adverse intolerance to a drug, food or substance.

[JSON Schema](https://hari.wiki/schema/health/allergy/v0.1.json) · `https://w3id.org/hari/health/allergy/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `substance` | text, up to 300 | yes |  | The medicine, food or material. |
| `category` | word | yes | `medication`, `food`, `environment`, `biologic`, `other` | What sort of allergen it is. |
| `criticality` | word | no | `low`, `high`, `unable_to_assess` | Potential risk on exposure. |
| `reaction` | text, up to 1000 | no |  | Symptoms or reaction observed, such as anaphylaxis or rash. |
| `status` | word | no | `active`, `inactive`, `resolved` | Whether the allergy still applies. |
| `holderCommitment` | [commitment](https://hari.wiki/reference/shared/#commitment) | no |  | A salted hash binding this record to the patient without naming them here. |

### `health/immunization`

A vaccine dose given to the patient.

[JSON Schema](https://hari.wiki/schema/health/immunization/v0.1.json) · `https://w3id.org/hari/health/immunization/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `vaccine` | text, up to 300 | yes |  | The vaccine given, such as Tetanus toxoid or Influenza. |
| `status` | word | yes | `completed`, `not_done`, `entered_in_error` | Whether the dose was given. |
| `product` | text, up to 200 | no |  | Brand or formulation name. |
| `lot` | text, up to 100 | no |  | Batch or lot number. |
| `doseNumber` | whole number | no | 0 or more | Dose number in the series, if applicable. |
| `nextDueOn` | day, month or year | no |  | When the next dose or booster is due. |
| `holderCommitment` | [commitment](https://hari.wiki/reference/shared/#commitment) | no |  | A salted hash binding this immunization to the patient without naming them here. |

### `health/medication`

A prescription or over-the-counter medicine started, changed or stopped.

[JSON Schema](https://hari.wiki/schema/health/medication/v0.1.json) · `https://w3id.org/hari/health/medication/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `name` | text, up to 300 | yes |  | The medicine name, generic or brand. |
| `status` | word | yes | `active`, `on_hold`, `completed`, `stopped` | Whether the patient is still taking it. |
| `dosage` | text, up to 300 | no |  | Dose, route and schedule, such as 10 mg oral once daily. |
| `reason` | text, up to 300 | no |  | What it is taken for. |
| `startedOn` | day, month or year | no |  | When it was started. |
| `endedOn` | day, month or year | no |  | When it was stopped. |

### `health/procedure`

A surgery, diagnostic procedure, therapy or clinical intervention.

[JSON Schema](https://hari.wiki/schema/health/procedure/v0.1.json) · `https://w3id.org/hari/health/procedure/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `surgery`, `diagnostic`, `imaging`, `therapy`, `dental`, `preventive`, `other` | What sort of procedure it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `status` | word | yes | `planned`, `in_progress`, `completed`, `stopped`, `not_done` | Where the procedure stands. |
| `bodySite` | text, up to 200 | no |  | Anatomical site, if relevant. |
| `outcome` | text, up to 1000 | no |  | Result or follow-up findings. |
| `facility` | [party](https://hari.wiki/reference/shared/#party) | no |  | The hospital or clinic, by id. |

### `health/observation`

A laboratory test result, vital sign panel or imaging summary.

[JSON Schema](https://hari.wiki/schema/health/observation/v0.1.json) · `https://w3id.org/hari/health/observation/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `laboratory`, `vital_signs`, `imaging`, `pathology`, `exam`, `screening`, `other` | What sort of observation it is. |
| `title` | text, up to 300 | yes |  | What was measured or tested, such as Hemoglobin A1c. |
| `result` | text, up to 1000 | yes |  | The value or finding, with units. |
| `referenceRange` | text, up to 200 | no |  | Normal reference range, if applicable. |
| `interpretation` | word | no | `normal`, `abnormal`, `high`, `low`, `critical`, `positive`, `negative`, `indeterminate` | Clinical interpretation. |

### `health/encounter`

A clinical visit, hospital admission or telehealth consultation.

[JSON Schema](https://hari.wiki/schema/health/encounter/v0.1.json) · `https://w3id.org/hari/health/encounter/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `outpatient`, `inpatient`, `emergency`, `telehealth`, `home_health`, `rehabilitation`, `other` | Setting of the visit. |
| `facility` | [party](https://hari.wiki/reference/shared/#party) | no |  | The clinic or hospital, by id. |
| `reason` | text, up to 300 | no |  | Reason for visit, in a few words. |
| `startedOn` | day, month or year | no |  | When the visit or admission started. |
| `endedOn` | day, month or year | no |  | When it ended or discharge occurred. |
| `summary` | text, up to 4000 | no |  | Discharge or visit summary, without naming other patients. |

### `health/care_plan`

Ongoing treatment goals, rehabilitation steps or follow-up instructions.

[JSON Schema](https://hari.wiki/schema/health/care_plan/v0.1.json) · `https://w3id.org/hari/health/care_plan/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | What the plan addresses. |
| `status` | word | yes | `active`, `on_hold`, `completed`, `revoked` | Where the plan stands. |
| `validUntil` | day, month or year | no |  | Next review or target end date. |
| `details` | text, up to 4000 | no |  | Goals, exercises, monitoring or precautions. |

### `health/directive`

An advance healthcare directive, resuscitation preference or healthcare proxy.

[JSON Schema](https://hari.wiki/schema/health/directive/v0.1.json) · `https://w3id.org/hari/health/directive/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `living_will`, `healthcare_proxy`, `resuscitation`, `organ_donation`, `other` | What sort of directive it is. |
| `status` | word | yes | `active`, `superseded`, `revoked` | Whether the directive currently applies. |
| `proxy` | [party](https://hari.wiki/reference/shared/#party) | no |  | Designated decision-maker, by id. Their name goes in core/party. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check an official directive registry. |
| `summary` | text, up to 2000 | no |  | Core instructions. |

## `ai` *(proposal)*

An AI model, checkpoint, dataset or deployed agent. Developers, independent evaluators, red-teamers and regulators sign facts over the model's lifetime without overwriting earlier claims.

### `ai/model_card`

What the model or AI system is: architecture, modalities and license. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/ai/model_card/v0.1.json) · `https://w3id.org/hari/ai/model_card/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `foundation_model`, `fine_tune`, `classifier`, `generative`, `agent`, `dataset`, `other` | What sort of AI artifact it is. |
| `name` | text, up to 300 | no |  | The model or system name. |
| `version` | text, up to 100 | no |  | Version or checkpoint label. |
| `developer` | [party](https://hari.wiki/reference/shared/#party) | no |  | The organization or team that trained or built it. |
| `architecture` | text, up to 200 | no |  | Model family or architecture, such as transformer decoder. |
| `modality` | text, up to 200 | no |  | Input and output modalities, such as text, image or audio. |
| `license` | text, up to 150 | no |  | SPDX or model license name, such as Apache-2.0 or OpenRAIL. |
| `weightsSha256` | SHA-256 fingerprint | no |  | SHA-256 digest of the published weights archive or manifest, if applicable. |
| `summary` | text, up to 4000 | no |  | Intended use, scope and known limitations. |

### `ai/lineage`

Links a model to its base model, training datasets or parent research records.

[JSON Schema](https://hari.wiki/schema/ai/lineage/v0.1.json) · `https://w3id.org/hari/ai/lineage/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `relation` | word | yes | `trained_on`, `fine_tuned_from`, `distilled_from`, `merged_from`, `quantized_from`, `evaluated_on`, `other` | How this AI record relates to the source. |
| `sourceRecord` | record id | no |  | The .hari record id of the base model, dataset or research study. |
| `sourceIdentifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | An external id such as a Hugging Face repo, DOI or dataset hash. |
| `details` | text, up to 2000 | no |  | Data filtering, split, weighting or adaptation notes. |

### `ai/training`

A pre-training, fine-tuning, alignment or post-training stage.

[JSON Schema](https://hari.wiki/schema/ai/training/v0.1.json) · `https://w3id.org/hari/ai/training/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `stage` | word | yes | `pretraining`, `continued_pretraining`, `fine_tuning`, `rlhf`, `dpo`, `safety_tuning`, `pruning`, `quantization`, `other` | What training stage it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `computeSummary` | text, up to 500 | no |  | Hardware, training duration or estimated FLOPs/energy. |
| `summary` | text, up to 4000 | no |  | Objectives, hyperparameters or guardrails applied. |

### `ai/evaluation`

An automated benchmark, capability test, bias audit or red-team assessment.

[JSON Schema](https://hari.wiki/schema/ai/evaluation/v0.1.json) · `https://w3id.org/hari/ai/evaluation/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `capability`, `safety`, `red_team`, `bias`, `privacy`, `robustness`, `cybersecurity`, `other` | What sort of evaluation it was. |
| `benchmark` | text, up to 300 | yes |  | The benchmark suite or evaluation protocol. |
| `standard` | text, up to 200 | no |  | Evaluation methodology or framework, such as NIST AI RMF. |
| `outcome` | word | yes | `pass`, `fail`, `scored`, `conditional`, `findings_noted` | Overall evaluation outcome. |
| `result` | text, up to 2000 | yes |  | Scores, pass rates or vulnerabilities discovered. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | The evaluation report number or URI. |

### `ai/compliance`

A regulatory conformity assessment or governance sign-off.

[JSON Schema](https://hari.wiki/schema/ai/compliance/v0.1.json) · `https://w3id.org/hari/ai/compliance/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `framework` | text, up to 200 | yes |  | The law or standard, such as EU AI Act or ISO/IEC 42001. |
| `riskClass` | text, up to 100 | no |  | Risk tier or classification, such as high_risk or minimal. |
| `status` | word | yes | `assessed`, `conformant`, `conditional`, `non_conformant`, `suspended`, `withdrawn` | Compliance status. |
| `body` | [party](https://hari.wiki/reference/shared/#party) | no |  | The notified body, auditor or regulator. |
| `validUntil` | day, month or year | no |  | When the assessment expires. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live conformity status. |
| `details` | text, up to 2000 | no |  | Scope, conditions or required mitigations. |

### `ai/incident`

A safety failure, prompt-injection exploit, data leak or real-world harm event.

[JSON Schema](https://hari.wiki/schema/ai/incident/v0.1.json) · `https://w3id.org/hari/ai/incident/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `safety_failure`, `security_exploit`, `privacy_leak`, `bias_harm`, `hallucination_harm`, `misuse`, `outage`, `other` | What sort of incident it was. |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `severity` | word | no | `low`, `moderate`, `high`, `critical` | How serious it was. |
| `details` | text, up to 4000 | no |  | Impact, root cause and mitigation applied. |

### `ai/disclosure`

A structured transparency answer about training data, watermarking or known risks.

[JSON Schema](https://hari.wiki/schema/ai/disclosure/v0.1.json) · `https://w3id.org/hari/ai/disclosure/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `subject` | word | yes | `copyrighted_data`, `personal_data`, `synthetic_data`, `watermarking`, `human_oversight`, `known_bias`, `dual_use`, `other` | What the question is about. |
| `answer` | word | yes | `yes`, `no`, `unknown` | Whether it applies. Unknown is an honest answer. |
| `details` | text, up to 4000 | no |  | Context, opt-out mechanisms or safeguards. |

### `ai/deprecation`

The model or system was deprecated, recalled or withdrawn from service.

[JSON Schema](https://hari.wiki/schema/ai/deprecation/v0.1.json) · `https://w3id.org/hari/ai/deprecation/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `reason` | word | yes | `superseded`, `safety_recall`, `license_issue`, `end_of_support`, `other` | Why it was deprecated. |
| `effectiveOn` | day, month or year | no |  | When deprecation or shutdown takes effect. |
| `details` | text, up to 2000 | no |  | Migration path or shutdown guidance. |

## `environment` *(proposal)*

A conservation site, carbon-credit project, watershed or remediation parcel. Baselines, independent MRV audits, reversals and credit retirements remain on the record.

### `environment/site`

What and where the environmental project or protected site is. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/environment/site/v0.1.json) · `https://w3id.org/hari/environment/site/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `forest`, `wetland`, `soil`, `ocean`, `direct_air_capture`, `renewable_energy`, `remediation`, `watershed`, `habitat`, `other` | What sort of ecological project or site it is. |
| `title` | text, up to 300 | no |  | The name of the project or site. |
| `country` | text | no | `^[A-Z]{2}$` | Country, as two capital letters such as BR. |
| `region` | text, up to 200 | no |  | State, basin, biome or administrative region. |
| `areaHectares` | number | no | 0 or more | Protected or project area in hectares. |
| `summary` | text, up to 4000 | no |  | Ecosystem, boundaries and stewardship objectives. |

### `environment/baseline`

Initial carbon stock, biodiversity, water or soil contamination baseline.

[JSON Schema](https://hari.wiki/schema/environment/baseline/v0.1.json) · `https://w3id.org/hari/environment/baseline/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 300 | yes |  | What was measured as the baseline. |
| `standard` | text, up to 200 | no |  | Methodology or protocol, such as Verra VM0047 or ISO 14064. |
| `result` | text, up to 2000 | yes |  | Baseline quantities, uncertainty and date. |

### `environment/issuance`

Carbon or biodiversity credits formally issued by a registry.

[JSON Schema](https://hari.wiki/schema/environment/issuance/v0.1.json) · `https://w3id.org/hari/environment/issuance/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `registry` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The carbon or environmental registry. |
| `standard` | text, up to 200 | yes |  | Program or methodology standard. |
| `vintageYear` | whole number | no | 0 or more | Vintage year of the credited reductions or removals. |
| `quantity` | number | yes | 0 or more | Number of credits or units issued. |
| `unit` | text, up to 40 | yes |  | Unit, such as tCO2e or biodiversity_unit. |
| `serialRange` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Registry batch or serial range. |

### `environment/audit`

An independent monitoring, reporting and verification (MRV) or field audit.

[JSON Schema](https://hari.wiki/schema/environment/audit/v0.1.json) · `https://w3id.org/hari/environment/audit/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `validation`, `verification`, `remote_sensing`, `soil_sampling`, `biodiversity`, `remediation`, `other` | What sort of audit it was. |
| `standard` | text, up to 200 | no |  | Audit standard followed, such as ISO 14064-3. |
| `body` | [party](https://hari.wiki/reference/shared/#party) | no |  | The accredited verification body. |
| `verdict` | word | yes | `verified`, `qualified`, `adverse`, `inconclusive` | The auditor's conclusion. |
| `validUntil` | day, month or year | no |  | When the verification period ends. |
| `result` | text, up to 2000 | yes |  | Findings, buffer deductions or non-conformities. |

### `environment/stewardship`

Reforestation, wetland restoration, controlled burn, remediation or monitoring work.

[JSON Schema](https://hari.wiki/schema/environment/stewardship/v0.1.json) · `https://w3id.org/hari/environment/stewardship/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `planting`, `restoration`, `fire_management`, `remediation`, `invasive_control`, `monitoring`, `other` | What sort of action it was. |
| `title` | text, up to 300 | yes |  | What was done, in a few words. |
| `status` | word | yes | `planned`, `in_progress`, `completed` | Where the work stands. |
| `by` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who carried out the work. |

### `environment/reversal`

A wildfire, drought, illegal clearing, spill or other loss of stored carbon or habitat.

[JSON Schema](https://hari.wiki/schema/environment/reversal/v0.1.json) · `https://w3id.org/hari/environment/reversal/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `wildfire`, `drought`, `pest`, `clearing`, `flood`, `contamination`, `other` | What caused the reversal. |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `severity` | word | no | `minor`, `moderate`, `major`, `total_loss` | Scale of the loss. |
| `quantityAffected` | number | no | 0 or more | Estimated credits or area affected. |
| `unit` | text, up to 40 | no |  | Unit, such as tCO2e or ha. |
| `details` | text, up to 4000 | no |  | Assessment of loss and buffer-pool actions. |

### `environment/retirement`

Permanent retirement or cancellation of issued credits so they cannot be reused.

[JSON Schema](https://hari.wiki/schema/environment/retirement/v0.1.json) · `https://w3id.org/hari/environment/retirement/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `quantity` | number | yes | 0 or more | Number of credits permanently retired. |
| `unit` | text, up to 40 | yes |  | Unit, such as tCO2e. |
| `beneficiary` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who retired the credits, by id. |
| `reason` | text, up to 300 | no |  | Claim or purpose of retirement. |
| `certificate` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Registry retirement certificate or serial number. |

### `environment/restriction`

A conservation easement, protected designation or remediation covenant.

[JSON Schema](https://hari.wiki/schema/environment/restriction/v0.1.json) · `https://w3id.org/hari/environment/restriction/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `type` | word | yes | `conservation_easement`, `protected_area`, `remediation_order`, `water_right`, `buffer_covenant`, `other` | What sort of legal protection or limit it is. |
| `status` | word | yes | `recorded`, `amended`, `released` | Whether it currently applies. |
| `title` | text, up to 300 | yes |  | What it protects or restricts. |
| `instrument` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Deed, registry or statutory order number. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live registry status. |

## `media` *(proposal)*

A news photograph, video capture, investigative report or public claim. Bridges capture hashes, forensic checks and fact-checks while letting newsrooms withhold confidential sources.

### `media/capture`

Provenance of an original photograph, video, audio recording or field capture.

[JSON Schema](https://hari.wiki/schema/media/capture/v0.1.json) · `https://w3id.org/hari/media/capture/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `photo`, `video`, `audio`, `document_scan`, `satellite`, `sensor`, `other` | What sort of media capture it is. |
| `title` | text, up to 300 | yes |  | Short description of what was captured. |
| `capturedOn` | day, month or year | no |  | When it was captured: only as much as is known. |
| `location` | text, up to 300 | no |  | City, region or general area captured. |
| `deviceSummary` | text, up to 300 | no |  | Camera, recorder or capture pipeline without personal device serials. |
| `c2paManifestSha256` | SHA-256 fingerprint | no |  | SHA-256 digest of an accompanying C2PA Content Credentials manifest, if present. |

### `media/source`

A journalistic source or corroboration record, usually marked privileged or confidential so public copies leave it out.

[JSON Schema](https://hari.wiki/schema/media/source/v0.1.json) · `https://w3id.org/hari/media/source/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `eyewitness`, `document`, `official`, `whistleblower`, `data`, `expert`, `other` | What sort of source it is. |
| `reliability` | word | no | `primary`, `corroborated`, `uncorroborated`, `disputed` | Editorial assessment of reliability. |
| `corroborated` | true or false | no |  | Whether at least one independent source corroborated it. |
| `summary` | text, up to 4000 | yes |  | What the source established, without naming protected people outside core/party. |

### `media/verification`

Geolocation, chronolocation, metadata or forensic authenticity check.

[JSON Schema](https://hari.wiki/schema/media/verification/v0.1.json) · `https://w3id.org/hari/media/verification/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `geolocation`, `chronolocation`, `forensic`, `metadata`, `chain_check`, `synthetic_detection`, `other` | What sort of check it was. |
| `methodSummary` | text, up to 500 | no |  | Tools, landmarks, shadows or cross-references checked. |
| `verdict` | word | yes | `verified`, `likely_authentic`, `inconclusive`, `altered`, `misattributed`, `synthetic` | What the verifier concluded. |
| `result` | text, up to 2000 | yes |  | Detailed verification findings. |

### `media/fact_check`

An independent editorial rating of a specific public claim.

[JSON Schema](https://hari.wiki/schema/media/fact_check/v0.1.json) · `https://w3id.org/hari/media/fact_check/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `claim` | text, up to 1000 | yes |  | The exact claim evaluated. |
| `verdict` | word | yes | `true`, `mostly_true`, `mixed`, `misleading`, `false`, `unproven`, `out_of_context` | The fact-checker's verdict. |
| `standard` | text, up to 200 | no |  | Methodology or code followed, such as IFCN principles. |
| `summary` | text, up to 4000 | yes |  | Evidence supporting the rating. |
| `url` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL of the published fact-check article. |

### `media/publication`

Publication or broadcast of the story or media item.

[JSON Schema](https://hari.wiki/schema/media/publication/v0.1.json) · `https://w3id.org/hari/media/publication/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `title` | text, up to 500 | yes |  | Headline or broadcast title. |
| `outlet` | text, up to 300 | no |  | Newsroom, wire service or broadcaster. |
| `publisher` | [party](https://hari.wiki/reference/shared/#party) | no |  | The publishing organization, by id. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Wire id, archive id or DOI. |
| `url` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL of the published piece. |

### `media/correction`

An editorial correction, clarification, editor's note or retraction.

[JSON Schema](https://hari.wiki/schema/media/correction/v0.1.json) · `https://w3id.org/hari/media/correction/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `correction`, `clarification`, `editors_note`, `retraction`, `update` | What sort of editorial notice it is. |
| `title` | text, up to 300 | yes |  | What changed, in a few words. |
| `target` | SHA-256 fingerprint | no |  | The digest of the statement being corrected, if any. |
| `details` | text, up to 4000 | no |  | What was wrong and what was corrected. |

### `media/custody`

Handover or archival ingest of original unedited media files.

[JSON Schema](https://hari.wiki/schema/media/custody/v0.1.json) · `https://w3id.org/hari/media/custody/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `ingested`, `transferred`, `archived`, `published`, `embargoed`, `released` | What happened to the media asset. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who handed it over. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who received it. |
| `location` | text, up to 200 | no |  | Newsroom, bureau or archive location. |

## `logbook` *(proposal)*

A portable professional logbook for pilots, mariners, divers, crane operators or tradespeople. Hours, endorsements and checkrides travel across employers, with the practitioner named only in core/party.

### `logbook/profile`

What profession, craft class or trade this logbook covers. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/logbook/profile/v0.1.json) · `https://w3id.org/hari/logbook/profile/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `profession` | text, up to 200 | no |  | The profession, such as Commercial Pilot, Master Mariner or Tower Crane Operator. |
| `category` | word | no | `aviation`, `maritime`, `diving`, `heavy_equipment`, `industrial`, `clinical`, `trade`, `other` | The operational domain. |
| `summary` | text, up to 2000 | no |  | Ratings, craft classes or scope of this logbook. |

### `logbook/entry`

A single logged flight, sea watch, voyage, dive or operational shift.

[JSON Schema](https://hari.wiki/schema/logbook/entry/v0.1.json) · `https://w3id.org/hari/logbook/entry/v0.1`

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

### `logbook/signoff`

An instructor, master or supervisor sign-off granting a specific operational privilege.

[JSON Schema](https://hari.wiki/schema/logbook/signoff/v0.1.json) · `https://w3id.org/hari/logbook/signoff/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `solo`, `type_rating`, `night`, `instrument`, `watchkeeping`, `equipment_checkout`, `recurrent`, `other` | What sort of privilege or sign-off it is. |
| `title` | text, up to 300 | yes |  | What the practitioner is endorsed to do. |
| `instructor` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The certifying instructor, master or supervisor. |
| `validUntil` | day, month or year | no |  | When the endorsement expires, if it does. |
| `holderCommitment` | [commitment](https://hari.wiki/reference/shared/#commitment) | no |  | Optional salted hash binding this sign-off to the practitioner. |

### `logbook/checkride`

A practical test, checkride, medical fitness exam or statutory competency check.

[JSON Schema](https://hari.wiki/schema/logbook/checkride/v0.1.json) · `https://w3id.org/hari/logbook/checkride/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `checkride`, `proficiency_check`, `medical_certificate`, `simulator_check`, `practical_exam`, `other` | What sort of check it was. |
| `title` | text, up to 300 | yes |  | The test or certificate, such as Class 1 Medical or Instrument Proficiency Check. |
| `examiner` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The designated examiner, medical examiner or authority. |
| `outcome` | word | yes | `pass`, `fail`, `deferred`, `restricted` | The outcome of the check. |
| `validUntil` | day, month or year | no |  | When the check or medical expires. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Certificate or checkride report number. |

### `logbook/currency`

Recency of experience, safety drill or recurrent training milestone.

[JSON Schema](https://hari.wiki/schema/logbook/currency/v0.1.json) · `https://w3id.org/hari/logbook/currency/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `takeoff_landing`, `instrument`, `safety_drill`, `survival_training`, `firefighting`, `first_aid`, `other` | What currency requirement it satisfies. |
| `title` | text, up to 300 | yes |  | What was completed. |
| `status` | word | yes | `current`, `lapsed`, `renewed` | Currency status. |
| `validUntil` | day, month or year | no |  | When recency lapses. |

### `logbook/incident`

A reportable operational safety occurrence or deviation.

[JSON Schema](https://hari.wiki/schema/logbook/incident/v0.1.json) · `https://w3id.org/hari/logbook/incident/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `near_miss`, `mechanical`, `weather`, `navigation`, `injury`, `regulatory`, `other` | What sort of occurrence it was. |
| `title` | text, up to 300 | yes |  | What happened, in a few words. |
| `severity` | word | no | `minor`, `moderate`, `major`, `critical` | How serious it was. |
| `details` | text, up to 4000 | no |  | Context and corrective action. |

### `logbook/summary`

Audited cumulative hours or sea-time totals attested at a career milestone.

[JSON Schema](https://hari.wiki/schema/logbook/summary/v0.1.json) · `https://w3id.org/hari/logbook/summary/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `period` | text, up to 100 | yes |  | Period summarized, such as 2020-2026 or Career to 2026-12-31. |
| `totalHours` | number | yes | 0 or more | Total verified hours for the period. |
| `verifier` | [party](https://hari.wiki/reference/shared/#party) | no |  | The employer, chief pilot, master or authority attesting the total. |
| `breakdown` | text, up to 2000 | no |  | Breakdown by role, craft type or conditions. |

## `organization` *(proposal)*

A company, nonprofit, cooperative, association or HOA minute book and compliance record. Survives board turnover and vendor changes without embedding raw accounting ledgers.

### `organization/formation`

Incorporation, charter or registration details. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/organization/formation/v0.1.json) · `https://w3id.org/hari/organization/formation/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `legalForm` | word | no | `corporation`, `llc`, `nonprofit`, `cooperative`, `partnership`, `trust`, `association`, `public_body`, `other` | Legal structure. |
| `jurisdiction` | text, up to 200 | no |  | State, province or country of registration. |
| `formedOn` | day, month or year | no |  | Date formed or incorporated. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Registry number, EIN or LEI. |
| `summary` | text, up to 4000 | no |  | Purpose, charter scope or mission. |

### `organization/governance`

Bylaws, articles, charter, conflict-of-interest policy or governing rules.

[JSON Schema](https://hari.wiki/schema/organization/governance/v0.1.json) · `https://w3id.org/hari/organization/governance/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `articles`, `bylaws`, `charter`, `operating_agreement`, `policy`, `code_of_conduct`, `other` | What sort of governing document it is. |
| `title` | text, up to 300 | yes |  | The title of the document. |
| `version` | text, up to 80 | no |  | Version or amendment number. |
| `status` | word | yes | `adopted`, `amended`, `superseded`, `repealed` | Where the document stands. |

### `organization/resolution`

A formal board, member, shareholder or committee resolution.

[JSON Schema](https://hari.wiki/schema/organization/resolution/v0.1.json) · `https://w3id.org/hari/organization/resolution/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `board`, `shareholder`, `member`, `committee`, `written_consent`, `other` | Which body voted. |
| `title` | text, up to 300 | yes |  | What the resolution decides, in a few words. |
| `outcome` | word | yes | `passed`, `rejected`, `tabled`, `rescinded` | Result of the vote. |
| `votesFor` | whole number | no | 0 or more | Votes in favor, if recorded. |
| `votesAgainst` | whole number | no | 0 or more | Votes against, if recorded. |
| `votesAbstain` | whole number | no | 0 or more | Abstentions, if recorded. |
| `effectiveOn` | day, month or year | no |  | When the resolution takes effect. |

### `organization/officer`

Appointment, election or departure of a director, officer, trustee or fiduciary.

[JSON Schema](https://hari.wiki/schema/organization/officer/v0.1.json) · `https://w3id.org/hari/organization/officer/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The person or entity, by id. Their name goes in core/party. |
| `role` | word | yes | `director`, `chair`, `ceo`, `president`, `secretary`, `treasurer`, `trustee`, `registered_agent`, `auditor`, `other` | Their governance role. |
| `event` | word | yes | `appointed`, `elected`, `reappointed`, `resigned`, `removed`, `term_ended` | What happened. |

### `organization/audit`

An independent financial, security (SOC 2 / ISO 27001), privacy or impact audit.

[JSON Schema](https://hari.wiki/schema/organization/audit/v0.1.json) · `https://w3id.org/hari/organization/audit/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `financial`, `security`, `privacy`, `quality`, `impact`, `regulatory`, `other` | What sort of audit it was. |
| `standard` | text, up to 200 | no |  | Audit standard, such as SOC 2 Type II, ISO/IEC 27001 or GAAP. |
| `auditor` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The independent auditing firm or assessor. |
| `opinion` | word | yes | `unqualified`, `qualified`, `adverse`, `disclaimer`, `certified`, `non_conformant` | The auditor's opinion or result. |
| `period` | text, up to 100 | no |  | Period covered, such as FY2026. |
| `validUntil` | day, month or year | no |  | When the attestation or certificate expires. |
| `report` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Audit report or certificate number. |

### `organization/filing`

An annual report, tax-exempt return, charity registration or regulatory notice.

[JSON Schema](https://hari.wiki/schema/organization/filing/v0.1.json) · `https://w3id.org/hari/organization/filing/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `annual_report`, `tax_exempt`, `registration`, `good_standing`, `regulatory_notice`, `other` | What sort of filing it is. |
| `title` | text, up to 300 | yes |  | Filing name. |
| `authority` | [party](https://hari.wiki/reference/shared/#party) | no |  | The registry or regulator filed with. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Filing or confirmation number. |
| `status` | word | yes | `submitted`, `accepted`, `good_standing`, `delinquent`, `revoked` | Status of the filing. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL where a reader can check live entity standing. |

### `organization/dissolution`

Wind-up, merger, conversion or legal dissolution of the organization.

[JSON Schema](https://hari.wiki/schema/organization/dissolution/v0.1.json) · `https://w3id.org/hari/organization/dissolution/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `reason` | word | yes | `voluntary`, `merger`, `acquisition`, `conversion`, `administrative`, `insolvency`, `other` | Why it ended. |
| `effectiveOn` | day, month or year | no |  | Effective date of dissolution or merger. |
| `details` | text, up to 2000 | no |  | Successor entity or asset handover notes. |

## `hardware` *(proposal)*

A regulated or security-critical hardware device such as an HSM, server, voting machine or medical IoT device. Bridges physical custody and seals with firmware and SBOM digests.

### `hardware/build`

Factory build details, hardware revision and linked SBOM digest. It states at least one of these.

[JSON Schema](https://hari.wiki/schema/hardware/build/v0.1.json) · `https://w3id.org/hari/hardware/build/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | no | `server`, `hsm`, `voting_machine`, `network_appliance`, `medical_device`, `iot`, `sensor`, `embedded`, `other` | What sort of hardware device it is. |
| `make` | text, up to 200 | no |  | Manufacturer. |
| `model` | text, up to 200 | no |  | Model name or part number. |
| `revision` | text, up to 100 | no |  | Board or hardware revision. |
| `builtOn` | day, month or year | no |  | Manufacturing date. |
| `originCountry` | text | no | `^[A-Z]{2}$` | Country of manufacture, as two capital letters such as TW. |
| `sbomSha256` | SHA-256 fingerprint | no |  | SHA-256 digest of an accompanying CycloneDX/SPDX SBOM or HBOM attachment. |
| `summary` | text, up to 4000 | no |  | Hardware components, security modules or specifications. |

### `hardware/attestation`

A TPM, HSM, FIPS or secure-enclave attestation or certification.

[JSON Schema](https://hari.wiki/schema/hardware/attestation/v0.1.json) · `https://w3id.org/hari/hardware/attestation/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `tpm`, `hsm_fips`, `secure_boot`, `enclave`, `supply_chain`, `electromagnetic`, `other` | What sort of attestation it is. |
| `standard` | text, up to 200 | no |  | Standard followed, such as FIPS 140-3 Level 3 or Common Criteria. |
| `verdict` | word | yes | `verified`, `failed`, `inconclusive` | Outcome of the check. |
| `measurement` | text, up to 500 | no |  | PCR quote, endorsement key fingerprint or measurement summary. |
| `details` | text, up to 2000 | no |  | Verification context and findings. |

### `hardware/firmware`

A firmware, BIOS, BMC or bootloader image installed or verified on the device.

[JSON Schema](https://hari.wiki/schema/hardware/firmware/v0.1.json) · `https://w3id.org/hari/hardware/firmware/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `version` | text, up to 100 | yes |  | Firmware version string. |
| `imageSha256` | SHA-256 fingerprint | yes |  | SHA-256 digest of the installed firmware image. |
| `signedByVendor` | true or false | no |  | Whether the vendor signature on the image was verified. |
| `status` | word | yes | `installed`, `verified`, `rolled_back`, `rejected` | Status of the firmware update. |

### `hardware/seal`

A physical tamper-evident seal applied, inspected or broken on the enclosure.

[JSON Schema](https://hari.wiki/schema/hardware/seal/v0.1.json) · `https://w3id.org/hari/hardware/seal/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `action` | word | yes | `applied`, `inspected`, `broken`, `replaced` | What happened to the seal. |
| `sealId` | text, up to 100 | yes |  | Serial number or code printed on the tamper-evident seal. |
| `intact` | true or false | no |  | Whether the seal was intact when checked. |
| `location` | text, up to 200 | no |  | Enclosure bay, port or chassis location. |

### `hardware/custody`

Physical chain of custody from factory to vault, rack or field site.

[JSON Schema](https://hari.wiki/schema/hardware/custody/v0.1.json) · `https://w3id.org/hari/hardware/custody/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `shipped`, `received`, `vaulted`, `deployed`, `returned`, `rma`, `seized` | What happened to the device. |
| `from` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who handed it over. |
| `to` | [party](https://hari.wiki/reference/shared/#party) | no |  | Who took custody. |
| `location` | text, up to 200 | no |  | Data center, warehouse, polling place or vault. |
| `sealId` | text, up to 100 | no |  | Transit container or tamper seal id. |

### `hardware/vulnerability`

A hardware CVE, silicon errata or side-channel advisory and its mitigation status.

[JSON Schema](https://hari.wiki/schema/hardware/vulnerability/v0.1.json) · `https://w3id.org/hari/hardware/vulnerability/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | yes |  | Advisory id, such as CVE-2026-12345. |
| `severity` | word | yes | `low`, `medium`, `high`, `critical` | Severity rating. |
| `status` | word | yes | `affected`, `mitigated`, `patched`, `not_affected`, `investigating` | VEX-style vulnerability status. |
| `mitigation` | text, up to 2000 | no |  | Microcode, firmware or operational mitigation. |
| `statusCheck` | text | no | `^https://[^\s]{1,2000}$` | Optional HTTPS URL for live vendor advisory status. |

### `hardware/decommission`

Cryptographic zeroization, sanitization, destruction or recycling of the device.

[JSON Schema](https://hari.wiki/schema/hardware/decommission/v0.1.json) · `https://w3id.org/hari/hardware/decommission/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `zeroized` | true or false | yes |  | Whether keys and non-volatile storage were cryptographically wiped. |
| `details` | text, up to 2000 | no |  | Standard followed, such as NIST SP 800-88, and witness notes. |

## `estate` *(proposal)*

An estate, trust or family archive record. Links to property, valuable and creative records through core/link, and uses confidential marks so each beneficiary only receives what applies to them.

### `estate/instrument`

A will, trust agreement, codicil or power of attorney.

[JSON Schema](https://hari.wiki/schema/estate/instrument/v0.1.json) · `https://w3id.org/hari/estate/instrument/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `will`, `codicil`, `trust`, `trust_amendment`, `power_of_attorney`, `letter_of_wishes`, `other` | What sort of instrument it is. |
| `title` | text, up to 300 | yes |  | The title of the instrument. |
| `jurisdiction` | text, up to 200 | no |  | State, province or country whose law governs it. |
| `status` | word | yes | `executed`, `amended`, `probated`, `superseded`, `revoked` | Where the instrument stands. |
| `executedOn` | day, month or year | no |  | When it was signed and executed. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Registry, vault or court filing number. |

### `estate/fiduciary`

An executor, trustee, guardian or agent named, qualified or discharged.

[JSON Schema](https://hari.wiki/schema/estate/fiduciary/v0.1.json) · `https://w3id.org/hari/estate/fiduciary/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `party` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The person or institution, by id. Their name goes in core/party. |
| `role` | word | yes | `executor`, `co_executor`, `trustee`, `successor_trustee`, `guardian`, `agent`, `counsel`, `other` | Their fiduciary role. |
| `event` | word | yes | `named`, `qualified`, `accepted`, `declined`, `resigned`, `removed`, `discharged` | What happened. |

### `estate/inventory`

A non-priced catalog entry pointing to an asset or linked .hari record.

[JSON Schema](https://hari.wiki/schema/estate/inventory/v0.1.json) · `https://w3id.org/hari/estate/inventory/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `real_property`, `valuable`, `creative_work`, `machinery`, `digital_archive`, `heirloom`, `account_reference`, `other` | What sort of asset it is. |
| `title` | text, up to 300 | yes |  | Short description of the item or asset. |
| `assetRecord` | record id | no |  | Optional .hari record id of the property, valuable, machine or creative work. |
| `locationHint` | text, up to 300 | no |  | General safekeeping location without private security codes. |
| `summary` | text, up to 2000 | no |  | Identifying details or provenance notes. |

### `estate/witness`

A notarization or subscribing-witness attestation to an executed instrument.

[JSON Schema](https://hari.wiki/schema/estate/witness/v0.1.json) · `https://w3id.org/hari/estate/witness/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `notarization`, `subscribing_witness`, `self_proving_affidavit`, `apostille`, `other` | What sort of execution attestation it is. |
| `witness` | [party](https://hari.wiki/reference/shared/#party) | yes |  | The notary or witness, by id. |
| `target` | SHA-256 fingerprint | no |  | The digest of the estate/instrument statement witnessed, if any. |
| `jurisdiction` | text, up to 200 | no |  | Where notarization or witnessing took place. |
| `commission` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Notary commission or apostille number. |

### `estate/probate`

A probate court filing, letters testamentary or judicial order.

[JSON Schema](https://hari.wiki/schema/estate/probate/v0.1.json) · `https://w3id.org/hari/estate/probate/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `category` | word | yes | `petition`, `letters_testamentary`, `letters_of_administration`, `notice_to_creditors`, `order`, `final_decree`, `other` | What sort of court action it is. |
| `title` | text, up to 300 | yes |  | Summary of the filing or order. |
| `court` | text, up to 300 | no |  | The probate or surrogate court. |
| `identifier` | [identifier](https://hari.wiki/reference/shared/#identifier) | no |  | Court docket or order number. |
| `status` | word | yes | `filed`, `issued`, `approved`, `contested`, `closed` | Where the action stands. |

### `estate/distribution`

Handover of an heirloom, asset or bequest to a beneficiary. Monetary amounts are omitted.

[JSON Schema](https://hari.wiki/schema/estate/distribution/v0.1.json) · `https://w3id.org/hari/estate/distribution/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `event` | word | yes | `bequest_delivered`, `trust_transfer`, `charitable_gift`, `disclaimed`, `sold_for_estate`, `other` | What happened to the asset. |
| `recipient` | [party](https://hari.wiki/reference/shared/#party) | no |  | The beneficiary or recipient, by id. |
| `assetRecord` | record id | no |  | Optional .hari record id of the distributed asset. |
| `description` | text, up to 2000 | yes |  | What was handed over, without listing monetary amounts. |

### `estate/closure`

Final settlement, discharge of fiduciaries and closure of the estate or trust.

[JSON Schema](https://hari.wiki/schema/estate/closure/v0.1.json) · `https://w3id.org/hari/estate/closure/v0.1`

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `outcome` | word | yes | `settled`, `distributed`, `terminated`, `transferred`, `other` | How the estate or trust closed. |
| `closedOn` | day, month or year | no |  | Date of final closure or discharge. |
| `details` | text, up to 2000 | no |  | Final accounting approval or archival notes. |

## Shared fields

Every kind takes these, except `core/genesis`.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `nonce` | text | yes | `^[0-9a-f]{32,}$` | Random characters, new for each statement, so nobody can guess a statement that was left out. |
| `recordedAt` | date and time (UTC) | yes |  | When it was written down, by the signer's own clock. |
| `method` | word | yes | `observed`, `reported`, `device`, `laboratory`, `imported` | How the signer came to know it. |
| `occurredOn` | day, month or year | no |  | The day, month or year it happened: only as much as is known. |
| `occurredAt` | date and time (UTC) | no |  | The exact moment it happened, when the time is known too. |
| `note` | text, up to 4000 | no |  | Anything else worth saying. Names, emails and addresses of people don't belong here. |
| `marks` | list of words, up to 3 | no | `privileged`, `confidential`, `work_product` | Who shouldn't see it. Statements marked privileged or work_product are left out of a copy for outsiders. |
| `attachments` | list of [attachment](https://hari.wiki/reference/shared/#attachment), up to 50 | no |  | Files that belong to this statement. |
| `codes` | list of [identifier](https://hari.wiki/reference/shared/#identifier), up to 20 | no |  | Optional standardized classification codes (such as ISCED, GIA, UNSPSC or ISO codes) alongside the plain-language fields. |

## Shared shapes

### party

A person or organization, by an id that gives nothing away.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `id` | text, up to 200 | yes |  | A made-up id. Never a name, email or phone number; a core/party statement may say who it is. |
| `kind` | word | yes | `person`, `organization` | Whether it is a person or an organization. |

### identifier

A number or code given by some outside system.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `scheme` | text, up to 80 | yes |  | The numbering system, such as iso11784 for microchips or us.parcel for land. |
| `value` | text, up to 200 | yes |  | The number or code itself. |
| `issuer` | text, up to 200 | no |  | The organization that gave out the number. |

### attachment

A file carried beside the record, such as a photo.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `sha256` | SHA-256 fingerprint | yes |  | The SHA-256 fingerprint of the file, which is also its name inside the .hari file. |
| `mediaType` | text | yes | `^[a-z]+\/[a-z0-9.+-]+$` | What sort of file it is, such as image/png. |
| `name` | text, up to 200 | yes |  | The file's name for people to read. It may be seen by anyone who gets this statement. |

### commitment

A salted hash binding a statement to a person without putting their name in the statement.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `alg` | word | yes | `sha256` | The hash algorithm used. |
| `value` | SHA-256 fingerprint | yes |  | The salted SHA-256 commitment to the holder's identity, checked out of band. |

### signed

One statement, and the signatures on it.

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `statement` | group of fields | yes |  | The fact itself, as an in-toto statement: whose record it belongs to, its kind, and what it says. |
| `signatures` | list of groups of fields, up to 8 | yes |  | One signature for each key that signed it. Empty for a fact nobody has signed, which reads as level 0. |
| `signatures[].keyid` | text, up to 200 | yes |  | Which key signed it. |
| `signatures[].sig` | base64 | yes |  | The Ed25519 signature, in base64. |
| `signatures[].timestamp` | group of fields | no |  | Optional third-party timestamp proof showing the signature existed at or before this time. |
| `signatures[].timestamp.type` | word | yes | `rfc3161`, `rekor` | The timestamping protocol used. |
| `signatures[].timestamp.time` | date and time (UTC) | yes |  | The attested UTC time of the timestamp. |
| `signatures[].timestamp.proof` | base64 | yes |  | The base64-encoded RFC 3161 TimeStampToken or Rekor inclusion proof. |

## The record

What a `.hari` file holds. [JSON Schema](https://hari.wiki/schema/record/v0.1.json).

| Field | Type | Required | Allowed | What it holds |
| --- | --- | --- | --- | --- |
| `$schema` | word | no | `https://w3id.org/hari/record/v0.1` | Where the JSON Schema is, so an editor can check the file. |
| `format` | word | yes | `hari` | Says that this is a .hari record. |
| `specVersion` | word | yes | `0.1` | The version of the format it was written in. |
| `id` | record id | yes |  | The record's id: the fingerprint of its first statement. |
| `statements` | list of [signed](https://hari.wiki/reference/shared/#signed), up to 50000 | yes |  | The signed statements. The first is always core/genesis. |
| `withheld` | list of SHA-256 fingerprints, up to 50000 | no |  | Fingerprints of statements left out of this copy. |

## What the JSON Schemas can't check

A statement can fit its JSON Schema and still be refused. A reader checks these itself:

| Where | Rule |
| --- | --- |
| `occurredOn`, `bornOn` and other partial dates | A full date must be a real one. `2026-02-30` fits the pattern but isn't a day. |
| Every text field | Spaces at the ends are dropped first, so text of only spaces is empty. Lengths are counted in UTF-16 units, so an emoji counts as two or more. |
| `animal/identity` | Must state at least one of its own fields. |
| `animal/parentage` | Must have at least one of `parentId`, `parentIdentifier` and `parentName`. |
| `property/description` | Must state at least one of its own fields. |
| `case/custody` | `to` is required when `action` is `transferred` or `checked_out`, and `note` when it is `correction`. |
| `machinery/specification` | Must state at least one of its own fields. |
| `valuable/description` | Must state at least one of its own fields. |
| `valuable/creation` | Must state at least one of its own fields. |
| `core/genesis` | `vocabulary` and `subjectKind` must be a valid pair in `vocabularies.json` for known vocabularies. |
| `core/checkpoint` | `previousCheckpoint` is required when `sequence` is greater than 1; a reader checks `statementCount` and `digestsHash` against the signer's statements present plus `withheld`. |
| `curriculum/overview` | Must state at least one of its own fields. |
| `creative/work` | Must state at least one of its own fields. |
| `supply/specification` | Must state at least one of its own fields. |
| `infrastructure/design` | Must state at least one of its own fields. |
| `ai/model_card` | Must state at least one of its own fields. |
| `environment/site` | Must state at least one of its own fields. |
| `logbook/profile` | Must state at least one of its own fields. |
| `organization/formation` | Must state at least one of its own fields. |
| `hardware/build` | Must state at least one of its own fields. |

And these, about the record as a whole:

- The record's `id` is the SHA-256 of the first statement in canonical form, and the first statement is `core/genesis`. No later one is.
- Every other statement's `subject` is that `id`.
- A statement's kind is in `core` or in the vocabulary its genesis names.
- No statement appears twice, and no JSON object repeats a key.
- A retraction counts only when the party that made the statement signed it.
- When a statement names the authority that issued or created it (`issuer`, `institution`, `body` or `maker`), a qualified role only lifts it to level 3 if the signer's party matches that party id.
