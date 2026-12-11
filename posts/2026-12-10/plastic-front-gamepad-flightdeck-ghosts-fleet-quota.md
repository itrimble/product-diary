---
project: Daily Story
title: Plastic Front Gets a Gamepad, Flightdeck Loses Ghosts
summary: Plastic Front, my toy soldier game, became playable by keyboard and gamepad, while Flightdeck and Fleet Orchestrator learned to recover on their own.
format: longform
---
Plastic Front, my toy soldier tower defense game, can now be played without a mouse, and that was the main thing I finished on Thursday. Two of my own tools got sturdier as well. Flightdeck stopped showing phantom coding sessions, and Fleet Orchestrator learned to wait out an assistant's usage limit instead of dying. None of it is available to anyone but me yet.

Looking back over the day, one thing connects the three: each was a place where something failed quietly and I only found out later. A menu you couldn't reach, a session that wasn't real, a run that ended because an account ran dry.

## Plastic Front: every menu now answers a keyboard or gamepad

The game is still in development, so nobody else can play it. What changed is that every menu and the whole board respond to a keyboard or a gamepad. There's a new settings screen with volume, fullscreen and a list of the controls. Shots leave tracers, explosions fill out, and kills pop a small bounty number.

The first screenshot below is an older capture, and I want to be plain about that. The frames I could find in the project folder were taken on 6 December, before the controls work. They show the sniper's range rings and the tower panel as they looked then, which is still useful because rings on upgrade are part of Thursday's polish. They aren't evidence of Thursday's menus.

![The isometric backyard level with a sniper selected and two green range rings drawn over the grass](plastic-front-sniper-range-rings-capture-dec-6.png)

*A Plastic Front frame captured on 6 December 2026, not Thursday: a selected sniper with its range rings, the tower panel on the right and the seven unit cards along the bottom.*

The one visible bug came from the new settings screen. The controls list was drawn at 14 pixels, and the gamepad lines ran under the Resume button. The panel is now 1560 by 860 with mouse, keyboard and gamepad columns at 22 pixels. A test now checks that no column, line or button overlaps another. A second test walks the pause overlay by keyboard: Right moves to Settings, Enter opens it, Escape closes it.

Two smaller fixes are easy to underrate. The mute switch used to reset with every new game, so a silenced game got loud again after one round. It now carries over for the whole run. The level cards on the menu also show a small picture of the ground and the wave count, read straight from the level data.

![Five tan toy soldiers walking down a dirt path with a message reading Something got through](plastic-front-backyard-wave-leak-capture-dec-6.png)

*Another 6 December 2026 frame: wave 2 of 15 in the backyard level, a column of tan soldiers heading for the exit and a "Something got through!" warning. Lives had dropped to 11.*

I haven't played a full game on the new controls myself, and I haven't looked at the settings screen on a monitor. What I have is the scripted gate. It reported 1,096 simulation checks with no failures, 84 bot-client checks and 44 checks on the exported pack, and the Linux build played a full game on its own.

That gate took most of the evening. A passing run used to leave 29 tracked log files modified, so the gate now fails if a run changes the tree. Two runs on one machine shared fixed network ports and could read each other's game, so each run picks its own free ports. A leaked screen that Godot reported at exit while the test still passed now fails the gate too. Details are in the [Plastic Front entry for the day](/armymen/2026-12-10/), and the [props rebuild](/armymen/2026-12-09/) from the day before covers the scenery work. The earlier [Plastic Front story](/plastic-front-toy-soldier-game-butcher-bay-voice/2026-12-06/) explains how the game got this far.

![A baked cookie prop with crooked cracks across its crust, seen at an angle](plastic-front-cracked-cookie-prop.png)

*The cookie scenery prop for the desk level, re-rendered on 10 December 2026. The cracks are meant to read as crust instead of matchsticks. It's the only brand-new image from Thursday.*

## Flightdeck: ghost sessions came from iTerm2

Flightdeck is the tool I use to watch every coding assistant session on every computer. It was overcounting. Some iTerm2 sessions have no terminal device to match on, so the service counted them once through the app and once as a bare process, and the second copy was a ghost with no screen. The terminal for those sessions now comes from their process.

A separate bug explains why every session sometimes lost its picture. If the probe was running a Python that Homebrew had since replaced, or it had connected before iTerm2 restarted, it could never reconnect. After two minutes of silence the service now starts a fresh probe. I read about the scripting side in [iTerm2's own Python API documentation](https://iterm2.com/documentation-scripting-fundamentals.html), but I'm describing the fix from the commits and handover notes, not from reproducing the bug.

The picture viewer's first-click bug was a property read before it had caught up with the index, so the first click opened nothing and closing left the window black. The tidy-up I'd have skipped was moving status order, marks and colours out of five places and into one file. The three apps that reflow wide lines also share one test case file now, and it caught a flaw all three had: a continued line starting with a stray space. See the [Flightdeck entry](/flightdeck/2026-12-10/) for the rest, and [the phone page](/flightdeck/2026-12-09/) from Wednesday.

## Fleet Orchestrator: a long job no longer ends at the quota wall

Fleet Orchestrator hands one coding job to a crowd of machines and assistants, then checks the result. It hadn't appeared in this diary before, so Thursday was its introduction. Seventeen commits landed between 4:31 pm and 7:11 pm.

The headline is quota recovery. If every assistant is on cooldown, the run saves its phase and retry time and exits with status 75. A flag keeps it waiting, and a resume command continues from the checkpoint after a top-up. A local model is the default backup and the cloud ones are opt-in. Finished worker output survives, so a limit should cost time rather than work.

Codex used to be the only operator. The list is now Codex, Claude, Grok, MiniMax, DeepSeek, OpenCode and Antigravity, and whichever leads is kept out of its own worker pool. At startup each run samples machine inventory and rejects any plan that leans on a tool nobody verified on the assigned worker. Runs can also be started from other harnesses through a shared MCP server.

I didn't run a live job. I read the README and the commit trail, so I can't say how the pause behaves when a real account hits its real limit. That's the first thing I want to test. The [full entry is here](/fleet-orchestrator/2026-12-10/).

## Grok Bot notes and what the day left out

The fleet notes recorded my MacBook Neo back on the private network on Wednesday and gone again by about 9:55 PM. The server box that runs my assistants rebooted around 1:45 AM, and its tools came back intact. See the [Grok Bot entry](/grokbot/2026-12-10/).

The survey itself was incomplete. Several MacBook checkouts couldn't be read, so this isn't a whole-fleet picture. Leads on a benchmark suite, Escape from Butcher Bay, Craft Anything and Bathypelagic stayed unwritten because I couldn't verify their drafts.

## Where this leaves tomorrow

The first job is playing Plastic Front start to finish with a gamepad, because passing 1,096 checks isn't the same as it feeling right in the hand. Second, I want to let Fleet Orchestrator hit a real quota wall on a small job and watch it resume. Flightdeck just needs a few days of me not noticing it. That's the best test it has.

## Sources

- [iTerm2 scripting fundamentals](https://iterm2.com/documentation-scripting-fundamentals.html), opened Thursday night for how the Python API connects to the app.
- [Godot input examples](https://docs.godotengine.org/en/stable/tutorials/inputs/input_examples.html), opened to confirm that keyboard and gamepad events arrive through the same input handling.
