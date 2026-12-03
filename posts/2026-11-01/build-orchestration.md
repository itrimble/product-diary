---
project: Build Fleet
title: Build Fleet Learns to Watch AI Coding Sessions on Every Mac
summary: The Build Fleet now tracks which AI coding tools are running on each computer, and a renamed Mac that silently refused jobs is fixed.
---
Build Fleet picked up live visibility across AI coding assistants Sunday while resolving an outage of our own making since [October's Windows worker rollout](/build-orchestration/2026-10-23/). It lists active sessions by tool, tracks per-session RAM footprints, and flags builds escaping fleet checks — right after repairing a host rename that caused the Mac mini to bounce every incoming dispatch cleanly into limbo until updated worker configs shipped.

Renaming AIMacMini to M4-Mini broke self-lookup into a fallback `"local"` string so every claim failed; updating host config and deploying fresh workers fixes rejections in seconds (`exit 126` naming the culprit) before clean dispatches resumed.

Across 23 commits, a unified registry replaced five split lists using Claude Code, Codex, MiniMax Code and Grok adapters (plus process rows fallback), exposing 13 MacBook Pro sessions and two stray Android builds — while review caught DST timestamp drift and denied-build double counts, adding 319 passing checks and explaining a 21 GB swap spike alongside shrinking local state (`31 GB` -> `21 MB`), though iOS companion apps didn't build and menu shots couldn't run.
