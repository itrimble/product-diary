---
project: baton-agent_coding_harness
title: Baton Named the Wrong AI, and Now It Has a Clock
summary: My coding app said one AI was working when it was another, and never said for how long. Now it gets both right, and on one real job most of the wait was the coding.
format: longform
stats: One real job = 20m12s | Local model writing code = 13m53s | Gemini planning and reviewing = 5m47s | Tests = 31s
---
Baton is my app that has one AI plan a coding job and review it, while a second AI on my own hardware writes the code. While you waited, it told you which one was busy, and it could get the name wrong. It also never said how long you'd been waiting. Both are fixed, and Baton now shows where the time in a job went.

The fix was merged on Thursday, but it isn't in a download yet. The [0.3.0 release](https://github.com/itrimble/baton/releases/tag/v0.3.0) still has the old label.

## Who is mcode?

I noticed the label on Thursday afternoon. Gemini was reviewing a round of work, and the bottom of its pane said "Running mcode exec…". I had to ask Claude what that meant. Was it MiniMax's mcode? Something about machine code?

It was MiniMax's. [`mcode`](https://www.npmjs.com/package/@minimax-ai/code) is the command for MiniMax Code, and `exec` runs a single prompt. MiniMax just wasn't doing anything. Baton can hand work to four different command-line tools, and somebody had typed one tool's name straight into the waiting message. Pick Claude, Codex or Gemini and it still said mcode.

By the time I asked, Claude had already replaced that line as part of the clock I'd wanted. My open windows were just running an older copy.

![The Gemini pane before, reading Running mcode exec, and after, reading Running Gemini CLI 44s](baton-wrong-tool-label-before-after.png)

*Before and after, both captured on 24 December 2026, with the middle of each pane cut out. The left is cropped from a screenshot of a real review. The right is the merged code with a stand-in script playing Gemini, drawn from the terminal's own output.*

"Gemini CLI" is a slight fib on my Mac too. I reach Gemini through a small script that calls Google's Antigravity tool, and Baton only knows it asked for Gemini. Still, that's the right AI.

## Twenty minutes, taken apart

The clock runs in the header while a job is going. The stats screen splits it into planning, coding, testing and reviewing, added up across every round.

The first real job I have a full set of numbers for was on a browser game I've had Baton building. My entire brief was "make it better", which is not my finest work as a manager. Gemini planned it, Qwen4 35B wrote the code on one of my Strix boxes, and Gemini sent it back once before approving it.

![Timeline of a 20 minute 12 second job: a short plan, a long first coding stretch, a review, then a shorter second round](baton-handoff-time-split.svg)

*One real job from the afternoon of 24 December 2026, drawn from the times Baton saved. The thin green slivers are the automated tests.*

It's easy to blame the cloud for the waiting. Here, Gemini was 29 percent of it. The local model took 69 percent, and most of that was the first round: just over ten minutes, against 3m44s for the second.

That changes what's worth fixing. If Gemini had answered instantly, the job would still have taken about 14 minutes. An instant local model would have brought it down to a little over six. It's one job, though, and a vague one, so I'm not picking hardware from it.

## Checking the clock against another clock

A new timer can be wrong with great confidence, so I wanted a second opinion. The script that calls Gemini keeps its own log, written separately from Baton.

| Step | Baton | The script's log |
|---|---|---|
| Plan | 157.9 s | 157.7 s |
| First review | 108.9 s | 108.9 s |
| Second review | 81.1 s | 81.0 s |

That's close enough for me. It only covers Gemini's side, because I don't have a second clock on the coding or the tests.

There's one more wrinkle. That job ran on a newer test build with other changes I haven't merged. The timing code is the same in both, so I copied the saved record into the merged version and opened its stats screen:

![Baton stats screen with the line Last handoff: Wall 20m12s, plan 2m37s, code 13m53s, test 31s, review 3m10s](baton-stats-last-handoff.png)

*The merged version reading that job's saved times, 24 December 2026, drawn from the terminal's output. This was a fresh copy that hadn't run any models, so the other counters are empty and both roles show its test settings.*

Add up the four parts and you get 20m11s, not 20m12s. Baton drops the leftover fraction of a second from each one.

## What it doesn't count

The clock stops when a job ends, so if I don't look at the result for an hour, that hour isn't blamed on anybody. Ask for another review by hand and that time is added to the same job. A new job starts from zero.

It has one gap. Quit Baton in the middle of a stage and the time spent in that stage is lost, because it's only saved when something changes. On a ten-minute coding stretch, that's a real hole.

The 57 Baton tests I reran on the merged code all pass, including new ones for the clock and the label. Those were runs on my Mac, because the automatic checks on a pull request don't cover this part of the app. [The pull request](https://github.com/itrimble/baton/pull/21) also lists 14 failures elsewhere in the app that were there before this change.

My last Baton post was about [a freeze that left a model idle for half an hour](/baton-froze-when-ai-changed-more-than-one/2026-12-23/). A clock wouldn't have prevented that. But a screen that says who's working, and for how long, gives me a fair chance of noticing sooner. One split isn't a pattern, either. It'll take a lot more of them, ideally from jobs with a better brief than "make it better", before I'd trust that 69 percent.

## Sources

All opened on 24 December 2026.

- [Baton pull request 21](https://github.com/itrimble/baton/pull/21): the change, its tests and the 14 older failures. I didn't rerun those 14.
- [The waiting message in Baton 0.3.0](https://github.com/itrimble/baton/blob/v0.3.0/packages/tui/src/routes/baton/feeds.tsx), with the mcode name typed in.
- [MiniMax Code on npm](https://www.npmjs.com/package/@minimax-ai/code), for what `mcode` and `mcode exec` are.
