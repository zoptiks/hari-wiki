---
title: Example files
description: Three .hari files to open, and to check your own reader against.
---

Everyone and everything in these files is made up. The private keys weren't
kept, so nobody can add to them.

| Record                  | What it shows                                                                          | Files                                                                         |
| ----------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| [Clover](/open/?file=clover), a cow | An ear tag, and a vaccination signed by a vet                              | [.hari](/examples/clover.hari), [.hari.zip](/examples/clover.hari.zip) |
| [A house](/open/?file=house)        | A repair, an inspection, and a flood answer that the inspector disputes    | [.hari](/examples/house.hari), [.hari.zip](/examples/house.hari.zip)   |
| [A case](/open/?file=case)          | An exhibit's custody, links to the other two, and one privileged fact left out | [.hari](/examples/case.hari), [.hari.zip](/examples/case.hari.zip) |

Each `.hari.zip` also carries the one document its record names.

## Check your reader

1. Load the signers from [keys.json](/examples/keys.json).
2. Read each file, both as `.hari` and as `.hari.zip`.
3. Compare with the answers:
   [clover](/examples/clover.expected.json), [house](/examples/house.expected.json)
   and [case](/examples/case.expected.json).

Each answer lists the record's id, how many facts were left out, and every
fact's fingerprint, level and signers. A reader that differs in any of them
isn't finished.

The example files can change until version 1.
