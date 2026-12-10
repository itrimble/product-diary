---
project: Daily Story
title: Butcher Bay Runs on Linux and Halogen Passes Its Tests
summary: My Linux port of Escape from Butcher Bay reached four levels, my new AI engine passed three coding tests, and Flightdeck got a phone page. Caveats inside.
format: longform
stats: Butcher Bay levels reached on Linux = 4 | Halogen coding tasks passed = 3 of 3 | Godot task requests = 151 (old engine 85) | Flightdeck phone page = 1,540 added lines
---
Wednesday was a day of things that run but haven't been proven. My Linux version of Escape from Butcher Bay jumped into four levels on a lab computer, a faster engine for my home AI machines passed all three coding tests, and Flightdeck, my tool for watching coding sessions, gained a phone page. Each one works. None has had real use yet.

## Escape from Butcher Bay jumps four levels on Linux

The headline is the port. On Wednesday morning my Linux build of Escape from Butcher Bay booted on a Ryzen AI Max+ 395 box running [Omarchy](https://omarchy.org), sat through the opening, and then used the game's own level select to warp into a hangar, a room of cryo pods and an apartment. Four runs, about a minute each, 4 of the game's 39 levels. The full account is in [the Butcher Bay entry](/escape-from-butcher-bay/2026-12-09/), and the earlier Linux crash fix is in [that story from 4 December](/butcher-bay-linux-crash-ai-lab-two-boxes/2026-12-04/).

![A Butcher Bay tutorial bridge after the camera turned, with a Help prompt showing a B button icon](butcher-bay-dream-look-right-help-prompt-20261209.png)

*The tutorial level on the Linux box after a scripted stick push, captured 9 December 2026 at 9:43 am and cropped to the game's picture. The camera has turned away from where it started.*

I want to be precise about what that proves. Nobody played it. A script pushed the stick, and the pad log doesn't print stick values, so the only evidence the camera turned is a before frame and an after frame with different checksums. Looking at the two, I believe it. But it's a belief built on pictures, not on a log line.

![Grey cryo pods with glowing blue windows in the Cryo Pyramids level](butcher-bay-cryo-pyramids-pods-20261209.png)

*The Cryo Pyramids level on Linux, captured 9 December 2026 at 9:44 am and cropped. The pods and their blue windows drew cleanly.*

Then the flaws. The picture fills only the left two-thirds of the window, which is the first thing I'll fix. One hangar door shows a dark rectangle that last night's Mac sweep didn't have. Before I blame the Linux renderer, though, I have to remember that the Mac sweep loaded a widescreen plugin and this run didn't, so the two aren't a fair comparison yet. Frame rates right after each warp ranged from about 21 to 32 new frames a second, from one to three samples per level. Those are not benchmarks.

There's also a mismatch I can't resolve from the logs. The mod loader split I did the night before merged at 9:41 am, minutes before these runs, and every log opens with zero mods loaded. So the runs say nothing about the new loader, and the log doesn't name the binary, so I can't prove they used the merged code at all. Abbott's Apartment stalled on the Mac last night and kept drawing on Linux, which makes it the first level I'll rerun on the Mac.

## Halogen passes three coding tasks, with one asterisk

The other result I care about came from [the AI Benchmark Suite entry](/aibenchmarksuite/2026-12-09/). On Sunday evening I switched the engine that serves my everyday coding model on two small home AI computers, and I did it on a speed test alone. That broke a rule I'd set myself that afternoon. So Monday's job was to make the new engine, Halogen 0.22.2, sit the same three tasks the old one had aced: a browser arcade shooter, a small music player, and a Godot game in C++.

It passed all three, 10 out of 10 on the automatic checks each time. Those checks ask whether the files exist, whether it builds, whether it loads cleanly, and whether it ever calls out to the internet. Nobody has judged the games by hand.

| | Old engine | Halogen 0.22.2 |
|---|---|---|
| Median task time | 16.8 min | 16.3 min |
| Writing speed | 82.7 tokens/s | 87.4 tokens/s |
| Prompt reading | baseline | about 22% faster |
| Godot task requests | 85 | 151 |
| Godot task time | 16.8 min | 25.2 min |

Those are single runs per task on each engine, and two of the tasks shared one machine while a live coding session of mine landed on the other. I'd call the speed gaps hints. The Godot row is the one I keep staring at. Halogen wrote fastest on that task and still needed 151 requests against 85, which could be the engine or could be one wandering attempt. A second run would tell me, and I don't have one yet.

![A frame from the Godot game the new engine wrote, with a small ship, asteroids and a fuel bar](halogen-orbital-salvage-frame-7-dec.png)

*A frame from the orbital-salvage game Qwen4 wrote on Halogen, captured headless on 7 December 2026 while the run was scored. It builds and runs. Whether it's fun is unscored.*

The same evening I merged seven fixes to the lab queue that hands jobs to those machines. Monday exercised only two: the scoring step now runs in its own systemd unit and took 65 to 67 seconds from finished to scored, and two jobs shared one box without trouble. The cap of two jobs per box was sized on the old engine's numbers and I haven't remeasured it. Both boxes had moved to a newer build by Wednesday morning, so I'm pinning all of this to Monday.

## Flightdeck gets a phone page it can't yet prove

[Flightdeck](/flightdeck/2026-12-09/) started as a way to watch every coding assistant session on every machine I own. On Wednesday afternoon it gained a web page for my phone, so I can read a session, type a reply or clear a half-written message from the couch. It landed as one commit at 4:02 pm: 14 files and about 1,540 added lines, including a terminal drawn with WebGL, a small web service and two new test files.

The design choice I'm happiest with is how little it can do. The service listens only on the machine itself and gets shared to my private network with [Tailscale Serve](https://tailscale.com/kb/1242/tailscale-serve), which the docs describe as sharing a local service within your tailnet, as opposed to Funnel, which exposes it publicly. It checks both my Tailscale login and the page's own origin. It can watch, send messages, type, run slash commands and clear the input box. It can't read files or start programs. By 5:28 pm a handover note had it running on the always-on Mac mini.

I've loaded the page on a phone. I haven't run a real working session through it, so whether the typing feels right on glass is unknown. The morning went to the Mac menu bar build from the day before, and two causes turned up: a build list that skipped files, and macOS's limit on how long a socket path can be. The tests now use shorter paths. When I tried the menu bar item on the MacBook it crashed on a mismatched glib, so I still can't say it runs there.

## Build Fleet gets a dashboard I've only read about

[Build Fleet](/build-orchestration/2026-12-09/) spreads my compiling and test jobs across the computers in the house, and Wednesday was a big day for it on paper. A fleet commit at 11:04 am touched 24 files with about 450 added lines, adding the two lab computers as Linux workers and fixing paths where a job could get stuck. At 11:38 I corrected the record for the MacBook Neo, which is back online running Omarchy, and by 12:25 a count that had stopped including it was fixed. The Mac menu bar was then redesigned around a dashboard of the whole fleet, 586 added lines across five files, with dashboard artwork, readable queue titles and a fetch timeout following by 12:51.

This is the weakest-evidenced item of the day, and I'd rather say so than dress it up. I've read the commits. I haven't watched the dashboard run on a Mac, so I don't know how it behaves when one machine on the list is flaky, which is exactly when a dashboard earns its keep.

## Plastic Front gets rebuilt props and a render lock

[Plastic Front](/armymen/2026-12-09/), my toy soldier tower defense game (the [earlier story](/plastic-front-toy-soldier-game-butcher-bay-voice/2026-12-06/) covers how a local AI started building it), got a visual pass. The desk lamp, a cookie, a salt shaker, two bottle caps and three mossy rocks were remade, and the sandbag wall was rebuilt as overlapping pillow bags. The game isn't available yet, and I haven't played a full round.

![A rendered gold desk lamp with a gooseneck arm, tipped shade and glowing bulb](plastic-front-desk-lamp-render.png)

*The rebuilt desk lamp as rendered for the game, from the project's committed art and checked on 9 December 2026. The glow pool the game draws under units isn't in this render.*

I made one correction to myself here. My notes called the sandbag wall three courses high, but when I opened the committed render it showed two rows. I'd trust the picture over my notes, and I'll count again in the game itself before I repeat the word three.

The less visible change mattered more. Blender renders now pass through a two-slot lock with 16 threads each, so a run on the lab machine can't collide with another. The build moved to Sculta 0.4.6 and every model whose mesh changed was re-rendered on both rigs. I've only exercised the lock in scripts, not under a real collision.

## Where this leaves tomorrow

Looking over the day, almost everything I wrote down is a claim about a tool rather than a result from using it. The Linux port warps to levels, but no one has played it. Halogen passes, but on one run per task. The phone page is live, but I haven't worked through it, and the fleet dashboard is something I've read about. That isn't a complaint. It's how this kind of work goes, where plumbing lands days before anyone leans on it.

Tomorrow's list is short and mostly about closing those gaps. I'll centre the Butcher Bay picture in its window, compare that hangar door with the original game, and rerun the four levels with mods loaded so the mod loader gets a real test. I'll rerun the Godot task on Halogen to see whether 151 requests was the engine or a bad afternoon. And I'll use the Flightdeck phone page for a full working session, with the Fleet dashboard open next to it.

## Sources

- [Tailscale Serve documentation](https://tailscale.com/kb/1242/tailscale-serve), read 10 December 2026 for how Serve shares a local service within a tailnet and how Funnel differs.
- [Omarchy](https://omarchy.org), read 10 December 2026 for what the Linux distribution on the lab machines and the MacBook Neo is.
- Project entries for the day: [Escape from Butcher Bay](/escape-from-butcher-bay/2026-12-09/), [AI Benchmark Suite](/aibenchmarksuite/2026-12-09/), [Flightdeck](/flightdeck/2026-12-09/), [Build Fleet](/build-orchestration/2026-12-09/) and [Plastic Front](/armymen/2026-12-09/).
