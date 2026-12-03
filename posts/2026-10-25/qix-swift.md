---
project: QixForge
title: Lightfence's Mac Steam Candidate Is Built and Recorded
summary: A complete unsigned Mac build of the puzzle game now exists as a Steam candidate, and its build record landed in the repository tonight.
stats: Build time = 122 s | Candidate size = 295 MB | Peak memory = 257 MB
---
Lightfence, already shipping on iPhone, iPad and Apple TV, now has an unsigned Mac build compiled cleanly in two minutes by [the Build Fleet](/build-orchestration/2026-10-23/), logged Sunday night inside git so the Steam candidate isn't lost even before store distribution starts.

A crisp twenty-line `docs/release/STEAM_CANDIDATE_2026-10-23.md` documents Friday's laptop run honestly: Release Mac Catalyst compile from isolated hashed inputs, signing off, keeping local uncommitted changes clearly flagged instead of silently folded in.

Verifying the archive on disk tonight confirmed a 295 MB zip built cleanly in 122 seconds using 257 MB peak memory out of 4 GB, though I didn't launch it to avoid overriding macOS Gatekeeper on unsigned bits. Store progress stays separate while [v1.3 sits in Apple review](/qix-swift/2026-10-22/) — leaving Steamworks, Windows/Linux ports, signing and hands-on gamepad runs checked strictly as open work.

![The Lightfence title menu on a phone simulator](qix-swift.png)
*The Lightfence title menu on a phone simulator, captured just after midnight on 26 October 2026 while writing this entry.*
