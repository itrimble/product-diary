---
project: Daily Story
title: Build Fleet's Bad Memory Tip and My Bloated Photo Converter
summary: Build Fleet told me to close its own AI, my MacBook photo converter made files seven times too big, and Grok Bot's notes fixed my error.
format: longform
stats: Told to close the AI = 32 times | Photo copies before = 549 MB | Photo copies now = 105 MB | Scheduled routines = 58
---
Two small programs I'd stopped paying attention to turned out to be running on settings nobody had checked. Build Fleet, which shares build jobs among my Macs, told me to close the AI that picks where jobs run, and my MacBook's photo converter turned 76 MB of iPhone pictures into 549 MB. Both are fixed, mostly. A third note quietly corrected me too.

## Build Fleet kept offering to shut down its own brain

Three video builds sat waiting on my Mac mini for memory. The queue's advice was to close the biggest program and get 7 GB back, and the biggest program was the server that runs the AI Build Fleet asks when it needs to choose a computer. A coding assistant relayed the tip and offered to act on it. It hadn't touched anything, thankfully. The full story is in [the Build Fleet entry](/build-fleet-kept-telling-me-close-its-own/2026-12-22/).

![Summary card of one waiting video build: told 32 times to close the AI server, 21 times to close python, then three checks with no suggestion before it ran on the Mac mini](build-fleet-memory-advice-one-job.png)

*One waiting video build's advice, summarized from the queue's log on 22 December 2026, between 4:18 and 4:36 pm. Notice that the second bad tip appeared the moment the first one was blocked.*

The second tip was to close `python`, which is a name, not an answer. On the mini it was my voice server, the thing that reads me a short summary when a coding job finishes. So the queue now skips its own model servers, and it won't suggest closing anything whose name is only a bare language runtime like `python`, `node` or `java`.

| What the queue said | Times on one job | Memory | What it actually was |
|---|---|---|---|
| Close the AI server | 32 | 7.0 GB | The AI that picks a computer |
| Close `python` | 21 | 3.3 GB | My voice server |
| No suggestion | 3 | | Job then ran on the mini |

I went back through the logs on both Macs afterward. Since 23 October, 293 waiting jobs had been handed a memory tip, and 237 of those included at least one aimed at a model server or a bare runtime name. I can't say all 237 were wrong. The logs don't record what each `python` was doing. What bothers me is that the pattern sat there for two months and only got fixed because an assistant took the advice seriously.

![Terminal output comparing old and new advice: the old code suggests closing the AI server in all three cases, the new code gives no suggestion twice and suggests closing Notes once](build-fleet-memory-advice-before-after.png)

*The old and new advice code run on the same made-up list of three programs on my MacBook, 22 December 2026. The sizes are invented; the point is that closing Notes is still suggested when it's enough.*

The fix has a cost. The queue will sometimes say it's out of memory and stop there, and I'd take that over a confident wrong answer. It also isn't smart yet: the new version still suggested closing a whole virtual machine and part of Apple's malware protection when I fed it names from the old logs. The change is running on the mini but isn't committed, and one unrelated memory test fails on my MacBook tonight. It fails on the old code too and passed this afternoon, so I don't have an explanation. This builds on the [lost-job work from Monday](/build-orchestration/2026-12-20/) and on [the day I retired the Build Fleet app for Conductor](/conductor-the-21-hour-wait/2026-12-20/).

## The MacBook's photo converter was optimizing the wrong thing

Since 11 December, my MacBook has converted new iPhone photos landing in Downloads into PNG, checked the result, and deleted the original. The 27 photos currently in that folder arrived as 76 MB. As PNGs they took 549 MB. The [MacBook entry](/macbook-turned-76-mb-iphone-photos-into-549/2026-12-22/) has the whole walk-through.

I attacked it in the obvious order. The converter's built-in tool writes PNGs with the fastest, laziest compression setting, so I repacked the files with oxipng, a free lossless optimizer. That cut 549 MB to 416 MB, about 24 percent. Then I looked at the number again and admitted that five times the original size was still silly. Switching to JPEG at quality 80 brought the 27 photos to 105 MB.

![Terminal table for one test photo: a 2.8 MB HEIC becomes a 25.1 MB PNG, 18.9 MB after oxipng with no pixels changed, and a 5.2 MB JPEG with 86 percent of pixels changed](photo-size-and-pixel-check.png)

*One 24-megapixel test photo through each conversion step on my MacBook Pro, 22 December 2026. The bottom line is the awkward one: the oxipng step made no difference to the JPEG.*

That bottom line is the embarrassing part. oxipng doesn't change a single pixel, so the JPEG came out byte for byte the same with or without it. The converter was spending roughly 13 of its 15 seconds per photo on a step that exists only to be discarded.

![Terminal log of the converter turning a 2.8 MB test HEIC into a 5.2 MB JPEG in about 15 seconds](converter-test-run-jpeg.png)

*The updated converter running on a test copy at 4:35 pm on 22 December 2026. Nearly all of the 15 seconds goes to the squeeze that nobody needs now.*

JPEG isn't free, either. In my test it changed 86 percent of the pixels, never by more than 28 steps out of 255 in any color channel. I picked quality 80 from a single photo and haven't compared results at full size, so don't read it as a recommendation. And no real photo has arrived since the change, so only test copies have gone down the new path. The script also crashed 455 times between 19 and 21 December with "Interrupted system call" while listing the folder. It retries every two minutes, which is why I never noticed. I haven't found the cause.

## Grok Bot's notes caught a mistake of mine

The third entry of the day is the quiet one. On Monday I [reported](/grokbot/2026-12-21/) that a package-tracking assistant had moved from one daily check to two. The notes I'd read said so. [Tuesday's refresh](/grokbot/2026-12-22/) compared them against the live schedule and found I'd had it backward. It had checked at 8 am and 6 pm since at least 17 December, and the notes still said 9 am. The count of 58 scheduled routines didn't move.

Otherwise it was a calm morning. The Mac mini answered a remote login on the first try after a restart on Monday evening. The graphics card price checker was due to run for the first time Monday, and I still can't tell you whether it worked, because I read its routine notes and not its output. That folder has no version history either, so I compared changelogs and file dates, not diffs.

## Where this leaves tomorrow

The same thing went wrong in both big stories: a default that was reasonable the day it was written, and then nobody reread it. The queue's tip logic was fine until an AI server and a voice server became things I depended on. The converter's PNG step was fine until I bolted JPEG onto the end of it. The Grok Bot notes were right until the schedule moved and the notes didn't.

Neither fix is finished. The queue still guesses from process names, and I want it to work out what relies on what before it says anything. The converter's JPEG route hasn't met a real photo yet, and I'm uneasy that the converter deletes originals on the strength of a good copy. Keeping 76 MB of HEICs for a few weeks would've cost nothing. Tomorrow I'm committing both changes, finding out what's crashing the folder scan, and checking whether that graphics card price checker did anything at all.

The index for the day also carries a caveat: some MacBook checkouts couldn't be read, so I can't call the rest of the fleet quiet.

## Sources

- [oMLX on GitHub](https://github.com/jundot/omlx), for how a model server can unload a model while it keeps running, read 22 December 2026.
- [oxipng on GitHub](https://github.com/oxipng/oxipng), for what the lossless optimizer does, read 22 December 2026.
- [RFC 1950, the zlib format](https://www.rfc-editor.org/rfc/rfc1950.txt), for the compression-level field in PNG data, read 22 December 2026.
- [Apple: Using HEIF or HEVC media on Apple devices](https://support.apple.com/en-us/116944), for Apple's size claim about HEIC, read 22 December 2026.
