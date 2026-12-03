---
project: Daily Story
title: Dead Signal Gets Ad Tracking as SnapDog Notes Get Fixed
summary: Dead Signal book pages added campaign ad tracking locally, stale SnapDog docs were corrected against live store data, and Hermes missed a laptop five nights.
format: longform
stats: Hermes laptop misses in a row = 5 | SnapDog ad brief words = 1750 | Academy ad brief words = 1900
---

Wednesday didn't ship new binary updates, yet three unglamorous marketing and diagnostics catches mattered immediately to selling anything: Dead Signal's web pages gained tag-level ad attribution locally, live Mac App Store checks proved my own SnapDog notes were wildly behind reality, and Hermes Fleet failed to reach my Neo laptop for five consecutive mornings. Nothing reached production servers overnight, so live public pages still show yesterday's copy.

## Dead Signal adds small-budget attribution (still local)

When running small tests costing just dollars a day per [Part 1 of Learning to Sell](/learning-to-sell/2026-10-18/), you can't burn cash blindly without knowing which link drove clicks. [Today's Books Site entry](/books-site/2026-10-28/) moves Dead Signal's chapter-one sample to its own reader route (redirecting old links with search-engine ignore hints and updating the sitemap cleanly), strips trailing filenames from canonical tags alongside structured author/book data, and reads campaign query tags alongside newsletter and podcast URL overrides to fire landing, reader, and launch-list tap events in PostHog before opening mail links (`mailto` remains until a real mailing list provider attaches, recording the click without saving addresses). I also swapped hero copy from `"209k+ draft words"` to *"17 days adrift"*—matching the story's own timeline—though none of it went live, browsers didn't fire test clicks, unstyled screenshots failed review, and [Dead Signal's public site](https://books.remnantsecurity.com/dead-signal/) still serves `"209k+"` tonight.

![The Dead Signal share card, a cruise ship under a dark sky beside the title](dead-signal-share-card-tagline-clipped.png)

*Dead Signal share card asset saved 28 October 2026 (`07:07`) showing top/bottom tagline crop edges still needing layout repair.*

## Checking the live store catches stale SnapDog docs

While drafting `1,750` words of local-first no-subscription positioning briefs in [today's SnapDog entry](/snapdog/2026-10-28/)—aimed at five distinct buyer groups leaving subscription rivals over cloud clutter, pricing, and clunky recording after noticing an October 24 competitor roundup skipped SnapDog completely—checking [the live Mac App Store listing](https://apps.apple.com/us/app/snapdog-capture-annotate/id6783121166) and [snapdog.remnantsecurity.com](https://snapdog.remnantsecurity.com/) caught four contradictions hiding inside outdated notes (and my local tree sits `362` commits ahead of public builds, with snippet-based market notes making zero traffic claims):

| Outdated note claim | Live store truth (`1.2.1`, `$14.99`) |
|---|---|
| Coming soon / in review | Live on sale since `25 September` |
| `$9.99` launch pricing / `19` upload targets | Dropped unverified discount; narrowed targets to live list |
| Store ratings count | None shown yet |

Because simulator builds failed overnight, visual slots below borrow the 29 September Capture pane alongside a `27 October` frame from [Tuesday's demo film](/snapdog-first-demo-film-hermes-fleet-fails/2026-10-27/).

![SnapDog's Capture settings window showing display, window and region options](snapdog-capture-settings-window.png)

*SnapDog Capture settings from 29 September website assets showing region preview options (pre-dates Wednesday's copy fixes).*

![A demo web page with a draft preview and a red box reading Preview failed, Code PREVIEW-47](snapdog-demo-film-preview-failed-frame.png)

*Demo failure frame filmed 27 October 2026 (`PREVIEW-47` mock app inside a real desktop recording).*

## Hermes misses `neo` five nights, Academy guards webhooks

Following [Tuesday's story](/hermes-fleet-laptop-grok-bot-snapdog-proof/2026-10-26/) and [fourth miss](/hermes-fleet/2026-10-27/), [Wednesday's Hermes Fleet entry](/hermes-fleet/2026-10-28/) (`03:01`) reached only `3/5` machines while local model endpoints timed out and free NAS memory kept drifting downward:

| Date | Free NAS memory |
|---|---|
| 23 / 26 October | `3,855 MB` / `3,441 MB` |
| 28 October | `3,423 MB` of `7,685 MB` |

Uncommitted podcast preview settings (`preview mode`, `120`-word floor) went unrun alongside missing direct SSH checks on `neo`. Meanwhile, [Remnant Academy](/remnant-academy/2026-10-28/) wrapped Stripe webhook duplicate-event checks safely against null errors (reading code without live test charges yet), kept checkout sales tax off pending state audits, and wrote `1,900` words of waitlist-only ad copy.

## Where Wednesday leaves the launch queue

Reading the live App Store before shipping `$14.99` ads prevented embarrassing pricing errors, and tagging clicks makes tiny tests measurable once pushed—while leaving out `Evaluations-Framework-CLI` because it held only generated marketing templates. None of the new tracking code, redirects, or webhook checks is live or executed yet, so treat all three as verified on disk instead of running in production. Tomorrow starts by deploying Dead Signal's pages, firing live PostHog hits, testing Academy's webhook handler, and SSHing directly into `neo` instead of logging a sixth overnight timeout.

## Sources

- [SnapDog Mac App Store listing](https://apps.apple.com/us/app/snapdog-capture-annotate/id6783121166) and [SnapDog product site](https://snapdog.remnantsecurity.com/), opened 29 October 2026 verifying `1.2.1` live state and `$14.99` price parity.
- [Dead Signal landing page](https://books.remnantsecurity.com/dead-signal/), opened 29 October 2026 confirming stale `"209k+"` production copy awaits deployment.
