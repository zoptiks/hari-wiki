# Keys, rotation & checkpoints

> Keeping .hari records verifiable across decades—key rotation, compromise windows, third-party timestamps, completeness checkpoints, and live status checks.

A building stands for a century. A medical history, a degree, or an artwork
outlives the laptop that signed it. `.hari` includes four mechanisms so records
stay trustworthy as keys rotate, get lost, or get compromised—and so a holder
can't quietly delete an inconvenient fact.

## Key lifecycles in your trust policy

In addition to `publicKey`, `party`, and `roles`, each entry in a reader's
`keys.json` can declare a validity window and revocation reason:

```json
{
  "example-vet-2025": {
    "publicKey": "…",
    "party": "example-vet",
    "roles": ["vet"],
    "validFrom": "2025-01-01T00:00:00Z",
    "validUntil": "2026-06-01T00:00:00Z",
    "revokedAt": "2026-06-01T00:00:00Z",
    "revokedReason": "superseded"
  },
  "example-bad-vet": {
    "publicKey": "…",
    "party": "example-bad-vet",
    "roles": ["vet"],
    "validFrom": "2025-01-01T00:00:00Z",
    "revokedAt": "2026-03-01T00:00:00Z",
    "revokedReason": "compromised"
  }
}
```

Readers apply two distinct rules depending on why a key ended:

| `revokedReason` | What happens to older statements |
| --- | --- |
| **`superseded`** (clean rotation) | Statements signed before `validUntil` / `revokedAt` remain valid at their full trust level. Statements dated at or after rotation are rejected. |
| **`compromised`** (key stolen) | **Untimestamped** statements drop to level 0 because an attacker could backdate `recordedAt`. Statements carrying a verified third-party `timestamp` strictly before `revokedAt` remain valid. |

## Third-party signature timestamps

A statement's `recordedAt` is self-asserted by the signer. When you need proof
that a signature existed before a certain moment—for litigation, regulatory
audits, or surviving a later key compromise—attach an optional `timestamp`
object to the entry in `signatures[]`:

```json
{
  "keyid": "example-vet-2025",
  "sig": "<base64 Ed25519 signature>",
  "timestamp": {
    "type": "rfc3161",
    "time": "2026-04-15T10:30:00Z",
    "proof": "<base64 RFC 3161 TimeStampToken or Rekor inclusion proof>"
  }
}
```

Supported `timestamp.type` values in v0.1 are `rfc3161` (X.509 Time-Stamp
Authority tokens) and `rekor` (Sigstore transparency-log inclusion proofs).
The timestamped message imprint is `SHA-256(base64_decode(signature.sig))`.

> **Fail-closed in v0.1 reference readers:**
>
> A reader MUST ignore `timestamp.time` unless it has cryptographically verified
> `timestamp.proof` against a trusted TSA or transparency log. Because v0.1
> reference readers do not yet implement full ASN.1 / Rekor proof verification,
> they **fail closed** and treat unverified timestamps as absent—meaning any key
> marked `compromised` evaluates to **level 0 (Unverified)** even if an
> unverified `timestamp` object is attached.
Try [the key-lifecycle example](https://hari.wiki/open/?file=key-lifecycle): a cleanly rotated
(`superseded`) key with a pre-rotation statement stays at **level 3
(Authoritative)**, while a statement from a `compromised` key drops to **level
0 (Unverified)**.

## Catching silent omissions with `core/checkpoint`

Because `.hari` is an offline file, a dishonest holder could delete an
unflattering statement (such as a failed inspection or an encumbrance) and
simply not add its digest to `withheld`.

To stop silent omission, a signer appends a
[`core/checkpoint`](https://hari.wiki/reference/core/checkpoint/) statement committing to
everything they have signed on that record so far:

```json
{
  "sequence": 1,
  "statementCount": 2,
  "digestsHash": "7f3a…",
  "recordedAt": "2027-01-01T12:15:00Z",
  "method": "observed",
  "nonce": "9c21…"
}
```

How `digestsHash` is computed:

1. Take the SHA-256 digests of every non-checkpoint statement signed by this
   party appearing before the checkpoint.
2. Sort those 64-character hex strings in ASCII lexicographical order.
3. Join them with `\n` (newline) and take the SHA-256 of the UTF-8 bytes.
4. For `sequence > 1`, include `previousCheckpoint` set to the digest of the
   prior checkpoint.

When a reader verifies a record containing a `core/checkpoint`:

- If all `statementCount` statements from that signer are present, it recomputes
  `digestsHash` and flags any tampering.
- If fewer than `statementCount` are present, there must be at least
  `statementCount - present` entries in `withheld`. When the missing count
  equals the number of `withheld` digests, the reader recomputes `digestsHash`
  over their union so fabricated hashes cannot bypass the check.
- A checkpoint only catches omissions when the checkpoint itself is present in
  the copy; dropping both a statement and the signer's checkpoint removes that
  check unless the recipient knows the expected sequence.

Try [the checkpoint example](https://hari.wiki/open/?file=checkpoint) in the browser opener.

## Live status checks (`statusCheck`)

Some facts can change outside the file after signing: a medical license can be
suspended, a watch reported stolen, an accreditation revoked, or a lien filed.

Status-bearing kinds—such as [`education/license`](https://hari.wiki/reference/education/license/),
[`valuable/loss`](https://hari.wiki/reference/valuable/loss/),
[`machinery/encumbrance`](https://hari.wiki/reference/machinery/encumbrance/),
[`curriculum/accreditation`](https://hari.wiki/reference/curriculum/accreditation/),
[`infrastructure/permit`](https://hari.wiki/reference/infrastructure/permit/), and
[`ai/compliance`](https://hari.wiki/reference/ai/compliance/)—accept an optional HTTPS
`statusCheck` URL pointing to an issuer's live status endpoint or revocation
list.

- **Offline readers** (like this site's [Open a file](https://hari.wiki/open/) page, which never
  makes external network requests) still verify the cryptographic signature and
  display the fact as current *as of `recordedAt`*, reminding the viewer that
  live status was not queried.
- **Online verifiers** can fetch `statusCheck` out-of-band when current standing
  matters.

## Next steps

- Review all 21 trust roles and signer-to-party binding in
  [Who to trust](https://hari.wiki/guides/trust/).
- See how `withheld` interacts with privacy in
  [Privacy & holder commitments](https://hari.wiki/guides/privacy/).
