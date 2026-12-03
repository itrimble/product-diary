---
project: Weekly roundup
title: "Week of October 12: Lightfence Gets a Name"
summary: QixForge renamed to Lightfence and headed to Apple in 13 languages, two games hit the TV, site views climbed from 19 to 52, and sales stayed zero.
stats: Page views Oct 12-15 = 52 | Page views Oct 5-11 = 19 | Paid app sales = 0 | Lightfence late stages cleared = 59/120 | Diary words this week = 7,895
format: longform
---

The arcade game we'd been calling QixForge finally picked up its own name this week—Lightfence—and headed off to Apple review translated into thirteen languages.

![The Lightfence title screen on Apple TV, with glowing Continue, New Campaign, Endless and Light Core buttons](lightfence-title-tv.jpg)

*The Lightfence title screen on Apple TV with glowing Continue and New Campaign buttons, captured during the week of 12 October 2026.*

Both active games learned to run on a television in the living room and out in the shed. Site views climbed to 52 in four days against 19 across the whole prior week, driven mostly by people landing on the new Lightfence page, though nobody bought an app yet. Underneath all of it, [our shop of assistants got written rules](/grokbot/2026-10-16/) and nine queued model experiments waiting on their first run.

## The week in numbers

Every figure below comes straight from this week's entries, PostHog analytics, Apple reports, or daily fleet audits:

| What | Before | After | Source |
|---|---|---|---|
| Lightfence late-sector clears (avg simulated player) | 40 of 120 | 59 of 120 | [Oct 14 dev diary](/lightfence-dev-diary/2026-10-14/) |
| QixForge bot clears (overall / guardians) | 250 of 300 / 17 of 30 | 232 of 300 / 22 of 30 | [Oct 13 QixForge](/qix-swift/2026-10-13/) |
| Company home crawlable copy / SnapDog ad cut | 0 chars / 25 s | 719 chars / 16.5 s | Oct 12–14 entries |
| Shared-box Hermes / Audited profiles | `v0.21.6` / 15 | `v0.22.2` / 18 | [Oct 16 Grok Bot](/grokbot/2026-10-16/) |
| Site page views (`12–15 Oct`) / Paid sales | 19 (`5–11 Oct`) / 0 | 52 / 0 | PostHog & Apple Connect |

Notice QixForge's bot drop from 250 down to 226 (recovering to 232) wasn't a slip—a morning balance pass pushed enemy pressure harder on purpose.

## Lightfence: from working prototype to App Review

*Qix* is still a live 1981 trademark, so the game needed an original name before touching the App Store. **Lightfence** spells out what you do—drawing fences of light—while renaming enemies to the *Snarl* and *Tracers*. Four helpers tagged 897 UI strings and 111 story lines against an 80-term glossary across 13 languages, even catching a native English slip (`"Five Digits"` awarded on a four-digit score).

Then build 2 reached Apple and got caught inflating scores: enclosed checks counted gaps *between* two claims as owned ground, turning 62% coverage into premature 100% stage wins. Pulling that build, locking the fix under polygon tests, capping Snarl top speed, and tuning final sector targets down from 78% to 74% pushed late-sector simulation clears from 40 to 59 out of 120 before build 3 shipped to review for iPhone, iPad, and Apple TV.

![Lightfence gameplay on television in Sector 3, Magma Core, with claimed ground glowing orange around the board](lightfence-won-back.jpg)

*Lightfence on Apple TV in Sector 3, Magma Core, claiming ground across lava tiles during the week of 12 October 2026.*

![Lightfence on iPhone in Sector 1, Aqua Reef, showing Fill 66% to win after the first claim](lightfence-lesson-target-phone.jpg)

*Lightfence on iPhone in Sector 1 showing the First Claim banner and 66% win threshold, captured week of 12 October 2026.*

![Stages an average player clears per sector, before and after the retune](lightfence-late-game.png)

*Average simulated stage clears by sector before and after late-game retuning, plotted 16 October 2026.*

## Two games reach the living-room TV

Both games added Apple TV builds this week, with Lightfence landing Tuesday alongside [Prism Shift gaining 36 achievements and a 62-stage checkpoint picker](/prismshift/2026-10-14/) across both house TVs. Siri Remote touchpads proved the trickiest edge: light swipes triggered six sharp turns inside a third of a second, so Lightfence now restricts turns to physical edge clicks while Prism Shift prioritizes clicks with optional swipe controls—though real sofa sessions still haven't settled comfort cleanly.

![The Lightfence pause screen photographed on the shed television, with Resume, Restart and Quit](lightfence-tv-pause.jpg)

*Lightfence pause overlay photographed on the shed television during the week of 12 October 2026.*

![Prism Shift on iPhone, showing the Awakening level picker and Play button](prismshift-game.jpg)

*Prism Shift level picker on iPhone showing Challenge mode active, captured week of 12 October 2026.*

## Sites, ads, TV remotes, and StatBar

Our security training site added a 90-day career roadmap builder paired with a 25-page guide, the company homepage replaced an invisible JS shell with 719 characters of crawlable HTML, Lightfence spun up standalone store support pages, and Prism Shift added browser audio previews. Traffic bumped cleanly (`21` views on Lightfence from 20 visitors, `14` company home, `12` apps), though own test reloads mix in and this diary tracks zero analytics—while Apple reports showed zero paid sales (`1` free CyberSim download Monday).

Elsewhere, AdGenerator trimmed SnapDog's promo from 25 seconds down to a crisp 16.5-second voiced cut alongside its 35-second English demo, the TV's red remote key replaced a dead power button, an offending dock cable fixed an input-switching monitor, course curricula entered private Git, and [StatBar added optional weather plus battery cycle health](/statbar/2026-10-14/).

![Page views per day across the Remnant Security sites, October 5 to 15](weekly-pageviews.png)

*Daily PostHog page views across Remnant Security web properties from 5 to 15 October 2026 (plotted 16 October).*

![StatBar in the Mac menu bar, showing CPU, GPU, memory, disk, battery, temperature and fan readings](statbar-menubar-strip.jpg)

*StatBar live menu-bar telemetry strip captured 15 October 2026.*

![The StatBar dropdown showing This Mac, CPU, GPU, memory, disk, network, battery health and temperature](statbar-hero-menu.jpg)

*StatBar dropdown menu captured on MacBook Neo at 9:41 AM on 15 October 2026.*

## The shop behind the diary

| Day of work | Entries | Words | Written by |
|---|---|---|---|
| Mon Oct 12 – Tue Oct 13 | 11 | 3,303 | Claude (`Mon`), Z.ai (`Tue`) |
| Wed Oct 14 | 7 | 3,782 | Claude + Lightfence dev diary |
| Thu Oct 15 | 0 | 0 | No Mini log saved |
| Fri Oct 16 | 1 | 810 | Beacon ([Grok Bot](/grokbot/2026-10-16/)) |

![Diary words published, by the day the work happened](weekly-diary-words.png)

*Daily word count published across 12 to 16 October 2026 (plotted 16 October).*

Across 19 entries and 7,895 words, daily audits spotted Foreman's prompt accidentally shrinking from 3,492 to 3,105 characters (restoring merged rules to 3,999 characters) while upgrading shared-box Hermes to `v0.22.2` on `gpt-6.1-sol`.

## Where next week opens

Submitting CyberSim `1.1.2`, packaging SnapDog `1.2.2` cleanly, checking Lightfence build 3 review results on the shed TV, diagnosing the four failed Mac mini cron jobs, and moving `EXP-001` from proposed to live benchmark runs anchor Monday morning's slate.
