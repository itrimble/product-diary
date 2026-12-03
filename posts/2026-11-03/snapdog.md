---
project: SnapDog
title: SnapDog Linux Packages Rebuilt After a Stale-Code Check Failed
summary: SnapDog's Linux installers were out of date after the Loom import work, so I rebuilt all three as version 0.2.59 and fixed a Loom link edge case.
---

SnapDog's Linux installers had fallen behind Monday's code, failing a pre-release consistency check until I rebuilt all three packages as version 0.2.59. I also spotted an uppercase-link quirk in the Loom importer after checking [Monday's import landing](/snapdog/2026-11-02/), so pasted links no longer trip when someone copies caps-lock addresses.

Running `verify-packages.py` originally kicked back `deb: stale backend.py` against `0.2.58`, so rebuilding bumped the Linux artifacts cleanly to `169,420`, `179,793`, and `197,235` bytes alongside `117` passing Linux tests and `1` skip. On the parsing side, uppercase addresses like `HTTPS://WWW.LOOM.COM/SHARE/` now normalize cleanly before extraction, and the Mac simulator spit out a `5,304`-byte demo clip, a preview image, and fresh `E+DE` builds in `presentation/`.

Not every runner cooperated overnight: CUA refused to launch the graphical session, and an Omarchy SSH deploy didn't get past failed authentication. The new Mac Loom unit test hasn't actually been run on a Mac yet either, leaving that fix verified by inspection alone until a local runner picks it up.
