---
project: Hermes Fleet
title: My Assistant Now Picks Which Model Does Each Job
summary: My assistant now routes jobs across five models from a private 9B desk node to cloud tiers, after two false starts hid a silent fallback bug.
format: longform
category: ai-local-models
stats: Model routes = 5 | Routes tested live = 5 | Local route response = 134.5 seconds | Cloud routes = 2.8 to 8.1 seconds
---

I've split my assistant's workload across five specialized model routes instead of routing every task to one expensive default model: one running locally on my own desk so private prompts stay home, plus dedicated fast, careful, coding, and log-reading cloud lanes. Cheap models shouldn't get delicate migrations, and house notes shouldn't leave the house when a local box can handle them.

![A terminal window listing the five delegation routes with their model names and providers](delegation-routes-table.png)

*All five delegation routes read from live configuration on 24 October 2026 alongside measured verification latency.*

## Testing which model actually answers

Spelled route names in config files don't prove anything on their own—a mistyped parameter can silently drop down to the default model with zero UI errors. Testing each route meant asking it to introduce itself and verifying which model ID actually appeared in logs. Cheap (`4.5 s`), coding (`2.8 s`), and careful (`8.1 s`) cloud lanes answered accurately right away alongside the default—while our on-desk route took just over two minutes (`134.5 s`) and stumbled twice first for reasons that had nothing to do with model weights, much like [the waiting signature mystery on October 19](/grokbot/2026-10-19/).

## Why the private 9B desk route stalled twice

Our local `9B` checkpoint via [oMLX](https://github.com/jundot/omlx) answered direct questions in `1.5` seconds, yet under full agent system instructions took `~134.5` seconds because chain-of-thought reasoning across thousands of prompt tokens isn't free. Even so, both early test failures came straight from my own setup:

1. **Unbounded test prompt:** Asking it simply to *"introduce yourself"* caused the local agent to browse the web for `104` seconds until timeout without calling the model once—solved immediately by framing prompts strictly as zero-tool text replies.
2. **Wrong parameter scope (silent fallback):** Passing the route selector at the top call level instead of per-task inside Hermes Agent's job array caused the plugin to ignore the field silently and answer via my default paid cloud model (`"correct answer, wrong engine"`). Only inspecting logged model metadata exposed the silent fallback—turning an hour of chasing ghosts into a one-line parameter fix once placed on the task object itself.

## Where model routing goes next

Never verify routing simply by reading the final text reply—always inspect which model ID the backend actually executed, and verify where plugin schemas read task overrides before blaming config reload timing. Quality comparisons across identical real workloads haven't run side-by-side yet between local `9B` and paid cloud routes—our next check right after [our October 23 voice setup](/hermes-fleet-voice-and-inventory/2026-10-23/) and [October 25 WebUI launch](/hermes-webui-live-fleet-loses-voice/2026-10-25/) to learn when waiting two minutes on local silicon truly pays off.

## Sources

- [Hermes Agent documentation](https://hermes-agent.nousresearch.com/docs) and [NousResearch official delegation plugins](https://github.com/NousResearch/hermes-official-plugins), checked 24 October 2026 for task-scoped routing configuration.
- [oMLX local server](https://github.com/jundot/omlx), serving our on-desk `9B` private route.
