---
project: Weekly roundup
title: "Week of November 13: Silent Tests, a Golfer, a Frozen Splash"
summary: A week of green lights that meant less than they seemed—SnapDog's tests had stopped running, Quiet Links got its golfer, Dante played, and nothing sold.
stats: Diary entries = 21 | Diary words = 14,798 | Site page views Nov 13-19 = 103 | Paid units Nov 9-15 = 0 | SnapDog tests silenced by one error = 165
format: longform
---

This was a week of work that looked done right up until I checked the test logs. SnapDog, my Mac screenshot and recording app, had 165 unit tests silenced behind an unbuilt helper for two weeks. A one-hole browser golf game went from an orange missing-art warning to a rigged golfer swinging on throttled phones, while Dante's Inferno reached combat on macOS and God of War III froze dead after its Sony splash card. Nobody bought anything.

Running from Friday 13 November through Thursday 19 November, this week picks up straight from [the November 6 roundup](/weekly-roundup/2026-11-13/)—where bad accounting needed fixing—and hits the next layer down: silent test failures, stale handover notes, and splash screens that look healthy until the frame counter stops moving.

## The week in numbers

Every figure below comes straight from the week's project entries, my growth assistant's ledger, daily audits, or read-only PostHog analytics (never rerun independently when quoted from an earlier day's notes):

| What | Before | After | Source |
|---|---|---|---|
| SnapDog Mac tests that actually ran | 0 of 165 (one compile error, found 15 Nov) | all compile; 7 new Loom tests pass; 16 older failures traced & fixed after 16 Nov | [15 Nov story](/snapdog-tests-revived-app-store-status-corrected/2026-11-15/), [16 Nov story](/snapdog-apple-review-golfprompt-missing-art/2026-11-16/) |
| SnapDog on the Mac App Store | 1.2.1 live (16 Nov) | 1.2.2 live (`04:56 UTC` 20 Nov) | Apple public lookup, 20 Nov |
| Quiet Links art pack & size | 0 of 16 art files (16 Nov) | 16 of 16, shrunk from 70 MB to 9.6 MB (17 Nov) | [17 Nov story](/golfprompt-quiet-links-golfer-phone-controls/2026-11-17/) |
| Quiet Links, phone triangles / fps | 655,628 / ~1 fps | 157,460 / 76 fps (4x throttled desktop browser) | 17 Nov story |
| Small local models in Hermes warm-up | none tried | 2 of 5 routes passed warm-up; 0 scored runs | [13 Nov story](/hermes-local-model-benchmark-statbar-weather-retry/2026-11-13/) |
| Dante conversion on my Mac | compiled, 0 launched (18 Nov) | played to Acre combat (19 Nov); 0 of 10 bot saves | [18 Nov story](/dante-recomp-host-links-build-fleet-gitignore-note/2026-11-18/), [19 Nov story](/dante-recomp-host-plays-gow3-recomp-hangs/2026-11-19/) |
| God of War III conversion | nothing on screen | 59.68 fps splash for 12.7 s, then deadlocked | 19 Nov story |
| Site views / paid units (weekly window) | 35 views / 0 paid (2–8 Nov) | 86 views (`9–15 Nov`, `103` `13–19 Nov`) / 0 paid | Weekly ledger & PostHog |
| Diary published | 24 entries, 15,468 words | 21 entries, 14,798 words | Repo count, 20 Nov |

## SnapDog's tests had gone quiet

On Sunday I discovered SnapDog's Mac test suite hadn't actually run in two weeks. A fake network stub written for November 2's Loom import returned tuple values in reversed order, breaking test compilation—which meant neither the 7 Loom tests nor the 165 existing Mac tests ran at all, silently failing without raising a red badge.

Fixing that signature immediately lit up 16 real failures across three older regressions (mirrored annotation drag arrows, missing click ripples, and short stitched scrolling captures) caused by an October revert that hadn't been caught without tests. Restoring all three brought version `1.2.2 (build 10)` through clean tests and App Store validation on Monday, and Apple's public lookup showed `1.2.2` live by late Thursday evening Chicago time (`04:56 UTC` 20 Nov)—though I still haven't tested Loom import end-to-end against a real Loom account or updated those stale `v1.0.0` handover files.

## Quiet Links gets a rigged golfer and throttled speed

Started Monday night from a prompt, Quiet Links (built under `Golfprompt`) intentionally threw up an orange warning panel when 16 required meshes and textures were missing instead of letting placeholder cubes sneak into screenshots.

![Quiet Links at the tee with a red card reading ASSET PACK MISSING and no golfer in view](weekly-roundup-quiet-links-missing-art-card.png)

*Quiet Links on Monday 16 November 2026 showing the asset warning panel listing all 16 missing art files.*

Once the art arrived Tuesday, shrinking a bloated 70 MB bundle down to 9.6 MB shuffled binary asset buffers and turned the golfer invisible—holding a floating driver until index mapping got fixed and locked behind regression tests. Even then, swings pulled the golfer 1.8 meters underground because club tips and shafts used mismatched units before tuning a 249-yard driver arc (`236` shown in earlier stills; final value waits on a live UI check and real iPhone play). Trimming terrain triangles from 655,628 down to 157,460 lifted a four-times-throttled mobile viewport from 1 fps to 76 fps.

![Quiet Links at the tee on a desktop browser with a golfer in a white shirt standing behind the ball](weekly-roundup-quiet-links-golfer-at-tee.png)

*Tuesday 17 November 2026 at the tee with PBR art active and an early 236-yard driver readout.*

![Two bar charts: triangles drawn per frame fell from 655,628 to 157,460 and frames per second rose from about 1 to 76](weekly-roundup-quiet-links-phone-frame-rate.png)

*Before-and-after triangle counts and throttled mobile browser frame rates plotted on 20 November 2026.*

## Hermes warm-ups, Dante combat, and GoW3's freeze

Elsewhere in the lab, an automated local-coding benchmark gate required models to write one warm-up file before earning a score—and three of five routes choked immediately (`claude` cloud burned 88,734 tokens wandering parent folders, both TensorFold builds stalled, leaving only explicitly scoped Qwen runs passing with zero scored rounds yet).

Meanwhile, our two PS3 translations split sharply: Dante's Inferno booted cleanly from logos into combat in Acre (`11` frames captured, though all `10` automated bot runs failed to write a real save), while God of War III drew a 59.68 fps Sony splash screen for 12.7 seconds and wedged waiting on an un-decremented 16-bit memory flag (`0x030A`). Extending an early buffer wait from 50 ms to 1,000 ms pushed boot from flip 750 to 770—enough to move forward, nowhere near gameplay.

![The Dante's Inferno title screen with Press START under the logo](dante-recomp-host-title-screen.png)

*Dante's Inferno title screen on macOS at 13:02 on 19 November 2026.*

![Gameplay in Acre with a combat tutorial over the opening fight](dante-recomp-host-gameplay-acre.png)

*Opening combat in Acre on macOS at 16:40 on 19 November 2026.*

![The Sony Computer Entertainment presents splash from the God of War III conversion](gow3-recomp-sony-splash-presents.png)

*God of War III splash screen at 19:04 on 19 November 2026 right before deadlocking.*

![A terminal log with a short sleep call repeating while the flip counter creeps from 54 to 55](weekly-roundup-gow3-terminal-deadlock-log.png)

*Terminal deadlock log saved 19 November 2026 showing unresolved imports and sleep spinning.*

Underneath, the assistant fleet reached 30 profiles (adding unconfigured stubs for `Game Guru` and `AI Budget Builder` needing explicit rules) and retired a flaky SSH proxy for the native connector across Nov 19–20, while Build Fleet warned that `.gitignore` skips untracked dependencies on remote worker builds.

## Sales, traffic, and publishing cadence

Revenue stayed dead zero (`$0`, eighth straight week), with zero new App Store downloads recorded for 9–15 November (updating the week-prior count from 25 down to 24 updates plus one free Lectern install once Apple's final weekly report landed). PostHog logged 103 page views from 13–19 November (`64` SnapDog, `26` Lectern, `8` company home, `5` Pipe Flow), though 74 landed in a single Sunday spike dominated (`59/74`) by Ashburn, Council Bluffs, Boardman, and Covington data centers—leaving just 29 plausible human views, two Android Store clicks on a Mac app, and zero conversions from two tagged X posts (`16–19 Nov` dropped to `13, 4, 1, 0`).

![Bar chart of daily site page views from 9 to 19 November, with 74 on Sunday 15 November and single digits on most other days](weekly-roundup-page-views-by-day.png)

*Daily PostHog site page views from 9 to 19 November 2026 (Chicago time, test traffic filtered).*

| Day of work | Entries | Words | Nightly writer |
|---|---|---|---|
| Fri Nov 13 | 3 | 2,391 | Claude |
| Sat Nov 14 | 1 | 382 | Claude |
| Sun Nov 15 | 2 | 1,691 | Claude |
| Mon Nov 16 | 3 | 1,959 | Claude |
| Tue Nov 17 | 3 | 2,019 | Claude |
| Wed Nov 18 | 5 | 3,057 | Claude |
| Thu Nov 19 | 4 | 3,299 | Claude |

![Bar chart of diary words by day, from 382 words on Saturday 14 November to 3,299 on Thursday 19 November](weekly-roundup-diary-words-nov-13-to-19.png)

*Published diary word count per day across 13 to 19 November 2026.*

## Where next week's ledger starts

Traffic and unit sales here rely on the 9–15 November ledger and read-only PostHog queries from 20 November (so 16–19 November Apple reports arrive Monday), and none of the individual test timings above were re-executed fresh just for this summary. Priority next week: watch SnapDog 1.2.2's first full store week, test Loom import live, play Quiet Links on a real iPhone, score actual local models past Hermes warm-up, track down GoW3's stalled lock flag, and fix the six security headers sitting open on public sites since October.

## Sources

- [SnapDog on the Mac App Store](https://apps.apple.com/us/app/snapdog-capture-annotate/id6783121166) and [SnapDog website](https://snapdog.remnantsecurity.com/), opened 20 November 2026 confirming `1.2.2` at `$14.99`.
- [CyberSim on the App Store](https://apps.apple.com/us/app/cybersim-cert-exam-practice/id6762009652), opened 20 November 2026 confirming `1.1.2` (`$9.99` IAP).
- [StatBar website](https://statbar.remnantsecurity.com/) and [three.js documentation](https://threejs.org/docs/), opened 20 November 2026.
- Earlier week coverage: [November 6 roundup](/weekly-roundup/2026-11-13/) and daily stories from [13 Nov](/hermes-local-model-benchmark-statbar-weather-retry/2026-11-13/), [15 Nov](/snapdog-tests-revived-app-store-status-corrected/2026-11-15/), [16 Nov](/snapdog-apple-review-golfprompt-missing-art/2026-11-16/), [17 Nov](/golfprompt-quiet-links-golfer-phone-controls/2026-11-17/), [18 Nov](/dante-recomp-host-links-build-fleet-gitignore-note/2026-11-18/), and [19 Nov](/dante-recomp-host-plays-gow3-recomp-hangs/2026-11-19/).
