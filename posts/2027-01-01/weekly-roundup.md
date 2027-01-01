---
project: Weekly roundup
title: "Week of December 26: Remnant Shrugged Remembers Your Choices"
summary: Remnant Shrugged grew from an overnight experiment into a game that remembers what you did, while StatBar separated free disk space from estimates.
stats: Qwen4 pieces saved by 27 Dec noon = 28 | First-level routes = 4 | Later prototype chapters = 4 | Paid App Store units Dec 21-26 = 0
format: longform
---
When I played my browser game Remnant Shrugged on Sunday, my bullets went straight through people's legs. By New Year's Eve, the same game had spoken conversations, four ways through its first level and later chapters that remember who you hurt. It still isn't available to play, and it doesn't have a release date.

This roundup covers Saturday 26 December 2026 through Friday 1 January 2027. The diary published entries for every day from 26 to 31 December; there was no daily entry for 1 January when this was written. On Christmas Day, Qwen4 35B and DeepSeek V4.1 Flash [each built a version of its first level](/remnant-shrugged/2026-12-25/). That day falls before this roundup, and the draft roundup for the previous week left it out too.

## StatBar and the space that's free now

Saturday was mostly quiet, and the day's change was to StatBar, my Mac menu bar monitor. [On 26 December, StatBar began separating the disk space that's free right now from the larger estimate macOS gives](/statbar/2026-12-26/). That larger estimate includes files the system could delete under pressure. The new readout labels the first number "free now" and shows the estimate beside it. The same change stops StatBar's cleanup tool from clearing a download cache while the program that owns it is running.

That change is still on a side branch. When the day's entry was written, the tests hadn't been rerun and the new readout hadn't been checked on a nearly full disk.

![StatBar's older disk monitor listing mounted volumes with used, available, capacity and percent-used columns](weekly-roundup-statbar-disk-monitor.png)

*StatBar's Disk monitor in an older verification render committed on 15 September 2026. The Available column shows a single figure for each volume, before the new "free now" split.*

## Baton's overnight run on Remnant Shrugged

Baton, my app for getting AI models to write code, ran through Saturday night by itself for the first time. Qwen4 and DeepSeek each worked on their own copy of the game, on computers at home, with Gemini in the cloud planning and reviewing every save. [By late morning on Sunday](/baton-night-shift-consulting-site-launch/2026-12-27/), Qwen4 had saved 28 pieces of work. It finished its assigned list and then picked up extra improvements, such as pushing the skyline back across the harbour and stopping a stray click from firing the gun.

![Two game frames of a causeway checkpoint, with a flat skyline on the left and a deeper harbour with a crane on the right](weekly-roundup-remnant-shrugged-causeway.png)

*The same causeway checkpoint in Qwen4's copy of Remnant Shrugged, saved on 26 December 2026 (left) and 27 December 2026 (right). The skyline moved farther across the harbour.*

DeepSeek started later and saved one piece. Then its conversation filled up and was condensed into a summary, after which DeepSeek went back to read the same engine file again. It kept doing that for nearly four hours while Baton's screen still said it was coding. Claude, which was watching the runs, got DeepSeek moving again by saving what it had worked out to a notes file and changing the game's instructions. Baton itself still had no way to notice a model that was busy without changing any files.

Playing the game turned up the bullets passing through legs, and a conversation whose bottom was cut off in a smaller window. Claude fixed both in a separate copy afterwards.

![Baton task list showing finished milestones and a line saying it keeps going until 17:00](weekly-roundup-baton-keeps-going.png)

*Baton's task list at 12:22pm on 27 December 2026, partway through extra improvement 20 during the overnight run.*

## Remnant Shrugged gets voices and consequences

From Monday, Claude Code took the game further. On [28 December](/remnant-shrugged/2026-12-28/) it added spoken conversations, and the boxy crates and guns gave way to modelled props and weapons. One character, Varga, had been written as a man but given a woman's voice, so his lines, arms and portrait were redone. The people you meet also began to remember what you do: witnesses run, hide or refuse to deal with you, and the ending names anyone who died.

The props came from [Poly Haven](https://polyhaven.com/license), whose assets are free to use under CC0. An automated player could walk from the pier to an ending, but nobody had listened to the voices that night.

![A dark gate-control hall with a shrine of glowing golden rings and electric arcs across the ceiling](weekly-roundup-remnant-shrugged-gate-hall-dec25.png)

*The gate-control hall in an early build, captured 25 December 2026, with golden rings above the shrine and blocky cover on the floor.*

![The later gate-control hall lit in blue and magenta, with a sign above the central shrine](weekly-roundup-remnant-shrugged-gate-hall-dec28.jpg)

*The same gate-control hall after the visual rework, captured 28 December 2026. The Saltgate Barrier sign is now above the shrine.*

On [29 December](/remnant-shrugged/2026-12-29/), Claude Code gave the first level four endings. You can talk your way through, shoot, sneak or hack, and each route ends differently. Sneaking hadn't actually worked at first, because the cover along the wall in the gate hall had gaps and a sneaking player got seen anyway. Those gaps were closed. Claude Code then rewrote the dialogue, notes and endings in plainer language.

## Remnant Shrugged carries choices into later chapters

Since [30 December](/remnant-shrugged/2026-12-30/), finishing the first level has led into four more prototype chapters. The game carries your choices and the people you hurt along with you, and a notebook records the run. The first save that day also collected earlier uncommitted work, so not everything in it was written that day.

Those chapters initially stood on their own. On [31 December](/remnant-shrugged/2026-12-31/), a set of changes tied them to one past event, Harrow Street. What you tell a woman in a lift comes back at the hearing and at the last desk, and a new notebook page gathers what you've learned without showing scenes you haven't reached. It also handles older saved notebooks, some of which recorded a lift movement without the conversation that now goes with it. That work was still uncommitted when the day's entry was written, and the new tests hadn't been reported as passing.

On the afternoon of 31 December, ten commits on a separate branch added about 20,000 lines to a new version of Remnant Shrugged built with the Godot game engine. That version carries over the five areas of the first level, all nine weapons and the characters' voices from the WebGL browser game, and it covers all five chapters. Work on both versions continued on 1 January: the Godot version gained stealth moves, including taking down enemies and dragging them, while the WebGL version got visual changes to its first two chapters.

The diary entries from Monday through Thursday were written from code changes and project notes, without a recorded play session or anyone listening to the new sound. Every daily overview this week also says that some checkouts couldn't be read, so other projects may have changed without appearing here.

## Meridian gets spoken voices

On 1 January, [Meridian](/craftanything/2026-12-13/), a turn-based strategy game, received development builds with spoken voices for the narrator, the council, rival leaders and units. These builds were installed on a Mac, an iPhone and an Apple TV, and existing saves were unchanged afterwards. The first attempt to install on Apple TV failed, and the second worked. When the installations were recorded, the iPhone and Apple TV versions hadn't been opened yet, so the voices hadn't been heard on either device.

## Benchmarks and sales from the week

The only game performance figures in this week's diary are from [30 December](/remnant-shrugged/2026-12-30/). In one uncapped run in headless Chrome at 1920 by 1080 on my MacBook Pro with M4 Max, Remnant Shrugged averaged 200 frames a second on the lowest preset and 49 on ultra. Ultra's worst frame took 73 milliseconds, which would show up as a stutter. Nobody tested it on weaker hardware.

![Bar chart of Remnant Shrugged average frame rates: 200 frames a second on the lowest preset and 49 on ultra](weekly-roundup-remnant-shrugged-frame-rates.svg)

*Average frame rates from the performance table recorded on 30 December 2026. Both bars come from one uncapped headless Chrome run at 1920 by 1080.*

The weekly AI Bench routine is listed as paused in every daily audit from 28 December through 1 January, following its failure on 20 December.

Ledger's Monday sales report, written on 28 December, covered a different and earlier window: 21 to 26 December. Apple's reports for those days showed $0.00 revenue, 0 paid units and 1 free unit, a CyberSim download on 22 December. Apple hadn't published the 27 December report yet. On 26 December, the one day that overlaps with this roundup, Apple returned no sales. Website visits and store-button clicks are unknown, because the analytics connection was unavailable for a third consecutive Monday.

The morning checks of my assistant fleet said nothing had changed over the weekend, but they were comparing against an audit from Christmas Day. Audits resumed later on 28 December and ran every day after that. Those audits counted 32 assistant profiles with no changes; the morning notes count 33 because they include one additional assistant that the audits leave out.

![Bar chart of enabled and paused scheduled routines from 28 December 2026 to 1 January 2027](weekly-roundup-fleet-routines.svg)

*Scheduled routines in the daily fleet audits from 28 December 2026 to 1 January 2027. One reminder disappeared on 29 December, and a different one was added on 30 December.*

Each of those five audits recorded no missed or failed enabled routines. Some of the daily diary entries reported the same changes a day later, because the morning notes were written before that day's audit.

## Product Diary changes how it describes my work

The diary itself got several corrections on 28 December. Two posts from 27 December had put an admission in my voice about the game's blocky characters, and I'd never said it; [that was removed](https://github.com/itrimble/product-diary/pull/240). The [writing rules](https://github.com/itrimble/product-diary/blob/main/STYLE-GUIDE.md) also changed to use fewer numbers, keeping the ones that change what the reader thinks. Other changes made sure a post only uses my comments about the project it's describing, and kept requests I send while a coding assistant is still working, without quoting those requests.

## This week's daily posts

- 26 December: [StatBar's disk readout](/statbar-free-disk-space-grok-bot-quiet-day/2026-12-26/), [StatBar entry](/statbar/2026-12-26/), [Grok Bot check](/grokbot/2026-12-26/)
- 27 December: [Baton's night shift](/baton-night-shift-consulting-site-launch/2026-12-27/), [Baton's overnight run](/baton-worked-all-night-one-ai-just-kept/2026-12-27/), [Grok Bot check](/grokbot/2026-12-27/)
- 28 December: [Remnant Shrugged gets voices](/remnant-shrugged-spoken-dialogue-consequences-props/2026-12-28/), [Remnant Shrugged entry](/remnant-shrugged/2026-12-28/), [Grok Bot check](/grokbot/2026-12-28/)
- 29 December: [Four endings for level one](/remnant-shrugged-four-endings-grok-bot-audit/2026-12-29/), [Remnant Shrugged entry](/remnant-shrugged/2026-12-29/), [Grok Bot check](/grokbot/2026-12-29/)
- 30 December: [Four more chapters and a notebook](/remnant-shrugged-four-chapters-notebook-grok-bot-check/2026-12-30/), [Remnant Shrugged entry](/remnant-shrugged/2026-12-30/), [Grok Bot check](/grokbot/2026-12-30/)
- 31 December: [The Harrow Street thread](/remnant-shrugged-harrow-street-grok-bot-reminder/2026-12-31/), [Remnant Shrugged entry](/remnant-shrugged/2026-12-31/), [Grok Bot check](/grokbot/2026-12-31/)

## Coming up

The latest list of open work doesn't give dates for what's next, and most of the items below are marked as unchanged for more than a week.

The Night Chorus work on Prism Shift is still listed on a separate branch, waiting on my decision to merge it or keep it there. Lightfence's design changes are also listed as waiting to come back into the main line. SnapDog Creator Studio, a tool for making App Store screenshots and videos, is still in development and hasn't shipped. For the Cybersecurity Career Jumpstart course, the next step is a beta-ready written package for the first module, and the course isn't for sale yet.

Two website changes, one for Lectern and one for the apps page, are still waiting for a decision to merge or close them. Adding security protections to the public websites is also still open. The AI Bench weekly run remains paused pending a decision on whether to resume it.

## Sources

- [Poly Haven license](https://polyhaven.com/license): the terms for the props added to Remnant Shrugged on 28 December 2026.
- [Product Diary style guide](https://github.com/itrimble/product-diary/blob/main/STYLE-GUIDE.md): the current writing rules, as changed on 28 December 2026.
- [Correction to the 27 December Baton posts](https://github.com/itrimble/product-diary/pull/240).
- [Keeping comments limited to the relevant project](https://github.com/itrimble/product-diary/pull/237).
- [Keeping only the numbers that change what the reader thinks](https://github.com/itrimble/product-diary/pull/239).
- [Keeping messages sent while a coding assistant is busy](https://github.com/itrimble/product-diary/pull/241).
- Earlier context: [StatBar and overpromised disk space](/statbar/2026-11-08/) and [the last published weekly roundup](/weekly-roundup/2026-12-04/).

Figures come from the daily entries linked above, the daily fleet audits for 28 December 2026 through 1 January 2027, the morning fleet notes, and Ledger's report of 28 December 2026. The Godot port and the 1 January Meridian update are described from those projects' unpublished commit histories and development notes. The screenshots were first published with this week's daily posts. No benchmark was rerun for this roundup.
