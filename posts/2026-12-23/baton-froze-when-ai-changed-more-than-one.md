---
project: baton-agent_coding_harness
title: Baton Froze When the AI Changed More Than One File
summary: My coding app locked up while showing an AI's changes, and the model sat idle for about half an hour. The cause was a loop that couldn't step past one line.
format: longform
stats: CPU time in one minute, old build = 44 seconds | CPU time in one minute, fixed build = 1.7 seconds | Tests passing on the changed parts = 53
---
Baton, my app that has one AI plan and a local one write the code, locked up on Wednesday night in the middle of a job. The local model had already finished its first round. Baton never noticed, because it was stuck trying to draw the list of changes on screen. All it took was a second changed file, which is what most coding jobs produce.

The fix is in the source now. The [0.3.0 release](https://github.com/itrimble/baton/releases/tag/v0.3.0) I [wrote up last Friday](/baton/2026-12-18/) is built from code that still has the bug, and there's no fixed release yet.

## The model was done, the screen wasn't

I had two local models building the same browser game in two Baton windows. One was Qwen4, running on one of my two Strix boxes. My router's log shows its last request of the round going out at 8:07 PM and taking 15.7 seconds. Then nothing.

Claude was minding both builds for me and went to see why this one had gone quiet. At about 8:33 the model had nothing to do, but Baton was using a full processor core. Three readings a second apart showed 29:50, 29:51 and 29:52 of processor time. A program waiting for a model doesn't do that.

The build started again at 8:39, on a patched copy. That's about half an hour of a perfectly good local model doing nothing, because the app watching it had hung.

## Making it freeze on purpose

I wanted to see it happen outside that job, so just after midnight I had two copies of Baton set up side by side. They were identical except for the one source file that prepares changes for display. The project was a toy: a web page with a few edited lines, plus one new script. No model ran at all.

Then the same command went to both: `/diff`.

![Old Baton build stuck with the diff command still typed in the box and the command menu still open](baton-frozen-on-diff-command.png)

*The old build, captured just after midnight on 24 December 2026. The command has been sent, but the menu never closes and the changes never appear. The model names are only defaults; neither one was run.*

That's the whole failure. There's no error and no crash, just a screen that stops. In an earlier run I sent it two more keys and compared the screen before and after. Nothing had moved. It wouldn't quit politely either, so I had to force it.

Here's the fixed copy with the same two files:

![Fixed Baton build showing edits to a web page followed by a new tide.js file in one diff view](baton-diff-two-files-fixed.png)

*The fixed build on the same project, captured just after midnight on 24 December 2026 and zoomed to the diff. The second file, tide.js, now gets its own heading.*

The terminal pictures in this post are real output, drawn as images by a script. This Mac wouldn't let the script photograph a window.

I also left both copies open for a minute and read their processor time every ten seconds. The old one used 44 seconds of it. The fixed one used 1.7.

![Bar chart of processor time after 20, 40 and 60 seconds: the old build climbs to 44 seconds while the fixed build stays under 2](baton-diff-freeze-cpu-time.svg)

*Processor time added over one minute on my M4 Max MacBook, just after midnight on 24 December 2026. One run each, with both copies open together.*

## A loop with no way past

Git describes changes as text. Added lines start with a plus, removed lines with a minus, and unchanged lines with a space. When a second file begins, there's a line that starts with `diff --git`.

Baton is built on [OpenCode](https://github.com/anomalyco/opencode), and the function that counts those lines came along with it. It knew what to do with a plus, a minus, a space, a blank line and a backslash. Give it a line starting with the letter "d" and it did nothing, including moving on to the next line. So it looked at the same line again. And again.

In the OpenCode screens I checked, that function gets one file at a time, so it never meets the "d". My Diff tab glues every changed file together and hands over the lot. OpenCode's current code still has the same loop, but I haven't made OpenCode itself freeze, so I'm calling this one mine.

It was easy to hit, as well. Baton switches to the Diff tab by itself when the coding stage starts, and in a window 26 rows or taller it opens the panel too.

The fix does two things. It splits the changes by file first, and it always steps past a line it doesn't recognize. The second part is the one I care about, because it holds even when the first part misses something.

For a last check I fed both versions the pull request that contains the fix. It touches eight files.

![Terminal output: the old code handles one file in 0.9 ms but is killed after 20 seconds on eight files, which the new code splits into 25 sections in 5.4 ms](baton-diff-splitter-before-after.png)

*The old and new code on the same changes, run on 24 December 2026. The 20 seconds is where I cut it off. A loop like this has no finishing time.*

So the old Baton couldn't have shown me its own repair.

## The line breaks I didn't know about

The first version of the fix had a hole. It looked for headers at the start of a line, and JavaScript's idea of a line is broader than Git's. With [the multiline flag on](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion), `^` also matches after a carriage return and after two Unicode separators most people will never type.

That means text inside a changed line could pose as the start of a new file, and whatever came after it could vanish from the view. I'm supposed to approve code from that screen, so hiding lines is worse than freezing. Headers now only count after a real newline, and there's a test for each of the three odd ones.

## Picking a machine now picks a machine

The same update fixes something more embarrassing. Baton has a menu for choosing which of my two Strix boxes does the coding. Until Wednesday it changed the label on screen, and my router went on choosing the box itself.

Now the choice goes along with each request. If the box can't serve it, I get the reason instead of a silent swap. Switch in the middle of a job and it applies from the next round.

That one's less proven. A full practice job ran on the first box, and selecting the second box picked the model loaded there. I haven't run a full job after switching, or switched back mid-job outside of a test. It also needs a matching change to my own router, so it won't do anything for you yet.

## Where it stands

The 53 tests covering the changed parts pass; I reran them for this post. The [pull request](https://github.com/itrimble/baton/pull/20) also records 38 failures in the full screen test run of 1,955. The files with failures were run again on the old code, and nothing failed only on the new version. I still don't love having 38 of them.

The Qwen4 build has since finished all five of its milestones on the patched copy. That doesn't help anyone on 0.3.0 yet. In a normal-sized window it'll still open that panel by itself, and it'll still be one extra file away from the same frozen screen.

## Sources

All opened on 24 December 2026.

- [Baton pull request 20](https://github.com/itrimble/baton/pull/20): the fix, its tests, and the full test run I'm quoting.
- [Baton 0.3.0](https://github.com/itrimble/baton/releases/tag/v0.3.0): I compared its source with the old code and read the script that builds the downloads. I didn't install one and freeze it.
- [OpenCode's version of the function](https://github.com/anomalyco/opencode/blob/dev/packages/tui/src/util/diff.ts), which still had the old loop when I read it.
- [MDN on `^` and `$` in regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion) and [on JavaScript's line terminators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar).
