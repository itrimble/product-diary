---
project: AI Benchmark Suite
title: Local AI Lab Routes Coding Tools to Its Benchmark Boxes
summary: Every coding assistant I use can now reach the models on my two lab computers, and the router refuses jobs while a benchmark is running.
---
My two small lab computers were built to run benchmarks, and none of my coding assistants knew they existed. They do now. Six tools can ask for a local model by name and a small router passes the request to whichever machine runs it. When a benchmark owns a machine, the router says no and explains why. I have not yet watched one of these tools finish a real job through it, because a four-hour trailer test holds the graphics chips.

The router is about 270 lines of Python with no dependencies, listening on port 18150 on the laptop and both boxes. It never loads or unloads a model. Codex turned out not to need a translator, because the servers already speak the newer format it wants. A review caught two holes. A browser page could have sent requests to it, so it now refuses any request carrying a browser origin. And the key strix1 uses to reach strix2 needed limiting; my first attempt used a value sshd does not accept, which cut strix1 off for about two minutes. Allowing listening only on port 1 worked.

The day's other work was the benchmark runner. The frozen test files were fixed so the runner stages only their public part. Kokoro now offers 28 pinned English voices, hash-checked. The image tests were switched to bf16 Qwen-Image weights with the reviewed seeds recorded. The trailer test gets four hours, and one Codex profile dropped the Mac prompt from 212K to 46K tokens by shortening its tool list. A lab map page now shows both machines' models, and new checks flag mismatched copies.

I did not verify that Hermes or Qwen Code load their new settings, the Claude launcher, or any real coding job. The [earlier lab entry](/aibenchmarksuite/2026-11-27/) covers the asset catalog these tests draw on.
