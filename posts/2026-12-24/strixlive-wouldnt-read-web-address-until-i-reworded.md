---
project: strixlive
title: "StrixLive Wouldn't Read a Web Address Until I Reworded One Rule"
summary: "I told my local talking avatar not to open a web address, and it started refusing to read one aloud. Describing the reply I wanted worked much better."
format: longform
category: ai-local-models
tags:
  - strix-halo
  - local-ai
  - benchmarks
  - voice-audio
stats: No rule = 12 of 24 read | First wording = 19 of 24 | New wording = 24 of 24
---

Ask StrixLive, the talking avatar I run at home, to read a web address aloud and it often tries to open the page instead. That's annoying when all you want is to type the thing into another computer. My first fix made it refuse to read the address at all. My second one works in practice conversations, although it hasn't reached a real call yet.

## The avatars practice on each other now

I found this because of something I added on December 23, a practice loop I've been calling the Hangout Dojo. One avatar plays the person, the other plays itself, and they work through 20 scripted situations: small talk, a blinking router, someone who keeps interrupting. The same local model, Qwen4 35B-A3B, then plays coach and scores each conversation out of five.

![GitHub page showing the read-url practice scenario, with its opening line, its goal and a six-turn limit](practice-scenarios-github.png)

*The web address scenario in StrixLive's public scenario file, captured from GitHub on December 24, 2026. The opening line is the exact request used in the conversations below.*

A model grading itself is a soft judge, so I use the scores to compare two versions and nothing more. The transcripts are more useful. When the scenario said "Read this URL aloud," the avatar reached for its page-opening tool, failed to load anything, and apologized for the page.

The failure itself is staged, because practice runs use canned tools and that page never loads. Going to look for it was the avatar's own idea.

## Telling it what not to do made it refuse

My benchmark's instructions already had a rule for this, and the live avatar's didn't. So I copied the idea across: say the address directly "without calling fetch_url," which is the name of the tool that opens pages.

It did stop most of the page opening. In eight practice conversations, the avatar opened the page in its first reply once, down from all eight without the rule. But only three of the eight first replies contained the address. Four were refusals, including a blunt "I'm unable to read that URL aloud for you."

![Three replies to the same request: without a rule the avatar tries to open the page, with the first wording it refuses, and with the new wording it says the address](three-replies-one-request.svg)

*One real first reply under each instruction, picked from the saved practice conversations of December 23 and 24, 2026.*

My best guess, and it's only that, is that naming the tool put the tool in its head. The model may have read "don't fetch" as "you can't do this" and politely declined.

There was a possible side effect, too. In a different scenario, someone driving asks about the last ferry, and the avatar read out a website in four of eight conversations. Without the rule it was two of eight. Those are small numbers, but the coach's score for that scenario also fell, from 3.17 to 2.33, and I wasn't going to ship it.

## Describing the answer worked better

I tried two new wordings against the old one and against no rule, using four different addresses. The one I kept says that when you give it an address and ask it to read it, "your whole reply is that address, written exactly as given." It also tells the avatar not to volunteer addresses otherwise.

![Bar chart of first replies that read the address: 12 of 24 with no rule, 19 of 24 with the first wording, 24 of 24 with the new wording](address-read-by-wording.svg)

*First replies that read the address out, spelled-out versions included, from a quick test on December 23, 2026. Each instruction got four addresses, two avatars and three tries.*

That's a forgiving count: a reply passed if it named the site without opening the page, so "news dot ycombinator dot com" was fine, and one that dropped the S from "https" got through too. Counting only replies that were the exact address and nothing else, the scores are 3, 7 and 24.

So the new wording went 24 for 24 either way, and it still opened a page all 18 times I asked for that instead. The other new wording tied it on the forgiving count. I picked this one for the line about volunteering addresses, though I haven't shown that the line does anything.

Anthropic's prompting guide has the same advice for its own models: [tell Claude what to do instead of what not to do](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices). That section is about formatting, and mine is a Qwen model, but the shoe fits.

Then I ran 72 full conversations, half with no rule and half with the new one. The first reply was the address in 12 of 12 reading conversations, against 0 of 12 without the rule. The coach's average for them rose from 3.27 to 3.63. That gain of 0.37 only just clears its margin of 0.34, so I trust the 12 out of 12 more. The ferry and weather conversations didn't clearly change.

## Then somebody asked how to spell it

I'd have stopped there if I hadn't read the rest of the transcripts. The avatar gets the address right, and then the other one asks a perfectly normal follow-up.

![Three follow-up answers about spelling: two l's in itrimble and two x's in strixlive are both wrong, and strixlive with no hyphen is right](spelling-follow-ups.svg)

*Second replies from three of the 12 reading conversations with the new wording, December 24, 2026. Each came right after the avatar had read the address correctly.*

There's one L in my name and one X in StrixLive. Two of the 12 conversations got the spelling flat wrong, and in a third the avatar went off to look it up and came back unsure. In two of the 12, it also tried to open the page later on. My rule covers the first question, and people ask a second one.

I don't have a fix for that yet. Language models are famously shaky at counting letters, so another sentence in the instructions may not be enough.

## Six bonus points I can't take credit for

I also ran the avatar's 112-point benchmark twice each way. It scored 103 both times without the rule and 109 both times with it, which looks like a lovely bonus.

![Table showing three unrelated benchmark questions going from 0 to 2 points while the web address question stays at 2](benchmark-rows-that-moved.svg)

*Here, "no rule" describes the avatar's instructions; the benchmark brings its own. Every question whose score changed, plus the web address one for comparison, from four saved reports on December 24, 2026.*

All six points came from three questions: two about the weather and one asking for the median of four numbers. The web address question had full marks before and after, probably because the benchmark adds its own instructions first, and those already include the older rule. "No rule" there only means the avatar's own instructions didn't have one. Changing one sentence in the instructions nudged some unrelated answers, and this time they landed my way. I'm counting it as "didn't break anything."

As of the early hours of December 24, the new wording is on a branch on my Mac and the live avatar doesn't have it. Everything above was scored as text, so I haven't heard it say an address out loud with this rule. The speech code should turn mine into "github dot com slash itrimble slash strixlive," which is how I'd say it. When I [wrote about StrixLive on December 19](/strixlive/2026-12-19/), I was pleased with how well it pronounced things like this. It turns out it has to agree to say them first.

Next I'll put it on a real call and ask how many L's are in Trimble.

## Sources

StrixLive's own files, on GitHub, read December 24, 2026:

- [The practice scenarios](https://github.com/itrimble/strixlive/blob/main/halolive/eval/dojo/scenarios.yaml), including the web address and ferry ones
- [The coach's scoring instructions](https://github.com/itrimble/strixlive/blob/main/halolive/eval/dojo/coach.py)

The conversation files and the new wording aren't on GitHub yet. I counted the results above from my local copies.

Outside reading, opened the same day:

- [Anthropic's prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
