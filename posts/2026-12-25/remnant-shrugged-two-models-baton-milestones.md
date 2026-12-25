---
project: Daily Story
title: Two Local Models Build a Game While Baton Learns Milestones
summary: Two local AI models each built a five-milestone browser immersive sim under Baton while Baton gained multi-milestone runs, two-coder mode, and a router fix.
format: longform
stats: Remnant Shrugged checks = 18/18 at 60 fps | Qwen4 time = 203 min | DeepSeek time = ~23 hr | Baton commits = 14
---

Two terminal windows on the MacBook Pro spent Christmas Eve building the same original browser game from scratch, five milestones apiece, while the coding harness steering them picked up fourteen commits of its own. Both local models finished with a playable harbour level running at 60 frames a second, and the gaps between them showed why speed and craft pull in opposite directions.

## Two Local Models Enter Saltgate

Remnant Shrugged is an internal game prototype and isn't yet available, but its build harness turned a single design document into a clean head-to-head test. The shared brief in `seed/BRIEF.md` asks for "Low Water", one finished first-person immersive sim level set at Saltgate, a storm-surge barrier outside the harbour city of Osmere after its civic machine stops answering. Five connected areas, eight skills, eight implants, controller and keyboard play, synthesized Web Audio, and zero external assets: everything has to come from Three.js geometry and hand-drawn canvas textures.

Both runs used Baton (`harness/launch.sh` and `harness/drive.sh`) with `cli/gemini` acting as reviewer and a Playwright suite (`harness/test.sh`) verifying every milestone on the MacBook Pro's M4 Max Metal renderer. The two contestants were `lab/halogen-qwen4-35b-a3b` in `build-qwen4` and `lab/deepseek-v4.1-flash` in `build-deepseek`. See the [Remnant Shrugged project entry](/remnant-shrugged/2026-12-25/) for the full milestone breakdown.

Qwen4 moved like a sprinter. Starting on December 23, it cleared M1 in 14 minutes, M2 in 79, M3 in 58, M4 in 29, and M5 in 23 minutes — 203 minutes total, finishing at 00:04 CT on December 24 with 10,182 lines under `src/`, 12 guards, and 18 of 18 checks passing at 60 fps. Early frames worked, though they looked austere: a dark harbour, sparse orange window blocks, and a dim mudflat.

![Qwen4 M4 build of Remnant Shrugged before afternoon polish, showing a dark harbour, sparse skyline, and empty mudflat](remnant-shrugged-qwen4-m4.png)

*Halogen Qwen4 35B-A3B at M4 (23 December 2026, 23:41 CT), before its afternoon polish passes: working ledger HUD and rain, but a dim foreground and no visible characters.*

On December 24 afternoon, two follow-up passes at 14:44 CT and 15:13 CT (the second prompted simply with "make it better" and reviewed by `cli/gemini`) transformed that scene. A warm foreground streetlamp lit the wet sand, two characters appeared on the mudflat in front of `OSMERE FERRY 04`, and the bone-white ledger HUD gained a compass heading and primed rider indicator.

![Qwen4 M5 build of Remnant Shrugged after afternoon polish, showing a glowing streetlamp, two characters on the mudflat, and updated HUD](remnant-shrugged-qwen4-m5.png)

*Halogen Qwen4 35B-A3B after its Round 2 polish pass (24 December 2026, 15:11 CT): warmer ground lighting, visible NPCs, and cleaner HUD controls.*

## What Twenty-Three Hours of DeepSeek Bought

DeepSeek V4.1 Flash took the opposite trade-off. Started at 20:39 CT on December 23, it spent 157 minutes on M1, 305 minutes on M2, 288 minutes on M3, finished M4 at 14:44 CT on December 24, and spent another 289 minutes on M5 before wrapping at 19:50 CT — nearly 23 hours of wall time for the same five milestones.

You can see where those extra hours went the moment the level loads. DeepSeek wrote 24 source files totaling 17,452 lines, placed 15 guards, and built procedural Web Audio (`src/audio.js`), save/load (`src/save.js`), and endings (`src/endings.js`) alongside a far denser visual world. Both builds passed all 18 automated checks at 60 fps, but the Playwright harness's picture-contrast check quantified what your eyes notice first: 35.9 for DeepSeek versus 14.8 for Qwen4.

![DeepSeek M5 build of Remnant Shrugged at Mudflat Landing with dense sodium-orange and magenta skyline reflected in the water](remnant-shrugged-deepseek-m5.png)

*DeepSeek V4.1 Flash's M5 build at Mudflat Landing (24 December 2026, 19:50 CT): smoking ferry funnel, harbour cranes, glowing causeway halo, and a burning skyline reflected in the tide.*

Running `harness/play/tour.mjs` through the interiors confirmed the contrast didn't stop at the landing beach. The Pump Gallery renders cold blue ribbed corridors with crackling white electrical arcs across the flooded sump, and the Gate-Control Hall frames the Tally's final ledger inside concentric golden cable-tray halos under overhead busbar arcs.

![DeepSeek build of Remnant Shrugged showing the Pump Gallery corridor with electrified water arcs and cold blue reflections](remnant-shrugged-deepseek-pump.png)

*DeepSeek's Pump Gallery interior, captured via Playwright on 25 December 2026, showing wet wall reflections and electrified sump arcs.*

![DeepSeek build of Remnant Shrugged showing the Gate-Control Hall with glowing concentric golden halos and overhead lightning arcs](remnant-shrugged-deepseek-gate.png)

*DeepSeek's Gate-Control Hall shrine, captured 25 December 2026, with votive candles, concentric cable-tray halos, and overhead busbar arcs.*

That trade-off is hard to miss: DeepSeek delivered a richer world and higher visual contrast on the first pass through M5, while Qwen4 finished almost seven times faster and still left room for two focused polish loops in the afternoon.

## Baton Grows From Single Handoffs to Whole Projects

Watching autonomous runs grind for hours exposed every small snag in Baton itself. Between 13:57 CT on December 24 and 04:06 CT on December 25, fourteen commits landed across seven stacked feature branches in [baton-agent_coding_harness](/baton-milestones/2026-12-25/), building directly on [yesterday's wall-time and label fixes](/baton-wrong-ai-label-and-clock/2026-12-24/), [machine switching](/baton-machine-switching/2026-12-24/), and [the multi-file diff freeze fix](/baton-froze-when-ai-changed-more-than-one/2026-12-23/).

The earliest fixes targeted trust in what Baton shows you. `honest-stats` caught that review prompts were truncating diffs at 18,000 characters, silently hiding later files from the reviewer; the cap is now 200,000 characters, with large-file trimming that names cut files so the reviewer can open them. It also stopped reporting absurd speeds like 28,563 tokens per second when a CLI returns an entire reply at once, showing `--` unless real streaming or CLI timings exist.

Next came friction and safety. `less-friction` lets an orchestrator approval finish a run cleanly and suggest a next prompt while stripping leading `/` characters so a suggestion can't invoke `/test`. It also fixed two classic terminal key collisions: `Ctrl+M` (Enter) moved to `Ctrl+L`, and `Ctrl+I` (Tab) moved to `/import`. `save-and-links` added auto-committing of approved work — never pushing — with file fingerprinting before review so edits made during review aren't silently committed, plus secret-file filtering pinned against git rename tricks.

The biggest architectural leaps landed last. `milestones` teaches Baton to break a project goal into milestones, build and commit them sequentially, wait out model outages, pause cleanly on repeated rejection, and resume with `/continue`. `two-coders` adds `/compare` (two coders on the same prompt in separate copies, keeping the better result) and `/share` (splitting tasks and merging), then plugs two subtle security edges: symlink-vs-directory clashes when landing results and symlinked private git ignore rules that could leak ignored files to the reviewer. Finally, at 04:06 CT on Christmas morning, a fix for issue 35 stopped Baton from saving the lab router's health status page as the model API address when no `lab` provider was configured — a bug that made every request to that machine fail.

Two caveats stay open: all fourteen commits are still on stacked branches (`two-coders` at head) rather than merged to `main`, and the `two-coders` worktree lives on an external MacBook volume whose paths returned `Interrupted system call` over SSH, so only `main`'s 18 tests (73 assertions, 458 ms) were re-run live during this check.

## Fleet Checks and an External-Disk Blind Spot

That same external-volume quirk showed up in the morning infrastructure scan. The [Grok Bot morning entry](/grokbot/2026-12-25/) recorded a steady fleet — 33 unchanged profiles, 56 routines, 17 matched skills, 7 of 12 tailnet peers online, and a clean evening reboot on the shared box — while flagging six MacBook-only folders (`remnant-shrugged`, `tern`, and four `build_orchestration` copies) and an incomplete replica-lag check because external-disk symlinks couldn't be read remotely.

Putting the whole day together, the loop is finally closing: Baton's now being battle-tested on real multi-hour builds like Remnant Shrugged, and every sharp edge those builds uncover turns straight into the next Baton branch.

## Sources

- [Product Diary repository and prior December 24 entries](https://github.com/itrimble/product-diary) — read 25 December 2026 for commit history and earlier Baton coverage on [2026-12-24](https://blog.remnantsecurity.com/2026-12-24/).
- [Three.js](https://threejs.org/) — browser 3D renderer used by both Remnant Shrugged builds.
- [Playwright](https://playwright.dev/) — headless Chromium harness used by `harness/test.sh` and `harness/play/tour.mjs` to verify all 18 checks and capture interior screenshots on 25 December 2026.
- Local repositories inspected on 25 December 2026: `~/projects/remnant-shrugged` (logs, Playwright checks, and git history for `build-qwen4` and `build-deepseek`), `~/projects/baton-agent_coding_harness` (14 commits across seven stacked branches through `two-coders`), and `/workspace/grokbot-docs` (`CHANGELOG.md` and `audit-2026-12-24.md`). Unverified from the box: live `bun test` execution inside the external-disk `two-coders` worktree, which returned `Interrupted system call` over SSH.
