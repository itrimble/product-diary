---
project: Daily Story
title: Hermes WebUI Went Live and the Fleet Lost Its Voice
summary: My assistant put up an encrypted web portal in eight minutes while its voice engine crashed, SnapDog fixed blank frames, and Lightfence logged its Mac zip.
format: longform
stats: WebUI time to first screen = 8 min | Fleet machines answering = 3 of 5 | Lightfence Steam candidate = 295 MB
---

The loudest system in my house on 25 October was software contradicting itself: Hermes stood up an encrypted phone and web portal across my private network inside eight minutes, only for its voice pipeline to crash twice in Python and its morning health report to miss two sleeping hosts. Meanwhile, SnapDog's Mac screen recorder fixed a fatal blank-frame crash, and Lightfence logged an unsigned Mac candidate archive on disk.

## Hermes WebUI launches in eight minutes

At `22:07`, a clean `2,341`-file snapshot of [Hermes WebUI](https://github.com/nesquena/hermes-webui) (`v0.52.544`, zero build step, Python standard library plus plain JavaScript) spun up smoothly in [the Hermes WebUI entry](/hermes-webui/2026-10-25/). Because zero compilation was needed and every module was already installed locally, nothing blocked startup. Instead of displacing port `443` owned by my code server, it added a dedicated listener on port `8445` over HTTPS—diffing the active routing table before and after (`3` existing routes byte-identical, `1` added, `0` dropped)—and coexisted cleanly with port `8787` behind a long tailnet-only password. Midnight checks confirmed local health endpoints answering after two hours, though live phone sign-ins need my own hands and startup scripts stayed unapplied so a reboot won't restart it yet.

![The Hermes WebUI login view with its wordmark and Chat heading](hermes-webui.png)

*Initial Hermes WebUI login screen captured 25 October 2026 over private tailnet HTTPS (host address and credentials kept out of frame).*

## Fleet misses `neo`, and voice crashes on startup

Morning fleet sweeps at `08:00` marked `mbp`, `nas`, and `omarchy` reachable while `neo` failed DNS (`2nd` night missing) and both `adgen` boxes timed out:

| Host | Health sweep (`08:00`) |
| --- | --- |
| `mbp`, `nas`, `omarchy` | authenticated |
| `neo` | failed DNS lookup |
| `adgen`, `adgen-vm` | timed out |

That left `3/5` active hosts answering while the local model server showed unreachable (without clarifying whether machines slept or crashed). The same log recaps the prior evening's autonomous run: a specialist review catching fifteen defects, a blog post pushed end-to-end, and voice clips pushed cleanly to Telegram with verified player durations. Worse, after `22:20` WebUI notes triggered a spoken audio wrap, Python `3.14` threw a missing NumPy import—leaving [the voice workflow begun 23 October](/hermes-fleet/2026-10-23/) stranded without an MP3 in [today's fleet entry](/hermes-fleet/2026-10-25/), observed strictly from logs without interactive reruns.

## SnapDog drops blank capture frames (`-16122`)

Over in [SnapDog](/snapdog/2026-10-25/) (picking up Linux capture docs from [22 October](/snapdog/2026-10-22/)), `12` lines fixed a nasty `ScreenCaptureKit` bug: idle frames marked data-ready with zero image pixels used to abort `AVAssetWriter` (`-16122`), ruining whole recordings silently until opening them. Filtering incomplete frames solved it cleanly, though unit tests didn't run and adding a synthetic frame fixture remains on the list alongside refreshing SnapDog's Linux History capture (`23:06`).

![SnapDog's Linux history page listing one demo capture with details open](snapdog-history-page-linux.png)

*SnapDog Linux History page committed 25 October 2026 showing the `1000x550` demo clip and details sidebar.*

## Lightfence writes down its 295 MB Mac Steam archive

While Lightfence `1.3` sat in App Review across iPhone, iPad, and Apple TV ([the Lightfence product site](https://lightfence.remnantsecurity.com/) lists `$3.99` with no Mac version yet), [today's QixForge entry](/qix-swift/2026-10-25/) (still bearing the name [prior to rebranding](/weekly-roundup/2026-10-16/)) logged the `295 MB` unsigned Mac archive [Build Fleet compiled 23 October](/build-orchestration/2026-10-23/) (`122 s`, `257 MB` peak RAM against a `4 GB` limit). I skipped launching an unsigned archive past Gatekeeper, checking Steamworks integration, Windows/Linux targets, controller UX, and distribution signing straight into version control as explicit open gaps.

![The Lightfence title menu listing Continue, New Campaign and Endless modes](qix-swift.png)

*Lightfence iPhone simulator title menu captured after midnight (`26 October 2026`) showing `Sector 1, Stage 2` continuation state.*

## Where Sunday leaves Monday's test list

Diffing routing tables before adding listeners kept `8445` from touching live services, yet an untested `-16122` capture guard, unexecuted WebUI phone login, and broken Python `3.14` voice dependencies all sit unfinished. Monday opens by fixing NumPy imports in Hermes voice, booting live Swift tests around blank capture frames, and signing Lightfence's Mac package properly before touching Steam.

## Sources

- [Hermes WebUI on GitHub](https://github.com/nesquena/hermes-webui), opened 26 October 2026 for zero-build MIT architecture and tailnet-only deployment guidance.
- [Lightfence site](https://lightfence.remnantsecurity.com/) (`$3.99`, no Mac row listed) and [SnapDog site](https://snapdog.remnantsecurity.com/) (`$14.99`), verified 26 October 2026 against local candidate statuses.
