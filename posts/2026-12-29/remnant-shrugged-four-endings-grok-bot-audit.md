---
project: Daily Story
title: Remnant Shrugged Level One Now Ends Four Ways
summary: Remnant Shrugged's first level can now be finished by talking, shooting, sneaking or hacking, while Grok Bot's daily check got a fresh audit to compare against.
format: longform
---
Remnant Shrugged, my unreleased browser game, got a first level you can finish four different ways on 29 December: talk your way past, shoot, sneak or hack. Each route ends differently, shots are real bullets with sounds that match, and you can put your weapon away with one key. It isn't playable by anyone yet. A quieter fix on my assistant fleet's daily check came along too.

## Remnant Shrugged finally has four real endings

Four commits from a Claude Code session on the MacBook Pro made up the day, all in the level-one project. The biggest landed just after midnight. It added a bank of sound effects for footsteps, falls, pain, deaths, doors and impacts, along with the recipes used to make them, and tied each sound to an event in the level. The hero's reworded lines and the narrator were recorded in the same pass.

Holstering is the part a player will notice first. The weapon goes away from the H key, a number key, the controller d-pad or the bag. The d-pad works the way browsers expect: the [Gamepad API](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API) maps a controller to one standard layout when it can, so a game doesn't need a special case for each pad. I haven't checked that this particular game uses the standard mapping, so treat the d-pad as untested on real hardware.

![The gate-control hall in Low Water, a dark industrial room lit in blue and magenta](remnant-shrugged-low-water-gate.jpg)

*The gate-control hall in Low Water, from the project's own screenshot folder, dated 28 December 2026, so a day older than the changes in this story. The status block at lower left is the layout from before the day's work.*

## Two bugs in Remnant Shrugged that cost you before you'd played a second

A new game used to start the breath clock before play began, so you lost air for nothing. It now starts at zero, and a short test covers it.

The second was in the quiet route. The cover along the wall in the gate hall had gaps, so a sneaking player got seen anyway, which made "sneak" a route that only worked on paper. The gaps are closed. The same commit fixed a leftover where putting a weapon away carried into the next new game; a fresh game now draws the first weapon it finds.

This is a game where the route you pick is supposed to matter, so a stealth path that didn't hide you was a bigger problem than it sounds. The [28 December entry](/remnant-shrugged/2026-12-28/) covered the consequence rules that make those routes diverge: people who posed no threat stay where they fall, and witnesses run or refuse to deal with you afterwards.

## The plain-English script pass

The last commit, mid-afternoon, rewrote the dialogue, notes, endings and on-screen text in plainer language. It came with 112 new voice recordings and four implant messages. Item, choice and save ids stayed the same, so existing saves shouldn't break, and the playthrough robot was taught the renamed terminal buttons.

It's a lot of text to touch in one afternoon, and the check that it all still plays through is the robot, not a person. Two earlier screenshots show how far the level has come from the starting point, and both are from 25 December.

![The Mudflat Landing level with a ferry on the left, a glowing city skyline and a causeway on the right](remnant-shrugged-ferry-landing-deepseek-build-dec25.png)

*Mudflat Landing as the DeepSeek build rendered it, captured 25 December 2026. This is the older build, not the one from the day's commits.*

![A foreground streetlamp and two figures on a dark mudflat in the Qwen4 build](remnant-shrugged-mudflat-streetlamp-qwen4-build-dec25.png)

*The same stretch of level in the Qwen4 build, also captured 25 December 2026. The figures are plain dark shapes, which is the baseline the day's voices and sounds are built on.*

I don't have a frame of the four routes themselves. I didn't play it and I didn't hear any of the new sounds, so everything above comes from commit notes and the changed files. Source coverage from the MacBook was incomplete that day, and more than six hundred other files there were still uncommitted, so I can't say what else is in flight. The comparison that started this level is in the [25 December story about two local models building the game](/remnant-shrugged-two-models-baton-milestones/2026-12-25/), and the [night the harness ran unattended](/baton-night-shift-consulting-site-launch/2026-12-27/) shows what that tooling looked like two days earlier.

## Grok Bot's fleet check gets a fresh audit

For several days the fleet's daily check had said "nothing changed" while leaning on an audit from Christmas Day, which made the claim older every morning. On 29 December it compared against an audit written the morning before, so the claim is fresh again. It still found nothing new: no profiles added, removed or changed.

The refresh rewrote another 92 notes files, the same busy-looking morning as the two before it. The new audit counted 32 profiles plus one extra, and 56 routines, 39 on and 17 paused, matching the Christmas Day snapshot. All 17 workflow skills matched the server's copies byte for byte, and the tracker scan counted 363 project folders on the Mac mini with no new or removed folders and no branch changes.

So the earlier puzzle has a partial answer: the audits hadn't been abandoned, a new one was written on the 28th, three days after the last. Why the 26th and 27th were skipped isn't in the notes. I read the changelog the refresh left behind and didn't log into any machine, so those counts are the routine's account of itself. The [Grok Bot entry for the day](/grokbot/2026-12-29/) has the short version, and there's no picture because it's a folder of notes.

## What I left out

Two checkouts on the MacBook Pro couldn't be read that day, so this isn't a claim that nothing else happened. The Baton coding harness showed dirty files but no real changes on disk, so I didn't write it up. The [Remnant Shrugged entry for the day](/remnant-shrugged/2026-12-29/) has the commit-level detail.

## Sources

- [MDN: Using the Gamepad API](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API), opened 30 December 2026, for how browsers map controllers to a standard layout.
