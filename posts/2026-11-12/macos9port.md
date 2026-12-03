---
project: OS Pi
title: OS Pi Gets a Classic App Installer and Proven YouTube Video
summary: My classic-Mac-style desktop gained an installer for old programs and a larger default memory, and I proved video decoding on the graphics chip.
---
My classic-Mac-style desktop learned how to install old programs cleanly on Thursday. A new Install Classic Apps catalog validates downloads before unpacking anything, apps launch with 256 MB of 32-bit RAM by default (while preserving a 16 MB 24-bit profile when needed), and Get Info overrides work per program ahead of compatibility rules and heuristics. I also answered a lingering media question: hardware video decoding genuinely runs on the Mac's GPU inside the embedded browser helper.

Instead of trusting smooth video playback, I added an opt-in environment flag telling the browser helper to dump Chromium's internal media and graphics logs. On an A18 Pro Mac running macOS 27.2, both 1080p VP9 playback and an AV1 pre-roll reported the platform video decoder active and "hardware accelerated". That's a bounded result — no in-window compositor playback, H.264, 4K, audible sync or multi-Mac matrix got tested yet, leaving checklist boxes honestly unticked.

Beneath the dialog, classic plumbing expanded cleanly across file catalogs (directory IDs, enumeration, create, move and rename), stubbed printing replies for apps that refuse to start printerless, and resource/open-file metadata that carried a sixth PowerPC run far enough to locate its Textures folder. Retail Quake III now runs local-only alongside the demo cleanly, a sprawling Makefile split across two config fragments (+471/-420 lines), and two gate merges landed at 19:07 and 19:39. All of Thursday's OS Pi runs stayed headless with no interactive window check or final suite pass, and the doubled-music glitch from [last week](/macos9port/2026-11-04/) remains open alongside [Wednesday's PowerPC prep](/macos9port/2026-11-11/).
