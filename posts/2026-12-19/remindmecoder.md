---
project: Remind Me Coder
title: Remind Me Coder Polishes Its Coding-Agent Bridges
summary: The local tool that makes my coding agents end every reply with a status recap got fresh bridges, installer work and tests.
---
Every coding assistant I run with, from Claude Code and Codex to OpenCode, Grok, Qwen and Gemini, ends its replies with the same three-line recap: what changed, what's happening now, and what comes next. A small local tool, Remind Me Coder, puts that habit into all of them, and it got another round of work on Friday night: fresh wiring for three of the agents, changes to the installer, and the tests that keep the whole thing honest. It's a personal tool that lives on my machines, not a product.

The tool is a few hundred lines of Python with a bridge for each agent's quirks, and tonight's thirteen changed files ran from 9:45 to 11:29 pm. They cover the bridges for OpenCode (both the ordinary and the terminal-only flavour), Hermes and Pi, the installer that can check and adjust existing hooks without restarting any running program, and the core recap engine itself, whose version number reads 1.1.2. Recaps fire on a fifteen-minute timer by default, and the per-session state it keeps ages out after two weeks.

Tests landed in the same window: adapter tests, installer tests, recap tests, and a terminal smoke test. This project keeps no git history, so there's no before-and-after diff to show, only what's on disk now.
