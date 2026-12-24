---
project: Daily Story
title: Self-Hosted Mac Runners Expose Hidden Bugs Across Five Apps
summary: Moving Mac checks onto my own MacBook Pro caught missing chart code and script hazards, while Build Fleet and Baton tightened multi-box routing.
format: longform
stats: Self-hosted Mac runners = 5 | Build Fleet tests = 47 passing | Baton TUI tests = 22 passing | Active routines = 56
---

When GitHub's free monthly allowance for hosted Mac runners ran dry, I moved automated Mac checks onto my own MacBook Pro across five repositories on December 23. Running real builds at home immediately surfaced missing chart code, a script-injection hazard, and a false build lock—while Baton and the lab router gained explicit per-machine routing.

## Moving five repositories onto a home MacBook Pro

GitHub's hosted Mac minutes disappear quickly once several Swift and Python apps run checks on every pull request. On the afternoon of December 23, four active repositories switched their Mac workflow jobs over to self-hosted runners on my MacBook Pro: StatBar (keeping universal builds so Intel still compiles and switching the release audit to the Mac's own Python), Flightdeck (merged as pull request 52), Filelabel (merged as pull request 11), and AI Mesh (merged as pull request 1). Checking `launchctl list` on December 24 shows five live runner agents registered on the laptop—Flightdeck, StatBar, AI Mesh, Filelabel, and Meridian.

Moving checks off hosted runners didn't touch only macOS. While Flightdeck's workflows were open, a follow-up branch installed `openssh` for the Arch Linux package check, and another branch fixed a daily annoyance in Flightdeck itself: a tmux session named after its starting folder now updates its card title when the pane moves to another folder, while a name somebody chose by hand stays put. That builds directly on [yesterday's Flightdeck pane-safety work](/flightdeck/2026-12-23/).

![Terminal output showing five active GitHub Actions runners on the MacBook Pro and AI Mesh's Vega safety diff](mbp-self-hosted-runners-2026-12-24.png)

*Live `launchctl list` runner agents on the MacBook Pro alongside AI Mesh's recent commits and `RichWebBlock.swift` diff, captured 24 December 2026.*

## Real Mac builds caught missing chart code and a script hazard in AI Mesh

The fastest payoff from running real SwiftUI builds on the MacBook Pro came in AI Mesh. Once pull request 1 turned on the SwiftUI build workflow, pull request 2 had to add 232 lines of chart code the SwiftUI app already referenced (`NativeChartView.swift` and `RichWebBlock.swift`).

Reviewing `RichWebBlock.swift` turned up a second problem right away. The old `vegaHTML` helper interpolated raw `spec` text directly into a `<script>` block inside a web view. A follow-up change deleted 51 lines—both `vegaHTML` and the CDN Vega script loaders—and set the `.vega` branch to `html = nil` with a blunt comment: a renderer must not put model output in a script. The trade-off is clear and visible: Vega blocks now display as plain source text until there's a safe renderer.

## When a menu bar app looked like a running compiler

A quieter collision showed up between [filelabel](/filelabel/2026-12-24/) and [Build Fleet](/build-orchestration/2026-12-24/). On filelabel's `feat/menu-bar` branch, an 822-line Swift and Python menu bar app watches what filelabel and other local AI jobs are doing. Earlier versions ran `menu.swift` as an interpreted Swift script, which stays inside `swift-frontend`. Build Fleet's machine probe saw `swift-frontend` running and assumed a compile was in progress, keeping queued build jobs waiting.

Both sides fixed the mistake. Filelabel's `scripts/install-menu.sh` now compiles `src/menu.swift` with `xcrun swiftc -O` into Application Support and removes the old script. On the scheduler side, Build Fleet pull request 5 added `mark_scripts` in `buildctl/recovery_advice.py` to check `swift-frontend` command lines and relabel `-frontend -interpret` processes as `swift-script`. That same pull request added `podman` and `shellcheck` to `TOOLCHAIN` in `buildctl/probe.py` and made the scheduler say explicitly when a requested tool isn't probed at all.

![Terminal capture showing the mark_scripts diff, recent Build Fleet commits, and 47 unit tests passing](build-orchestration-swift-script-tests-2026-12-24.png)

*Build Fleet's `mark_scripts` fix and 47 passing tests in `test_core.py` and `test_recovery_advice.py`, captured 24 December 2026.*

A follow-up branch, `feature/move-waiting-jobs`, adds an `--in-order` flag to `buildctl` so a job given two or more `--host` machines takes the first ready host in the caller's ranked order rather than only the highest-scoring machine. Forty-seven targeted unit tests in `test_core.py` and `test_recovery_advice.py` pass in 0.717 seconds.

## Pinning coding sessions to a specific lab box

The same theme—saying explicitly which machine should run the work—carried into [Baton](/baton-machine-switching/2026-12-24/) and the local model router. Pull request 20 in Baton landed real machine switching alongside the multi-file diff fix covered in [yesterday's Baton write-up](/baton-froze-when-ai-changed-more-than-one/2026-12-23/). Each lab-router box now gets its own provider entry that names the box, stays out of the top-level machine list as a duplicate, prefers a model already loaded on that box, and applies mid-run switches starting on the next handoff round. All 22 tests across `machines.test.ts`, `handoff.test.ts`, and `diff.test.ts` pass in 204 milliseconds.

![Terminal output of bun test passing 22 Baton machine-switching, handoff, and diff tests in 204 milliseconds](baton-machine-switch-tests-2026-12-24.png)

*Baton's `bun test` suite passing 22 tests across machine switching, handoff rounds, and diff splitting on 24 December 2026.*

To keep a pinned request from silently hopping across the room, `aibenchmarksuite`'s `router-pick-box` branch taught `lab_router.py` to honor an `X-Lab-Host` header, refuse to borrow a load on the other box when a host is pinned, and recognize the Gufo DeepSeek container in `probe_host.py`. Alongside that, `deepseekharness` switched its live catalog check from the removed `session/modelCatalog` endpoint (404 in DSH 0.3.0-rc.4) to `models/catalog`. Earlier this morning, StrixLive also landed its own [web-address reading fix](/strixlive-wouldnt-read-web-address-until-i-reworded/2026-12-24/).

## Quiet fleet audits and what stays unverified

Overnight operations stayed calm in [today's Grok Bot refresh](/grokbot/2026-12-24/): 33 profiles unchanged, 56 routines (39 enabled, 17 paused), 17 workflow skills matched byte-for-byte, and a clean 05:24 CT box reboot. Several pieces from December 23 haven't merged to default branches yet: StatBar's `ci/own-mac`, Flightdeck's `fix/folder-label` and `fix/linux-openssh`, filelabel's `feat/menu-bar`, Build Fleet's `feature/move-waiting-jobs`, `aibenchmarksuite`'s `router-pick-box`, and `deepseekharness`'s `fix/model-catalog-method`. The live router tests in `aibenchmarksuite` require active Strix boxes and weren't executed during this morning's check.

The thread connecting all of it is simple: moving work onto machines you own removes polite abstractions, and the rough edges show up right away—whether that's an unchecked tool, a Swift script posing as a compiler, or a chart block putting untrusted text inside a script tag.

## Sources

- [Baton public repository on GitHub](https://github.com/itrimble/baton)
- [Product Diary repository on GitHub](https://github.com/itrimble/product-diary)
- [GitHub Docs: About self-hosted runners](https://docs.github.com/en/actions/hosting-your-own-runners/managing-self-hosted-runners/about-self-hosted-runners)
