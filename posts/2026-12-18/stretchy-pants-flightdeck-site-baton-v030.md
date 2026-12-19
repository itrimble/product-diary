---
project: Daily Story
title: Stretchy Pants Starts, Flightdeck Goes Live, Baton Hits 0.3
summary: Friday brought a new Mac disk-offload app from scratch, a public website for Flightdeck, and ten pull requests that took Baton to version 0.3.0.
format: longform
stats: Baton PRs = 10 | Stretchy Pants commits = 16 | Flightdeck commits = 8
---
Friday had the rare feeling of three separate tools all crossing a real threshold on the same evening. I built a brand-new Mac menu bar app from scratch to move idle project folders onto an external drive, launched a public website for my multi-machine terminal console, and landed ten pull requests in one afternoon to tag a new release of my local coding harness.

## Stretchy Pants goes from empty folder to working Mac app

Anyone who keeps dozens of active repositories on a laptop knows how fast internal storage disappears, and how reluctant you are to delete an old experiment just because you haven't opened it in two months. That's the itch behind [Stretchy Pants](/stretchy-pants/2026-12-18/), which started at 8:04 PM Central and landed its first pull request (31 files and 2,429 lines of Swift) two hours later.

The app watches free space on your Mac, scans your projects folder, and suggests idle repositories you can move to an external drive and restore later with every file checked. The safety rules are plain code, not an AI prompt, and the optional local model stays off by default. If a folder has open files, uncommitted edits, unpushed commits, sync software attached, shared Git internals, secrets headed for an unencrypted drive, or unfamiliar Git settings, it stays put.

![Stretchy Pants window showing a collapsed empty project list beneath the heading](stretchy-pants-empty-project-list.png)

*Before the layout fix on 18 December 2026: Stretchy Pants reported 45.29 GB free and showed the "Could go to the drive" heading, but the project list itself had shrunk to zero height.*

The part I'm happiest with isn't the scanner; it's the pull-request check that launches the real app inside a virtual machine full of fake projects and clicks **Move** and **Bring back** like a person would. That test caught two real bugs before the first merge. First, the list of suggested folders had collapsed to nothing in the window. Second, once you restored a folder from the external drive, the app immediately offered to offload it again.

![Stretchy Pants window listing four idle sample projects with freed space estimates](stretchy-pants-suggestions-window.png)

*After the layout and freed-space fixes on 18 December 2026: four dummy projects appear with conservative size estimates, individual Move and Keep buttons, and two protected folders tucked under Staying put.*

Fixing the layout brought the four sample projects back into view with conservative freed-space figures, and adding a two-week post-restore cooldown kept a newly returned folder out of the move list. Because the app is still in early development and not yet available as a packaged download, you have to build it from source on macOS 15 or newer, and it still hasn't been live-tested against a messy personal drive over a week of real unplugs.

![Stretchy Pants window after restoring a project, keeping it out of the suggestion list](stretchy-pants-brought-back-left-alone.png)

*After the cooldown fix on 18 December 2026: restoring space-llama moves it into Staying put (4) instead of immediately proposing to offload it again.*

## Flightdeck publishes its site and fixes offline retries

While Stretchy Pants was taking shape, [Flightdeck](/flightdeck/2026-12-18/) crossed from internal tool to public showcase with a new product tour and user guide at [flightdeck.remnantsecurity.com](https://flightdeck.remnantsecurity.com/). Flightdeck watches coding sessions across Macs and Linux machines from one desktop grid, menu bar icon, text client, and private phone page, so you can see which job is waiting for a reply without hopping across terminals.

![Flightdeck desktop grid showing eight sample projects across three machines](flightdeck-fleet.png)

*Flightdeck's Midnight desktop grid on an isolated sample fleet, captured on 18 December 2026, showing Studio Mac, Forge Linux, and Notebook with one project needing attention and one reporting a test failure.*

Under the hood, Friday's eight commits focused on the rough edges that only show up when a fleet misbehaves. Retrying an offline machine now wakes one existing connection loop instead of resetting its healthy neighbors, hides stale readings while the machine is unreachable, and gives refused SSH multiplexing channels their own retry path. On macOS, stopping the iTerm2 API reader task before closing its socket eliminated a teardown warning: thirty simulated closes reproduced it reliably, and one hundred cycles using the installed library finished cleanly afterward.

![Flightdeck Open a terminal modal searching sessions across three sample machines](flightdeck-picker.png)

*Flightdeck's cross-machine terminal picker on 18 December 2026, letting you jump straight into a specific tmux pane or iTerm2 split by project, agent, or folder.*

Packaging got the same discipline: the Arch Linux package now builds and smoke-tests against a private socket, the Mac archive strips out screenshot clutter, and the phone client's Working and Running dots now stay still when reduced motion is enabled. The trade-off is that all of Friday's verification ran on isolated sample data and local networks rather than a shaky cellular connection on the road.

## Baton lands ten pull requests and tags v0.3.0

Just twenty-four hours after [Baton's first public release](/baton/2026-12-17/), [Baton](/baton/2026-12-18/) picked up ten pull requests in one afternoon and tagged `v0.3.0`. The headline isn't one flashy feature; it's the pile of small ergonomics that keep you from fighting a terminal app after ten minutes. Dual-pane feeds now render markdown, both the Orchestrator and Coder panes collapse out of the way when you need width, pane scrolling and persistent up-and-down prompt history actually survive multi-step async edits, and `/exit` and `/quit` do what muscle memory expects.

Behind the interface, `/stats` gained live local AI meters, GPU lock indicators, cache hits, and recent request timing, while pull request 17 tightened Git, remote configuration, CLI execution, and import safety. Pull request 18 rounded out safe revert, handoff resume, and QA tests, and pull request 19 fixed a Windows CRLF Git test before updating the public site. I skipped publishing the saved terminal screenshots from the repository because they expose private machine hostnames, and the Windows line-ending fix still rests on automated tests rather than a live session on a Windows PC.

## One quiet audit and one stubborn SSH channel

In the background, [Grok Bot](/grokbot/2026-12-18/) had a clean Friday morning (58 scheduled routines after retiring a temporary shopping watch, 32 unchanged profiles, and zero audit regressions), followed by an evening reminder of why offline-retry logic matters. Around 9:18 PM Central, the Mac mini stopped accepting remote shell commands with a channel-zero exec error even though it stayed online on the private network. That forced Saturday morning's project scan onto my MacBook Pro replica and queued the mini's documentation sync until I clear the shell daemon, which is also why today's diary was compiled from the MacBook copy of the projects tree.

## Sources

- [Flightdeck public tour and user guide](https://flightdeck.remnantsecurity.com/): checked 19 December 2026 for live product tour, shortcuts, and sample fleet captures.
- [Stretchy Pants on GitHub](https://github.com/itrimble/stretchy-pants): checked 19 December 2026 for the repository, safety rules, and first-engine pull request.
- [Baton on GitHub](https://github.com/itrimble/baton): checked 19 December 2026 for the repository and afternoon pull requests #10–#19.
- [Baton v0.3.0 release tag on GitHub](https://github.com/itrimble/baton/releases/tag/v0.3.0): checked 19 December 2026 for the v0.3.0 release notes and commit tag.
