---
project: StatBar
title: StatBar Ships Three Releases and Shows What Ate Your Disk
summary: StatBar went from 1.7 to 1.10 in one day and can now show which folders grew most, how many days remain until the disk fills, and scan faster.
---
StatBar answered the disk-space question I care about most across three Sunday updates from 1.8.0 through 1.10.0, covered alongside Hisense and SnapDog in [today's story](/statbar-disk-map-hisense-podcasts-snapdog-bugs/2026-11-01/) after [earlier simulator slimming](/statbar/2026-10-22/). A new Disk Map ranks weekly growth folders, forecasts days left before drives fill, doesn't double-count shared file clones, and scans far faster.

![The Disk Map with a What Grew list showing folders that gained the most space in a week](statbar-what-grew-disk-map.png)
*The Disk Map and its What Grew list in StatBar 1.10.0, from the screenshot harness with sample data, captured on 1 November.*

Beneath UI harness frames using staged folders instead of my real drive sit `30`-day histories, Admin Scan prompts, APFS private byte tallies, uv cache pruning and 90-day simulator filters alongside seven-day low-disk warnings. Moving serialized concurrent loops onto global queues cut MacBook Pro list scans (`107s` -> `20s`) and maps (`167s` -> `69s`), though I didn't benchmark another Mac, rerun tests, or take fresh builds tonight.
