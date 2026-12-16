---
project: AI Benchmark Suite
title: AI Benchmark Suite Router Fix Gives Each Helper Its Own Box
summary: Two coding helpers kept landing on one of my two AI computers while the other sat idle, so I changed the router to wait a moment before seating a newcomer.
stats: Speedup target = 1.70× | DeepSeek Harness pairs = 1.58× | OpenCode pairs = 1.62× | Arrival gap = 0.9 ms
lifecycle: live
---
I have two identical little AI computers so that two coding helpers can work at once, one on each. An overnight timing run showed that in four pairs out of nine, both helpers squeezed onto the same machine while the other had almost nothing to do. On those pairs the second helper added about 6 percent. Where each helper got its own machine, it added about 82 percent. The trigger was a near-tie: two requests reached the queue 0.9 milliseconds apart, and the wrong one went first. I changed the router this morning, though I haven't timed the fix yet.

The bar I'd set was 1.70 times what a single helper managed. Neither app made it. DeepSeek Harness reached 266.33 tokens a second against a target of 287.18, or 1.58 times. OpenCode reached 256.10 against 268.46, or 1.62 times. Of 78 coding tasks, 70 passed, and I left the failures in the timings.

The cause was a polite rule, a cousin of the one behind [the earlier mid-task bounce](/aibenchmarksuite/2026-12-07/). The router keeps a returning chat on the box that remembers its history, which saves rereading it. A new chat arrived first, saw two free boxes and took strix1. Then the returning chat arrived and also went to strix1. Replaying the logs reproduces all 37 original placements. The safety net that moves a chat after repeated collisions was reset by DeepSeek Harness's tiny chat-naming requests, so it didn't fire until the fifth pair.

The fix is a 75-millisecond pause. A new chat waits once if both boxes are free and another coding chat was active in the last five minutes, which lets the returning chat claim its seat first. Naming requests no longer wipe the safety net's memory. A replay of the recorded incident put all five pairs on one box under the old rules and split all five under the new ones. In a wider simulation the old rules got 108 of 144 arrangements right and the new ones got 144.

![Terminal replay of five recorded pair starts, with the old rules putting both chats on one box and the new rules splitting them](ai-benchmark-router-replay-old-vs-new-rules.png)

*A terminal replay captured on 15 December 2026 around 9:42 am. It checks only which box each request would reach. No model ran, so it shows no speed.*

This won't carry OpenCode past 1.70. It never hit the bug, and its misses come from uneven finishes: one helper wrote 5,350 tokens while its partner wrote 3,049, and one agent finished alone for 244 of 522 seconds. The new rules went live on all three routers by hand at about 9:40 am. One live pair has split correctly so far, and no new speeds exist yet.
