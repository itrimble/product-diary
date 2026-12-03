---
project: Hisense TV Tune-up
title: Hisense Podcasts App Fixes Tabs, OK Key and Empty Shelves
summary: The podcasts app on my television had three faults that only showed on a cold start: unreachable tabs, a dead OK button, and empty shelves.
---
Losing Apple sign-in on my Hisense television forced a cold library start Monday, immediately exposing three UI bugs behind [Sunday's new shell](/hisense/2026-11-01/) that stayed invisible while cached. Top tabs dropped focus repeatedly, pressing OK on covers did nothing, and home shelves loaded blank — all three are fixed tonight.

![The Shows grid on the television with eight covers, the first one selected](hisense-podcasts-shows-grid-six-up.png)
*The Shows grid on the Hisense television, retaken on 2 November 2026 with only private feeds loaded; the white outline marks the selected cover.*

Grid redraws stole focus back every `28` ms unless constrained strictly to grids already holding focus, covers lacked click bindings, and empty shelves waited on signed-in Apple sync instead of merging private feeds first.

Rounding out the patch, a guarded ticker caps clock callbacks cleanly (`2,880` simulated 30s ticks verifying one timer active), remote keyboards confirm three-second acks before claiming `"sent"`, playback recovery strengthened, memory figures aren't measured again yet (`"not yet remeasured"`), and Java tests didn't run tonight.
