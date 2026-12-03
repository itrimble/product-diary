---
project: AI Benchmark Suite
title: Inkling 2 Mini Reaches 164 Tokens a Second Across Eight Jobs
summary: A local coding model now serves eight conversations at once at a combined 164 tokens a second, while one session tops out near 85.
stats: 8-chat throughput = 164 tok/s (from 92) | 16-chat throughput = 246.8 tok/s | Single stream = 84.5 vs 71.2 tok/s | Draft vocab = 32,768 / 201,024 | Coverage = 99.74%
---
I've been chasing 100 tokens a second on a local coding model so waiting on edits stops breaking my train of thought. One conversation alone can't hit that mark on this hardware, and today I pinned down why. What I got instead was much better multi-session throughput: eight concurrent chats now hit a combined 164 tokens a second under libstrix on my two Bosgame boxes, up from 92 out of the box, with tool calling (19 of 20) and coding (10 of 10) unchanged.

![Grouped bar chart showing Inkling 2 Mini single-session throughput rising from 71.2 to 84.5 tok/s and 8-chat throughput jumping from 92.0 to 164.0 tok/s after draft vocabulary pruning](inkling-2-mini-throughput-2026-11-29.svg)
*Stock upstream vs. vocabulary-pruned libstrix throughput across single and 8-way parallel chats, measured 29 November 2026.*

The ceiling on Inkling 2 Mini is pure memory bandwidth. System memory reads at 242 GB/s, and the model loops its middle twelve layers three times per step, meaning every generated token makes 48 layer visits. On paper that caps a single stream near 107 tokens a second (around 90 after overhead), and my tuned run landed at 84.5 versus 71.2 for the upstream recipe.

The speedup came from narrowing the small draft network that predicts upcoming tokens. Instead of scoring all 201,024 vocabulary entries every step, I counted 17.7 million tokens of my own code and notes and found that the top 32,768 tokens covered 99.74 percent of a held-out test set. Restricting the draft model to that shortlist left quality intact because the main model still verifies every token. At 16 parallel conversations, aggregate throughput reached 246.8 tokens a second, while cold-reading a 32,000-token prompt took 13.2 seconds.

<video controls preload="none" playsinline aria-label="Animated throughput comparison for Inkling 2 Mini under libstrix" poster="/assets/2026-11-29/inkling-2-mini-blog-square-poster.png"><source src="/assets/2026-11-29/inkling-2-mini-blog-square.mp4" type="video/mp4">Your browser cannot play this video.</video>

*Animated Remotion comparison of single-stream vs. 8-chat scaling, rendered from the 29 November 2026 measurements.*

I also caught an embarrassing instrumentation error in my own morning benchmark. The flag I passed to disable thinking mode does nothing on Inkling, so early runs spent most of their tokens planning in prose. Relative comparisons still held because every build shared the handicap, so I re-ran absolute measurements on pure code generation — the pinball game Inkling wrote landed at 74.8 tokens a second across 10,376 tokens. The raw logs live on both boxes, though I still haven't routed real coding jobs through the lab proxy or had a person play-test the pinball game (which currently has a ball-trap bug), building on [yesterday's suite work](/aibenchmarksuite/2026-11-28/).
