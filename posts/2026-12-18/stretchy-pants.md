---
project: Stretchy Pants
title: Stretchy Pants Ships Its First Working macOS Offload Engine
summary: A new Mac menu bar app and command-line tool move idle project folders to an external drive under fixed safety rules, with real window tests.
lifecycle: development
---
I started a new Mac app called Stretchy Pants on Friday to solve a familiar annoyance: my laptop's internal drive keeps filling up with old project folders I don't want to delete, yet don't need sitting on fast storage every day. Stretchy Pants watches free disk space, suggests quiet folders that are safe to move to an external drive, and brings them back intact when you want them again. It's still in development and not yet available as a packaged download; for now you have to build it from source on macOS 15 or newer.

The design rests on one rule: ordinary code decides what is safe to touch, and the optional local AI helper stays off by default. A folder stays put if anything has a file open inside it, if it has uncommitted edits or unpushed commits, if it syncs with another machine, if it shares a Git repository with another folder, if it holds secrets while the target drive isn't encrypted, or if it was used or restored in the last two weeks. Friday's sixteen commits tightened that scanner, blocking Git settings that could run programs or fetch from the network and skipping any repository with unfamiliar configuration keys.

![Stretchy Pants window with an empty project list below the heading](stretchy-pants-empty-project-list.png)

*The broken layout caught on 18 December 2026: with 45.29 GB free, the "Could go to the drive" heading appeared with zero rows underneath because the project list had collapsed to nothing.*

I also added a virtual-machine check (`scripts/window-check.sh`) that populates fake projects, launches the real app on every pull request, clicks **Move** and **Bring back**, and verifies every restored file matches byte for byte. That pass immediately caught two bugs: the suggested project list had shrunk to zero height, and bringing a project back from the drive caused the app to offer moving it right back again. Fixing the layout sizing and adding a two-week post-restore cooldown resolved both.

![Stretchy Pants window listing four idle sample projects with freed space and Move and Keep buttons](stretchy-pants-suggestions-window.png)

*The fixed window on 18 December 2026, showing four sample projects with conservative size estimates, individual Move and Keep buttons, and two protected folders under Staying put.*

The first pull request landed at 31 files and 2,429 new lines across the Swift core, menu bar app, command-line tool, and tests. Long-term use on a full personal drive with real external USB enclosures still waits to be tested.
