---
project: Flightdeck
title: Flightdeck Gets a Phone Page and Fixes Mac Build Snags
summary: My tool for watching every coding session now has a phone web page reachable only from my own devices, plus fixes for why the first Mac build failed.
lifecycle: development
---
Flightdeck is my personal tool for watching every coding assistant session on every machine, and on Wednesday it gained a version for my phone. It's a web page that shows the sessions and lets me type a reply or clear a half-written message from the couch. Only my own devices can reach it, and it isn't available to download yet. I've loaded it on a phone, but I haven't used it for a real work session yet.

The page arrived in one commit at 4:02 pm: 14 files and about 1,540 added lines, including a terminal drawn with WebGL, a small web service, and two new test files. The service listens only on the machine itself and is shared onto my private network through Tailscale's serve feature. It checks both my Tailscale login and the page's own origin. It passes watching, messages, typing, slash commands and clearing the box, and it can't read files or start programs. By 5:28 pm a handover note said it was running on the always-on Mac mini.

The morning went to the Mac build from the day before. Two handover notes record why the first build failed. One cause was a build list that skipped files. The other was a macOS limit on how long a socket path can be, so the tests now use shorter ones (3 files changed). I haven't confirmed the menu bar item has run on the MacBook, and a glib mismatch crash showed up when I tried.
