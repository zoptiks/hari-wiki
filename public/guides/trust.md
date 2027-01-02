# Who to trust

> How a reader decides what each fact is worth—trust levels 0 to 4, all 21 qualified roles, signer-to-party binding, and disputes.

Anyone can make a key and sign that their horse won the Derby or that they
graduated from MIT. The signature will be cryptographically perfect. So a reader
needs one thing the file can't give it: a list of the keys it knows, who holds
them, and what roles they are qualified for.

## Your trust policy (`keys.json`)

Each entry says whose key it is, what roles you accept them in, and—optionally—when
the key was valid or why it ended:

```json
{
  "example-vet": {
    "publicKey": "VVKk2AxuJ1dd7S/nLPaJw2xgaiqjOlUmNvGfV0x/A3I=",
    "party": "example-vet",
    "roles": ["vet"],
    "validFrom": "2025-01-01T00:00:00Z"
  }
}
```

If a file claims that its signer is a vet or an accreditor, ignore it. Get keys
from their owners out-of-band: in person, from their website, or from a registry
you already trust.

## Qualified roles across 20 vocabularies

`.hari` defines **21 roles** in
[`vocabularies.json`](https://github.com/zoptiks/hari/blob/main/vocabularies.json),
each qualified to lift specific facts to level 3 (**Authoritative**):

| Group | Roles |
| --- | --- |
| **Core & government** | `registry`, `authority`, `court`, `notary` |
| **Science & inspection** | `laboratory`, `inspector`, `surveyor`, `engineer`, `auditor` |
| **Animals & healthcare** | `vet`, `clinician` |
| **Assets & production** | `manufacturer`, `authenticator`, `appraiser`, `certifier` |
| **Learning, research & media** | `institution`, `examiner`, `accreditor`, `publisher`, `ethics_board`, `fact_checker` |

See the full per-kind matrix in [The specification](https://hari.wiki/spec/#trust-levels).

## From a signature to a trust level

Say a record names a dog's father.

| What has happened | Level |
| --- | --- |
| You know none of the keys that signed it (or the key was compromised without a prior timestamp) | 0, Unverified |
| The breeder signed it | 1, Claimed |
| A second, different known party agrees (`core/endorsement`) | 2, Confirmed |
| A party qualified for that kind signs or agrees (for example, a breed `registry`) | 3, Authoritative |
| A `laboratory` proves it, on a sample tied to an identifier on this record | 4, Proven |

A level belongs to one fact, never to the whole record. It is recomputed every
time a reader opens the file, so your trust level may differ from someone else's.

> **Level 4 is strictly for biological proof:**
>
> Only `animal/identity`, `animal/parentage`, and `animal/genetic` can reach level
> 4, because DNA ties a laboratory sample directly to an animal's microchip. Every
> other domain tops out at level 3 (**Authoritative**). Evidence, custody, and
> file checks top out at level 2 (**Confirmed**).
## Signer-to-party binding (anti-spoofing)

What if University A is a trusted `institution` in your `keys.json`, and signs a
degree whose `issuer` field names University B?

For authority-bearing statements (`issuer`, `institution`, `body`, `maker`,
`publisher`, `engineer`, `auditor`, `witness`, and others listed in
`authorityPartyFields`), a signer's role lifts the statement to **level 3** only
if the signer's `party` in `keys.json` matches the party named inside the
statement. Only an independent `registry` or statutory `authority` can attest
authoritatively on behalf of another named issuer.

Try [the cross-issuer example](https://hari.wiki/open/?file=cross-issuer): a trusted
`institution` signing a degree claiming a different `issuer` stays at **level 1
(Claimed)** instead of rising to level 3.

## When people disagree

Anyone can add a [`core/endorsement`](https://hari.wiki/reference/core/endorsement/) with
`verdict: "disputes"` pointing at another statement. The original stays in the
log, and readers must show both. Only the party that signed a statement can take
it back with a [`core/retraction`](https://hari.wiki/reference/core/retraction/).

See disputes in action in [the example house](https://hari.wiki/open/?file=house) (inspector
disputes owner's flood disclosure) and
[the sapphire ring](https://hari.wiki/open/?file=ring) (gem lab disputes treatment disclosure).

## Key rotation and compromise

Keys don't live forever. See [Keys, rotation & checkpoints](https://hari.wiki/guides/keys-and-lifecycle/)
to learn how `validFrom`, `validUntil`, `revokedAt`, `revokedReason`, and
third-party `timestamp` proofs keep historical records trustworthy across
decades.
