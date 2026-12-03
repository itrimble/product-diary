---
project: Hermes AI
title: Hermes AI Gets a Fair Test for Small Local Coding Models
summary: I built a repeatable test for which small AI models on my Mac mini can really write a working app, and three of five routes failed the warm-up.
---

Picking small local models for coding assistants usually turns into guesswork, so I built a blind repeatable test on Friday to measure which ones on my Mac mini can actually ship working code. Even the warm-up knocked out three of the five tested routes before reaching the real Kanban app task, proving why [Wednesday's bot audit](/hermesai/2026-11-11/) wasn't paranoid.

Each candidate builds a Kanban board across three randomized prompt orders scored with a blind judge, a checklist, 95% confidence intervals, and SHA hash sealing—protected on a `16 GB` Mac mini by a `65%` free-memory guard, a coding skill wrapper, and a Telegram reporter. Three routes failed the single-file warm-up outright: MiniMax M3.1 Flash burned `5` retries and `88,734` tokens, TensorFold 2B spent its `65,536` context writing prose instead of files, and TensorFold 4B refused to start, while MLX-VLM 2B and 4B Qwen passed at roughly `60 tok/s` once pointed straight at the folder (still tripping a `63.5` undefined-variable flaw).

The suite's own Python unit tests haven't run yet, and zero full Kanban runs finished scoring on Friday. At least the warm-up filter already earns its keep by catching stalled models before hours disappear into silent retries.
