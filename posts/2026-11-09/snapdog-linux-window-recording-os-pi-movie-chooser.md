---
project: Daily Story
title: SnapDog Records One Window as OS Pi Gets a Movie Chooser
summary: SnapDog's Linux test mode learned to pause and isolate one window, while OS Pi, LaunchDeck, and PocketGenie all shipped code updates on Monday.
format: longform
stats: SnapDog Linux package version = 0.2.67 | OS Pi parity gates accepted (Nov 7 capture) = 3 of 160 | LaunchDeck loop length = 12 s
---

SnapDog's Linux recorder learned two deceptively practical tricks on Monday: pausing a capture mid-flight without trashing the recording, and filming one isolated window even when another window slides straight across it. Meanwhile, OS Pi added a real Movie Player chooser alongside its telemetry dashboard, while LaunchDeck and PocketGenie picked up unbuilt code waiting on this week's compile queue.

## SnapDog: pause, and capture one window cleanly

Following [Sunday's stop-button fix](/statbar-snapdog-os-pi-build-fleet-sunday/2026-11-08/), [Monday's SnapDog entry](/snapdog/2026-11-09/) tackled pause and single-window isolation inside Linux simulator `0.2.67`. Putting a cycling test card on screen and hitting Pause on green, then Resume on blue, produced an unbroken MP4 keeping only pre-pause and post-resume frames—and clicking Stop while paused still wrote a playable file instead of throwing data away.

Single-window capture solved a messier headache. Earlier builds grabbed a raw display rectangle, meaning any stray prompt or terminal sliding across the desk ruined the shot. Version `0.2.67` maps the chosen target against Peekaboo's live window list and captures that window's own buffer (explicitly logging a fallback if the window disappears mid-shot). Dragging an unrelated green window straight across the recording rectangle produced an MP4 showing zero traces of the blocker.

Honest limits sit right next to both wins: everything ran inside Mac simulator paths, not real Debian or Fedora hardware, that `121`-test Linux pass comes from notes without a fresh Monday rerun, [SnapDog's Linux page](https://snapdog.remnantsecurity.com/linux.html) still describes `0.2.58` on Omarchy (behind [last week's installer fix](/snapdog-linux-rebuild-pipe-flow-sea-hisense-blank/2026-11-03/)), and the same commit carried unrelated sales ad copy and visual-agent notes I didn't audit here.

## OS Pi adds a Movie Player chooser and About box

Over in [OS Pi](/macos9port/2026-11-09/), Movie Player now scans four folders two levels deep for up to 32 clips alongside a *"Choose Movie..."* picker that copies your selection neatly into Movies, *About This Mac* displays live installed RAM bars, and Sunday's local telemetry stays strictly opt-in behind tests. Because I haven't played a real movie file, checked the new About layout on screen, or run Monday's full test suite yet, the cleanest baseline sits in my OS999 parity dashboard from two days earlier (`3` of `160` gates verified, `43` awaiting proof, zero unmeasured speed claims).

![The OS999 development dashboard on its parity overview page, showing a ring chart reading 2 percent, 3 of 160 gates accepted](os999-dashboard-parity-overview.png)

*The OS999 dashboard's overview page in Safari on the Mac mini, captured by SnapDog on 7 November 2026 showing 3 of 160 gates accepted.*

![The OS999 integration roadmap, with a row of milestones of which only source inventory is complete](os999-dashboard-integration-roadmap.png)

*The integration roadmap captured 7 November 2026 showing only source inventory scheduled and closed.*

![The OS999 performance page comparing OS999 with Mac OS 9.2, every row marked Not measured](os999-dashboard-performance-not-measured.png)

*The performance page captured 7 November 2026 intentionally leaving speed rows blank until real measurements land.*

I deliberately held back a fourth capture from that set exposing local directory paths on screen, though Saturday's manual keyboard crash remains a genuine open defect.

## LaunchDeck loops smoothly, PocketGenie locks its vault

On the unbuilt side of Monday:
- **[LaunchDeck](/launchdeck/2026-11-09/)** borrows Lightfence's loop crossfade so the last `0.6` seconds of a `12`-second promo video fade into frame zero without a jump (`720p30` site profile vs `1080p60` `4.5 Mbps` HEVC app profile), switches Xcode scanning from fragile text hacks to Apple's `plutil`, and stages untrusted offline builds safely outside network access—though `10` dirty files and `138` test lines still sit uncompiled without sample output to photograph.
- **[PocketGenie](/pocketgenie/2026-11-09/)**, my private-by-default iPhone AI client, sketched out a Face ID-locked Private Space, tiered model sizing guidance, a document reader, a tools list, and an initial Mac target—all uncommitted on disk, with placeholder model hashes intentionally halting downloads until hosted binaries sit on my own server.

## Where Monday leaves the bench

Testing pause and overlap bugs with bright green and blue cards exposed every corner case inside thirty seconds, and keeping an evidence board capped at `3/160` refuses to hand out credit prematurely. Next up: running `0.2.67` on real Linux containers and displays while compiling Monday's unbuilt LaunchDeck and PocketGenie trees.

## Sources

- [SnapDog home page](https://snapdog.remnantsecurity.com/) and [SnapDog Linux page](https://snapdog.remnantsecurity.com/linux.html), opened 10 November 2026 comparing shipping Mac app details (`$14.99`) against stale `0.2.58` Linux copy.
- Earlier continuity: [Sunday's StatBar, SnapDog, and OS Pi report](/statbar-snapdog-os-pi-build-fleet-sunday/2026-11-08/) covering Peekaboo permissions, plus [Monday's LaunchDeck](/launchdeck/2026-11-09/) and [PocketGenie](/pocketgenie/2026-11-09/) entries.
