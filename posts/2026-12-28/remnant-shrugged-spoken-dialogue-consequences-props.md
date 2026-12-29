---
project: Daily Story
title: Remnant Shrugged Gets Voices, Consequences and Real Guns
summary: Remnant Shrugged's first level now speaks its conversations, remembers who you hurt and swaps block props for modelled ones, while Grok Bot reports a quiet day.
format: longform
---
Remnant Shrugged, my unreleased browser game, spent 28 December turning from a tech demo into something closer to a place. Its first level now speaks every conversation aloud, the characters remember what you do to them, and the plain boxes standing in for crates and guns have been replaced with shaped objects. It still isn't playable by anyone but me.

## Remnant Shrugged Starts Talking

Most of the day's work went into one level, the opening stretch of the game, and it came from a single Claude Code session on the MacBook Pro. The project's history shows twelve commits. Other notes from the day count the commits slightly differently, so treat twelve as the number the entry is built on, not a precise audit.

The morning was voice. Recorded lines now play before each reply, including every answer from Ines, the adjuster you play, and the mouths of the people you talk to move along with the audio. By the evening, one character named Varga had been re-cast. He was meant to be a man and had been given a woman's reading, so his lines, his arms and his portrait were all redone to match.

The voice work isn't finished. Twelve reworded lines and ten shouts have no recording yet, so they play silent until someone supplies one. I haven't heard any of this myself. The entry for the day is written from the commit notes, and the sound is only as good as those notes say it is.

Conversations also got a new layout, a portrait view with the speaker on the left and the words on the right. People who have a part to play now duck when you fire a shot instead of simply running away, which matters in a game where who survives is meant to change the story.

![The Tally shrine at the end of the gate-control hall in Low Water, a dark industrial room lit in blue and magenta](remnant-shrugged-low-water-gate.jpg)

*The gate-control hall in Low Water, a frame from the project's own screenshot folder dated 28 December 2026. Look at the block of status text at the lower left: it's the older layout, from before the day's slimmer ledger line.*

## Remnant Shrugged Remembers Who You Hurt

The second theme of the day was consequences. Under the new rules, someone who posed no threat stays where they fall. Witnesses run, hide or refuse to deal with you afterwards. The checkpoint turns hostile, and a second death suspends your licence. The ending now names the people who died.

That's a real change in what kind of game this is. Three days ago it was an experiment in whether two local models could each build something that looked like a level. The [25 December entry](/remnant-shrugged/2026-12-25/) covered that comparison under the Baton harness, and the screenshots from it are a useful reference for how far the look has already come.

![The Mudflat Landing level with a ferry on the left, a glowing city skyline and a causeway on the right](remnant-shrugged-ferry-landing-deepseek-build-dec25.png)

*The first level as DeepSeek's build rendered it, captured 25 December 2026. Compare the ledger-style status text at the bottom with the compact status block in today's gate-hall frame.*

![A foreground streetlamp and two figures on a dark mudflat in the Qwen4 build](remnant-shrugged-mudflat-streetlamp-qwen4-build-dec25.png)

*The same stretch of level in the Qwen4 build, also captured 25 December 2026. The characters are simple dark figures, which is the baseline the new voices and portraits are standing on.*

Both of those images are three days old, which is the point. They show the single-level starting position, not the day's work. I don't have a fresh frame of the dialogue portraits, the new arms or the props in use, because I didn't run the game on the machine that wrote this.

## Props, Arms and Rifles in Remnant Shrugged

The rest of the day was about how things look and feel in the hand. First-person arms now hold all nine tools, and eight implants each have their own move, woken one at a time as the story reveals them. Twelve props from [Poly Haven](https://polyhaven.com/license), a library whose assets are released under the CC0 licence, replaced plain crates. The pry bar and med kit were remodelled.

The rifles and the flare mortar were cut from side profiles, with sights that line up when you aim, and the survey rifle shows its telescope. The status block became a slimmer ledger line of icons and bars, and breath only drains in smoke or when your head is under water.

One commit also added a robot player that walks the level from the pier to an ending. The last full check it ran passed 30 of 30. That's a useful test, but a bot that reaches the ending proves the path works. It doesn't prove the dialogue sounds right or that the rifles look good, and nobody has checked those yet.

The full detail is in the [28 December entry for Remnant Shrugged](/remnant-shrugged/2026-12-28/). The game is in development, and there's no release date.

## Grok Bot's Fleet Check Still Rests on Christmas

The only project the Mac mini's own survey flagged was Grok Bot, and what it flagged was not new work. The daily refresh rewrote 92 notes files at around 5:55, which makes the folder look busy, but the changelog it left behind recorded no changes to the fleet.

As on the 27th, the "nothing changed" claim leans on measurements that are a few days old. The newest audit of the assistants' profiles and scheduled routines is still from 25 December. The refresh counted 33 profiles with none added or removed, and 56 routines, 39 on and 17 paused. Its sync check found all 17 workflow skills identical to the server copies. Six of twelve machines on the private network were online, the same as the day before.

I read the changelog and didn't log in to any machine to confirm its numbers. There's still no explanation for why the audits stopped after Christmas, and a broken schedule would look exactly like a deliberate pause. A new audit would settle it. The [Grok Bot entry](/grokbot/2026-12-28/) has the detail, and [the day before](/grokbot/2026-12-27/) said much the same.

## What the mini's Survey Missed

The survey of the Mac mini flagged one project on its own, and two checkouts couldn't be read at all. The source receipt for the day, which covers the MacBook, shows heavy activity in Remnant Shrugged, which is why it got a write-up when the survey alone wouldn't have triggered one. The AI Benchmark Suite had a dozen modified files and no commits, so it's left out as unfinished work. Product Diary's own commits are excluded.

That means this isn't a claim that the rest of the fleet was quiet. Several MacBook checkouts weren't readable, so the honest summary is: one game moved a long way, one bot's notes were refreshed, and some of the rest wasn't checked.

## Sources

- [Poly Haven license page](https://polyhaven.com/license), opened on 29 December 2026 for the CC0 terms covering the library the props came from.
- [Remnant Shrugged: 28 December entry](/remnant-shrugged/2026-12-28/), [25 December entry](/remnant-shrugged/2026-12-25/), [Grok Bot: 28 December entry](/grokbot/2026-12-28/) and [27 December entry](/grokbot/2026-12-27/), the diary records this story is built from.
