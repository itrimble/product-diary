---
project: Daily Story
title: Vulkan Writes Faster, ROCm Reads Faster on Strix Halo
summary: I benchmarked three local AI models on one Bosgame lab computer with two graphics drivers, and the faster one depends on reading or writing.
format: longform
stats: Result cards = 18 | Repeats per card = 3 | Vulkan writing lead = 12-15% | Boot-four levels with no frame = 4 of 5
---
Wednesday's headline is a comparison I'd put off for too long. On my Bosgame M5 lab computer I ran three local AI models through two graphics drivers, ROCm and Vulkan, and the faster one depends on the job: Vulkan writes answers faster, while ROCm sometimes reads a long prompt faster. The rest of the day was catch-up, including a Butcher Bay freeze and a lost Steam Deck build tool.

## AI Benchmark Suite: Vulkan writes faster, ROCm reads faster

The question had nagged me all week: which driver should the first Bosgame box, strix1, use for the local models I run for coding and chat? [Yesterday's AI Benchmark Suite entry](/aibenchmarksuite/2026-12-01/) had real coding runs, but I hadn't isolated the driver. This time I did, with 18 new result cards, each a three-repeat run of the same synthetic test.

Writing speed was the clean part. In tokens a second, ROCm against Vulkan:

| Model | ROCm | Vulkan |
|---|---|---|
| Inkling 2 Mini | 22 | 25 |
| Qwen3.8 Flash-Next | 27 | 31 |
| GLM 5.3 Flash | 17 | 19 |

Vulkan led by 12 to 15 percent every time, and it kept the lead with 8,192 tokens of conversation already loaded (Inkling managed 27 on Vulkan against 21 on ROCm). If you chat with a model and watch the answer stream in, that's the number you feel.

Reading a prompt was messier. At 512 tokens, Vulkan won on Inkling (552 against 505) and Qwen (630 against 578), but ROCm took GLM by a wide margin, 260 against 205. At 8,192 tokens Vulkan pulled far ahead on Inkling (491 against 339) while ROCm edged Qwen (633 against 601). One ROCm Qwen run swung between 433 and 650 across its three repeats, so I wouldn't lean on that figure at all.

Getting the long-context runs took a two-line fix. My benchmark wrapper wasn't passing the depth setting to llama-bench underneath, so the "deep" runs weren't deep until it did. The dashboard also gained a card that lists which model endpoints run on each host, and I gave the README and lab manual a documentation pass, then rebuilt the PDF and EPUB.

This is one machine, one quantisation per model, and a synthetic test. I haven't checked whether the faster driver changes answer quality, I haven't repeated any of it on strix2, and the coding runs from yesterday weren't redone on either driver. Treat it as a map of where to look, not a verdict. The [first round of Bosgame speed numbers](/bosgame-m5-speed-results-butcher-bay-game-mode/2026-11-24/) is the baseline for how these boxes behaved.

## Bosgame M5: fast presets that I haven't timed

The other half of the lab work is the model menu. The [Bosgame M5 entry](/bosgame/2026-12-02/) records that the preset table grew several rows: Inkling 2 Mini now has an agent version with medium reasoning and a fast one with minimal thinking, GLM 5.3 Flash has fast presets for one box and for two, and Qwen3.8 Flash-Next gained two Vulkan rows, one with a draft model. The serving script also refuses Halogen rows outright, because the standard server can't read that checkpoint format.

![The model library row for a Halogen Qwen3.8 Flash-Next model, with one host showing Load and another reporting files missing](bosgame-model-library-halogen-row.png)

*The model library's Halogen row, from a screenshot saved with the lab manual on 2 December 2026. Look at the grey Load button on the left with "Files missing on this host" under it, and the "Tight" memory warning on the right.*

That screenshot is the refusal in action. One host can't load the model because the files aren't there, and the other warns it would be tight at roughly 113 GiB against 112 free. I like that the tool says so up front instead of letting me wait for an error.

None of the new presets has been run end to end today, and I didn't rerun the draft-model tuning from [29 November](/aibenchmarksuite/2026-11-29/). So the presets are a convenience for now, not a measured speedup.

## Escape from Butcher Bay: the freeze is an empty object

My Mac conversion of Escape from Butcher Bay still freezes on its first real level when I reach it through my test shortcut, even though the game's own menu loads the same level fine. [Yesterday's finding](/escape-from-butcher-bay/2026-12-01/) put the blame on the shortcut. Today I wrote up the probe evidence, and the [Butcher Bay entry](/escape-from-butcher-bay/2026-12-02/) has the detail.

The call site was hit 12,928 times with a good object. On hit 12,929 the object was empty: 128 bytes, zero in all 32 of its words. The call went to a bogus target, the game's guard skipped it, and frames fell from about 23 a second to none. Upstream, a saved register in the thread-creation routine came back as zero, though earlier calls through the same routine kept it. I couldn't find the instruction that wiped it, so I can't say whether that's a bug in my translation or a quirk of the original.

A separate rail level stays black through one load command and draws through another. I ran both side by side and they matched at 59.94 against 60.00 frames a second, with the same shader counts. Brightness alone isn't failure.

![A contact sheet of six Escape from Butcher Bay levels, from the prison area to the cryo pyramids](butcher-bay-level-sweep-contact-sheet.jpg)

*A six-level contact sheet from the Mac conversion's level sweep, a file saved on 1 December 2026 and committed with the project's Deck write-up. It shows the early levels do draw; it doesn't show the freeze.*

The batch sweep was still on its fourth boot when I stopped. Boots one to three held about 60 frames a second on every level, though one reported its load as still in progress. Boot four produced no frame for four of five levels, and I haven't explained that. I also left the largest log, an 11 GB run, out of the repository.

## Eternal Darkness: the Deck build lost its tool

Nothing new reached the game, but the way I build the Steam Deck version changed under me. The [Eternal Darkness entry](/eternal-darkness/2026-12-02/) explains it. The Deck needs a build made against an older system library, and the reliable way was a Fedora 42 container in Docker Desktop. Docker Desktop is gone from the MacBook Pro, and the source folder wasn't in the old containers either. The finished package was intact, and its program matched the old container's output down to the checksum.

I rebuilt the container with Apple's own container tool, version 1.7.1, running the Intel Fedora image through Rosetta with six processors and 8 GB of memory. The configure step ran cleanly (142 chunks, 2,403 steps). I stopped there. The full compile hasn't happened, so the new setup hasn't proven it makes the same game. Until it does, the package I [tested on a real Deck on 30 November](/eternal-darkness/2026-11-30/) is the only one I trust.

## Epochs of Power: the first thing you can click

The [Epochs of Power entry](/civclone/2026-12-02/) covers two prototypes built by local models. One is a plain JavaScript hex-map game split into about nine small files, with 12 tests that I ran and that pass, including a 30-turn run against computer players. I haven't played it by hand.

![A hex map at turn 10, 3280 BC, with a city called Vardholm and a research bar for Agriculture](epochs-of-power-halogen-built-world-view.png)

*The Halogen-built game's world view at turn 10, from screenshots committed to the project on 2 December 2026. Notice the Conquistador-style look; it's not an Epochs of Power design.*

A caution, repeated from the entry: that screenshot looks like the Conquistador game from my model benchmarks, and I haven't traced how it ended up in this project. A third commit added roughly 76 files of image-model experiments, including black-image baselines. I haven't opened them.

## mac-bin: eighteen background jobs on file

The [mac-bin entry](/mac-bin/2026-12-02/) is the least glamorous. The rebuild kit now holds copies of the 18 launchd definitions that run my Mac mini, plus a starter handover note. A text search for keys, tokens and passwords found nothing, but that's a search, not a secrets scan. It doesn't restore anything: several jobs point at scripts on the network drive, which a fresh Mac won't have mounted, and the restore side still needs a step to load them.

## Where this leaves tomorrow

Coverage was thin today. Several MacBook Pro checkouts couldn't be read, so I can't call the whole fleet quiet, and I deliberately left out the fleet-operations notes and unverified benchmark drafts.

The most useful lesson is about benchmarks: a driver "winner" turned out to be three winners, and one wrapper bug had been making the deep runs shallow. Tomorrow I want strix2 to repeat the same 18 cards, so I know whether the split is the driver or my one box. After that, a full compile in the new Eternal Darkness container, and a look at what boot four is doing to Butcher Bay.

## Sources

I opened both pages on 3 December 2026 to confirm they load and say what I describe. I didn't read either in depth, and the benchmark numbers above come from my own result cards, not from these pages.

- [llama.cpp on GitHub](https://github.com/ggml-org/llama.cpp), home of llama-bench, the tool my benchmark wrapper calls
- [Apple's container tool on GitHub](https://github.com/apple/container), the replacement build environment for Eternal Darkness
