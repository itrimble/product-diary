---
project: SnapDog
title: SnapDog's English Demo Video Finally Gets Recorded
summary: A 35-second English demo video of SnapDog was finally recorded, after four failed attempts earlier in the day.
---
On attempt five, SnapDog finally recorded a clean 35-second English demo clip walking end to end from menu click through region capture, arrow callout, email redaction and saved file — completing the full video set alongside September's German, French and Japanese cuts after [early October's stalled focus patch](/snapdog/2026-10-02/).

Shot live at 2816-by-1762 using SnapDog 1.2.1 (build 9) with widescreen and vertical crops, every frame holds strictly invented addresses and doesn't leak real personal emails, verified frame by frame across arrow placement and tight blur bounds.

Four busted takes taught useful automation lessons too: Apple's `defaults` utility writes preferences elsewhere than where this build reads its open-in-editor flag (leaving shots dropping invisibly in `Pictures`), helper access can't find editor frames cleanly without offset clicks, and hidden Finder desktop icons force display lookups straight from macOS. Screen recording still hides region magnifiers intentionally and Safari banners linger cleanly, while 56 modified files and ~48,000 untraced diff lines since October 1 remain untracked — so I'm not claiming what changed there.
