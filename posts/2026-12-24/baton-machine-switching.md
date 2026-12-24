---
project: baton-agent_coding_harness
title: Baton Switches Coding Models Between Lab Machines
summary: Baton now lets you pin its coding model to a specific lab machine mid-session, backed by a matching router header and 22 passing terminal tests.
---

Baton can now move its local coding model from one lab computer to another during a session without silently drifting back to the other box. Switching machines takes effect on the next round of a run, and each box keeps its own model details without cluttering the machine list.

Pull request 20 landed the machine-switch work alongside the multi-file diff freeze fixes reported [yesterday](/baton-froze-when-ai-changed-more-than-one/2026-12-23/). In `packages/tui/src/baton/machines.ts` and `src/context/baton.tsx`, Baton creates a per-box provider for each lab-router host, favors a model already loaded on that box over an unloaded default, and rides out a slow status check while still surfacing a real outage. Running `bun test` across `machines.test.ts`, `handoff.test.ts`, and `diff.test.ts` passes 22 tests with 89 assertions in 204 ms.

![Terminal output of bun test passing 22 Baton machine-switching, handoff, and diff tests in 204 milliseconds](baton-machine-switch-tests-2026-12-24.png)

*Live `bun test` run across Baton's machine-switching, handoff, and diff suites on 24 December 2026.*

The matching router side sits on the `router-pick-box` branch of `aibenchmarksuite`: `lab_router.py` honors an `X-Lab-Host` header so a pinned request runs on that box or fails with a reason instead of borrowing a load on the other machine, and `probe_host.py` recognizes the Gufo DeepSeek container. Those live router tests require active Strix boxes and weren't run during this check, and `router-pick-box` is still on its branch.
