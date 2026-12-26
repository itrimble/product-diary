---
project: Hue Dunnit
title: I'm Colourblind, So I Made Terminal Colours I Can Tell Apart
summary: I'm colourblind, so I made nine free themes for the Mac's terminal windows. The worst clash I measured in the standard colours was green against yellow.
format: longform
category: apps
stats: Themes = 9 | Green to yellow gap, Terminal Pro = 0.9 | Same gap, Red-Green High Contrast = 25.5 | Automated tests passed = 35 of 35
---
I'm colourblind, and I work in a terminal. Programs there often use green for passed, yellow for careful and red for failed, which is a rough set of colours to hand someone like me. So I made Hue Dunnit, a free set of nine themes that moves them apart, with a short colour test to suggest one. I took the test, and I'm using the theme it picked. It's on GitHub now, though setting it up still means typing a few commands.

The themes cover iTerm2, Apple's Terminal and OpenCode, one of the coding agents from my [local voice project](/coding-agents-local-voice/2026-12-06/). You can get them from the [Hue Dunnit repository](https://github.com/itrimble/hue-dunnit), under the MIT licence.

## The clash was green and yellow

Colourblindness comes in several kinds and strengths, so I can't show you exactly what I see. What I can do is simulate one kind at full strength. Red and green get all the attention, but the surprise here was green and yellow. I ran my screenshots through a simulation of protanopia, where the red cones in the eye don't work, and "passed" turned almost the same mustard colour as "warning".

![Terminal's Pro colours beside Red-Green High Contrast, as captured above and with protanopia simulated below](terminal-pro-before-after-protanopia.png)

*Terminal's standard Pro colours on the left and Hue Dunnit's Red-Green High Contrast on the right, from screenshots captured on 19 December 2026. The bottom row is the same pair with protanopia simulated. Compare "passed" with "warning". Pro's see-through background is shown on black.*

To put a number on it, I measured the distance between the colours in OKLab, a colour space built so that distances roughly follow what people see. I multiply by 100 to keep the figures readable. My rule of thumb is that 2 is barely visible side by side. Terminal's Pro green and yellow came out at 0.9.

| Simulated protanopia | Green and yellow | Red and green |
|---|---:|---:|
| Terminal, Pro | 0.9 | 34.6 |
| iTerm2, Dark Background | 4.1 | 33.5 |
| Red-Green High Contrast, in Terminal | 25.5 | 30.9 |
| Red-Green High Contrast, in iTerm2 | 25.7 | 31.0 |

Those figures come from the solid colour blocks in my screenshots. When I measured them again for this post, I noticed that Terminal draws Pro's coloured text a little lighter than the blocks. Between the words themselves, the gap is 1.7. That's better than 0.9, and still under my line for barely visible.

![Terminal window in standard Pro colours with two rows of colour blocks above sample test results](terminal-pro-standard-colours.png)

*Terminal with its standard Pro colours, captured on 19 December 2026. The green and yellow words are slightly lighter than the blocks directly above them.*

## Red and green got slightly closer

Look at the last column again. My theme scores lower than the standard colours on red against green, the pair everyone thinks of first.

![Bar chart of colour distances, with Hue Dunnit far ahead on green against yellow and slightly behind on red against green](status-colour-distance.svg)

*Colour distance under simulated protanopia, measured from my 19 December 2026 screenshots. The pills show the difference in points.*

The standard colours win that one partly by making red very dark. The US National Eye Institute says [protanomaly, the milder form, makes some reds look less bright](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness/types-color-vision-deficiency), and the full-strength simulation goes further. iTerm2's red has a contrast of 3.7 to 1 on black, and simulated it drops to 2.5 to 1. You can tell it isn't green, but "failed" is the one word you don't want fading into the background.

![iTerm2's Dark Background colours beside Red-Green High Contrast, with simulated protanopia in the bottom row](iterm2-dark-background-before-after-protanopia.png)

*The same comparison in iTerm2, from screenshots captured on 19 December 2026. In the simulated row, look at how dim "failed" gets on the left.*

Red-Green High Contrast, the one I use, swaps that red for orange, at 7.2 to 1 normally and 5.6 to 1 simulated. Green becomes sky blue. I'll take a few points off the distance for a failure you can read.

## Nine themes from a colour search

There are three families. Red-Green is for weak or missing red or green cones, Blue-Yellow is for weak or missing blue ones, and Universal tries to cover everything with slightly smaller gaps. Each comes in Dark, Light and High Contrast.

![Nine crops of the same test results and code change, one for each Hue Dunnit theme](nine-themes-iterm2.png)

*All nine themes in iTerm2, cropped from screenshots captured on 19 December 2026. I put the crops in a grid and added the names.*

I didn't choose the colours by eye. A script tries thousands of combinations for each theme, throws out anything too faint on the background, and keeps the set whose closest pair is furthest apart. Red, green and yellow have to clear a higher bar than the rest because they carry the meaning.

For red and green, the simulation uses [the 2009 model by Machado, Oliveira and Fernandes](https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html). That model isn't a good fit for missing blue cones. [DaltonLens' review of open source simulators](https://daltonlens.org/opensource-cvd-simulation/) explains why and recommends an older method from 1997, so that's what I use for blue.

Every theme then has to pass a contrast check of 4.5 to 1, or 7 to 1 for High Contrast, plus a minimum gap between the three status colours. GitHub ran all 35 tests on the published version and they passed.

![iTerm2 window in Red-Green High Contrast showing sixteen colour blocks, test results and a code change](iterm2-red-green-high-contrast.png)

*Red-Green High Contrast in iTerm2, captured on 19 December 2026. The labels are what programs ask for, so "green" is the sky blue one.*

## A colour test that runs on your Mac

If you don't know which family you need, there's a test that opens in your browser and takes about 40 quick looks. Thirty are discs of dots with a C hidden inside, and you say where the gap is. Nine show terminal lines where one is a different colour. The last asks whether you'd like dark, light or high contrast. Mine came out as Red-Green, and I chose high contrast.

I checked the dot part against simulated people, 300 of each kind. It put 98% of those with typical vision in the right group and all of those with no red cones. Weak green was the hardest, at 90%. So it can be wrong, and it's there to help you pick a theme. An optician can test you properly.

The answers stay in the project folder on your Mac, and the test page only listens to that Mac.

## What it's like to set up

You need Node 22 or later and Python 3, and iTerm2's Python API has to be switched on in its settings. You copy the project from GitHub and add iTerm2's Python library. Then one command installs the themes and another opens a picker where you press Enter to apply one. Press `u` and your own colours come back, however many themes you've tried.

iTerm2 gets them as [dynamic profiles](https://iterm2.com/documentation-dynamic-profiles.html), which live in their own file, so your existing profiles aren't edited. OpenCode gets [theme files](https://opencode.ai/docs/themes/) and only its theme setting changes. The tests check that OpenCode's colours are readable, but I haven't photographed those themes, so I can't show you them here.

Some programs choose their own exact colours and ignore the terminal's theme. Hue Dunnit can't help with those. And every figure above comes from a simulation or a test in code, not from a study with people. I'm one colourblind person, and your eyes may not agree with mine. If you try one and two colours still run together, [open an issue](https://github.com/itrimble/hue-dunnit/issues) and tell me which two.

## Sources

All read on 19 December 2026.

- [Hue Dunnit on GitHub](https://github.com/itrimble/hue-dunnit): the themes, the tests and the full-size screenshots. I took the gaps from those screenshots, and the test results from GitHub's run of the published version.
- [Types of Color Vision Deficiency](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness/types-color-vision-deficiency), National Eye Institute.
- [A Physiologically-based Model for Simulation of Color Vision Deficiency](https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html), the authors' project page for the 2009 model.
- [Review of Open Source Color Blindness Simulations](https://daltonlens.org/opensource-cvd-simulation/), DaltonLens. My source for the 1997 method by Brettel, Viénot and Mollon. I haven't read the original paper.
- [Dynamic Profiles](https://iterm2.com/documentation-dynamic-profiles.html), iTerm2 documentation.
- [Themes](https://opencode.ai/docs/themes/), OpenCode documentation.
