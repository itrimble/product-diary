---
project: Flightdeck
title: Flightdeck Stops Duplicating Sessions and Heals Itself
summary: My tool for watching coding sessions no longer shows phantom duplicates from one terminal app and now restarts a stuck connection by itself.
lifecycle: development
---
Flightdeck, my personal tool for watching every coding assistant session on every computer, stopped lying about how many sessions I have. Some sessions from one terminal app showed up twice, the second copy as a ghost with no screen, and when that app stopped answering for a while every session lost its picture. Both are fixed on my Mac mini and my second Mac. It is not yet available to download, and I only use it myself.

The ghosts came from iTerm2. Some of its sessions have no terminal device to match on, so the service counted them once through the app and once as a bare process. The terminal for those sessions now comes from their process. The stuck connection was a separate cause: a probe running a Python that Homebrew had since replaced, or one connected before iTerm2 restarted, can never reconnect. After two minutes of silence the service now starts a fresh probe.

The bar's list is sorted now, each session carries a date, and the ones I'm inside get a box. A narrow window used to keep a button labelled Panels while the panels covered the terminal, and the next project opened on them too. It now names the way back to the terminal. The picture viewer had a first-click bug, because the code read a property before it had caught up with the index: the first click opened nothing, and closing left the window black.

The tidy-up was the part I'd have skipped. Status order, marks and colours were written out five times, in the window, the terminal version, the phone page, the bar and the service. They live in one file in the service now, and each app keeps only its translated labels. The three apps also reflow wide lines in three languages, so a single shared case file now tests all three. It found one flaw they shared, a continued line starting with a stray space.

I read the commits and the handover notes, and didn't run the installs myself. What came before: [the phone page](/flightdeck/2026-12-09/).
