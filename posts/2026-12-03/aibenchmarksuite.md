---
project: AI Benchmark Suite
title: BenchmaXXer Gets a Write Code Page and Phone Controls
summary: My AI lab dashboard now lets me write and preview code with any of 23 models, run terminals side by side, and use both from a phone.
stats: Commits = 15 | Catalog models in picker = 23 | Live self-tests = 251 | Local HTML reply time = 2.3 s
---
The dashboard for my AI lab, BenchmaXXer, stopped being a place I only look at and became a place I work. It now has a Write Code page where I type a request, a local model answers, and the page I asked for shows up in a preview beside the editor. The terminals moved onto one tab bar with a split view, and the whole thing finally behaves on a phone. Fifteen changes landed on 3 December, and most of them were about making that one page not feel like a demo.

![The BenchmaXXer top bar with its six tabs](aibenchmarksuite-benchmaxxer-top-bar-tabs.png)

*The BenchmaXXer top bar on 3 December 2026, showing the six main tabs: Lab, AI Models, Code, Tests, Rankings and Showcase.*

The day started with navigation. The old side layout became a top bar with six tabs, and Code is one of them. Write Code opens an empty file instead of the old speed-test script I used to seed it with. The agent can create the first file itself, and the preview handles HTML, SVG, Markdown, CSS and JSON, sandboxed so a page I generate can't touch the dashboard. Replies stream in as they're written. Later commits collapsed long code blocks in the transcript, added a live "Working" timer, and made a cut-off reply save what it had with a truncation warning rather than quietly looking finished.

The model list was the part I wanted most. It used to offer only the two models running at that moment. It now lists all 23 in the catalog, running ones first, and picking one that isn't loaded makes the lab start it on first use. In one live check, Halogen answered a small HTML request in 3.1 seconds and created the file with its preview. A separate local reply finished in 2.3 seconds. Claude, Grok, DeepSeek and MiniMax are also options, though only the local path streams word by word. MiniMax sends its answer as one lump, and when it spent its whole budget thinking and returned no text, the page used to say "Done". It now says error.

The phone work came last. Terminals get a key bar with Escape, Tab, Control-C and arrows, sitting above the iOS keyboard, and touch targets are at least 40 pixels. I checked at 390 by 844 with touch emulation: no sideways scrolling, and typing a command into a terminal worked. That was an emulated phone, not my actual phone. The 251 live self-tests passed, and I added a Rankings breakdown report along the way that I haven't written up here.
