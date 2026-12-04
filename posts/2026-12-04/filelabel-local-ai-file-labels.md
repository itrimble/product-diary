---
project: filelabel
title: filelabel Puts a Local AI Label on Every Scratch File I Own
summary: I built a small tool that has an AI model on my MacBook describe each loose file on my Desktop, Documents and Downloads, and say whether I could delete it, without renaming or moving anything.
format: longform
category: ai-local-models
stats: Files labelled = 181 in 14 min 10 s | Warm speed = 2.0 s per file | Memory while working = 2.3 GB | Failures = 0
---

My Desktop, Documents and Downloads folders are full of files I can't identify: screenshots with timestamps for names, logs from bugs I fixed weeks ago, a document that might be the only copy of something. Today I built filelabel, a small tool that has an AI model running on my MacBook look at each file and pin a note to it: what it is, which project it belongs to, and whether it's probably safe to delete. It never renames, moves or deletes anything. The note is searchable from Spotlight, and the file keeps its name, its place and its modification date; what you see is a coloured tag and a comment in Get Info. It labelled 181 of my files in about 14 minutes, and its delete advice is confident, often useful, and sometimes plainly wrong.

## Why not one of the existing AI file tools?

I looked before I built. Every popular tool I found wants to rename or move your files, which is precisely the thing I don't want. A screenshot called "CleanShot 2026-12-04 at 16.59.40" is ugly, but other notes, scripts and chat threads point at that name, and an AI that renames it breaks every one of those links.

[ai-renamer](https://github.com/ozgrozer/ai-renamer) (2,137 stars on GitHub when I checked today) is a Node tool that renames files by what's in them, with Ollama or LM Studio. Its `--watch` mode renames new arrivals and, per its own README, leaves files that are already there alone. [AI File Sorter](https://github.com/hyperfield/ai-file-sorter) (1,950 stars) suggests categories and new names and moves files into folders after you approve the plan. [LlamaFS](https://github.com/iyaja/llama-fs) (5,832 stars) renames and reorganises, uses Groq's cloud by default with an Ollama "incognito mode", and its last push was in August 2025. Its README lists "find and remove old/unused files" under what's next, so a delete verdict isn't something it does yet.

[Zush](https://zushapp.com/) came closest. Its homepage says it can watch folders and add Finder tags and Spotlight metadata, and it costs [$48 once or $10 a month](https://zushapp.com/pricing). It's still sold as a renamer first, though, and I didn't find re-labelling when a file's contents change or any opinion about deleting on either page. I didn't buy it to check whether it will tag without renaming, so that part is an open question.

What I wanted was narrower than any of them. Leave the name alone, write a label on the file, write it again only when the contents change, and give me a yes or no on deleting.

## What filelabel writes on a file

filelabel is one Python script of about 400 lines. For each file it writes two things into the file's extended attributes, which macOS treats as Finder metadata: a comment line that starts with "◆ AI:" and carries a short title, the project, a one-sentence summary, the delete verdict with a reason, and the date; and one Finder tag, AI-delete-ok in green, AI-keep in blue or AI-unsure in yellow. My own comments and tags stay put, because only the AI line and the AI tags get replaced. Writing extended attributes doesn't change a file's modification date, which matters for the next part.

A file is labelled again only when its fingerprint changes: size, modification time, and hashes of its first and last megabyte. If I move or rename a file, filelabel finds the same fingerprint in its index and reuses the label without asking the model again.

To show it here I didn't point it at my real folders, which hold things that have no business on a blog. I made a throwaway folder with three files of my own: a fake build log for an app that doesn't exist, a short list of garden ideas, and a screenshot of the Calculator window saved under a CleanShot-style name. Then I ran filelabel on them with its state redirected to the same throwaway folder, so my real index never saw them.

![A Terminal window showing filelabel labelling three sample files, then printing the Finder tag and comment written on each one](filelabel-terminal-sample-labels.png)
*Three sample files made for this post, labelled at 17:00 on 4 December 2026 on my MacBook Pro. Notice the build log marked "keep" even though my prompt calls logs disposable.*

The demo told me two things I didn't plan for. The fake build log came back as "keep", with the reason that it "might be needed for debugging or reference", even though my prompt lists logs as disposable. And the garden notes were kept with a reason that argues the opposite ("not a permanent record"). All three titles and summaries were accurate. The reasoning behind the verdicts is a 4-billion-parameter model's best guess, and it reads like one.

## Picking a model small enough to forget about

The model has to run on demand, in the background, on a laptop I'm also working on. I gave filelabel its own copy of Ollama on a separate port, limited to one model and a 4,096-token context, with the model unloading five minutes after the last file.

Gemma 3 4B won. Warm, it takes about 2.0 seconds per file; the first file after a cold load took 3.6 seconds in my timing runs. It uses 2.3 GB while loaded and about 50 MB when idle. In the demo above the first file took 12.8 seconds, much slower than that 3.6-second cold figure, and I haven't dug into why.

Qwen3-VL 4B was my first pick, and it was wrong for this. It's a thinking model, so it spent 14 to 22 seconds per file reasoning to itself and sometimes ran out of its token budget before it produced an answer at all. It also taught me something about Ollama's defaults: at the default 32K context it loaded at 8.1 GB, against 3.7 GB with the context capped at 4K. A file label doesn't need 32K tokens of room.

I also tried Halogen Qwen3.8 Flash-Next on my Strix Halo lab, the pair of Bosgame boxes where I [compared Vulkan and ROCm](/vulkan-writes-faster-rocm-reads-faster-strix-halo/2026-12-02/) earlier this week. It managed about 2.5 seconds per file over the network, but the lab answers with a 503 while a benchmark owns the box, and a background labeller that fails whenever I'm benchmarking isn't much of a labeller. The model on the laptop won.

![A bar chart comparing seconds per file and memory use for Gemma 3 4B, Qwen3-VL 4B and the Strix lab model](filelabel-model-speed-memory.png)
*Model speed and memory for filelabel, measured on my MacBook Pro (M4 Max, 36 GB) on 4 December 2026; chart drawn from those numbers the same day. Qwen3-VL's bar is its 14 to 22 second range.*

## Four things that went wrong first

The first pass titled most of my screenshots "CleanShot screenshot". The model was reading the file name I sent along with the picture and trusting it over the picture itself. The fix was to send images and video frames with no name or folder at all. Since then it names what's on screen, which is how the Calculator capture above got "calculator" in spite of its name.

A dense log file then failed with an error from Ollama, because 6,000 characters of log overflowed the 4K context. Text is now capped at 3,500 characters.

Third, the delete verdicts flipped between runs. The same file would be "yes" one time and "no" the next at a temperature of 0.2. At temperature 0 with a fixed seed, I got the same answer three times out of three.

The fourth came from an automated security review of my own first commit. Downloads is full of files from strangers, and ffmpeg will happily treat a playlist file renamed to .mov as a playlist, which can make it fetch URLs or read other files. filelabel now restricts ffmpeg to local files, forces the demuxer from the extension, and caps how much it reads from text files and Office zips, so a zip bomb can't eat the memory. A disguised .m3u8 renamed to .mov now gives no frame at all, while a real .mov still does. The nine unit tests that guard comments, tags and modification dates still pass.

## 181 files later

The backfill over my three real folders labelled 181 files in 14 minutes and 10 seconds, about 4.7 seconds per file on average. Pictures were most of the work and most of the wait: today's log has 145 image labels averaging 4.7 seconds, and the slowest single file, at 16.1 seconds, was one of them. Video frames averaged 6.5 seconds, while PDFs, Office files and text came in around 3.3. Nothing failed.

The verdicts were 137 "delete" and 44 "keep", with zero "unsure". The model never once admitted it didn't know, which says more about small models than about my folders. When I checked the index tonight it held 186 files (140 and 46) because a few more had arrived since, and still not one "unsure". Spotlight finds all 186 when I search for the AI comment or the AI tags.

Some calls were odd. A photo of a monitor's on-screen menu was titled "PS5 settings menu". A Word walkthrough was marked safe to delete while the PDF copy of the same walkthrough was marked keep. A few Shortcuts files I made myself were marked delete-ok, which they very much aren't. The verdict is advice, and nothing in filelabel acts on it.

## The comment Finder wouldn't show

Here's something I only found while making the pictures for this post. The tag showed up in Get Info, as it should. The comment didn't, even though Spotlight indexed it and searches found it.

![Finder's Get Info window for the sample screenshot, showing the green AI-delete-ok tag at the top and an empty Comments box](filelabel-finder-get-info-tag.png)
*Before the fix: Get Info for the sample Calculator screenshot, captured at 17:01 on 4 December 2026. The green AI-delete-ok tag is there; the Comments box is empty even though the comment is on the file.*

That wasn't just the throwaway folder. Finder returned an empty comment for 15 of my real labelled files, while Spotlight found the comment on all 186. So I tested the obvious explanation: Finder fills that box from its own records, not from the file attribute filelabel was writing. Setting a comment through Finder itself, with a short AppleScript, made it appear in Get Info, and Finder wrote the same attribute along the way, so Spotlight kept working.

filelabel now does exactly that. It still writes the attribute, then asks Finder to set the same text, merging in any comment I wrote myself first. The catch is permission: macOS asks once before one app may control Finder, and when Hazel runs the script that prompt will belong to Hazel. If the answer is no, the label still lands where Spotlight can find it. A new command re-applied the stored labels to all 186 files in 57 seconds without asking the model anything, and 12 files picked at random each showed exactly one AI line in Get Info, with their modification dates unchanged. A new test drives the real Finder on a scratch file, bringing the suite to ten.

![Finder's Get Info window for a sample text file, showing the green AI-delete-ok tag and a Comments box that starts with the AI label](filelabel-finder-get-info-comment-fixed.png)
*After the fix: Get Info for a sample garden-notes file made for this post, captured at 17:17 on 4 December 2026. The comment now shows under Comments, below the same green tag.*

## What's left: the Hazel rule

The plan is for Hazel to run filelabel on any file that lands in those three folders or changes there. Because the labels don't touch modification dates, a rule watching "date last modified" shouldn't fire again on its own labels. That's the theory. I haven't set up the Hazel rule yet, so the trigger, and that no-loop behaviour, are untested. Everything above came from running the script by hand.

So filelabel today is a backfill that works, labels you can search, and delete advice I read as a second opinion, with my own Shortcuts files marked delete-ok as the reminder why. The model is small enough that I forget it's there. The Hazel rule is the missing piece, and now that the comment shows in Get Info, the label is something I can read as well as search for.

## Sources

The other tools, read on 4 December 2026:

- [ozgrozer/ai-renamer on GitHub](https://github.com/ozgrozer/ai-renamer): README and star count, including the `--watch` section.
- [hyperfield/ai-file-sorter on GitHub](https://github.com/hyperfield/ai-file-sorter): README and star count.
- [iyaja/llama-fs on GitHub](https://github.com/iyaja/llama-fs): README, star count, last push date and the "What's next" list.
- [Zush homepage](https://zushapp.com/) and [Zush pricing](https://zushapp.com/pricing): features and prices as listed. I didn't install or buy Zush.

All timing and memory numbers are my own, measured with Ollama 0.40.20 on my MacBook Pro on 4 December 2026. The Halogen figure is from a test against my Strix lab the same day.
