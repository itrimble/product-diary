---
project: Daily Story
title: Butcher Bay Mac Port Hits 60 fps, Comfy Golf Gets a Site
summary: My Mac conversion of Escape from Butcher Bay hits 60 fps as an app bundle while still shading characters too dark, and Comfy Golf gets a browser demo site.
format: longform
stats: Butcher Bay gameplay = 60 fps | Combiner share of draws = 99.8% | Models in catalog = 39
---

My Mac conversion of Escape from Butcher Bay finally runs at 60 frames a second and opens from Applications with a double click, though characters still render nearly black. While chasing that shading fault down to one pipeline stage, I also shipped a landing page and playable browser demo for Comfy Golf and updated my AI model catalog to split reading speed from writing speed.

## Butcher Bay: smooth at 60 fps, still trapped in the dark

Until Saturday, launching Butcher Bay meant wading through terminal scripts and scattered folders, fighting audio crackles and choppy texture uploads. Staging texture uploads through a triple-buffer ring cleared the frame hitches, and nudging the audio buffer up to 85 milliseconds eliminated crackle cleanly for a tiny latency trade—putting real Mac gameplay at 60 fps in [the Saturday Butcher Bay entry](/escape-from-butcher-bay/2026-11-21/). Merging upstream v0.18.0 patches also restored missing menu quads, infinite-distance fog, and case-insensitive file handling so macOS stopped tripping over uppercase Xbox filenames (and proved the thin menu border matches Linux row-for-row).

![A frame from the Mac build during gameplay in the cell block](butcher-bay-mac-gameplay-cellblock.png)

*A 640 by 480 frame from the Mac build in the cell block, saved to the project folder on 21 November 2026 at about 14:56. Notice the heavily darkened foreground shading described below.*

Solving that stability left the real culprit cornered: characters look drowned in shadow. I burned through every cheap explanation first:

| What I tried | Result |
|---|---|
| Display curve at 1.5 | Matched reference averages, characters still dark |
| Display curve at 2.0 | Washed everything out |
| Force alpha opaque | Brighter everywhere, not a fix |
| Red/blue channel swap | Tested, withdrawn |

Measuring draw calls finally nailed the location: **99.8 percent** of draws flow through the generated texture combiner program while handwritten fast paths sit idle. Vertex color arrives white, character normal maps carry swapped red/blue channels, and the combiner outputs pure black before post-processing ever touches a pixel. One diagnostic dump returned all zeros—likely a rejected driver shader I haven't isolated yet—so I quit poking constants and booted xemu locally via Vulkan and MoltenVK to prepare a wholesale combiner replacement tomorrow. Keep one caveat in mind: the 60 fps number comes from local handover notes after the merge without a brand-new reference capture from late Saturday night.

## Comfy Golf gets a front door and playable web demo

Over in [Comfy Golf](/comfygolf-site/2026-11-21/), what used to be a bare prototype folder now has a dark-themed landing page, a step-by-step controls guide, and a zero-install 3D browser demo packaged for GitHub Pages with four icon sizes and 9 KB looping teaser clips.

![The Comfy Golf demo on the first hole of Quiet Links in a desktop browser](comfy-golf-quiet-links-hole-one.png)

*The desktop demo on Quiet Links, hole 1 of 3, par 4, with a driver and a 5 mph wind, saved 21 November 2026. The caddie line reads "Too far for the pin: full swing down the fairway."*

![The top of the Comfy Golf landing page with its tagline and desktop and phone tabs](comfygolf-site-landing-page.png)

*The Comfy Golf landing page as rendered on 21 November 2026, showing the "cozy 3D golf game in your browser" pitch and the demo preview underneath.*

One honest snag: the demo only ran in the desktop browser that captured those screenshots, not on an iPhone yet, and the public site address didn't answer from my Mac mini afterward—so the files live on disk, even if I can't call the web rollout complete. Meanwhile, [the Quiet Links golf story](/quiet-links-golf-swing-dante-recomp-eternal-darkness/2026-11-20/) and [Friday's weekly roundup](/weekly-roundup/2026-11-20/) trace how that three-press swing came together earlier in the week.

## AI models catalog stops mushing prefill and decode together

Elsewhere, [the local AI model catalog](/aimodels-site/2026-11-21/) picked up a public [benchmarks page](https://aimodels.remnantsecurity.com/benchmarks.html) tracking third-party measurements across builds including StrixFold and TensorFold (such as a 44 tok/s decode and 755 tok/s prefill run on a 4K prompt on Windows/GMKtec). My first draft showed a single speed number, which hid how wildly prompt-reading speed (**prefill**) differs from reply-generation speed (**decode**). Splitting them into honest columns—where blank cells mean unreported instead of `0`—and regenerating ~30 model pages kept all 39 builds (~3.8 TiB on NAS) aligned, though I haven't run those third-party benchmarks myself or audited every upstream link.

![The AI models catalog home page with archive totals and a measured speed line](aimodels-site.png)

*The AI models catalog home page captured 21 November 2026. It reports 39 model builds, about 3.8 TiB on the NAS, and a measured speed line for the Bosgame M5 pair.*

## Where Saturday leaves the bench

Pinning 99.8 percent of Butcher Bay's rendering down to one generated combiner ended a full day of guessing at gamma curves and channel swaps. Tomorrow isn't another round of shader guesswork—it's replacing that combiner outright alongside building proper debug readouts so we can compare every Mac frame directly against xemu.

## Sources

- [Remnant AI Models benchmarks page](https://aimodels.remnantsecurity.com/benchmarks.html), opened 22 November 2026 to verify live column layout and third-party StrixFold/TensorFold figures.
- [Remnant AI Models overview](https://aimodels.remnantsecurity.com/), opened 22 November 2026 for catalog model counts and storage totals.
- [Remnant AI Models catalog](https://aimodels.remnantsecurity.com/catalog.html), opened 22 November 2026 for per-model archive status.
