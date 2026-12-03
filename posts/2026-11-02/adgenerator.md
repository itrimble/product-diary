---
project: AdGenerator
title: AdGenerator Panel Reopens Projects and Plays the Real Ad
summary: AdGenerator's control panel can now reopen saved projects, play the real ad inside a project page with zoom, and draft a voice line or stills.
---
AdGenerator grew into an interactive tool I can actually drive Monday, building on [earlier LaunchDeck capture links](/adgenerator/2026-10-23/) to frame [Sunday's SnapDog campaign](/snapdog/2026-11-01/). Its web panel lands straight on the campaign view, tracks saved projects for renaming or reopening, plays live zoomed previews (from 100 to 300 percent), and drafts fresh voice lines, music or stills cleanly without clobbering active cuts.

Four ordered commits lock down atomic project saves (blocking stale-tab overwrites and migrating November recipes onto copies while keeping heavy renders and 19.8 GB restore images out of git), embed the genuine `ReplyDemo` player (`~22.5k` bundled `preview.js` lines) instead of mocks, and add paused-beat `"Take stills"` exports.

Tests cover stores, HTTP routes, compositions, shot audits and model registries under `pipeline/` — though I haven't run the test suite tonight, and timeline editing isn't on project screens on purpose for now.
