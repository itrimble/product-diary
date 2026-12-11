---
project: Fleet Orchestrator
title: Fleet Orchestrator Learns to Wait Out Quota Limits
summary: My tool that splits a coding job across several machines and assistants now pauses and resumes when an account runs out of quota.
lifecycle: development
---
Fleet Orchestrator is my personal tool for handing one coding job to a small crowd of machines and AI assistants, then checking that the result works. On Thursday it learned to keep going when an assistant's account hits its usage limit, which used to end a run. It is not yet available to anyone else, and it only knows my own machines.

The big addition is quota recovery. If every assistant is on cooldown, the run saves its phase and retry time, then exits with status 75. A flag keeps it waiting, and a resume command picks up from the same checkpoint after a top-up. A local OpenCode model is the default backup, and the cloud ones are opt-in. Finished worker output survives, so a limit costs time rather than work.

You can now pick who leads. Codex was the only operator; the list is now Codex, Claude, Grok, MiniMax, DeepSeek, OpenCode and Antigravity. The chosen one plans, integrates and repairs, and is kept out of its own worker pool. Each run also samples the machine inventory at startup: operating system, memory, free disk, tool versions and which services answer. It rejects any plan that relies on a tool nobody verified on the assigned worker.

Runs can be started from other harnesses too, through a shared MCP server with tools to start, follow and resume a run and to read the inventory. A terminal dashboard shows progress and local-model telemetry, with project names in plain words. I saved the four-pane workspace layout as documentation, and a global skill that launches it.

Seventeen commits landed between 4:31 pm and 7:11 pm. Fleet Orchestrator hadn't appeared here before, so that's its full introduction. I read the README and the commit trail rather than running a live job, so I can't say how the quota pause behaves with a real account hitting its real limit.
