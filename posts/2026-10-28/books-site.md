---
project: Books Site
title: Dead Signal's Book Page Gets Tracking and a New Sample Address
summary: The Dead Signal pages on my books site now report where visitors came from, and the opening sample has moved to a new address.
---
The Dead Signal pages on my books site changed Wednesday in ways casual visitors mostly won't notice — covered alongside SnapDog's ad scrub in [Wednesday's story](/dead-signal-ad-tracking-snapdog-notes-fixed/2026-10-28/). Opening chapters moved to a cleaner address with redirects holding old links intact, and campaign tags now record which ad sends readers over so small ad spends don't burn blind.

On the metadata side, old sample pages keep `noindex` redirects while sitemaps promote `/read/dead-signal/`, landing canonicals shed trailing `index.html` beside author schema, and the hero badge swaps stale word counts (`209k+ draft words`) for the story's own `"17 days adrift"` clock.

A tiny `track.js` helper parses URL campaign tags plus `src`/`creative` overrides, firing landing, sample-read and launch-list click events into PostHog without touching personal emails — though none of it was clicked live in a browser, checked for events or captured on a screen, leaving everything uncommitted and undeployed.
