---
project: AI Benchmark Suite
title: AI Lab Finds Vulkan Writes Faster, ROCm Reads Faster
summary: I measured three local AI models on one lab computer with two graphics drivers, and the winner depends on whether the job is reading or writing.
stats: Vulkan Decode Lead = +12% to +15% | Result Cards = 18 | Peak Short Prefill = 630 tok/s | Context Depths = 512 & 8,192
---

I finally have a side-by-side answer to a question that has nagged me all week: which graphics driver should my lab computer use to run local AI models? The answer is that it depends on the job. One driver writes text faster for all three models I tried, while the other reads a long prompt faster for two of them.

The numbers come from `18` new result cards on `strix1`, my first Bosgame box, each one three repeats of the same test. Vulkan led writing speed by `12` to `15` percent across Inkling 2 Mini (`25` vs `22` tok/s), Qwen3.8 Flash-Next (`31` vs `27`), and GLM 5.3 Flash (`19` vs `17`), holding its lead at `8,192` tokens (`27` vs `21` on Inkling).

![Grouped bar chart comparing Vulkan and ROCm tokens per second on strix1](aibenchmarksuite-2026-12-02.svg)
*Grouped driver comparison across decode, 512-token prefill, and 8,192-token prefill on strix1, captured 2 December 2026.*

<video controls preload="none" playsinline aria-label="Play animated Vulkan vs ROCm throughput comparison" poster="/assets/2026-12-02/aibenchmarksuite-blog-square-poster.png"><source src="/assets/2026-12-02/aibenchmarksuite-blog-square.mp4" type="video/mp4">Your browser cannot play this video.</video>

*Animated Remotion walkthrough of all three measured strix1 context tiers, rendered from the December 2026 result cards.*

| Model | Decode (ROCm vs Vulkan) | 512 Prefill | 8,192 Prefill |
| --- | ---: | ---: | ---: |
| Inkling 2 Mini (`Q8_0`) | 22 vs 25 tok/s | 505 vs 552 tok/s | 339 vs 491 tok/s |
| Qwen3.8 Flash-Next (`IQ4_XS`) | 27 vs 31 tok/s | 578 vs 630 tok/s | 633 vs 601 tok/s |
| GLM 5.3 Flash (`IQ2_XXS`) | 17 vs 19 tok/s | 260 vs 205 tok/s | 218 vs 178 tok/s |

Reading was messier. On `512` tokens, Vulkan led Inkling (`552` vs `505`) and Qwen (`630` vs `578`), while ROCm took GLM (`260` vs `205`). At `8,192` tokens, Vulkan stretched Inkling to `491` against `339`, while ROCm edged Qwen (`633` vs `601`) and GLM (`218` vs `178`)—though ROCm Qwen swung between `433` and `650` across three repeats, so I wouldn't lean hard on that single number.

![BenchmaXXer Engine and sweep leaderboard showing strix1 throughput cards](benchmaxxer-strix1-sweeps-2026-12-02.png)
*Live BenchmaXXer sweep leaderboard panel for strix1 and strix2, captured from the local dashboard in December 2026.*

Getting the long-context runs needed a two-line depth fix in the benchmark wrapper alongside rebuilding the manual PDF and EPUB. It's still one machine and one synthetic suite: I haven't tested answer quality across drivers, repeated runs on `strix2`, or redone [yesterday's live coding runs](/aibenchmarksuite/2026-12-01/) on either driver.
