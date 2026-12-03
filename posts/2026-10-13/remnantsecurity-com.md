---
project: Remnant Security
title: Career Plan Builder Added and an Exposed Key Removed
summary: The security-training site got a ninety-day career plan builder, and an exposed email-service key was removed from its public code.
---
Visitors to Remnant Security's front page can generate a custom ninety-day cybersecurity career plan alongside a free 25-page roadmap — though Tuesday also caught a worse problem hiding in production: an email-provider credential sat embedded in client JavaScript. It's gone from the live bundle now alongside locking down [academy infrastructure](/remnant-academy/2026-10-13/), leaving key rotation open on the provider console.

Client forms had posted straight from browsers to the email API, shipping credentials inside page bundles. Routing signups through the academy server strips secrets cleanly off static bundles, confirming that rotating leaked tokens matters because static caches outlive commits.

Integrating the plan builder required careful git surgery across a stale 19-commit-behind branch so it wouldn't drop six newer sections (`2026` roadmap headings, value-prop placement, second hero button, five release checks), while moving raw PDF sources off public web roots, linking the Blog nav item and pruning six stale branches.
