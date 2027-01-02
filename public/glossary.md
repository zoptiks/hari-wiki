# `.hari` glossary

Plain meanings for every term the format uses. The rules are in
[SPEC.md](https://hari.wiki/spec/); every kind and field is listed in
[REFERENCE.md](https://hari.wiki/reference/). Where this page and the specification differ,
the specification wins.

## The file

| Term             | Meaning                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **`.hari` file** | One record, as a plain JSON file. Any text editor or JSON program opens it.                                                    |
| **`.hari.zip`**  | A `.hari` file packed together with the photos and documents it names.                                                         |
| **Record**       | Everything signed about one subject. It only grows: nothing in it is ever edited.                                              |
| **Subject**      | The one thing a record is about (any of the 19 domain vocabularies in `vocabularies.json`).                                    |
| **Record id**    | The subject's permanent name, `urn:hari:sha256:…`. It is the fingerprint of the first statement, so no company hands it out.   |
| **Attachment**   | A photo, certificate or document that goes with the record. A statement names it by fingerprint, so a swapped file is noticed. |
| **Media type**   | The label software uses to recognize the file: `application/vnd.zoptiks.hari+json`, or `+zip` for a `.hari.zip`.               |

## Statements

| Term            | Meaning                                                                                                                             |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Statement**   | One fact, said by one signer about one subject. The smallest piece that can be signed, shared or left out.                          |
| **Genesis**     | A record's first statement. It says which vocabulary the record uses, and its fingerprint becomes the record id.                    |
| **Kind**        | What sort of fact a statement holds, such as `animal/health` or `case/evidence`.                                                    |
| **Predicate**   | The body of a statement: its actual fields. The word comes from in-toto.                                                            |
| **Vocabulary**  | The set of kinds for one field of life (all 19 domain vocabularies are registered in `vocabularies.json`). A record uses `core` and one vocabulary. |
| **Core**        | The kinds every record shares, whatever it is about: identifiers, measurements, parties, links, endorsements, retractions and checkpoints. |
| **Nonce**       | A random value in every statement. It stops anyone guessing a left-out fact from its fingerprint.                                   |
| **Method**      | How the signer came to know the fact: observed, reported, device, laboratory or imported.                                           |
| **Recorded at** | When the signer says they wrote it down. It is their own word, not proof of the time.                                               |
| **Occurred on** | When it happened. It can be a year, a month or a day: what is known, never filled in.                                               |
| **Identifier**  | A name someone else gave the subject: a microchip, parcel number, docket number, serial number, report number or student id. It always says which scheme it belongs to. |
| **Party**       | A person or organization, shown as an id that reveals nothing. A separate statement can give the name, so the name can be left out. |
| **Link**        | A pointer from one record to another, such as a case about a house. It lives in the record that points, and the other isn't told.   |
| **Mark**        | A label on a case statement: privileged, confidential or work product.                                                              |

## Signing and trust

| Term                 | Meaning                                                                                                                       |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Fingerprint**      | A SHA-256 digest: 64 characters worked out from some data. Change one letter of the data and the fingerprint changes.         |
| **Signature**        | Proof that the holder of a key signed exactly this statement. `.hari` uses Ed25519.                                           |
| **Canonical form**   | The one exact way to write a statement before signing it: keys in order, no spaces. Layout can change; this never does.       |
| **Envelope**         | A statement together with its signatures. It can be turned into DSSE, an existing open format.                                |
| **Key**              | A matched pair: a private half that signs and a public half that checks.                                                      |
| **Key id**           | A short name saying which key made a signature. It is a hint for finding the key, and proves nothing by itself.               |
| **Signer**           | Whoever holds the private key. It may be an app signing for an account.                                                       |
| **Trust policy**     | The reader's own list of keys it knows, who holds them, and what each is qualified to say.                                    |
| **Role**             | What a reader accepts a party as (such as `vet`, `registry`, `laboratory`, `authority`, `inspector`, `surveyor`, `court`, `manufacturer`, `authenticator`, `appraiser`, `institution`, `examiner`, `publisher`, `ethics_board`, `accreditor`, `certifier`, `engineer`, `clinician`, `auditor`, `fact_checker` or `notary`). A file can't grant one. |
| **Trust level**      | 0 to 4, for one fact, worked out by the reader each time. It is never written in the file.                                    |
| **0, Unverified**    | No valid signature from a signer this reader knows.                                                                           |
| **1, Claimed**       | One known party signed it.                                                                                                    |
| **2, Confirmed**     | A second, different party agrees.                                                                                             |
| **3, Authoritative** | A party qualified for that kind of fact signed it or agreed.                                                                  |
| **4, Proven**        | A laboratory settled it on a sample tied to an identifier in this record. Legal cases have no level 4.                        |
| **Endorsement**      | Another party's signed word on an existing statement: agrees, or disputes.                                                    |
| **Dispute**          | An endorsement that disagrees. The fact stays and is shown as disputed.                                                       |
| **Retraction**       | A party taking back its own statement. Nobody can take back someone else's.                                                   |

## Sharing

| Term            | Meaning                                                                                                                      |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Holder**      | Whoever has the file and decides what to share from it. Not always the owner of the subject.                                 |
| **Withheld**    | Left out on purpose. The file lists the fingerprints of withheld statements, so the reader sees that something was left out. |
| **Omitted**     | Left out without saying so. Caught when a signer's `core/checkpoint` covering that statement is present in the copy.         |
| **Handoff**     | Passing a record on with its history and signatures intact: breeder to family, seller to buyer, graduate to employer.         |
| **Reader**      | A person or program that opens a record and decides what to trust.                                                           |
| **Converter**   | Code that turns a record into another system's format, or back. It must say what couldn't cross.                             |
| **Lost**        | A converter's list of statements the other format had no place for.                                                          |
| **Test vector** | A published example file with known answers, so another program can prove it reads `.hari` correctly.                        |

## Words we avoid

- **"Verified"** alone. Say what was checked: the signature, or the fact.
- **"Tamper-proof."** Changes are noticed, not prevented.
- **"Certified"** or **"official."** Those belong to the vet, registry or
  court that issued something.
- **"Blockchain."** There is no shared ledger.
