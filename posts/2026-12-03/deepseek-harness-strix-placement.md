---
project: DeepSeek Harness
title: DeepSeek Harness Shows Which Strix Box Is Working
summary: The model picker in DeepSeek Harness now names which of my two lab computers is serving each loaded model, and refreshes without restarting running work.
stats: Focused tests = 12 | Process restarts = 0 | Two-box loads tried live = 0
---
My coding workspace, DeepSeek Harness, now tells me which of my two lab computers is running the model I'm talking to. The picker reads "Strix 1", "Strix 2" or "Both" before the model's name, so I can see where the work landed without opening another dashboard. The "Both" label is covered by tests, but I haven't loaded a two-computer model live to see it.

![The harness model picker showing GLM-5.3 Flash placed on Strix 1](deepseek-harness-strix-placement-model-picker.png)

*The model picker on 3 December 2026, cropped to the model control: GLM-5.3 Flash is active on Strix 1.*

Before, the control carried long descriptions of engine, quantisation and context size, and it was narrow enough to cut off the useful part. A coloured dot said a model was busy, never where. The status daemon now adds the short prefix only while a model is loaded or loading. Models that are merely available get no label, since either box could end up with them. Halogen showed as Strix 2 in the first live check, and the active GLM session as Strix 1.

The first version had a trap. Writing the profile file safely, by saving a temp copy and swapping it in, replaced the file the harness's hot-reload watcher was attached to. The file on disk was right while the open menu stayed stale, and only a restart fixed it. The daemon now sends an empty update to the harness's model settings after writing, which makes it rebuild its catalog in place. The benchmark running at the time kept the same process IDs through the refresh. Twelve focused tests cover moving a model between boxes without stacking prefixes and sending that update. This change is uncommitted in the lab's working tree as I write.

The committed work that day was smaller, and follows the [remote-access pass](/deepseek-harness-remote-access/2026-11-30/). In the Caddy reverse proxy in front of the harness, the paired-browser market page now routes through the remote proxy, and I added a Secure flag to the harness's login cookies. The harness speaks plain HTTP on the local machine, so it never set that flag, and Chromium wouldn't send the cookie back over my HTTPS address. I haven't tested the cookie change on a second browser.
