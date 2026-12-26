---
project: Remnant Video Studio
title: Remnant Video Studio Flunks Four Finished Films
summary: An opt-in retention contract and frame-by-frame caption check now stop bad renders early, failing all four finished films and exposing a checker bug.
---

Remnant Video Studio gained an opt-in retention contract and a frame-by-frame caption check that stop a render before it encodes a weak video. Pointing the new tools at four already-finished films immediately turned up both real flaws and bugs in the checker itself.

Scripts can opt into seven formats ranging from a 6-second data card to a 23-minute lesson, setting limits on opening hooks, label dwell time, pace, and spoken rehooks every two to three minutes, while new mixes target -14 LUFS. Running `diagnose` against all four finished films failed every one for missing rehooks, and `gate` measured their old mixes around -15.86 to -15.88 LUFS—nearly 2 LUFS quieter than the target. None of the existing films were re-encoded; the contract applies to the next one.

![Terminal output of the diagnose command failing the chime film for a missing rehook and two labels shown too briefly](video-studio-diagnose-qwen-chime.png)

*Running `remnant-video diagnose qwen-chime` on 21 December 2026: missing rehook plus two 2.5-second dwell flags.*

Checking the dwell flags on the chime film caught a bug: it flagged both `Keep an eye on E` and `still` for showing only 2.5 seconds instead of 3.0, even though pulling the frame at 4:25 proved `still` was only a script stage direction and never appeared on screen. The checker also passed its own filler starter essay, and adding one new question to four reviewers caused `verify` to reject all four previously approved films.

![A frame from the chime film with the title Keep an eye on E above three coloured keys marked C, E and G](qwen-chime-keep-an-eye-on-e-frame.png)

*Frame at 4:25 from the chime film, pulled 21 December 2026. The word `still` never appears on screen.*

A follow-up update wired in frame-by-frame verification so renders also halt when a picture omits numbers promised in its caption, let shot duration follow spoken lines so captions keep normal spelling, and stamped `EXAMPLE` on code plates only when requested. This follows [Saturday's studio spin-out](/remnant-video-studio/2026-12-19/).
