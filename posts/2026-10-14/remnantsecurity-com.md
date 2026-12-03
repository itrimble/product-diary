---
project: Remnant Security
title: Remnant Security's Front Page Becomes Search-Readable
summary: The company's front page was made readable to search engines and link previews, and two game sites went live under their own addresses.
---
Search crawlers and chat link previews used to hit an empty 2,391-byte shell on Remnant Security's company front page, seeing zero words and blank grey cards. After [Tuesday's key cleanup](/remnantsecurity-com/2026-10-13/), real fallback copy (719 readable characters), organization schema, a sitemap and a 1200-by-630 branded share card landed right inside the root bundle — alongside standalone subdomains for [Lightfence](/lightfence-dev-diary/2026-10-14/) and Prism Shift.

Dropping an unused external stylesheet trimmed requests with zero pixel difference, while older static privacy and Lectern routes now redirect cleanly so they don't compete in search results (I didn't delete them outright in case old links remain live).

Lightfence graduated out of subfolders onto its own subdomain carrying App Store legal pages, gameplay loops and explicit Siri Remote ring steering notes, matching Prism Shift's 15-skin showcase and GitHub Pages hosting setup. Afternoon cleanup synced release gates, replaced Window Switcher's expired TLS cert, linked TilePilot and updated agent docs.
