---
project: Daily Story
title: Bosgame M5 Gets Real Speeds, Butcher Bay Gets Game Mode
summary: My Bosgame M5 completed 32 local AI speed benchmarks with ROCm and Vulkan, while Butcher Bay gained Apple Game Mode and crisp scaling.
format: longform
stats: Measured speed results = 32 | Models benchmarked = 8 | Unit tests passing = 483 of 483
---

Tuesday was about replacing guesswork with repeatable measurements. My first Bosgame M5 mini workstation finished 32 timed runs across eight local AI models, my public model catalog updated with those median figures, and Escape from Butcher Bay finally triggered Apple's Game Mode on launch—while new shadow toggles for Dante's Inferno stayed uncompiled on disk.

## Bosgame M5 finishes its first full benchmark sweep

Monday's [first Bosgame M5 note](/bosgame/2026-11-23/) only had six early numbers. By Tuesday night on `strix1`, I'd benchmarked every model that fits cleanly in unified memory across both ROCm and Vulkan backends, testing short prompts alongside 8,192-token contexts across three repeats each and reporting medians.

Neither graphics stack swept the board cleanly, which is why measuring both mattered:

| Model family | Faster path | By how much |
|---|---|---|
| GLM (mixture-of-experts) | Vulkan | 13 percent |
| Strata (mixture-of-experts) | Vulkan | 12 percent |
| Gemma | ROCm | 25 percent |

The [AI models catalog](/aimodels-site/2026-11-24/) now publishes all 32 results straight from a single provenance receipt capturing machine specs, driver builds, SHA fingerprints, and exact commands—including 26.0 tokens per second against 30.4 on Flash-Next. (I'd later revisit this split cleanly in [Vulkan writes faster, ROCm reads faster on Strix Halo](/vulkan-writes-faster-rocm-reads-faster-strix-halo/2026-12-02/), once memory tuning in [our IOMMU deep dive](/strix-halo-iommu/2026-11-30/) settled down.)

Everything missing is noted right in the receipt: one 27B build wants hardware I don't own, audio and image generators aren't LLM rows, power readings reflect on-die sensors instead of a wall meter, and room ambient temperature wasn't logged. Monday's receipt used averages on short prompts only, so I marked it superseded right on the page instead of letting newer medians overwrite history unnoticed.

![The AI models catalog home page showing measured speeds from the Bosgame M5](aimodels-site.png)

*The AI models catalog home page as captured on 24 November 2026, after the new results went up. Look at the "measured" line near the top, which carries the 26.0 and 30.4 figures.*

## Remote desktop that wouldn't wake a sleeping screen

Setting up screen sharing from my MacBook Pro onto Omarchy Linux went smoothly once I read the compositor errors. Wayshare bridges Mac Screen Sharing alongside a mobile-friendly remote desktop mode via hashed password verifiers bound to Tailscale by default. Screen Sharing from macOS connected right away.

The mobile service stumbled first, aborting with `"no frame from compositor within 5 s"` because the attached monitor had gone into power save, leaving zero pixels to grab. Waking the display cleared it immediately, so the setup helper now nudges the screen awake before launch—though I haven't connected from Android or Windows clients yet to verify that leg. Wrapping up Tuesday, I also fixed a script bug that mistook control-vector files for model weights, timed Q6_K conversion on Qwen 27B at 54 seconds instead of my runbook's 15-minute guess, and flagged an older passphrase key on `strix1` still waiting on cleanup.

## Escape from Butcher Bay acts like a native Mac game

Over in [the Butcher Bay entry](/escape-from-butcher-bay/2026-11-24/), the Mac conversion stopped fighting macOS window management. Small windows now render at sensible 2560x1440 scaling instead of forcing WindowServer to downsample 4K buffers into 720p frames—trimming compositing overhead roughly 55 percent—while fullscreen jumps cleanly to native 4K (`3840x2160`) via `F11`, `Alt+Enter`, or `Command+F`, with a crisp-capture override when I still want 4K stills.

Getting Apple's Game Mode to turn on exposed a funny bundle quirk: launching via an intermediate shell wrapper hid the real binary from macOS, so Game Mode stayed asleep even with the right Info.plist flags. Replacing the script wrapper with direct native startup—moving log redirects and path resolution inside the C++ binary—flipped Game Mode green right away. I also deduplicated DualShock 4 Bluetooth rumble packets so idle vibration flags stopped hammering the controller thread.

![A prisoner in the Butcher Bay courtyard with barbed wire and a gate behind him](butcher-bay-mac-courtyard-frame.png)

*A frame from the Mac port's courtyard, captured on 23 November 2026, the day before the window and Game Mode changes. Look at the barbed wire and the gate in the distance, which were broken by the floor and depth bugs earlier in the week.*

![The in-game default controller layout screen](butcher-bay-mac-controller-screen.png)

*The game's own default controller screen running on the Mac, captured on 23 November 2026. This is the Monday build, not a capture of the Game Mode change.*

Full disclosure on the screenshots: both courtyard frames above and the 60 fps zero-drop logs come from Monday's build. Tuesday proved the Game Mode status flip and a 2,000-line capture log, not an extended playtest, and character models are still shaded far too dark.

## Quiet Links gets real off-screen pond reflections

On the web side, [Quiet Links](/golfprompt/2026-11-24/) picked up a desktop-only **Ray tracing** toggle (off by default) that places a secondary mirrored camera right at water height so off-screen sky and trees finally show up in the pond alongside depth-tinted shading, building on [Friday's three-press swing](/golfprompt/2026-11-20/). Where browser GPU timers worked, water cost measured 0.55 ms against 2.31 ms of CPU submission, with high tier holding 42.0 fps on this MacBook without reflections on.

![Quiet Links hole one with the Ray tracing setting on](quiet-links-pond-ray-tracing-on.png)

*Hole 1 of Quiet Links in Chromium, captured on 24 November 2026 with Ray tracing set to On. The pond is a thin strip in the middle distance, so the effect is subtle at this camera angle.*

![Quiet Links hole one with the Ray tracing setting off](quiet-links-pond-ray-tracing-off.png)

*The same hole and camera on 24 November 2026 with Ray tracing set to Off, for comparison.*

Looking honestly at both stills, at default tee distance you wouldn't tell them apart without checking the button—the pond only fills your view when your ball lands beside it, the surface remains opaque, and a forced shader-failure test uncovered an immediate mid-draw cleanup crash that now defers safely until the next frame. All 483 unit tests pass and a scripted controller played a full three-click hole, though real iPhone play remains untested. Meanwhile, over in [Dante Audit Host](/dante-audit-host/2026-11-24/), ray-traced shadow toggles landed cleanly in menus on disk—uncommitted, unbuilt, and unrun after [Sunday's entry](/dante-audit-host/2026-11-22/), with automated tests still stopping at difficulty select.

## Where Tuesday leaves the queue

Real numbers beat guesses in all three lanes: Vulkan and ROCm split along architecture lines instead of picking one universal winner, direct bundle execution enabled Apple Game Mode where a wrapper script blocked it, and marking Monday's average benchmarks as superseded kept the catalog honest. Tomorrow starts by compiling and exercising those uncommitted Dante shadow toggles on real scenes instead of leaving menus untested on disk.

## Sources

- [Remnant AI Models catalog home page](https://aimodels.remnantsecurity.com/), opened 25 November 2026 showing the 26.0 and 30.4 tokens-per-second Flash-Next figures.
- [Remnant AI Models benchmarks page](https://aimodels.remnantsecurity.com/benchmarks.html), opened 25 November 2026 verifying live publication of the 32 Bosgame M5 runs.
