---
project: baton-agent_coding_harness
title: Baton Tags v0.3.0 With Live Stats, Markdown, and Hardening
summary: Ten pull requests in one afternoon took Baton to version 0.3.0 with collapsible panes, prompt history, live local meters, and tighter safety.
---
One day after shipping its first public release, Baton jumped to version 0.3.0 on Friday after ten pull requests in a single afternoon. Baton pairs a cloud assistant that plans and reviews with a local model that writes the code, and this release makes the day-to-day terminal interface feel like a real workspace instead of a bare prototype.

The afternoon started with readability and navigation. Pull request 10 added markdown rendering inside both live panes, pull request 11 wired up `/exit` and `/quit`, and pull requests 13 and 14 fixed pane scrolling and persistent up-and-down prompt history—including a follow-up refactor so multi-step history survives asynchronous edits. Pull requests 15 and 16 then made both the Orchestrator and Coder panes collapsible and tightened the full-height drawer layout so smaller terminals stop overflowing.

Pull request 12 enriched the `/stats` screen with live local model meters, GPU lock state, cache hits, and recent requests, giving a clearer picture of what the local machine is actually doing during a handoff. From there the work turned defensive: pull request 17 hardened Git handling, remote configuration, CLI execution, and import safety, and pull request 18 polished the pipeline copy, safe revert, handoff resume, and QA tests. Pull request 19 fixed a Windows line-ending Git test and updated the public site for the `v0.3.0` tag.

Two caveats stay on the record. I didn't include a screenshot of the new stats overlay here because the captures saved in the repository show private machine hostnames, and I verified the Windows line-ending fix through the test suite rather than running a full interactive session on a Windows desktop.
