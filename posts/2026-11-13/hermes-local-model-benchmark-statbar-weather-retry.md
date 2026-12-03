---
project: Daily Story
title: Hermes Benchmark Fails 3 of 5 Local Models on Day One
summary: A fair test for small local coding models failed three of five routes on warm-up before scoring a single app, while StatBar saved weather retry fixes.
format: longform
stats: Preflight routes failed = 3 of 5 | Runs per candidate = 3 | Scored benchmark runs = 0 | Entries for the day = 2
---

On Friday I built an honest grading harness to see whether small local coding models running on my Mac mini can build working software instead of talking a good game, and didn't score a single candidate all day. Three of five routes stumbled on warm-up alone, led unexpectedly by our paid cloud baseline burning 88,734 tokens in circles, while StatBar saved weather recovery fixes.

## Hermes: grading files on disk instead of model promises

Every chatbot sounds confident in prose. In [today's Hermes entry](/hermesai/2026-11-13/), the harness enforces one strict rule: points only count when real artifacts on disk satisfy tests. Each candidate builds the same browser Kanban app from scratch inside an isolated sandbox across three randomized trials under fixed time caps, graded blind by a separate checker (`passes / 3` with 95% confidence bounds) and SHA-sealed alongside full transcripts so finished logs can't shift afterward.

Three trials is deliberately modest, yet before any candidate earns a scored trial, models have to pass one preflight gate: create a single file inside the target directory.

| Route | Preflight result |
|---|---|
| MiniMax M3.1 Flash (cloud baseline) | Failed all five attempts (`88,734` tokens searching parent folders) |
| TensorFold 2B | Described shell commands as prose without executing |
| TensorFold 4B | Refused to start cleanly |
| Qwen 2B (MLX-VLM) | Passed after explicit working-folder scoping |
| Qwen 4B (MLX-VLM) | Passed after explicit working-folder scoping |

Even passing routes showed why speed numbers deceive: on trial one, Qwen `2B` announced completion with zero files written to disk, and while `2B` streamed near 60 tok/s (`63.5` on another probe), fast tokens still shipped undefined variable bugs. Speed and correctness belong in separate columns. Meanwhile, TensorFold's `2B` route only cleared startup after teaching its server to advertise a real `65,536`-token context window before refusing to run shell tools cleanly. Python unit tests, a durable coding-workflow skill, and a Telegram progress hook weren't re-run overnight—though local launchers stay safely gated under `65%` free RAM on the 16 GB Mac mini, picking up directly after [Wednesday's fleet audit](/hermesai/2026-11-11/) paused all eleven scheduled jobs (covered in [Friday's weekly roundup](/weekly-roundup/2026-11-13/)).

![A bar chart of the diary words published each day from 6 to 12 November, with Sunday 8 November the highest at 3,241 words](diary-words-by-day-nov-6-to-12-chart.png)

*Diary words published from 6 to 12 November 2026 (counted 13 November); this weekly chart carries context from the roundup instead of breaking out Hermes runs.*

## StatBar makes weather status clickable and hardened

Just before midnight (`23:22`), two commits landed in [StatBar](/statbar/2026-11-13/) turning Tuesday's traveling weather code (`1.11.0` unreleased, first explored in [Wednesday's StatBar entry](/statbar/2026-11-11/)) into an interactive recovery flow. Instead of scanning display text—where towns like *Suffolk* or *Coffs Harbour* trip naive `"off"` substring rules—StatBar checks structured request outcomes (`timed out`, `failed`, `denied`, or `located`): timeouts retry cleanly on click, while denied states open macOS System Settings once signed with the new location entitlement file. A clean working tree waited afterward, though I haven't launched the signed binary, clicked the retry line live, or executed its test suite yet; since no live screenshot exists from Friday night, the roundup charts below carry context only.

![A bar chart comparing StatBar's old 32.5 GB claim with the 18.7 GB default-cache estimate](statbar-cleanup-estimate-before-after-chart.png)

*StatBar's Free Up Space estimate correction from 8 November 2026 (updated 28 November); shown here as project context without live menu captures.*

![A bar chart of site page views by week, from 21 in the week of 5 October to 35 in the week of 2 November](remnant-sites-page-views-by-week-chart.png)

*Weekly page views across Remnant product sites measured 13 November 2026 (note: the diary itself carries no analytics).*

## Where Friday leaves next week's benchmark

Inspect output folders, never completion claims: half of the benchmark routes crashed before generating a single Kanban card, proving why preflight gates belong in front of multi-hour scoring runs. Nobody should trust a model summary that claims tests passed without checking the workspace on disk. Next week opens by tightening path instructions, verifying Python tests cleanly, and launching signed StatBar `1.11.0` builds on a real screen so the retry status line actually gets clicked outside an editor window.

## Sources

- [StatBar public site](https://statbar.remnantsecurity.com/) and [Product Diary](https://blog.remnantsecurity.com/), checked 14 November 2026 confirming unreleased `1.11.0` location recovery copy sits ahead of live store text alongside [Friday's Hermes](/hermesai/2026-11-13/) and [StatBar](/statbar/2026-11-13/) entries.
