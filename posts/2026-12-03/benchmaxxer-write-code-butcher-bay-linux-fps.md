---
project: Daily Story
title: BenchmaXXer Writes Code, Butcher Bay Hits 50 FPS on Linux
summary: BenchmaXXer gained a Write Code page, Butcher Bay on Linux jumped from 2 to about 50 frames a second, and Comfy Golf's pond got cheaper to draw.
format: longform
stats: BenchmaXXer commits = 15 | Models in picker = 23 | Butcher Bay first level = ~2 to ~50 fps | Pond triangles = 2,114,966 to 899,998
---
Most of what I shipped on 3 December was about making things I already had stop being annoying to use. BenchmaXXer, my AI lab dashboard, now has a page where I ask a model for code and watch the result appear beside the editor. My Linux build of Escape from Butcher Bay went from a slideshow to something close to playable. Comfy Golf's reflected pond got much cheaper to draw.

None of it is finished. Two of the three headline claims come with a "but" attached, and I'll put the buts right next to the numbers.

## BenchmaXXer turns into a place I work

The dashboard used to be somewhere I looked at benchmark results. Fifteen commits later it's somewhere I type. The side layout became a top bar with six tabs, and one of them, Code, opens the new Write Code page. The full story is in the [BenchmaXXer entry](/aibenchmarksuite/2026-12-03/).

![The BenchmaXXer top bar showing the Lab, AI Models, Code, Tests, Rankings and Showcase tabs](aibenchmarksuite-benchmaxxer-top-bar-tabs.png)

*The BenchmaXXer top bar, captured on 3 December 2026: Lab, AI Models, Code, Tests, Rankings and Showcase, with a "Checking hosts" status line beside the tabs.*

The page starts from an empty file. I used to seed it with an old speed-test script, which was fine for a demo and silly for real use. Now the agent creates the first file itself, and the preview pane renders HTML, SVG, Markdown, CSS and JSON inside a sandbox so a page I generate can't reach the dashboard around it.

The model list was the bit I cared about most. It used to show the two models running at that moment. It now lists all 23 in the catalog, running ones first, and if I pick one that isn't loaded the lab starts it on first use. In one live check, a local model called Halogen answered a small HTML request in 3.1 seconds and created the file with its preview. A separate local reply took 2.3 seconds. Claude, Grok, DeepSeek and MiniMax are in the list too, but only the local path streams word by word.

MiniMax caused the one embarrassing bug. When it spent its whole token budget thinking and returned no text, the page cheerfully said "Done". It says error now, and a reply that gets cut off saves what it had with a truncation warning.

The phone support is the part I'm least entitled to brag about. Terminals get a key bar with Escape, Tab, Control-C and arrows above the iOS keyboard, and touch targets are at least 40 pixels. I tested at 390 by 844 with touch emulation, which is an emulated phone and not my actual one. The 251 live self-tests passed.

## Escape from Butcher Bay stops choking on Linux

This is the one I'm most pleased about and least willing to celebrate. On the first level, my Linux build, the one aimed at the Steam Deck, went from about 2 frames a second to about 50. The [Butcher Bay entry](/escape-from-butcher-bay/2026-12-03/) has the details.

The cause was a depth-buffer export. With the fixed-depth option on, the game crashed inside the graphics driver because the framebuffer used for the readback had no colour attachment. Reading the packed depth values directly fixed the crash and removed the slow draws on that level, leaving 24 stencil-only ones.

Here's the catch. The frame I captured afterwards still looked like a loading or menu screen, not the level itself. So I know the game stopped choking. I don't know it's drawing the right thing. I also haven't touched a real Steam Deck for this; every number comes from my Linux desktop.

Earlier in the day the game died at startup until my instruction decoder learned the x86-64 form of the TEST instruction that takes a constant. And I ran a static audit over 701 hand-written files and 10,287 symbols. It flagged 107 unused static functions, 149 groups of functions with identical bodies and 10 calls crossing subsystem lines. That's a report, not a verdict, and nothing in it has been deleted. If you want the earlier thread, the [29 November story](/inkling-speed-butcher-bay-retraction-eternal-darkness-deck/2026-11-29/) covers a claim I had to retract.

## Comfy Golf's pond sheds a million triangles

The water on the second hole at Quiet Links was redrawing nearly the whole course, crowd and tiny props included, just to make a reflection. I gave the two small cameras that draw the water their own scenery: sky, trees, distant terrain and a coarser copy of the ground. From the same spot, the frame dropped from 2,114,966 triangles to 899,998, and draw calls fell from 149 to 79. Softening the ripples alone did almost nothing, so don't trust anyone who says the shader was the problem.

![Quiet Links hole two with reflections on, before the pond change](golfprompt-quiet-links-pond-reflection-before.png)

*Quiet Links hole two, captured 3 December 2026 with reflections on, before the pond change. The wedge, the 70-yard pin distance and the 82 percent swing mark are visible in the on-screen caddie text.*

![Quiet Links hole two with reflections on, after the pond change](golfprompt-quiet-links-pond-reflection-after.png)

*The same view on 3 December 2026 after the change. Look at the water below the far bank; the two frames are close, which is the point, because the saving is in geometry you can't see.*

Honestly, you can barely tell the two frames apart, and the 95th-percentile frame time in Chromium on my MacBook was 16.7 milliseconds before and after. This bought headroom, not a faster-feeling game. I changed putting too: a fast ball that catches the cup rim now loses speed and kicks to the side it clipped, instead of carrying on unchanged. In a re-run of 2,025 putts, the same 1,125 went in. I haven't checked how the kick feels with a controller. Read more in the [Golfprompt entry](/golfprompt/2026-12-03/) and the earlier [visual iterations piece](/comfy-golf-and-butcher-bay-visual-iterations/2026-12-03/).

## DeepSeek Harness shows which box is working

My coding workspace's model picker now says "Strix 1", "Strix 2" or "Both" in front of a loaded model, so I can see which of my two lab computers is serving it. It was narrow enough before that the useful part got cut off.

![The DeepSeek Harness model picker showing GLM-5.3 Flash on Strix 1](deepseek-harness-strix-placement-model-picker.png)

*The model picker, cropped to the control and captured on 3 December 2026: the active GLM-5.3 Flash session is labelled Strix 1.*

The first version had a trap. Saving the profile file safely, by writing a temp copy and swapping it in, replaced the file the hot-reload watcher was attached to. The file on disk was right and the open menu was stale until a restart. The daemon now sends an empty settings update after writing, and a benchmark running at the time kept the same process IDs through the refresh. Twelve focused tests cover it, but I haven't loaded a two-box model live, so "Both" is tested only on paper. The change was still uncommitted when I wrote this. The [entry](/deepseek-harness-strix-placement/2026-12-03/) also covers a smaller fix after the [remote-access pass](/deepseek-harness-remote-access/2026-11-30/): the harness's login cookies now carry the Secure flag, which [MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie) says a browser only accepts from an HTTPS page. I haven't tested that on a second browser.

## mac-bin finds four jobs frozen for a day and a half

Four background sync jobs had sat frozen for 30 to 35 hours, waiting on macOS permission prompts for my file server that nobody was around to click. Nothing crashed or complained. Every server-touching job now runs under a time limit, three hours or six for the bookmark link checker, and a timeout sends me a notification naming the likely cause. The [mac-bin entry](/mac-bin/2026-12-03/) has the list.

It's a guard, not a fix. The prompts still appear, and I haven't forced a timeout on purpose, so I've only read the notification path, not watched it fire.

## Where this leaves tomorrow

The pattern today was instruments and guardrails: a time limit, a label, an audit, a better "Done". That's unglamorous, and I'd rather have it than another headline number I can't defend.

Tomorrow's first job is proving that Butcher Bay's 50 frames a second is the level and not a menu. After that, a real Steam Deck. My source coverage for the day was also incomplete, because the MacBook receipt couldn't read several checkouts, so I can't say the rest of the fleet was quiet. Comfy Golf's two-new-courses draft stays unpublished until I've checked it.

## Sources

- [MDN: Set-Cookie header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie), read on 4 December 2026 for what the Secure attribute requires (HTTPS).
