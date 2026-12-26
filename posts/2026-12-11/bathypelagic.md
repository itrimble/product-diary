---
project: Bathypelagic
title: Bathypelagic Passed Every Check With a Speck for a Hero
summary: Local AI builders wrote a deep-sea game overnight. By 12:49 every check passed, and the creature you play had shrunk to a speck.
format: longform
category: games
tags: strix-halo, local-ai, agent-workflows
lifecycle: development
stats: Checks at the end = 36 of 36 | Locked before the game = 8 | Unit tests = 201 | Tool calls overnight = 5,350
---
Bathypelagic is a deep-sea survival game that a local AI model wrote overnight on two small computers in my house. By 12:49 in the morning it passed every check it had been given. Then Claude, which was supervising, opened the picture, and the creature you're supposed to be had shrunk to a speck.

You can't play it. It isn't available anywhere, and when the overnight run ended on 11 December the animals were boxes and no person had had hands on the controls. I like the idea, though. You're a small predator between 1,000 and 4,000 metres down, finding food by light, water movement, electricity and smell. Everything costs energy, including your own lamp. Eat eight meals and you've made the dive, with anglerfish and siphonophores hunting you while you try.

## A spec, eight locked checks and two builders

I asked for the game to be built all night on my two Strix Halo boxes, a pair of BOSGAME M5s with 128 GB each. Claude set the run up and watched from outside. It turned my spec into a brief, wrote eight acceptance checks before there was a game to check, and locked them.

The building went to [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B), running as [Halogen's 4-bit build](https://huggingface.co/peonist-ai/halogen-qwen4-35b-a3b-ht4) and driven by [OpenCode](https://github.com/anomalyco/opencode). I'd already watched this model write most of [my toy soldier game](/armymen/2026-12-06/) in an afternoon. This was C++, 3D and a whole night. Two builders worked at once in separate copies of the code. One owned the window, controls, display and sound. The other owned the simulation. They worked in rounds of up to 45 minutes and started each one with an empty memory, so notes and git history were all they knew.

It didn't start from nothing. The same model had written a first simulation core in a test earlier that evening, good for 14 of 14 behaviour checks, although nothing could starve yet. Its thinking was also set to low, after that evening's trials had it deliberating for ten minutes before saving a file.

The builders had no way to publish anything: no GitHub login, no stored passwords, and git over SSH pointed at a command that only fails. They did have web search, and used it six times.

## First window at 11:25, a clean sweep at 12:49

The first round started at 10:55 p.m. on 10 December. A window was committed at 11:25, showing a blue cube on a flat brown floor. It had also skipped two libraries I'd asked for by name. The window builder said GLAD, which loads the graphics functions, couldn't be used from CMake, so it wrote its own loader.

That wasn't true. [GLAD ships its own CMake file](https://raw.githubusercontent.com/Dav1dde/glad/v2.0.8/cmake/CMakeLists.txt). Claude proved it on the box, pasted the working lines into the builder's next instructions, and added one more request: make the other creatures visible, because the first picture showed only the player. Remember that one.

The checker's log for the next hour isn't a straight line. It read 4 of 9 at 11:32 and 6 of 9 two minutes later, then fell back to 4 at 12:20, when a round ran out of time halfway through replacing the renderer. At 12:49 it read 9 of 9, less than two hours after the start. (Nine, because the builders had already added a check of their own to the eight.)

## The camera that lost the hero

Claude ran all nine again with a fresh copy of the checker, got the same answer, and then opened the screenshot.

![A whale skeleton on a dark seafloor with a health readout and no visible player creature](bathypelagic-all-checks-pass-no-player-0050.png)

*Nine of nine checks green. Seed 42, tick 600, drawn in software by the game's own screenshot mode at about 12:50 a.m. Central on 11 December 2026. The whale skeleton is easy to find. The creature you play isn't.*

There's a whale fall, a green sense marker, a health bar that's bright red at full health (a separate bug, fixed later) and no hero. We'd asked to see the other animals. The builder's answer was a new camera standing 55 metres back, which, by the builder's own later note, shrank a 1.2 metre creature to a four pixel speck.

Claude added this to the next set of instructions:

> Someone looked at the screenshot of 00:50: the whale fall, snow and HUD show, but the player's own creature cannot be seen anywhere, and no other animal can be recognised. Fix both first and add a test that fails while the player is not drawn.

By 1:33 the builder had pulled the camera in over the shoulder, set a minimum size for drawing creatures, and written a check that counts the player's blue pixels. Run against the saved frames on 11 December, that check found 10 of them in the 12:50 picture and 1,083 in the 3:14 one. It wants at least 150.

## Three more pictures of the same dive

These three and the 12:50 picture above come from the same seed and the same 600 ticks, with nobody touching the controls. Only the code changed.

<div class="evolution-strip">
  <figure class="evo-card">
    <span class="evo-date">11:32 pm</span>
    <img src="bathypelagic-first-window-2332.png" alt="A large blue cube on a flat brown floor under a black sky">
    <figcaption>First window, 10 December 2026. A cube, a floor and three readouts.</figcaption>
  </figure>
  <figure class="evo-card">
    <span class="evo-date">3:14 am</span>
    <img src="bathypelagic-player-visible-0314.png" alt="A small blue player creature facing the whale skeleton in dark water">
    <figcaption>The player is back, 11 December 2026, with a senses list at right.</figcaption>
  </figure>
  <figure class="evo-card">
    <span class="evo-date">8:00 am</span>
    <img src="bathypelagic-end-of-run-whale-fall.png" alt="The player facing a whale carcass with drifting snow and a textured seafloor">
    <figcaption>End of the run, 11 December 2026. Snow, grain, a carcass and a depth gauge.</figcaption>
  </figure>
</div>

By morning there was drifting marine snow, a seafloor with some grain to it, meat under the whale's ribs and a depth gauge. By 8 a.m. it looked like somewhere, even if that somewhere was built out of blocks.

The simulation went further than the pictures did. One of its last additions was blood in the water: take a bite from an anglerfish and you leave a trail it can smell until you heal. You can't see that trail yet.

## 36 out of 36, and who wrote the 36

The run stopped at 8 a.m. after 57 rounds and 5,350 tool calls, with the outside checker reading 36 of 36. Claude then merged the simulation builder's last finished work and ran everything again. It was still 36 of 36, with all 201 unit tests passing.

![Bar chart showing eight locked checks all night while builder-written checks grew from 1 to 28](bathypelagic-checks-who-wrote-them.svg)

*Passing checks split by who wrote them, drawn from the checker's own log of 11 December 2026. The blue bar never moves.*

Only eight of those checks were locked before the game existed. The builders wrote the other 28, and the unit tests too. That isn't worthless. Several of them count pixels in a screenshot and also demand that a second, "clean" screenshot fails. But a review round, the same model with no memory of having written any of it, found that six of the seven clean pictures were byte for byte the same image, so they proved little about the scenes they were meant to guard. The window builder fixed that before the run ended.

After 12:49 the checker went red once, at 6:19, on one check of 33. The builder traced it to both builders opening a virtual screen with [`xvfb-run`](https://manpages.debian.org/bookworm/xvfb/xvfb-run.1.en.html) at the same moment and landing on the same display number. It says it reproduced that in 44 of 60 tries, then added a retry.

So what did two unattended builders get up to all night? A scan of their logs found no pushes, no `sudo`, no SSH, no package installs and no file edits outside the build and temporary folders. A merge guard did catch one overstep. At 3:13 the simulation builder had written a reply into a file the window builder owned, and its work stayed out until it put the file back.

## Boxes, placeholder music and nobody's hands on it

![A dark red box with a glowing yellow lamp on a stalk, floating among specks](bathypelagic-anglerfish-box-with-lure.png)

*That was the anglerfish at the end of the overnight run. The yellow bit is the lure. Seed 42, the game's species view, committed at 5:27 a.m. on 11 December 2026. Later rounds on 11 December replaced the box with a rounded body, a tail and a bigger lure.*

It's a lot for one night: about 8,900 lines of C++ in the game and 7,800 more in tests. It's also a long way from something I'd hand you. When the night ended, the creatures were boxes with a lure or a fin bolted on. Later rounds on 11 December replaced them with curved bodies. The four music tracks are labelled placeholders, since the graphics chips that might have generated real ones were busy writing the code. Nobody has heard any sound at all, because that box has no audio device.

Every picture here was drawn in software on Linux. I don't know how it runs on a real graphics chip or on a Mac, and no controller has been plugged in. It wasn't hands-off either. Claude stepped in over the missing libraries, again over the invisible hero, and restarted the drivers early on so leftover processes wouldn't pile up.

## What the art rounds changed

Later on 11 December the builders went back to work on the art, with the same local model scoring the pictures. Over about 17 rounds the average went from 2.0 to 4.4 out of 10, short of the 6 I wanted. The checks were good at pushing the builders toward correct behaviour, and they had nothing to say about whether a box looks like a fish. There's still a job for me. I need to get it onto a machine with a real graphics chip and speakers, play one dive from start to finish, and find out whether it's any fun, which none of the 36 checks asks.

## Sources

Model and tools, pages opened on 11 December 2026:

- [Qwen4-35B-A3B model card](https://huggingface.co/Qwen/Qwen4-35B-A3B), for what the model is. It says nothing about this game.
- [Halogen's 4-bit Qwen4-35B-A3B weights](https://huggingface.co/peonist-ai/halogen-qwen4-35b-a3b-ht4), the compressed build I run.
- [OpenCode on GitHub](https://github.com/anomalyco/opencode), the coding agent both builders ran in.

The two technical points:

- [GLAD](https://github.com/Dav1dde/glad) and [its CMake file at version 2.0.8](https://raw.githubusercontent.com/Dav1dde/glad/v2.0.8/cmake/CMakeLists.txt).
- [The `xvfb-run` manual page](https://manpages.debian.org/bookworm/xvfb/xvfb-run.1.en.html), which describes the automatic display numbering. The collision is the builder's own diagnosis, and Debian's page may not match the copy on my box.

Everything else comes from the project's own files: the brief, git history, the checker's log, the builders' notes and reviews, and Claude's record of the session. The code isn't public.
