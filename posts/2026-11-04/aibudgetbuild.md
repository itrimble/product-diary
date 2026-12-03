---
project: AI Budget Build
title: AI Budget Build Gets a Parts Picker, Still Unpublished
summary: AI Budget Build now lets you pick a machine and a budget and shows which graphics cards fit, what they cost and what they draw.
---

AI Budget Build turned from a folder of design notes into a clickable local web app on Wednesday. You pick the machine you already own, dial in a budget, and it tells you which used graphics cards fit inside it alongside realistic acquisition prices and monthly electricity ceilings—though it's still running on my desk only, unpublished and earning nothing.

Starting from five presets (including [my headless Omarchy box](/omarchy-ai-node/2026-10-17/) and an older workstation), budgets run from `$500` to `$10,000` with explicit hardware catches printed straight on each card row instead of buried in footnotes. A monthly power box takes daily hours and utility rates (`4 hours/day` at `$0.15/kWh` hit `$27.20/month` ceiling in my test capture), backed by tested Vite/React/TypeScript helpers, JSON hardware tables, copy-summary export, CSV downloads, and 40 placeholder user stories. Keep in mind I didn't rerun the test suite Wednesday night, asking prices drift over listings, and shopping links carry zero active affiliate tags.

![The parts picker with the omarchy box selected, a hobby budget, four hours a day at 15 cents per kilowatt-hour, and a $27.20 monthly running cost](aibudgetbuild-share-running-cost.png)

*The parts picker on my own machine, captured on 4 November 2026, showing the running-cost box and share buttons.*
