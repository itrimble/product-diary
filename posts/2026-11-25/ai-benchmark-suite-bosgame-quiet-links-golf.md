---
project: Daily Story
title: AI Benchmark Suite Scores Local Models as Quiet Links Grows
summary: I built a bench that scores local AI models on 25 real tasks, paired two Bosgame machines on one huge model, and Quiet Links golf got crowds.
format: longform
stats: Benchmark tasks = 25 | Suite commits = 58 | Dante 4K average fps = 46.11 | Quiet Links tests = 485 of 485
---
On Wednesday I stopped clocking how fast my home AI boxes talk and started grading whether they finish real work. The new benchmark suite assigns one of 25 sandboxed tasks and scores every output with receipts, while two paired computers served a huge model, Dante fixed cutscene shadows, and Quiet Links grew course crowds.

## AI Benchmark Suite: Speed Charts Aren't Enough

Throughput charts flatter useless outputs: a model streaming 90 tokens a second still fails if it stalls on the task ([AI Benchmark Suite entry](/aibenchmarksuite/2026-11-25/)). Starting at 13:53, 58 commits landed 61,778 lines defining 25 real tasks and an automated harness, though early runs shouldn't be mistaken for a finished leaderboard:

| Run | What happened |
|---|---|
| GLM through its cloud service, Godot golf task | 70 of 70 in 59 minutes, but the timing is suspect: I accidentally rebuilt llama.cpp on strix2 for three minutes of it |
| Inkling at stock effort | One 23,000-token answer and no files in 24 minutes |
| Inkling with thinking turned to minimal | First file at 7 minutes |

Most engineering went into execution safety: 30-minute to 12-hour budgets, smart resume for loops or stalls (40-minute idle cap locally, never auto-resuming quota hits, marking resumed receipts honestly as non-one-shot), capped disk/process limits, and engine-level Godot verification so placeholder Python stubs score zero. A companion dashboard tracks live jobs, disk margins, artifacts and failure ledgers, backed by 67 tests and an end-to-end mock sandbox pass on `strix2` (testing the harness instead of a live model, with `pi` sandbox images, paused Flash Next runs and `strix2`'s half-power BIOS change still waiting). That afternoon the [AI Models site](/aimodels-site/2026-11-25/) picked up all 25 task specs and hashed-prompt receipts in one unbuilt 489-line commit.

## Bosgame M5: Two Machines, One Cable, One Big Model

My second spine paired both Bosgame M5 boxes over one Thunderbolt link on Arch Linux instead of upstream's Debian dual-cable setup ([Bosgame entry](/bosgame/2026-11-25/), following [Tuesday's single-box benchmarks](/bosgame-m5-speed-results-butcher-bay-game-mode/2026-11-24/)). Wrapped tools bring up a shared giant DeepSeek model in 47 seconds across real modes, including a 37-minute context warm-up:

| Single request | My pair | Upstream's pair |
|---|---|---|
| Writing code, tokens a second | 60.12 | 70.7 |
| Prose, tokens a second | 36.73 | 41.1 |
| Reading an 1,818-token prompt | 980.8 | 1,284 |

Single requests trail upstream's dual-cable figures predictably, without multi-run medians or wall-power sweeps yet. Two infrastructure traps bit hard along the way: pinning data traffic to firewall port `18111`, and moving long downloads out of an engine cgroup before the OOM killer sniped them. Better still was tuning Strata's memory preset: dropping resident cache from 93 GiB (spilling 26 GiB into swap on `strix1`) down to a 24,576 token budget freed 47.3 GiB minimum headroom with zero swap — hitting 114.0 tokens/sec prompt read and 37.7 write vs 112.7 / 38.0 before (lab patch queued to apply next).

## Dante Recomp Host: Shadows Stop Bleeding Onto Cutscenes

In my Mac port of Dante's Inferno, soft shadows had been ghosting across prerecorded movies and title cards ([Dante entry](/dante-recomp-host/2026-11-25/), building on [the graphics menu update](/dante-recomp-host/2026-11-20/)). Tracking surface origins resets shadow history whenever full-screen video, 2D stills or fades draw — keeping the 3D flag off across frames 1 to 10,433 until combat starts on frame 10,434.

![Dante standing on a rock ledge beside a statue, with soft shadows across the stone](dante-recomp-host-gates-of-hell-4k-soft-shadows.png)
*A Gates of Hell frame from the soft-shadow test, saved on 25 November 2026. The entry measured this scene at 4K internal resolution; the saved file is 1920 pixels wide. Notice the dark, grounded shadow under the statue.*

Two 3,600-frame passes show solid averages and one glaring spike I haven't chased yet (41 regression tests green; gamepad pass, second Mac and distribution signing stay open):

| Scene | Average fps | Slowest 1 percent |
|---|---|---|
| Gates of Hell, 4K | 46.11 | 6.29 |
| Acre courtyard fight, normal resolution | 59.40 | not recorded |

![Dante fighting creatures in the Acre courtyard, with flames in the foreground and shadows on the ground](dante-recomp-host-acre-courtyard-soft-shadows.png)
*The Acre courtyard fight with soft shadows on, 25 November 2026, after the cutscene fix. Notice the shadows cast by the enemies.*

## Quiet Links: Crowds, Boulders and a First iPhone Install

Quiet Links shed its gray-box look on Wednesday with balanced fairway mowing bands (brightness tightened from `0.84–1.14` to `0.92–1.07`), boulder collisions and 452 four-pose gallery spectators baked down from 30,996 triangles to 2,958 each ([Golfprompt entry](/golfprompt/2026-11-25/), following [pond reflections](/golfprompt/2026-11-24/)). The camera tested line of sight against terrain and trees twice per frame. Doing it every third frame hit a steady 60.0 fps on MacBook.

![Quiet Links first tee in a phone-sized window, with mowing stripes, a golfer and a minimap](quiet-links-first-tee-mow-lanes-phone.png)
*The first tee in a phone-sized preview, 25 November 2026. The readout at the bottom says 29.0 fps on the low setting, so this is not the fast case.*

![Quiet Links hole 1 on the high setting with a crowd gathered beside the fairway](quiet-links-real-crowd-gallery.png)
*The high setting with ray tracing at 60.0 fps on the MacBook, 25 November 2026. The gallery of spectators is at left, under the trees.*

Boulder circles remain approximate headless checks, a Capacitor shell installed onto my locked iPhone 17 Pro Max couldn't verify live launch yet, unit tests sit 485/485 green (browser 62/63), and beginner swings still take 12 strokes instead of 7 after two attempted fixes broke other checks.

## Butcher Bay and Grok Bot: The Shorter Items

Butcher Bay's Mac port now supports mouse and keyboard, F12-swappable PlayStation or keycap HUD glyphs (glyph art verified in exported previews), four-light shadows, bundled libraries and a 59.94–60.00 fps 4K Metal sample with seven passing tests ([Butcher Bay entry](/escape-from-butcher-bay/2026-11-25/)). Across in [Grok Bot](/grokbot/2026-11-25/), `strix2` joined the private tailnet without file sync or SSH shortcuts yet, while the shared cloud host held just 2.3 GiB free of 15 inside an unversioned workspace.

## Tasks finished beats tokens printed

Speed benchmarks alone flatter empty chats; making an agent ship a verifiable Godot project inside timed sandbox limits — and logging every contamination like my accidental `llama.cpp` rebuild right inside the receipt — measures what actually matters. Same rule held in infrastructure: pinning one swap-free Strata memory budget gave `strix1` back 47.3 GiB without slowing throughput a fraction of a token.

## Sources

- [llama.cpp on GitHub](https://github.com/ggml-org/llama.cpp): inference runtime used in local benchmark and Bosgame M5 cluster runs.
- [Capacitor documentation](https://capacitorjs.com/docs): native iOS web container used to package Quiet Links for iPhone.
- Wednesday entries cited inline: [AI Benchmark Suite](/aibenchmarksuite/2026-11-25/), [AI Models](/aimodels-site/2026-11-25/), [Bosgame M5](/bosgame/2026-11-25/), [Dante Recomp Host](/dante-recomp-host/2026-11-25/), [Golfprompt](/golfprompt/2026-11-25/), [Escape from Butcher Bay](/escape-from-butcher-bay/2026-11-25/) and [Grok Bot](/grokbot/2026-11-25/).
