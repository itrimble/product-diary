---
project: Bosgame M5
title: Bosgame M5 Gets Fast Presets for Inkling and GLM
summary: My two small AI computers now have one-click fast setups for two models, plus a first draft of a speed trick that guesses ahead.
---
My two small AI computers got a tidier menu today. The list of ready-made model setups now includes quick versions for the two models I use most for coding, so I can pick "fast" instead of remembering a page of settings. It also stops me loading a model on a server that can't read it, instead of letting me wait for an error. I haven't timed the new setups against the old ones, so for now they're a convenience, not a measured speedup.

The list is a plain table of presets, and it grew several rows. Inkling 2 Mini has an agent version with medium reasoning effort and a fast one with minimal thinking, the community workaround for its habit of overthinking. GLM 5.3 Flash has a fast preset for one box and another for two, both using flash attention, an 8-bit memory cache and the model's own draft head predicting two tokens ahead. Qwen3.8 Flash-Next gained two Vulkan rows, one of them with a draft model. Halogen's own checkpoint, libstrix and the two-box DeepSeek setup have rows too, with notes on what each can't do.

The serving script now refuses Halogen rows outright, because the standard server can't read that checkpoint format, and the table's header comments explain the engine column. A separate commit packaged the draft-model tuning from [29 November](/aibenchmarksuite/2026-11-29/): an edited copy of the serving image's speculator (137 lines), plus the 32,768-token shortlist that covered 99.74 percent of my held-out code. The big model still verifies every guess, so only what the small one may propose changes.

Another commit added a draft of a two-computer blog post and a local AI lab manual, 44 files in all. I've left those for later. None of the new presets has been run end to end today, and I didn't rerun the speculator today. Its numbers are the ones from 29 November.
