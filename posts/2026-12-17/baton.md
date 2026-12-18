---
project: baton-agent_coding_harness
title: Baton's First Release Lets a Local Model Fix Code
summary: Baton, my tool that has a cloud assistant direct a local coding model, shipped its first public release with a try-it-offline demo and eight recorded fixes.
---
Baton, my tool for pairing a cloud AI that directs with a local AI that writes the code, got its first public release on Thursday. You can now download a single file, run a scripted demo with no account, no key and no internet, and watch a small fix get proposed, reviewed and applied to a throwaway copy of a project. Nothing touches your real code until you approve it and run a separate apply step. It's a first release, and it's meant for small, well-scoped changes.

The honest part is the test I ran that day. I gave a local Qwen4 model eight deliberately tiny Python bugs, each with a failing check in a fresh Git repository. All eight first replies passed. The median local call took 1.98 seconds, the slowest 3.03 seconds, and the whole set used 3,970 tokens in and 1,362 out. My favorite was the cache: ask for a stored zero and the old code called the factory again. The model changed one conditional. That's a nice fix and a poor reason to claim an AI can run a whole codebase, and the results page says so.

![Baton's review screen for the cache fix, showing the plan, the local model and the diff](baton-cache-fix-review-screen.png)

*Baton's run review for the cache fix on 17 December 2026, with the plan steps on the left and the one-line diff to the lookup on the right.*

The release itself was eight commits. The code was a guided first run with a practice repository and a live dashboard, plus transport tests that exercise full provider exchanges with paired sockets instead of real keys. A React guide with replayable recordings of each fix went up on GitHub Pages, and the downloadable file is about 36 KB. A CI workflow now gates releases on Linux, macOS, the recorded patches and the exact Pages artifact. The docs gained setup, harness, prompt and security pages.

What I didn't measure: cloud APIs, cost savings and the public network path. Every local call went through a private single-machine adapter, and I wrote 16 extra checks after the model replied, so they're not a pre-registered holdout. A one-line fix to how the cache looks up keys was also sitting uncommitted in my working copy at the end of the day.
