---
project: AI Benchmark Suite
title: AI Benchmark Suite Gets a Gallery and On-Demand Models
summary: My AI lab now shows what each model actually built, and any coding tool can pick a downloaded model and have it load itself on the right machine.
---
My AI lab got two things I wanted for a while. There is now a gallery that shows what each model actually built during the agent tests, so I can open the result instead of trusting a score. And when I pick a downloaded model in any of my coding tools, the lab loads it for me on the right computer. Thirty-seven changes landed in the lab on 1 December extending [November 28's routing work](/aibenchmarksuite/2026-11-28/), most of them small. I didn't use the on-demand loading for a real coding job today, so that part is checked by tests and review, not by use.

The gallery lists every finished agent run, grouped by model, and runs each app as its own little site. Security review found three holes along the way. The gallery's own address could serve the apps' project folders, a folder check could be fooled by spelling, and the data embedded in the page escaped only one dangerous character sequence instead of every angle bracket and ampersand. All three are closed. A broken app can no longer be published, and the page shows the model's own build, never a supplied snapshot. A late fix made the newest gallery open on load, because with nothing open the page showed only cards and looked empty.

Coding mode is the second piece. The router now plans a set of models to answer one prompt side by side, loads contestants without evicting each other, and checks every victim before unloading any. It reads a running model's vision support from the server's own report, since Halogen sees through its vision tower and my preset list doesn't record that. A name collision in the Grok key list is fixed too: three models had all been called lab-flash.

The dashboard changed in smaller ways. A new one-shot app set, still a draft, sits beside the agent tests, with a name, a one-line description and what each app tests. An Agent prompt button shows the exact prompt a run receives, with the hash that goes into its receipt. Conquistador, a 4X marathon, became the 26th benchmark, with an offline asset kit and a scripted score of 70.

Two of my own bugs surfaced. Three Inkling apps rerun after a cut-off were scored zero because the check read the last listing's copy of their files. And 42 test lines had leaked into the real request log, which I removed. The unit suite stood at 304 passing.
