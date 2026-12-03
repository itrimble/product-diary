---
project: Daily Story
title: Dante Recomp Host Links Two Programs, Nothing Run Yet
summary: My PS3 game-conversion experiment finished a Mac build on Wednesday, but I have not launched it, while Grok Bot and Hermes Fleet reported quietly.
format: longform
stats: Dante build steps = 84 | Generated source files = 75 | Assistants in the fleet = 31 | Progress previews = 7
---
On Wednesday my Dante Recomp Host experiment, which converts PlayStation 3 game code to compile natively on a Mac, ran all the way through its 84 build steps and linked two executables. I haven't launched either binary yet. Reaching a clean link proves all modules agree on symbols and types — it says nothing about what appears when you double-click.

Around that build, Wednesday delivered mostly housekeeping: one sparsely defined new assistant in Grok Bot, seven Hermes Fleet previews left largely unread, and a practical Build Fleet reminder about why gitignored folders vanish across remote workers.

## Dante Recomp Host: an 84-step build that stops at "it links"

Across 75 generated source files — 73 numbered translated chunks plus system-call tables, entry wrapper and stubs — late afternoon edits at 17:22 and 20:59 finally pushed all 84 steps to completion at 21:38 ([Dante entry](/dante-recomp-host/2026-11-18/)).

| Measure | Value |
|---|---|
| Build steps in the log | 84 |
| Generated source files | 75 |
| Numbered code chunks | 73 |
| Finished | 21:38 |
| Programs launched | 0 |

Compiler warnings still list a deprecated memory helper and several format-string mismatches I'll clean up once a binary launches. Meanwhile a sibling toolkit directory shows 318 Wednesday-stamped files (46 sharing 16:18, suggesting a bulk sync, topped at October's v0.16.0 changelog without confirming whether a depth-clamp note landed today). Beyond linking sits a hard boundary: the retail disc executable stays encrypted, the toolkit refuses to bypass protection or ship keys, and I held back a 16:24 terminal capture because it exposed a private drive path and hostname.

## Grok Bot: a thirty-first assistant with no job description

Wednesday's 05:50 sweep logged one brand-new row — Game Guru — with a name and nothing else: zero description, zero approval rule, zero schedule, likely overlapping Game Stores ([Grok Bot entry](/grokbot/2026-11-18/), extending [Saturday's roster state](/grokbot/2026-11-14/)). Improve My Bots skipped itself as usual across all 31 profiles. Meanwhile the 05:24 workspace scan died three times on a Mac mini proxy error, stalling the diff baseline at November 15–16 despite three intraday checkpoints later in the day, and I didn't manually diff all 85 unversioned files past the changelog header. Host status remained mixed: mini answered at once, MacBook Pro had been offline ~15 hours, `neo` four days, `omarchy` eight, and the cloud host sat at roughly 12 GB free of 15 after Tuesday afternoon's reboot.

## Hermes Fleet: seven progress previews and a stale inventory

Returning for its first post since [Halloween](/hermes-fleet/2026-10-31/), [Hermes Fleet](/hermes-fleet/2026-11-18/) generated seven previews between noon and 23:40. I read only the 23:27 preview on Quiet Links — blunt notes listing post-playtest fixes in motion across power curves, green camera visibility, stale aim HUDs, stray menu hotkeys and asset-free hole swaps. Its earlier 117 passing checks and 60 fps desktop baseline predate those edits, phone frame rates remain unmeasured, and I haven't run any of Wednesday's code myself. The three Tuesday captures below from [the golfer milestone](/golfprompt-quiet-links-golfer-phone-controls/2026-11-17/) show the UI issues being patched instead of Wednesday's in-flight code.

![Quiet Links on a desktop browser with a score panel, club panel and distance readout above a fairway](quiet-links-desktop-hud-driver-estimated-carry.png)

*Quiet Links in a desktop browser, captured Tuesday 17 November at 13:13. The club panel at top right shows an estimated carry of about 236 yards for the driver. I cannot say whether that readout is the estimate the Wednesday preview mentions.*

![Quiet Links on a phone-sized screen with touch buttons, an aim stick and a large swing button](quiet-links-phone-hud-9-iron-fairway.png)

*The phone layout, captured Tuesday 17 November at 17:42. Club buttons sit on the right, an aim stick bottom left and a swing button bottom right. Wednesday's note says phone speed is unmeasured.*

![Quiet Links putting view with the golfer at the top of the frame and a distance to the cup of 3 feet 3 inches](quiet-links-putting-green-desktop-hud.png)

*The putting view, captured Tuesday 17 November at 17:41. The distance to the cup reads 3 feet 3 inches. The club panel still says Driver with a carry estimate while the lie is Green, which is the kind of stale readout the Wednesday note says is being fixed.*

Household inventory snapshots stay frozen at November 10 (NAS and MBP verified, `neo` and `omarchy` unknown — matching Grok Bot's newer offline read since I didn't log in directly), with late-October podcast settings still uncommitted.

## Build Fleet: a note about files git ignores

The sharpest reusable takeaway came in one uncommitted paragraph inside the fleet guide ([Build Fleet entry](/build-orchestration/2026-11-18/)): remote runners snapshot tracked files plus non-ignored untracked files via [git ls-files](https://git-scm.com/docs/git-ls-files) and [gitignore](https://git-scm.com/docs/gitignore). Anything intentionally gitignored — like generated PS3 recompilation chunks — stays behind on your workstation, causing mysterious remote build failures. The recommended fix (not tested end to end yet) points builds at an external directory outside the git tree instead of committing generated output, while four older Nov 3–8 working files sit untouched alongside open Cursor key and build-10 GUI items.

## Linking isn't launching

A linking compiler pass settles symbol resolution and nothing else until you boot a binary and watch a window open; an unnamed assistant row is a placeholder until someone writes what it's allowed to touch; and shipping generated artifacts to remote Macs works only once your snapshot rule stops leaving gitignored folders behind.

## Sources

- [gitignore documentation](https://git-scm.com/docs/gitignore): rules governing ignored files inside git work trees.
- [git ls-files documentation](https://git-scm.com/docs/git-ls-files): standard exclusion behavior for untracked vs ignored files.
- Wednesday entries cited inline: [Dante Recomp Host](/dante-recomp-host/2026-11-18/), [Grok Bot](/grokbot/2026-11-18/), [Hermes Fleet](/hermes-fleet/2026-11-18/) and [Build Fleet](/build-orchestration/2026-11-18/).
