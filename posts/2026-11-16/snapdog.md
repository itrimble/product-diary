---
project: SnapDog
title: SnapDog 1.2.2 Goes to Apple Review With Loom Import
summary: I sent SnapDog 1.2.2 to Apple for review after restoring three fixes that an old commit had silently undone.
---

SnapDog 1.2.2 finally went off to App Review on Monday after I repaired the three visual regressions exposed when the test suite woke back up on Sunday. Getting green test coverage back across arrows, ripples, and stitches cleared the deck to export cleanly instead of shipping broken UI polish.

Build `1.2.2 (10)` turned the whole suite green after fixing those three October 1 regressions uncovered in [Sunday's test revival](/snapdog/2026-11-15/), exported headlessly to App Store Connect with zero errors or warnings using a copied provisioning profile, manual signing, and an installer certificate, localized "What's New" notes into `13` languages without trademark padding, and scrubbed test credentials. Elsewhere, `2` Linux tools stayed skipped, and Creator Studio's helper remains unbuilt.

A status note leaves clear open caveats: the live Loom flow wasn't exercised end to end post-export, screenshots are English-only, App Privacy details wait on Portal confirmation, and the simulator screenshot runner failed cleanly—meaning Apple's review team gets the cleanest build so far, though not a spotless dry run.
