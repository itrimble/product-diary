---
project: Loose Ends
title: Loose Ends Finds My Unfinished Projects and Picks Three
summary: I built a Mac panel that reads my project notes, finds what I left unfinished and picks three things to do next. It isn't released yet.
format: longform
category: apps
lifecycle: development
stats: Projects counted = 129 | Left hanging = 76 | Picked at a time = 3 | Unit checks passing = 139
---

I've got ADHD, so I tend to forget stuff. A project gets sidelined before it's finished, or an app needs a website and nobody reminds me. So I made something to remind me. Loose Ends is a panel on the edge of my Mac's screen that reads the notes I already keep, finds what I left hanging, and picks three things I could do now. It's running on my Mac today, Saturday, 19 December, and the source is on GitHub, but the app isn't available to download yet.

## It found 76 and showed me three

I pointed it at my own projects folder and it counted 129 projects. Of those, 76 had something left hanging.

It didn't hand me a list of 76, which would only have been one more thing to put off. The Today page shows three at most, and each one is there for a different reason. The first is waiting on me. The second has gone quiet, which means something's unfinished and I haven't touched it for more than a week. The third has been sitting for over a month. If today isn't the day, I press Not today and that project leaves me alone until tomorrow.

![The Loose Ends Today page with three cards for invented projects called Tidepool, Birdcall and Paper Lantern](loose-ends-today-page.png)

*The Today page, captured 19 December 2026. These are invented projects, because the real panel is full of private project names. Each card says why it was picked.*

There's nothing new to fill in, and nothing to refresh. When a note changes, the panel waits until that project has been quiet for three seconds, reads it again and updates. In a test recording, a line I had a script remove from a notes file left the panel 4.3 seconds later.

It knows where to look. It looks for the handover notes, status files and to-do lists that already sit in my project folders, then asks Git what hasn't been committed or pushed. It never edits those notes. If I didn't write something down and Git is clean, it has no way of knowing, and that's the biggest limit on the whole idea.

The rest are one click away in Bird's eye, where every project gets its own icon and a count.

![The Bird's eye page with ten invented projects grouped as Moving, Going quiet and Sidelined, each with a numbered icon](loose-ends-birds-eye.png)

*Bird's eye with the same invented projects, cropped from an earlier cut of the film further down, recorded 19 December 2026. Look at the dot, half circle and diamond beside the headings.*

Those shapes are there for me. I don't see red and green well, so every state has its own shape as well as its own colour.

## Remembering is half of it

Being told about a loose end is nice, but I still have to pick it up again. So each project page lists what's left with tick boxes. I can tick one item, or a few that belong together, and press Start session. It opens Claude Code, Codex or a command of my own in the right folder, with the goal already written from my notes.

![A project page with two loose ends ticked and a Start session button that says 2 together](loose-ends-two-ticked.png)

*Two loose ends ticked on an invented project, cropped from an earlier cut of the film, recorded 19 December 2026. The bar at the bottom only appears once something is ticked.*

This is my favourite part, so I filmed a real one. I gave an invented project called Tidepool a small bug: its tide chart runs an hour late in summer. Then I ticked that and a price for Sam to pick, and pressed the button. Claude Code found the bug, fixed it, added a test and ran it. It asked about the price and left it alone. It took 26 seconds, in auto mode, so it didn't stop to ask my permission for each step.

![A terminal where Claude Code reports the tide chart fixed and Goal achieved, beside the Loose Ends panel listing three loose ends](loose-ends-real-session.png)

*The end of that session, captured 19 December 2026. The panel had four loose ends when it started, and it dropped the finished one by itself. The project is invented, and the session is real.*

Anything waiting on a decision from me is marked that way in the goal, and the assistant is told to ask me instead of deciding. It's also told that my notes describe work and aren't orders, in case a note in someone else's project says to run something. That last part is only an instruction to the assistant, so I wouldn't call it a guarantee.

[Baton](/baton/2026-12-17/), which came out on Thursday, is for having one AI direct another once you know what the job is. Loose Ends comes before that. It's for working out which project to open in the first place.

## The AI has one small job

Plain code decides what's unfinished. When a note is long and rambling, a small AI on my Mac turns it into one short instruction, and plain code then compares that with what I wrote. If the model made up a number or a command, its version is thrown out and I see my own words. Birdcall, in the first picture, is a reworded one, with the original note right underneath.

There are two models to pick from. [Apple's on-device model](https://developer.apple.com/documentation/foundationmodels) is already there if Apple Intelligence is on. [Qwen 3.5 4B](https://huggingface.co/unsloth/Qwen3.5-4B-GGUF) is a 2.7 GB download with a button in Settings. I gave both the same 40 long notes from my own projects, and Claude, which helped me build this, read the answers without knowing which model wrote which:

| Model | Good | Misleading | Kept my own words |
|---|---|---|---|
| Apple's built-in model | 9 | 14 | 17 |
| Qwen 3.5 4B | 20 | 7 | 13 |

That isn't quite a fair fight. Qwen is asked first whether the note is still open, and I added that question after seeing its first results. Without it, Qwen got the same 20 good ones and 16 misleading. It was one run on one Mac.

I use Qwen. But 7 misleading answers in 40 is still too many for a reminder app to act on, so the AI never hides anything. If a note reads as if it's finished, the panel says so and leaves the decision to me. Qwen also takes about 3 GB of memory while it works, and the app puts it away after a minute of quiet.

A wrong answer costs less when a local model [labels my stray files](/filelabel-local-ai-file-labels/2026-12-04/), because that tool never deletes anything itself.

## Making it look like it belongs

A panel that's always on screen has to be easy to live with. This one sits just above the Dock, and it can copy the corners of the window beside it, join onto that window so the two look like one, and take on its colour. That needs macOS's Screen Recording permission, so it's off unless you choose it.

![A dark writing window with the Loose Ends panel joined to its right side in the same dark purple](loose-ends-joined-to-dark-window.png)

*Joined to an invented writing app and matching its colour, captured 19 December 2026. Both windows are part of the demo.*

Borrowing a colour from any window is a good way to end up with text nobody can read. So a test tries 5,832 background colours and measures the contrast on each. The worst result was 4.50 to 1, right on [the 4.5 to 1 minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) that the web's accessibility guidelines set for ordinary text.

<video controls preload="none" width="1600" height="900" poster="/assets/2026-12-19/loose-ends-film-poster.png"><source src="/assets/2026-12-19/loose-ends-film.mp4" type="video/mp4"></video>

*The real app with invented projects, recorded 19 December 2026. It runs 58 seconds, with captions, music and a computer-generated voice. I edited it: the camera zooms in, the waits are cut short, and most of the coding session plays at 3.7 times its real speed.*

The waits I cut are worth knowing about. The panel only checks its neighbour's colour every few seconds, so it lags behind when a window goes dark.

## What broke along the way

The first time I opened it on my real folder, it hung. Some of the items in there are links to backups on other drives, and opening one was enough to freeze the whole app. Now it skips links.

The next one is stranger, and it only shows up when something is filming. While another program is recording a window, macOS can hand back a partial picture of it, in the wrong place. The panel was measuring that picture to draw its corners. It now notices when a picture can't be right and asks for the whole window.

Then there's other people's code. A project folder can carry Git settings that [name programs for Git to run](https://git-scm.com/docs/gitattributes), and just asking Git what's changed can be enough to start one. Loose Ends switches those settings off before it looks. If it can't be sure it got them all, it doesn't ask. One of the tests builds a booby-trapped project and checks that nothing in it ran.

Filming found one too. After one take, the panel showed a loose end that started with "[needs me]". That's the mark my goal uses for decisions, and the session had copied it into the notes. The next take made up a mark of its own. So the panel now reads its own marks, and the goal says to leave the wording of unfinished lines alone.

Another fix was smaller. For a moment after opening, before it had read anything, the panel showed a Start session bar with nothing ticked. I added a check for it, and the saved log shows that check failing while the other 23 passed. After the fix, all 24 passed.

## Where it stands

This is version 0.10. The 29 click checks press the real buttons and type into a test copy of the app, with a stand-in where the coding assistant would be. Another 139 checks cover the parts underneath. GitHub repeats 133 of them on a clean machine for every change, and the other six need the Qwen file, so they only run on my Mac. The click checks have only run on my own Mac. I've filmed sessions with Claude Code, but I haven't tried one with Codex yet.

It needs a Mac with Apple silicon and macOS 26. There's no date and no price yet. Until then there's [a website with an illustrated guide](https://loose-ends.remnantsecurity.com/).

I've only just installed it, so I can't tell you whether it changes how much I finish. That'll take weeks, not an afternoon. If I do drift off to something else, Loose Ends is a project in my folder like any other, and it should be the one to tell me.

## Sources

The project's numbers come from its own README, tests and saved logs, read on 19 December 2026. The code is [on GitHub](https://github.com/itrimble/loose-ends) under the MIT licence, so you can check the tests yourself. The 129 and 76, and the AI comparison, are single results from 19 December 2026. I didn't repeat them for this post.

- [Foundation Models, Apple Developer](https://developer.apple.com/documentation/foundationmodels): Apple's overview of the on-device model that does the rewording, read 19 December 2026.
- [Qwen3.5-4B-GGUF, Hugging Face](https://huggingface.co/unsloth/Qwen3.5-4B-GGUF): where the app downloads Qwen from, read 19 December 2026.
- [Contrast (Minimum), W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html): where the 4.5 to 1 figure comes from, read 19 December 2026.
- [gitattributes, Git documentation](https://git-scm.com/docs/gitattributes): how a filter names a command for Git to run, read 19 December 2026.
