---
project: Daily Story
title: AI Budget Build Gets a Parts Picker, OS Pi Audio Stays Broken
summary: AI Budget Build became a clickable graphics card picker, OS Pi spent a day measuring Monkey Island audio that still sounds doubled, and SnapDog added checks.
format: longform
stats: OS Pi commits = 23 | SnapDog commits = 2 | AI Budget Build cards listed = 54 | Monthly running cost shown = $27.20
---

AI Budget Build turned into a clickable hardware calculator on Wednesday: pick the workstation you already own, dial in a budget, and it calculates which used graphics cards fit alongside real power and monthly running-cost ceilings. Elsewhere on my desk, 23 measurement commits still didn't explain why Monkey Island's opening bars sound doubled in OS Pi, and SnapDog's video studio added simulator checks that haven't run yet.

## AI Budget Build: read the catch before the price

Until Wednesday, [AI Budget Build](/aibudgetbuild/2026-11-04/) was a folder of planning docs. Now it runs locally as a Vite, React, and TypeScript app built around JSON hardware tables and tested helper functions (`budget`, `compatibility`, `running cost`, `CSV export`). You start from five machine presets—including [my own Omarchy PC](/omarchy-ai-node/2026-10-17/) with an 8 GB RX 6600 XT—pick a budget from `$500` to `$10,000`, and inspect every card's caveat right on its tile: the `$10–$13/GB` Tesla P40 lacks tensor cores and needs forced blower cooling, while AMD's Instinct MI50 lost official upstream driver support.

![The card list filtered to cards under thirty dollars per gigabyte, showing the Tesla P40, a Tesla V100 on an adapter board and a GTX 1080 Ti](aibudgetbuild-cards-under-30-per-gb.jpg)

*Filtered under "$30 per GB" locally on 4 November 2026, showing 17 of 54 GPUs with explicit adapter-board pricing added to cards like the V100.*

Plug in daily usage hours and electricity rates (for instance, four hours a day at `$0.15/kWh`) and the running-cost calculator puts up a `$27.20/month` power ceiling alongside shareable URLs. Two sibling pages captured in screenshots add memory-fit estimation (`21/33` MoE models fit in `8 GB VRAM + 192 GB RAM` at 4-bit, noting fit says zero about speed) and third-party community benchmarks separated cleanly from verified prices. Two limits stay open: test suites didn't run Wednesday night, affiliate links are disabled (`$0` published/live), and all `40` user stories in the repo remain my own assumptions until real buyers try it.

![The parts picker with the omarchy box selected, a hobby budget, four hours a day at fifteen cents per kilowatt-hour, and a monthly running cost](aibudgetbuild-share-running-cost.png)

*The Omarchy preset picker on 4 November 2026 calculating a $27.20 monthly ceiling alongside export and share buttons.*

![The What can I run page with 8 GB of GPU memory, 192 GB of system RAM and a list of mixture-of-experts models with file sizes](aibudgetbuild-what-can-i-run-moe-models.png)

*The "What can I run?" memory-fit table captured 4 November 2026 across 33 mixture-of-experts checkpoints.*

![The community reports page with a table of written benchmarks for several 32 GB cards](aibudgetbuild-community-reports-benchmarks.png)

*Third-party 32 GB card benchmarks segregated on the Community reports view, captured 4 November 2026.*

## OS Pi: healthy audio counters that contradict my ears

Across 23 commits in [OS Pi](/macos9port/2026-11-04/), classic Monkey Island audio inside the SCUMM Bar still echoed doubled notes for the opening 20 seconds before settling down—even though every telemetry counter swore the pipe was pristine once a `754 ms` startup hiccup (`7` fps, `34,304` silence frames) cleared:

| Measurement | Result after startup |
|---|---|
| Frames / audio frames per second | `60` fps / `~48,000` Hz |
| Underruns / clipped samples | `0` / `0` |
| Note events in first 20 s / repeats `< 250 ms` | `26` / `0` |

Zero note repeats within `250 ms` proves the game isn't double-firing MIDI triggers, and killing a stray background emulator instance didn't clear it either. Because I judged strictly by ear without recording raw PCM output to inspect waveforms—while automation couldn't double-click `Applications` and copy-protection screens remain blocked on the sequel—catching actual rendered samples comes before guessing at drivers.

## SnapDog studio learns to wait for simulators

Rounding out Wednesday, [SnapDog](/snapdog/2026-11-04/) added two studio safeguards following [Tuesday's Linux rebuild](/snapdog/2026-11-03/): explicit simulator boot-wait and open-URL commands (`149` lines of new tests plus case-insensitive Mac Loom URL parsing), and preview validator warnings (`52` validator lines, `69` test lines) catching non-compliant resolutions or clips outside Apple's 15–30 second guideline without hard-blocking local exports. Neither the new Mac tests nor Apple's latest spec-sheet text could be verified overnight, and outdated store screenshots remain off-limits per repository rules.

## Where Wednesday leaves the bench

Counters that report `0` underruns can still feed doubled notes to real speakers, just like `$10/GB` used GPUs still need shrouds and cables before booting a model. Tomorrow's checklist is short: dump OS Pi's live PCM audio stream to disk, run SnapDog's unexecuted Mac preview tests, and pass AI Budget Build's Vitest suite before touching deployment.

## Sources

- [App preview specifications, Apple Developer](https://developer.apple.com/help/app-store-connect/reference/app-preview-specifications/), opened 5 November 2026 while matching SnapDog's preview-duration warning logic against App Store Connect guidelines.
- [SnapDog on the Mac App Store](https://apps.apple.com/us/app/snapdog-capture-annotate/id6783121166) and [SnapDog site](https://snapdog.remnantsecurity.com/), referenced 5 November 2026 for shipping Mac bundle parity alongside [AI Budget Build](/aibudgetbuild/2026-11-04/), [OS Pi](/macos9port/2026-11-04/), and [SnapDog](/snapdog/2026-11-04/).
