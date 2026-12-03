---
project: Daily Story
title: StatBar Shows What Grew While SnapDog Photographs Itself
summary: StatBar shipped three releases that show which folders ate the disk, the Hisense podcasts app got an Apple TV look, and SnapDog's tutorial found bugs.
format: longform
stats: StatBar releases = 3 | Build Fleet commits = 23 | Fleet test suite = 319 | List scan = 107 s to 20 s
---
StatBar, my menu bar monitor for the Mac, now answers the question I ask whenever a disk fills up: what actually grew? It shipped three releases on Sunday, 1 November, showing the exact folders that gained the most space over a week. That same Sunday my television's podcasts client picked up an Apple TV layout, and recording a SnapDog tutorial caught the app photographing its own menu.

Sunday stayed busy, and not everything landed cleanly. Here's what shipped, what broke, and what still hasn't been checked.

## StatBar 1.8 to 1.10: the disk map that answers "what grew"

Those three releases — 1.8.0, 1.9.0 and 1.10.0, detailed in [the StatBar entry](/statbar/2026-11-01/) — center on Disk Map, a sunburst chart of the drive paired right beside a "What grew" sidebar. Clicking a folder drills straight into the map, while 1.10.0 stores 30 days of daily history behind that delta view.

![StatBar Disk Map window with the What Grew list of folders that gained the most space](statbar-what-grew-disk-map.png)

*StatBar 1.10.0, Disk Map and What Grew list, captured on 1 November 2026 by the project's screenshot harness. It uses sample folders under a made-up user, so these are not my real folders. Note the +75.8 GB line at the top.*

I reach for that ranked list far more than the wheel itself. Sunbursts look crisp in screenshots, yet a plain list with a plus sign tells me right away whether a model cache, build folder or orphaned simulator ate my drive.

Version 1.10.0 also added a days-to-full forecast built from hourly samples surviving restarts, fitting a line since the last cleanup and warning once fewer than seven days remain — though I haven't watched that threshold trigger on a filling Mac yet. Meanwhile 1.9.0 switched accounting to APFS private bytes so cloned files stop counting twice, making reported totals smaller and far more honest.

![StatBar Simulator runtimes list with sizes and a Remove 4 Selected button](statbar-simulator-runtimes-free-up-space.png)

*StatBar's Simulator runtimes cleanup sheet, from the product site's screenshot set, written on 1 November 2026. The sheet lists eight items totalling 54.8 GB and removes only what is ticked. The site images use staged sample readings.*

Unused Xcode simulator runtimes also surface under Review now, complete with a "Not Used in 90 Days" selector. Nothing deletes without confirmation either; any disk cleaner that wipes files first gets uninstalled the same afternoon.

### The speed fix

Even better was tracking down why scans dragged. Nested concurrent loops had been serializing on one worker thread instead of fanning out. Dispatching measurement across the global queue cut wall time dramatically:

| Scan | Before | After |
|---|---|---|
| List scan | 107 s | 20 s |
| Disk map | 167 s | 69 s |

Treat those as single-afternoon runs on my MacBook Pro — I didn't benchmark a second machine, run the full test suite that night, or spin up a fresh build just for screenshots, which is why the UI captures come from the harness and marketing set.

## Hisense podcasts app gets an Apple TV look, then a sound stall

Over in the living room, the Hisense podcasts client adopted an Apple TV shell: Home view with a Continue listening card, a six-wide Shows shelf, an Up Next queue and a Now Playing screen navigable cleanly by remote ([Hisense entry](/hisense/2026-11-01/)).

![Hisense podcasts Home screen with a Continue listening card and an Up Next shelf](hisense-podcasts-home-continue-listening.png)

*The new Home screen on the Hisense television, captured on 1 November 2026. The resume card shows a public podcast episode, 12:11 into 2:02:25.*

![Hisense podcasts Shows grid with cover art tiles six across and a thirty show count](hisense-podcasts-shows-grid-six-across.png)

*The Shows grid on the same television, captured on 1 November 2026 and taken from the day's draft article. The header reads 30 shows, Apple and private subscriptions. The tiles are public shows.*

Shipping cover art triggered an ugly regression of my own making. Fixing blank thumbnails made the client decode full-size covers, crop to 640 pixels, re-encode to JPEG, and resize down to 200 — choking all four TV cores during playback and raising an unresponsive-app fault at 135% CPU. Cropping once straight to tile dimensions, deferring decodes until audio buffers settle, and batching layout updates dropped show-page peaks to 84% before settling near 5%. I also fixed remote priority so Continue listening cards actually dismiss when pressed — checked directly on the TV following [October's hardware thread](/hisense-tv/2026-10-11/), without an automated test pass that night.

## Build Fleet: an outage, then a way to see AI coding sessions

My distributed runner tool, Build Fleet ([entry](/build-orchestration/2026-11-01/)), survived an immediate self-inflicted outage after renaming the Mac mini from AIMacMini to M4-Mini. Falling back to a generic "local" label made the scheduler reject every dispatch cleanly into limbo until updated host configs shipped to every node; refused runs now exit 126 within seconds naming the host, and the next live dispatch sailed through.

Under the hood, 23 commits replaced five split tracking lists with a unified registry inspecting Claude Code, Codex, MiniMax Code and Grok sessions (falling back to process rows otherwise). My MacBook Pro logged 13 healthy rows across all four adapters while flagging two stray Android builds bypassing the fleet. Review caught two real bugs along the way: ignoring daylight saving offset Codex timestamps by an hour across winter, and denied builds were sneaking into bypass tallies. Fixing both lifted the suite to 319 passing tests, while the new memory footprint column promptly explained why my laptop hit 21 GB swap — a runaway image-generation child process inside another repo. Pruning state shrank fleet disk usage from 31 GB down to 21 MB and cached status queries to 0.3 seconds, though the iOS companion didn't build and had no menu screenshot.

## SnapDog: the tutorial that caught the app photographing itself

While recording a fresh SnapDog walkthrough, two captures returned SnapDog's own menu open inside the shot — once from menu bar click, once via shortcut ([SnapDog entry](/snapdog/2026-11-01/), after [October's demo film](/snapdog-first-demo-film-hermes-fleet-fails/2026-10-27/)). Both takes went in the trash. Instead of guessing wildly, I filed explicit suspects (starting capture before the menu dismisses and an empty window exclusion list) alongside clear acceptance checks.

Meanwhile runtime logs caught build 1.2.0-8 selecting an unnamed full-screen automation driver overlay; the day's sole code patch filters those out with unit tests while sparing normal windows and untitled documents, though it isn't installed yet. Logs also showed the editor hanging onto a prior 1793-by-1041 frame after finishing a 2080-by-1240 capture — likely stale view state, though restarting recovered a crisp 900-by-526 round trip. Neither tests nor fresh builds ran on SnapDog that night.

## Finding what fills the disk

Sunday proved a useful rule of thumb: don't optimize blind until you measure what changed — StatBar's delta list beats digging through static trees, fixing Hisense artwork nearly starved audio until decoders yielded cleanly, renaming one Mac requires treating config updates like deployments, and shooting tutorials exposes menu timing bugs unit tests miss. Still queued are packaging SnapDog's fixes, building the fleet's iPhone client, and watching StatBar's seven-day low-disk alert fire in anger.

## Sources

- [StatBar product page](https://statbar.remnantsecurity.com/): Mac menu bar monitoring capabilities and Gumroad pricing.
- [StatBar user guide](https://statbar.remnantsecurity.com/guide/): existing user documentation and settings walkthrough.
- Repository logs, screenshots and benchmark captures from 1 November 2026 linked above: [StatBar](/statbar/2026-11-01/), [Hisense](/hisense/2026-11-01/), [Build Fleet](/build-orchestration/2026-11-01/) and [SnapDog](/snapdog/2026-11-01/).
