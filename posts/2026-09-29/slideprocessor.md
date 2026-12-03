---
project: Lectern
title: Lectern Can Now Find and Download Local AI Models
summary: Lectern can now find and download local AI models inside the app, and the main screens were reworked.
---
Lectern, which turns slide decks into structured lecture notes, doesn't force you into terminal setup tools just to pick a local AI model anymore. The Mac app now inspects your machine hardware, lists compatible models, suggests lighter defaults sized for smaller hardware like a MacBook Neo, and downloads them straight inside redesigned light-and-dark screens.

Everything landed in one sweeping evening commit — 52 files touched, 1,247 lines added and 521 removed. Because local `oMLX` servers require authentication, model discovery grew roughly 175 lines alongside updated hardware profiles mapping Macs to sane defaults. File pickers, previews, export sheets, shared palettes and button styles were rebuilt together, backed by roughly 200 lines of provider-setup tests.

Still, git diffs don't confirm execution here: project logs don't record whether those new tests ran or a live download completed against a running server, leaving just a follow-up handover commit marking a color review checkpoint.
