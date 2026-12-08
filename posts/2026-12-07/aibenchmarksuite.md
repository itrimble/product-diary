---
project: AI Benchmark Suite
title: AI Benchmark Suite Router Stops Moving Agents Mid-Task
summary: My lab router stopped bouncing a coding helper between my two mini PCs, which forced one of them to reread its whole conversation.
stats: Commits = 6 | Context reread = 163,400 tokens | Fixes with new tests = 3
---
My home AI lab had a quiet but expensive habit: it moved a coding helper from one mini PC to the other halfway through a task. The new machine had never seen the conversation, so it read all of it again from the start. That's fixed. The router now recognises each helper by its own session identifier, so a helper stays where its history already lives.

On 7 December an opencode helper moved from strix2 to strix1 at 163,400 tokens, with only two requests in flight on strix2. The router had tied each conversation to the text of its first messages, and that text had changed, so it counted as a new conversation. Strix1 read the entire context again, and then all three helpers ended up sharing strix1. The router now uses the identifier the client sends when it has one. I couldn't use the affinity header, because each helper sends its lead's identifier there. Other clients keep the old key. This follows the routing rules in [the two-box routing entry](/aibenchmarksuite/2026-12-04/).

Two smaller fixes shipped with it. The lab's probe saw the everyday Qwen4 35B model as missing once a box had three Halogen presets, and stopped. Each checkpoint now lists its own companion files, and a running container matches its preset by exact name first. The command-line configs also now list the everyday model in the curated list, where before it showed up only when the router's catalogue could be read, under a generated name. Each fix got a live self-test.

I haven't run a long agent job to see whether the helpers now stay put, so the 163,400-token incident is a clear cause and a reasoned fix, but I haven't watched it fail to recur.
