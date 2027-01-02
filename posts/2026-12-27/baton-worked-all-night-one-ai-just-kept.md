---
project: baton-agent_coding_harness
title: Baton Worked All Night, and One AI Just Kept Reading
summary: I let my coding app run overnight with two local AI models. One saved 28 pieces of work. The other saved one, then read for almost four hours.
format: longform
stats: Qwen4 pieces saved = 28 | DeepSeek pieces saved = 1 | DeepSeek reading without coding = 3h44m | Work set aside = 0
---
Baton, my app for getting AI models to write code, can now work through the night by itself. You give it a project and a time to stop. When it finishes your list, it picks its own improvements and carries on. I tried it on a game with two different models. By late morning one had saved 28 pieces of work. The other had saved one, and had spent nearly four hours reading without writing any code.

That mode is called Keep Going. It was merged into Baton today, but it isn't in the 0.3.0 download yet.

## The setup

The game is Remnant Shrugged, a first-person prototype that runs in a browser. It isn't available to play. [I wrote about it on Christmas Day](/remnant-shrugged-two-models-baton-milestones/2026-12-25/), when Qwen4 35B and DeepSeek V4.1 Flash had each built their own version of the first level.

This time I gave each one the next list for its own version: controller buttons, lighting, a new story, settings, better materials. The models run on two small computers in my house. Gemini, in the cloud, does the planning and reviews every piece before Baton saves it, so this isn't a fully local setup.

Qwen4 started at about 6:50pm on Saturday. DeepSeek was still busy with an older job and didn't get going until just after 1am. Both were told to stop at 5pm on Sunday, so they're still running as I write this, a little after noon.

![Timeline of the night: Qwen4 has 28 marks from 8pm to 11:40am, DeepSeek has one mark at 6:38am followed by a long block with no code written](baton-overnight-timeline.svg)

*Both runs from 26 to 27 December 2026, drawn from each game's saved history and DeepSeek's own session log. Look at the orange block.*

The late start means this isn't a race. It's still quite a picture.

## Qwen4 ran out of list at 4:35am

Nine pieces were on Qwen4's list, and it had them all saved by 4:35am. Then the new part of Baton kicked in. Gemini looked at the finished game, chose up to five things a player would notice, and sent them over one at a time. When those were done, it chose more.

By 11:40am there were 19 of these extras. Some were bugs, like a mouse click that fired your gun when you only meant to get back into the game. Others were about looks: a skyline pushed back across the harbour, or notes that no longer float in mid-air.

![The game's causeway before and after: a flat, bright skyline with hard-edged light beams on the left, a deeper blue harbour with cranes and soft light on the right](remnant-shrugged-causeway-overnight.png)

*The same spot in Qwen4's version, from the pictures the game's own check takes. The left was saved at 8:02pm on 26 December 2026, the right at 11:40am on 27 December.*

Gemini's note on the old skyline said it read "like flat neon lego boxes pasted directly behind the railing instead of a burning city across the harbour." Harsh, but look at the left side. The crane was already in the game, too. It had been hiding behind a tower with its arm poking out, so Qwen4 moved it into a gap.

![Baton's task list with finished milestones and extras, and the line Keeps going until 17:00, Improvements: 19 saved](baton-keeps-going-19-saved.png)

*Baton partway through extra number 20 at 12:22pm on 27 December 2026, drawn from the terminal's own output and cropped at the right.*

## DeepSeek read everything, eight times over

DeepSeek's first piece, the controller buttons, took about five and a half hours. The same item took Qwen4 an hour and a quarter. Slow, but it got there, and it was saved at 6:38am.

Next up was lighting. It started at 6:45am and I had it stopped at 10:30am. In between, it ran 185 commands, nearly all of them to read code, and changed none of the game's files.

The log shows why. A model can only hold so much at once. When it fills up, OpenCode, the project Baton is built on, [boils the conversation down to a summary](https://opencode.ai/docs/config/) so work can continue. DeepSeek filled up on reading, got summarized, lost the details, and went back to read them again. That happened eight times. It returned to the same engine file in every one of the nine stretches in between.

Qwen4's memory filled up plenty of times too. The difference is that it had usually written something down by then, and code in a file survives a summary.

What bothers me is that Baton had no idea. The screen said "coding", the model was busy, and nothing had failed. Baton is ready for outages and rejected work. A model that's hard at work getting nowhere isn't on its list.

## Notes first, then code

The fix was almost embarrassingly human. Claude, which was looking after the runs for me, put what DeepSeek had already worked out into a notes file. Then it added some rules to the brief: read the notes first, take one small task at a time, and write the first file within ten reads. DeepSeek's memory was cleared and it started over.

It didn't exactly leap into action. The first new file showed up at 11:24am, 46 minutes after it began. By 12:20pm it had added about 800 lines across six files. None of that has been tested or reviewed yet, so I'm calling it unstuck, not fixed.

That repair also lives in the game's instructions. Baton itself would still sit and watch the next one. Noticing that no file has changed for an hour seems like the obvious thing to add.

## Approved isn't the same as played

I'd love to end on 28 out of 28, but then I played it. I've been here before: [Bathypelagic passed every check](/bathypelagic/2026-12-11/) with a speck where its hero should have been. I shot at people and nothing happened, because bullets went straight through their legs. The bottom of a conversation was cut off in a smaller window. And the people still look like potatoes.

The potatoes weren't Qwen4's miss, since both models were told to leave the characters alone. The other two got past the game's automatic check and Gemini's reviews all night. Claude has since fixed them in a separate copy, so they don't count toward Qwen4's 28.

There's one safety net I still haven't seen work on a real job. If an extra is turned down twice, Baton is meant to put it aside and restore the files. That worked in a rehearsal with stand-in models. Overnight, nothing was turned down often enough to need it. Either Qwen4 had a very good night or Gemini is an easy grader, and after the leg thing I have my suspicions.

There's also a [new button for picking the stop time](https://github.com/itrimble/baton/pull/37), merged today as well. These two runs started before it existed, so I haven't used it for real.

So I trust Keep Going to use the hours, and I don't trust it to tell me how they went. The better question in the morning is when a file last changed. A busy screen won't answer that.

## Sources

All opened on 27 December 2026.

- [Baton pull request 36](https://github.com/itrimble/baton/pull/36): Keep Going, its rules and the rehearsal. It was written before these runs finished, so it still says there's been no overnight run with real models.
- [Baton pull request 37](https://github.com/itrimble/baton/pull/37): the stop-time button.
- [OpenCode's configuration docs](https://opencode.ai/docs/config/), for how it summarizes a long conversation.
- The times and counts come from the two games' saved histories, Baton's saved state and DeepSeek's session log on my Mac. Those aren't public.
