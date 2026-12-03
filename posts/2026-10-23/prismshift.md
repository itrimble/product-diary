---
project: Prism Shift
title: Night Chorus Builds for Steam and Fails Its Own Release Check
summary: Night Chorus, the crystal game formerly called Prism Shift, built a Linux candidate for Steam and wrote itself a release checklist that failed its first run.
stats: Release check failures = 4 | New release scripts = 3
---
Night Chorus, the puzzle game renamed from Prism Shift on [Wednesday](/prismshift/2026-10-21/), compiled its first Linux Steam build candidate Friday and immediately failed four items on its brand-new shipping preflight. That isn't a disaster; catching dead URLs and uncommitted files locally is exactly why a preflight checklist pays off, and it won't ship broken links.

![Terminal output of the Night Chorus release preflight showing four failures](night-chorus-release-preflight-four-failures.png)
*The Night Chorus release preflight run on 23 October 2026, listing four failures: uncommitted files, two dead addresses, and no recorded gate pass.*

Reading straight off the failure log: six tracked files sat uncommitted, privacy and support URLs still pointed at deleted Prism Shift domains, and zero clean commit-level gate pass existed yet. Updating store metadata fixes those dead links at once since the renamed domain already serves both routes.

Three scripts under `scripts/ship/` pair preflight audits, commit-locked gate records and step-gated uploads documented in `release/RELEASE.md` (correcting older notes that still claimed no git repo existed), while Linux binaries pack full audio cleanly without running store submission yet.
