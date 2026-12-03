---
project: AI Benchmark Suite
title: AI Lab Finds Vulkan Writes Faster, ROCm Reads Faster
summary: I measured three local AI models on one lab computer with two graphics drivers, and the winner depends on whether the job is reading or writing.
---
I finally have a side-by-side answer to a question that has nagged me all week: which graphics driver should my lab computer use to run local AI models? The answer is that it depends on the job. One driver writes text faster for all three models I tried. The other reads a long prompt faster for two of them. Anyone picking a setup for chat, where the answer streams back, will want a different choice from someone feeding in whole documents.

The numbers come from 18 new result cards on strix1, my first Bosgame box, each one three repeats of the same test. Writing speed first, in tokens a second, ROCm against Vulkan: Inkling 2 Mini 22 against 25, Qwen3.8 Flash-Next 27 against 31, and GLM 5.3 Flash 17 against 19. Vulkan was ahead by 12 to 15 percent every time. It held the lead with 8,192 tokens of conversation already loaded (Inkling 21 against 27).

Reading was messier. On a short 512-token prompt, Vulkan read Inkling at 552 against 505 and Qwen at 630 against 578, but ROCm took GLM, 260 against 205. At 8,192 tokens, Vulkan pulled far ahead on Inkling, 491 against 339, while ROCm edged Qwen, 633 against 601. One ROCm Qwen run swung between 433 and 650 across its three repeats, so I wouldn't lean on that single figure.

Getting the long-context runs needed a two-line change to the benchmark wrapper, which wasn't passing the depth setting through to the tool underneath. The dashboard also gained a card listing which model endpoints are running on each host, and the manual and readme got a documentation pass, with the PDF and EPUB rebuilt.

This is one machine, one quantisation per model and a synthetic test. I haven't checked whether the faster driver changes answer quality, I haven't repeated any of it on strix2, and the real coding runs from [yesterday's entry](/aibenchmarksuite/2026-12-01/) weren't redone on either driver.
