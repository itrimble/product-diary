---
project: Daily Story
title: SnapDog Tests Revived, App Store Status Corrected
summary: I revived SnapDog's silenced Mac test suite on Sunday and discovered my Loom import feature had never actually shipped to the App Store.
format: longform
---

SnapDog had a deceptive kind of quiet Sunday: I discovered its Mac test suite hadn't compiled—let alone executed a single assertion—for two full weeks, and once I fixed that build break I found out Loom video importing wasn't live on the App Store either. Two background infra folders shifted only routine notes, making [today's SnapDog entry](/snapdog/2026-11-15/) the whole story.

## How a two-word mismatch silenced 165 tests

Back when [Loom importing landed on 2 November](/hisense-podcasts-snapdog-loom-night-chorus-worlds/2026-11-02/), a fake network helper in tests returned its tuple fields in the opposite order the app expected. Swift refused to compile the test target—meaning neither the 7 Loom tests nor any of SnapDog's 165 Mac tests ran at all, without ringing a single red bell. Swapping those two values immediately turned all 7 Loom checks green, along with one big catch: an unexecuted suite looks deceptively clean until you check that actual executed tests sit above zero.

## What the revived suite actually found

Running the full suite surfaced **16 real failures** right away across annotation direction, click ripples, and short scrolling stitches:

| Area | Result on 15 November |
|---|---|
| Mac suite, annotation direction | 9 failures |
| Mac suite, click ripples | 4 failures |
| Mac suite, stitching small scrolls | 3 failures |
| Mac suite, Loom import | 7 passed |
| Linux tests | 119 passed, 2 skipped (never run on live Linux desktop) |
| Creator Studio server, Loom tests | 14 passed (1 unrelated smoke test still fails) |

Checking a separate worktree right *before* the Loom commit cleared Loom immediately: the same 16 failures already existed from 1 October recording and editor changes, hidden completely behind November's silent compile error. Meanwhile, the Creator Studio server's smoke suite still hits a single unresolved failure unrelated to Loom, and Linux `119/2` tests only ran headless without live desktop interaction.

![The Capture page of SnapDog's settings window, showing display, window and region capture options](snapdog-capture-settings-window.png)

*SnapDog's Capture settings from the 29 September 2026 website screenshot set, shown for interface reference (unrelated to Sunday's test fixes; one annotated editor candidate image stayed unpublished because it exposed private filenames on disk).*

## What App Store Connect actually holds vs my notes

Opening App Store Connect instead of trusting frozen July handover files corrected another comfortable illusion:
- **Live on the store:** `1.2.1 (build 9)`, uploaded `24 September`—so Loom importing and [recent Linux builds](/snapdog-linux-rebuild-pipe-flow-sea-hisense-blank/2026-11-03/) sit strictly inside local repos and [weekly roundups](/weekly-roundup/2026-11-13/), never in customers' downloads.
- **Draft shell:** `1.2.2` exists empty with zero builds attached and blank release notes, while Xcode project files still read `1.0.0 (build 4)` from an October overwrite. I captured those Tuist and `asc` traps directly into the updated handover notes so the next build doesn't trip over them cold.

Nothing compiled to a new release archive Sunday night—all 16 Mac failures wait on Monday's fix pass, and Linux tests (`119` passing, `2` skipped) passed offline without touching a live Debian or Fedora desktop window. Still, putting the real App Store Connect timeline, the stale `1.2.1` mismatch, and all 16 real failures down in black and white beat sitting comfortably inside a broken `0`-test green illusion, while the Creator Studio server's smoke test still hits a single unresolved line outside Monday's release.

![SnapDog's General settings page showing recording format choices of MP4, MOV and GIF](snapdog-recording-format-settings.png)

*General settings from 29 September 2026 showing recording format and GIF toggles (top bar blurred in the original website asset).*

![The Workflows page in SnapDog, showing a three-step On-Device AI Demo workflow](snapdog-workflows-editor.png)

*Workflows panel from 29 September 2026 showing the disabled On-Device AI Demo flow.*

## Where Sunday leaves Monday's release

Always verify total executed test counts alongside pass marks, test against prior baseline commits before blaming new work, and trust live App Store Connect metadata over stale local handover docs. Tomorrow opens by tracing that 1 October regression, fixing all 16 failures, bumping the version to `1.2.2 (build 10)`, and submitting a real Loom-enabled build to Apple.

## Sources

- [SnapDog product site](https://snapdog.remnantsecurity.com/) and [Mac App Store listing](https://apps.apple.com/us/app/snapdog-capture-annotate/id6783121166), checked 16 November 2026 alongside signed-in App Store Connect metadata to verify live shipping version `1.2.1` (`build 9`) against local `1.2.2` drafts and [today's SnapDog entry](/snapdog/2026-11-15/).
- Prior continuity: [2 November Loom import story](/hisense-podcasts-snapdog-loom-night-chorus-worlds/2026-11-02/), [3 November Linux rebuild](/snapdog-linux-rebuild-pipe-flow-sea-hisense-blank/2026-11-03/), and [the 6 November weekly roundup](/weekly-roundup/2026-11-13/).
