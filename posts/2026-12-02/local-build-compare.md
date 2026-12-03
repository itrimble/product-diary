---
project: Local Build Compare
title: Local Build Compare Checks Strix Halo 4X Game Builds
summary: While local models built competing Civilization-style games on Strix Halo, this side-by-side verifier made disk saves and screenshots overrule chat claims.
category: ai-local-models
tags: strix-halo, local-ai, agent-workflows, game-dev
---
When I put local models to work building competing versions of a Civilization-style strategy game on my lab hardware, asking them for a progress report stopped working almost immediately. One model claimed its build had reached turn 120 when the save file stopped at turn 10, while another pointed to painted terrain tiles when it didn't have a playable game window at all. I built a local comparison skill today that opens their saves and screenshots side by side in a browser, letting what's on disk overrule whatever an assistant wrote in chat.

You can see that bake-off directly in Conquistador, the Strix Halo 4X Civ clone we're also prototyping alongside [Epochs of Power](/civclone/2026-12-02/). Comparing Qwen3.8 Flash-Next (running through Halogen) against GLM-5.3 Flash on map seed 7 showed Qwen sitting at turn 10 while GLM had only a map generator and three terrain swatches (`ocean`, `coast`, and `grassland`). To keep models from faking progress, the comparator stamps every image with its file path, modification time, pixel size, seed, and turn, separates kit art and Kenney previews into an art strip, draws opening maps and latest saves at one shared hex size, and marks an unplayed `end_turn` function as unrun until a save exists.

![Side-by-side local comparison showing Qwen3.8's turn-10 Conquistador game frame beside GLM-5.3's honest empty screenshot state and quarantined terrain textures](local-build-compare-conquistador-side-by-side.png)

*Side-by-side comparison of Qwen3.8 Flash-Next and GLM-5.3 Flash building the Strix Halo 4X Civ clone on seed 7, captured 2 December 2026.*

Running the verifier stays careful around active agent checkouts too. It copies map generators into `/tmp` so importing them won't drop Python bytecode into a live build tree, marks builds as still writing only from fresh file timestamps or an open process, and checks in a headless browser that every `<img>` reports `naturalWidth > 0` and every map canvas actually drew pixels. That extends the same disk-first verification we wired into [Escape from Butcher Bay](/escape-from-butcher-bay/2026-11-30/) with 72-byte frame footers and [Eternal Darkness](/eternal-darkness-trailer/2026-12-01/) after its trailer grader looped five clips.

We deliberately left out live file watchers, synthetic scores, and launching Godot just to invent a missing screenshot, because those interrupt runs or fabricate evidence. The open browser page sits behind a 6:09 pm texture update until I re-render it, and `~/.grok/skills/local-build-compare/` is symlinked into Claude, Codex, Gemini, and shared agent skill folders across any checkout.
