---
project: AI Models
title: AI Models Gets a Catalog and a Hardware Fit Guide
summary: A new catalog brings local AI models, hardware fit, licenses and practical recipes together in one place.
---

I launched a new model catalog site on Saturday to pull together my scattered notes on local weights, hardware fit, software licenses, and practical setup recipes—building on earlier hardware experiments like [the PlayStation AI cluster test](/ps5-ai-cluster/2026-10-17/). Instead of digging through terminal notes every time a Mac or Linux box needs a fresh runner, everything now shares one browsable reference.

Landed in [PR #1](https://github.com/itrimble/aimodels-site/pull/1), the initial release indexes `28` local AI models alongside `7` fleet hardware records, with dedicated pages covering memory fit by machine, common workloads, reproducible recipes, and plain license summaries. Having exact hardware constraints laid out beside each weight avoids pulling massive checkpoints onto machines without headroom.

Listing license fields and hardware limits in one place doesn't act as legal advice or verified runtime proof across every node. Automated benchmark tables also weren't built yet on Saturday, sitting next in queue once inventory details catch up.
