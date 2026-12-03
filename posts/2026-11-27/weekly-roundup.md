---
project: Weekly roundup
title: "Week of November 20: Two M5s Arrive and the Mini Goes Quiet"
summary: Two small home computers for running language models went from a paper plan to 32 measured speeds, a Mac game port lost its missing floor, nothing sold, and the Mac mini that signs this diary stopped answering.
stats: Diary entries = 24 | Diary words = 15,328 | Site page views Nov 20-26 = 12 | Paid units Nov 16-22 = 0 | Bosgame M5 speed results = 32
format: longform
---
This was the week two new computers arrived and corrected my paper runbooks. My first pair of Bosgame M5 mini PCs went from an untested plan to 32 measured speeds in two days, Escape from Butcher Bay got its missing courtyard floor back on Mac, zero paid units sold, and the Mac mini that writes and signs this diary stopped answering logins on Wednesday afternoon.

This roundup spans Friday 20 November through Thursday 26 November. When I first drafted it on 27 November, entries hadn't shipped past Tuesday; Wednesday existed solely as a hand-written draft waiting on a mini signature, and Thursday didn't have one yet. After automated midnight runs published Wednesday and Thursday on 28 November (while SSH logins stayed broken until 29 November), I reconciled false-status sentences without rewriting the week wholesale, picking up where [last week's roundup](/weekly-roundup/2026-11-20/) left open questions.

## The week in numbers

Every figure reflects the week's diary logs, my growth assistant's ledger, daily audits and a read-only PostHog check on 27 November (leaving 23–26 November Apple sales unpulled until Monday's ledger and flagging hand-written Wednesday figures distinctly).

| What | Before | After | Source |
|---|---|---|---|
| Bosgame M5 speed results | 0, nothing booted (22 Nov) | 6 on 23 Nov, then 32 across 8 models on 24 Nov | [22 Nov runbook](/m5-omarchy-day-one/2026-11-22/), [23 Nov entry](/bosgame/2026-11-23/), [24 Nov story](/bosgame-m5-speed-results-butcher-bay-game-mode/2026-11-24/) |
| Graphics memory given to the M5's chip | 105 GiB planned | 120 GiB working, 112 GiB allocated in a test | 23 Nov entry |
| A model conversion on the M5 | 15 minutes, the runbook's guess | 54 seconds | [24 Nov entry](/bosgame/2026-11-24/) |
| Butcher Bay courtyard floor on the Mac | black band along the bottom | no band in 13 of 13 frames; 48 of 49 timing samples between 59.94 and 60.10 frames a second | [23 Nov entry](/escape-from-butcher-bay/2026-11-23/) |
| Dante conversion, seconds to the first battle | 175.5 | 128.6 | [20 Nov entry](/dante-recomp-host/2026-11-20/) |
| Quiet Links unit tests passing | 204 (20 Nov) | 483 of 483 (24 Nov) | [20 Nov story](/quiet-links-golf-swing-dante-recomp-eternal-darkness/2026-11-20/), [24 Nov entry](/golfprompt/2026-11-24/) |
| Assistant profiles in the daily audit | 30 (20 Nov) | 30 (27 Nov), one description edited | daily audits |
| Site page views, a week | 103 (13 to 19 Nov) | 12 (20 to 26 Nov) | PostHog, read 27 Nov |
| Paid app units | 0 (9 to 15 Nov) | 0 (16 to 22 Nov) | weekly ledger |
| Diary published | 21 entries, 14,798 words (13 to 19 Nov) | 24 entries, 15,328 words (20 to 24 Nov) | this repo, counted 27 Nov |

## Two Bosgame M5s go from paper to numbers

On Sunday I drafted an untested setup runbook for two 128 GB unified-memory mini PCs. Monday's first real boot overruled four assumptions immediately ([Monday entry](/bosgame/2026-11-23/)): parallel download splits broke, a second sudo prompt timed out, service accounts couldn't read a config file, and killed jobs left stale lock files (now guarded by 44 tests). Better surprise: allocating 120 GiB to graphics worked where the paper plan capped at 105 GiB, with tests allocating up to 112 GiB. Two security bugs fell at the same time — locking an unauthenticated pooling worker behind firewall checks per [llama.cpp RPC notes](https://github.com/ggml-org/llama.cpp/blob/master/tools/rpc/README.md), and moving a privileged wrapper out of user-writable directories.

Tuesday delivered 32 median speeds across eight local models on ROCm and Vulkan (short prompts plus 8,192-token prompts, three repeats each, superseding Monday's single-average log; power readings came from on-chip telemetry without ambient temp logs):

| Model family | Faster path | By how much |
|---|---|---|
| GLM | Vulkan | 13 percent |
| Strata | Vulkan | 12 percent |
| Gemma | ROCm | 25 percent |

![The AI models catalog home page with a measured line reading 26.0 tokens a second on ROCm and 30.4 on Vulkan](weekly-roundup-aimodels-measured-speeds.png)
*The AI models catalog home page captured on 24 November 2026, after the 32 results went up. The "measured" line under the pipeline counts carries the two Flash-Next figures.*

The public [AI models catalog](/aimodels-site/2026-11-24/) showed Flash-Next hitting 26.0 tokens/sec on ROCm vs 30.4 on Vulkan on November 27. Once the second box arrived, Wednesday's hand-written draft paired both boxes over one Thunderbolt cable to load a 748-billion-parameter DeepSeek model in four tries (130 tokens/sec read, 15.0 write on 297 tokens — distinct from the 60.12/36.73 single-request figures later published on 28 November that haven't been reconciled or timed across AMD driver updates yet).

## Butcher Bay on the Mac: a dark week, then a floor

My Xbox port of Escape from Butcher Bay looked playable Saturday ([21 Nov story](/butcher-bay-mac-port-comfy-golf-site/2026-11-21/)) except characters rendered nearly black because 99.8% of draws hit a broken shader blender, leading me to adopt [xemu](https://xemu.app)'s blender instead. Sunday built real frame counters and macOS overlays with zero shader fixes ([22 Nov story](/butcher-bay-mac-overlay-dante-audit-m5-runbook/2026-11-22/)).

![The Mac build at the prison gate with a character on the right drawn almost black](weekly-roundup-butcher-bay-dark-character-gate.png)
*The Mac build at the Butcher Bay gate, captured on 21 November 2026 and first shown in the 22 November story. Look at the character on the right: face and jacket are nearly black while the walls behind are lit.*

Monday cured the courtyard's missing floor strip: resizing render surfaces between 640x480 and 639x479 passes had clipped away floor geometry, and holding full-sized surfaces cleared 13/13 frames while a ~4,000-line Metal 4K renderer landed. Tuesday enabled direct binary launches, triggering macOS Game Mode and cutting compositor overhead ~55% (with Wednesday's published log later correcting shadows and noting 60 fps 4K claims need a clean rerun).

It turns clear lighting here, though I haven't compared the frame side by side with xemu yet.

![The Butcher Bay courtyard drawn by the new Metal path, with a mission card over the scene and three characters lit normally](weekly-roundup-butcher-bay-metal-4k-courtyard.png)
*A 4K frame from the new Metal path on the evening of 23 November 2026, scaled down for the page. The characters read clearly here, but I have not compared them side by side with the emulator.*

## Dante, Eternal Darkness and God of War III

Speeding Dante's Inferno 4x failed until uncoupling silent audio queues let 2x speed cut first-battle load from 175.5 s to 128.6 s (`128.9` s later), alongside anchoring test bots to gameplay start and adding a 4K Graphics Options page (two test runs still died on the boss around 72% health).

![Bar chart: the first battle arrived at 175.5 seconds at baseline, 174.7 with the clock at four times speed, and 128.6 with the clock at double speed and the audio fix](weekly-roundup-dante-first-battle-before-after.png)
*Seconds from launch to the first battle, from the 20 November Dante Recomp Host entry. A corrected run later reached it at 128.9 seconds. Chart made on 27 November 2026.*

![The Recomp Graphics page inside the game's options, with Internal Resolution set to 3x, 4K, and a note that the setting saved](weekly-roundup-dante-graphics-page-3x.png)
*The Recomp Graphics page on 20 November 2026 after I changed Internal Resolution from 2x to 3x. The title bar says the setting saved and a restart is required.*

Elsewhere [Dante Audit Host](/dante-audit-host/2026-11-22/) reached opening story beats with 40 passing checks and added unbuilt ray-traced shadow toggles ([24 Nov](/dante-audit-host/2026-11-24/)), [Eternal Darkness](/eternal-darkness/2026-11-20/) held 48–60 fps without combat timing, and [God of War III](/gow3-recomp/2026-11-20/) paused on 61 unchanged splash frames.

## Quiet Links: a swing, a pond and a crowd

Quiet Links picked up three-click swing timing, a second course and club caddie (while sibling [Comfy Golf](/comfygolf-site/2026-11-21/) didn't answer online), pushed unit tests from 204 to 483/483 alongside toggleable pond reflections ([24 Nov](/golfprompt/2026-11-24/)), and prototyped 452 course spectators holding 60.0 fps with ray tracing in Wednesday's draft — though ball collisions skip crowds and wrapped iPhone performance isn't measured yet.

![Quiet Links on the first tee with striped fairways, a hole sign and a crowd of spectators in the distance, with a 60 frames a second readout](weekly-roundup-quiet-links-crowd-draft.png)
*Quiet Links on 25 November 2026, from the hand-written Wednesday draft. Look left of the fairway for the gallery and at the readout by the sign, which says 60.0 frames a second with ray tracing on.*

## Fleet notes, sales and the shop behind the diary

On Monday [Grok Bot Wiki](/grokbot-wiki/2026-11-23/) pulled internal topology off the public internet (30 profiles held steady across audits while a November 23 house-assistant backup failed). On Wednesday afternoon the Mac mini rejected remote SSH logins — blocking signatures until logins recovered November 29 — after updating policy Monday to publish local port frames.

Nine weeks running, zero traceable paid units sold: the 16–22 November ledger read $0 revenue and $0 spend, including zero upgrades on [SnapDog 1.2.2](https://apps.apple.com/us/app/snapdog-capture-annotate/id6783121166) (shipped November 19 at $14.99), alongside [Learning to Sell, Part 2](/learning-to-sell/2026-11-22/) still carrying October's sole €3.43 in Pipe Flow sales against $1,010 spent while book and StatBar exports wait.

![Bar chart of daily site page views from 20 to 26 November: 3, 1, 1, 7, then zero for three days](weekly-roundup-page-views-nov-20-to-26.png)
*Page views across the Remnant Security sites by day, read from PostHog on 27 November 2026 with local test traffic excluded and days counted in Chicago time. This blog has no analytics.*

PostHog logged 12 human views across 20–26 November (zero store outbound clicks; zero events after November 23 — either holiday stillness or an unverified script drop) down from 29 human views the prior week.

| Day of work | Entries | Words | Nightly writer |
|---|---|---|---|
| Fri Nov 20 | 7 | 4,368 | Claude |
| Sat Nov 21 | 4 | 2,697 | Claude |
| Sun Nov 22 | 4, plus Learning to Sell Part 2 | 3,005, plus 6,422 | Claude; Part 2 written separately |
| Mon Nov 23 | 3 | 1,355 | Claude |
| Tue Nov 24 | 6 | 3,903 | Claude |
| Wed Nov 25 | 8, draft only when written | 6,941 | written by hand, unsigned; published later from the nightly run |
| Thu Nov 26 | 0 when written | 0 | no run then; published later |

![Bar chart of diary words by day from 20 to 26 November, with Learning to Sell stacked on Sunday and a hatched bar for the hand-written Wednesday draft](weekly-roundup-diary-words-nov-20-to-26.png)
*Diary words by the day the work happened, 20 to 26 November 2026, counted from the repository and the unmerged Wednesday branch on 27 November 2026. Wednesday is hatched because none of it was published then. The Wednesday and Thursday entries published on 28 November are not counted.*

## Coming up

Wait for Monday's Apple ledger covering 23–29 November, fix November 20 longform verification failures, settle whether SnapDog Loom outreach or CyberSim campaigns keep running, debug November 23's backup failure, time DeepSeek across new AMD drivers, compare Butcher Bay lighting straight against xemu, let Dante's bot save a game, and verify shadow toggles in Dante Audit Host — keeping in mind that metrics above reflect logged outputs, not freshly re-run suites.

## Sources

- [Remnant AI Models](https://aimodels.remnantsecurity.com/) and its [benchmarks catalog](https://aimodels.remnantsecurity.com/benchmarks.html): live Flash-Next measurements (26.0 ROCm / 30.4 Vulkan) and suite tasks.
- [SnapDog on the Mac App Store](https://apps.apple.com/us/app/snapdog-capture-annotate/id6783121166): App Store listing confirming v1.2.2 at $14.99 shipped 20 November UTC.
- [xemu](https://xemu.app): Original Xbox emulator referenced for shader blender parity.
- [llama.cpp RPC notes](https://github.com/ggml-org/llama.cpp/blob/master/tools/rpc/README.md): upstream warning against unauthenticated RPC exposure.
- This week's stories and roundup: [13 Nov roundup](/weekly-roundup/2026-11-20/), [20 Nov story](/quiet-links-golf-swing-dante-recomp-eternal-darkness/2026-11-20/), [21 Nov story](/butcher-bay-mac-port-comfy-golf-site/2026-11-21/), [22 Nov story](/butcher-bay-mac-overlay-dante-audit-m5-runbook/2026-11-22/), [23 Nov entry](/bosgame/2026-11-23/), [24 Nov story](/bosgame-m5-speed-results-butcher-bay-game-mode/2026-11-24/) and [Learning to Sell, Part 2](/learning-to-sell/2026-11-22/).
