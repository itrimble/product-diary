---
project: Daily Story
title: Butcher Bay Mac Port Gets Debug Tools as M5 Boxes Near
summary: On Sunday my Mac port of Escape from Butcher Bay gained an honest frame readout and debug views, while Dante Audit Host cleared menus and an M5 runbook landed.
format: longform
stats: Dante candidate files = 16 | Dante registered tests passed = 40 | M5 models present = 30 of 30 | Butcher Bay darkness fixes = 0
---

On Sunday I spent most of my time sharpening instruments for my Mac port of Escape from Butcher Bay, adding Apple's performance overlay and a frame counter that won't fake 60 frames a second. The dark-character bug didn't budge yet, though a clean second copy of Dante's Inferno pushed past its menus and a setup runbook landed ahead of Monday's M5 machines.

## Butcher Bay: better eyes, same dark characters

Better get the bad news out first: Sunday didn't fix Butcher Bay's dark characters. [Saturday's Butcher Bay entry](/escape-from-butcher-bay/2026-11-21/) ended with a decision to quit poking the blending stage blindly and swap in a cleaner combiner generator instead. Think of Sunday as building decent headlights before crawling back under the hood.

First came a frame counter that tells the truth. My old window-title readout counted repeated identical frames, so a stalled screen could still wear a reassuring `60` up top. Now the bar splits distinct pictures presented per second from raw render requests—when those two numbers drift apart, I know straight away where the pipeline froze.

Next I wired in Apple's own Metal performance overlay behind an explicit toggle: pass a launch flag from the terminal, or drop a marker file into the app's data folder for double-click launches, with environment flags overriding the marker. It's dull plumbing that saves half an afternoon later.

![The Mac build of Escape from Butcher Bay at the prison gate, with a character in near-black shading](butcher-bay-mac-build-cell-block-gate-dark-character.png)

*The Mac build at the Butcher Bay gate, captured on 21 November. Look at the character on the right: the face and jacket are almost black while the architecture behind is lit. This is the bug I didn't fix on Sunday.*

To isolate the shader side without flooding the screen in unreadable neon debug colors, I added selective highlight modes that color only draws hitting the suspect texture stage while leaving the rest of the hallway recognizable, plus a one-shot logger recording each distinct texture mode, format, and dimension. Every harness run now clones a fresh save file so yesterday's test can't poison today's boot. Most of Sunday's saved weight isn't even code—it's roughly 30 capture logs alongside a clean reference shot from [xemu](https://xemu.app), the open-source Xbox emulator whose combiner generator I'm preparing to adopt. I haven't ported that generator over or re-verified Sunday's overlay frame-for-frame against the reference yet, which is why the Mac cellblock frame above is still Saturday's shot and an older striped Linux failure stays documented alongside it as a separate open bug. Look at [the Butcher Bay entry](/escape-from-butcher-bay/2026-11-22/) for the full diff, or jump forward to [Tuesday's Game Mode story](/bosgame-m5-speed-results-butcher-bay-game-mode/2026-11-24/).

![The Xbox emulator window showing the same prison gate with properly lit characters](butcher-bay-xemu-reference-prison-gate.png)

*The xemu reference frame at the same gate, captured on 22 November in a single emulator window. The characters here are readable, which is the target the Mac build has to match.*

![A Linux capture of the Butcher Bay gate with horizontal stripes across the whole frame](butcher-bay-linux-capture-striped-frame.png)

*An earlier Linux capture, dated 21 November, with bands of corrupted rows across the frame. It isn't from Sunday's work, and it's a different bug from the dark characters.*

## Dante Audit Host: a clean copy clears the menu

Over on [Dante Recomp Host](/dante-recomp-host/2026-11-20/), my main checkout had turned into a tangle of overlapping experiments, so on Sunday I stood up a stripped candidate tree—16 files, roughly 3,400 lines, holding only the launcher, settings loader, cinematic skipper, and bundle packer. Nothing merged back yet.

Fixing two clean bugs in isolation—broken Start button wiring in the candidate and a benchmark flag that churned pad state every frame—got the clean build from selection to the second difficulty tier and right into the opening story. Real gameplay, physical controllers, and a full automated level remain untested; an injected script-rescue hook crashed downstream on synthetic bad data, and an experimental audio buffer queue hasn't proved it stops the memory loop yet. Read [Sunday's Dante Audit Host entry](/dante-audit-host/2026-11-22/) for the whole run table:

| Check | Result |
|---|---|
| Difficulty screen, second option confirmed | Reached the opening story |
| Later bundle, strict signature check | Passed |
| Fresh-data diagnostic run | Passed |
| Muted startup | 35 seconds, passed |
| Registered tests in the combined build | 40 passed |

## An M5 Omarchy runbook before the boxes land

Two 128 GB Bosgame M5 workstations arrive Monday to run local AI models, so I spent Sunday writing [a complete M5 Omarchy setup kit](/m5-omarchy-day-one/2026-11-22/) before burning Monday fighting installers. None of these scripts have touched booted silicon yet—every claim was checked against my NAS inventory and [my AI models site](https://aimodels.remnantsecurity.com), not a live M5 console. Because the generic recipe assumed another bootloader and package layout, I wrote explicit Omarchy boot flags, llama-server build recipes, verification scripts, and eight per-model launchers covering 30 local weights (~3.75 TB across NAS and USB). One note for honesty: the public site counts 39 builds total (`3.8 TiB`), a discrepancy against the 30 M5 builds I haven't reconciled yet, and `Mirai` remains Nvidia-only so I swapped in a 27B model at full 262K context.

| Item | Count or size |
|---|---|
| Model builds present | 30 of 30 (~3.75 TB) |
| On network drive / USB disk | 22 builds / 8 builds |
| Extra cross-platform models staged | 9 builds (~89 GB) |

Earlier context on Dante's progress sits in [Thursday's dual PS3 recomp story](/dante-recomp-host-plays-gow3-recomp-hangs/2026-11-19/).

## Where Sunday leaves Monday's workbench

A clean candidate tree solved in ten lines what weeks of tangled flags hid in Dante, and splitting presented frames from draw requests gave Butcher Bay honest instrumentation before a single shader rewrite begins. First thing tomorrow, unbox the Bosgame M5 hardware, test Sunday's runbook against real metal, and put [the xemu combiner](/escape-from-butcher-bay/2026-11-22/) under the knife in Butcher Bay.

## Sources

- [xemu, the Original Xbox emulator](https://xemu.app), opened 23 November 2026 to verify the reference architecture and combiner source project.
- [Remnant AI Models](https://aimodels.remnantsecurity.com), opened 23 November 2026 to check total model build counts and storage sizes against the M5 runbook.
