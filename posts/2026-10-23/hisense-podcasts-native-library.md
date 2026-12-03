---
project: Hisense TV Tune-up
title: Hisense Podcasts Gets a Native Library and Clearer Controls
summary: My television's podcasts app now puts private subscriptions beside regular shows, keeps older episodes cached, and enlarges focus buttons for TV remotes.
format: longform
category: homelab-hardware
stats: Shows in test library = 30 | Apple episodes tested = 125 | Metadata and artwork cache = 32 MiB
---

My Hisense TV podcasts client finally behaves like a real television app: regular Apple subscriptions sit right next to private feeds, older episodes stick around across cold restarts, and remote buttons turn high-contrast white so you can read them from the couch. The immediate follow-up became obvious as soon as it settled: why hit Refresh manually every time the app boots?

![The native podcasts library with clearly outlined controls and a white selected button](podcasts-library-high-contrast.png)

*Updated Hisense TV podcasts library captured 23 October 2026 with bold white labels and black-on-white focus states independent of hue.*

## Why packaging a web view wasn't enough

Simply wrapping Apple's web player inside an Android shell got the icon onto the TV launcher, yet left browsing trapped inside a web layout built for pointers—not four directional arrows and OK. Keeping [yesterday's navigation and playback repairs](/hisense/2026-10-22/) intact alongside [Android WebView guidance](https://developer.android.com/develop/ui/views/layout/webapps/webview), I split the boundary cleanly: native Android tiles now render show shelves and episode pickers, Apple's web view still owns sign-in, Apple audio playback, and catalog capture, and private feeds use our native player.

## Merging private feeds into one 30-show shelf

Instead of hiding paid feeds off in a side drawer, the unified shelf displays `22` Apple shows beside `8` imported Club TWiT feeds (`30` total, stamped audio or video cleanly—tested strictly with Club TWiT URLs, not claiming universal arbitrary feed import yet) backed by a `32 MiB` bounded disk metadata/artwork cache so cold opens render shelves instantly without spinning up a browser renderer.

![An earlier native library build with show artwork and a white border around the selected tile](podcasts-native-library-before-contrast.png)

*Pre-contrast native tile grid captured 23 October 2026 showing working cover shelves beneath the tiny low-contrast legacy toolbar.*

<figure class="compare" data-before-label="Before contrast fix" data-after-label="High-contrast focus">
  <img src="/assets/2026-10-23/podcasts-native-library-before-contrast.png" alt="Hisense podcasts native tile grid before contrast enlargement on 23 October 2026">
  <img src="/assets/2026-10-23/podcasts-library-high-contrast.png" alt="Hisense podcasts native library with high-contrast white focus buttons on 23 October 2026">
  <figcaption>Drag to compare the low-contrast legacy toolbar against the sofa-scale white focus chips captured on 23 October 2026.</figcaption>
</figure>

![The native private-feed episode list showing video labels, dates, and a clearly selected episode](podcasts-private-video-episode-list.png)

*Native MacBreak Weekly private-feed episode picker captured 23 October 2026 displaying format badges and local TV progress without leaking feed keys.*

## Loading older episodes, Find filtering, and sofa-scale focus

Early captures pulled only the handful of latest episodes from an Apple page, hiding show archives completely. Adding an **Older episodes** button collects deeper batches (`Accidental Tech Podcast` grew `8 -> 75 -> 125` in `25`-entry chunks, surviving cold restarts without newer short fetches clobbering cached history up to a `1,000`-episode safety cap). Case- and accent-insensitive local **Find** filters loaded titles—picking *"Humanity Gets in the Way"* jumped straight into active Apple playback.

To stop losing the cursor across dark living rooms per [Google's TV navigation rules](https://developer.android.com/training/tv/get-started/navigation), action chips gained crisp borders, bold type, and full white-on-black active inversions checked on real TV frames (not a formal accessibility audit or every TV remote model). Startup now draws the cached grid immediately and refreshes feeds gently so it doesn't interrupt active Apple playback or churn memory in the background.

## Open snapshot release and next checks

Regression tests covering catalog scraping, batch pagination, filtering, and resume timers all pass, and live TV runs verified `125`-entry cache restarts and filtered playback cleanly—while iPhone cross-sync still relies on Apple's web path and private progress lives strictly on the TV. Instead of pushing private Git history containing household captures and sign-in traces, I published a sanitized clean-history snapshot to [itrimble/hisense on GitHub](https://github.com/itrimble/hisense) scanned free of tokens, subscription URLs, and emails (not an external security audit). Start with daily-touch surfaces first: making shelves, episode lists, and focus highlights native paid off immediately before touching playback internals, extending [our initial Hisense breakdown](/hisense-tv/2026-10-11/) and [21 October entry](/hisense/2026-10-21/).

## Sources

- **Android & TV docs:** [Build web apps in WebView](https://developer.android.com/develop/ui/views/layout/webapps/webview) and [Android TV navigation](https://developer.android.com/training/tv/get-started/navigation), read 23 October 2026 for activity wrapping and focus-ring guidance.
- **Public implementation:** [itrimble/hisense on GitHub](https://github.com/itrimble/hisense), reviewed snapshot exported 23 October 2026 alongside local TV test notes.
