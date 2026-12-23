---
project: Daily Story
title: Flightdeck Locks Down Panes as Video Studio Flunks Four Films
summary: Flightdeck stops typing into replaced or mirrored panes and brings Mac telemetry to Linux parity, while Video Studio's new checks fail four films.
format: longform
stats: Flightdeck Python tests = 110 passing | Finished films passing = 0 of 4 | Old mix loudness = -15.9 LUFS | Active routines = 56
---

Two tools spent the last two days learning how to say no. Flightdeck learned to refuse keystrokes when a terminal pane changes underneath you or starts mirroring across splits, and Remnant Video Studio learned to stop a render when a script drags or a frame drops numbers from its caption. Both changes worked, and both immediately flagged our own work.

## Flightdeck stops typing into the wrong pane

When you run coding sessions across a Linux box and a Mac, the scariest bug in a terminal multiplexer isn't a dropped connection—it's a stray keystroke landing in the wrong shell. Nine updates landed on Flightdeck on the afternoon of 22 December, and the core of the work is pane safety.

Each Flightdeck view now binds to the pane's original process and verifies it on the same tmux command queue as the write. If `synchronize-panes` is active, live typing pauses rather than broadcasting across splits, and a refused erase explains why. A follow-up fix caught a race on exit: leaving a pane used to drop its ticket right away, which could leave a message typed without pressing Return or clip the tail of fast typing. Tickets now stay alive until the pane itself disappears, while the probe still checks the process before every write.

On the desktop and phone clients, a replaced pane now stays closed until you click Reopen, press Return, or pick it again—no more reconnects quietly attaching you to a brand-new process. All 110 Python tests (panes, service, TUI, and recovery) pass on macOS. The trade-off is still visible on the native side: the new Qt desktop tests were syntax-checked only and have not been built or run yet.

![Terminal output showing Flightdeck Mac GPU and load probe readings and all 110 Python unit tests passing](flightdeck-parity-tests-2026-12-23.png)

*Live Mac probe readings and all 110 Python tests passing on 23 December 2026.*

The same work closed the feature gap between the Mac menu bar and the Omarchy bar widget. Shared card-listing rules give the Mac menu two counts beside the plane icon—sessions at work, and sessions needing you in blue or red, hidden at zero—plus a **Machine** filter that scopes the dropdown while keeping the counts fleet-wide. Mac telemetry now reads load average via `os.getloadavg` and root-free GPU utilization via `ioreg`, deliberately leaving GPU memory blank because unified memory's lower GPU ceiling cannot be read there. The full technical breakdown is in [the Flightdeck entry](/flightdeck/2026-12-23/).

## Remnant Video Studio flunks all four of its own films

Over in Remnant Video Studio, two updates added an opt-in retention contract and a frame-by-frame caption check that stops a render if a picture omits numbers promised in its caption. Pointing the new `diagnose` and `gate` commands at the four films finished on Sunday produced a blunt scoreboard: zero of four passed.

| Film | Length | Missing a rehook | Old loudness |
|---|---:|---|---:|
| Can a drawing lose a note? | 5:20 | Yes | -15.88 LUFS |
| A 3D room in a 768 KiB game | 15:00 | Yes | -15.86 LUFS |
| A button through forty years of design | 15:00 | Yes | -15.88 LUFS |
| Can a 30B model fit on one RTX 3090? | 15:00 | Yes | -15.87 LUFS |

The rehook complaint is fair, and the loudness miss is fair too: new mixes aim for -14 LUFS, and all four old deliveries came in nearly 2 LUFS quieter. I'm not re-encoding finished films; the rules govern the next one.

![Terminal output of the diagnose command failing the chime film for a missing rehook and two labels shown too briefly](video-studio-diagnose-qwen-chime.png)

*The `diagnose` output on "Can a drawing lose a note?", captured 21 December 2026. The two dwell complaints at the bottom led straight to a checker bug.*

What made the exercise worthwhile was catching where the checker itself was wrong. It flagged two labels on the chime film—`Keep an eye on E` and `still`—for staying on screen only 2.5 seconds instead of 3.0. Pulling the actual frame at 4:25 showed `Keep an eye on E` right at the top, and no word `still` anywhere in the picture; `still` was a stage direction in the script.

![A frame from the chime film with the title Keep an eye on E above three coloured keys marked C, E and G](qwen-chime-keep-an-eye-on-e-frame.png)

*Frame at 4:25 from the chime film, pulled 21 December 2026. The checker treated a script direction as an on-screen label.*

The checker had two more rough edges. Its own starter essay passed with zero stops even though the body is pure filler, and adding one extra question to four of the five reviewers caused `remnant-video verify` to reject all four previously approved film folders until saved reviews record which question set they answered.

![Terminal output showing the starter essay passing diagnose alongside its repetitive placeholder lines](video-studio-essay-starter-passes.png)

*A passing `diagnose` verdict on `examples/retention-essay.md`, captured 21 December 2026—proof that structural checks alone cannot judge whether a script is worth watching.*

![Terminal output comparing previous and new release verify runs across all four finished films](video-studio-verify-old-and-new-release.png)

*The four finished film folders verified under the previous release (exit 0) and the 21 December release (exit 1).*

A follow-up update wired in frame-by-frame checking so renders also halt when a picture drops numbers from its caption, and let shot duration track spoken lines so captions can keep normal spelling. More details are in [the Remnant Video Studio entry](/remnant-video-studio/2026-12-23/).

## A quieter fleet on the morning refresh

On the operations side, [today's Grok Bot refresh](/grokbot/2026-12-23/) trimmed the routine fleet from 58 to 56 after two finished holiday order trackers retired and the weekly AI Bench routine paused. The shared box rebooted cleanly on 22 December at 8:30 AM CT, the Linux laptop rejoined the tailnet after a week offline, and the latest audit logged zero profile regressions.

Strict checks are annoying on day one—they fail finished films, reject old approvals, and pause typing when you'd rather just press Return. They're still the only way to keep a growing stack of tools from quietly drifting into silent mistakes.

## Sources

- [Flightdeck pane-safety and Mac parity work](/flightdeck/2026-12-23/) and [Sunday's Flightdeck entry](/flightdeck/2026-12-20/).
- [Remnant Video Studio retention and frame-check entry](/remnant-video-studio/2026-12-23/) and [Saturday's studio spin-out](/remnant-video-studio/2026-12-19/).
- [YouTube Help on audience retention](https://support.google.com/youtube/answer/9314415?hl=en) for what the real retention report measures and its 100-view minimum.
- [Today's Grok Bot morning refresh](/grokbot/2026-12-23/).
