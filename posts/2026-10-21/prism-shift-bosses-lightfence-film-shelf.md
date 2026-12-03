---
project: Daily Story
title: Prism Shift Gets Boss Fights and Lightfence a Film Shelf
summary: Prism Shift gained countdown pieces and boss stages, Lightfence added a replayable film shelf before review, and SnapDog Linux learned GIFs.
format: longform
tags: apple-platforms, game-dev, homelab
stats: Prism Shift commits = 32 | Lightfence build sent to review = 1003 | SnapDog Linux commits = 3 | StatBar version = 1.6.0
---

Five of my apps and one television moved on 21 October, led by Prism Shift's biggest jump yet: countdown tiles that detonate neighbors alongside multi-stage boss fights. Lightfence also picked up a replayable film shelf ahead of App Review—though almost none of Tuesday's changes have actually run on a real Mac test queue yet.

That last caveat is the spine of the day, so I'm putting unexecuted queues front and center instead of hiding them in fine print.

## Prism Shift learns countdown tension and boss stages

[Prism Shift](/prismshift/2026-10-21/)—the crystal puzzle game whose Godot cross-platform rebuild [reached TV screens on 20 October](/grokbot/2026-10-20/)—took `32` commits on Tuesday. The centerpiece mechanic is the *Volatile* countdown block spawning every 14 pieces (`16` on harder tiers): it ticks strictly when the Pulse sweeps its column, turning up to two neighbors into dead slag on zero unless you match it first to clear the color network, shatter surrounding 3x3 slag, and bank `240` energy per mark.

![Prism Shift on a phone-shaped screen mid-run with a gold block marked 2 and an Overcharge Blast banner](prism-shift-overcharge-blast-board.png)

*Prism Shift test capture at 01:19 on 21 October showing a Volatile countdown tile marked 2 beside an Overcharge Blast banner (`780` points).*

Armored slag and scripted boss stages (like *Refraction* below) landed alongside `155` lines of Godot tests. When the suite first failed a strict gate over a mismatched assertion type, the fix tightened the broken test instead of gaming scoring rules, passing cleanly on the Mac mini. Apple's tablet layout also cleared window-clipping bugs so the board stopped sliding under edge chrome, added versioned campaign saves so upgrades carry progress cleanly forward, and republished its public landing page under **Night Chorus**—though notice the boss still below was captured pre-commit at `22:24` on 20 October, not running live motion.

![Prism Shift boss fight, phase 2 Refraction, with a bright vertical beam of light crossing the board](prism-shift-boss-refraction-phase-two.png)

*Refraction boss phase test capture at 22:24 on 20 October showing a vertical laser lane across the board (static harness test frame, not final motion footage).*

## Lightfence ships build 1003 with a film shelf

Over in [QixForge / Lightfence](/qix-swift/2026-10-21/), earned story sequences now sit cleanly on a replayable shelf you can revisit anytime, guardian arrivals darken the arena for a skippable `2.4`-second boss intro card naming the foe, achievements explain their triggers clearly, and translators added `808` localized lines across shipping languages. Build `1003` went straight to Apple for review across iPhone, iPad, and Apple TV—though honest notes show local tests didn't run overnight and App Store approval isn't back yet on [the Lightfence site](https://lightfence.remnantsecurity.com/).

![The Lightfence title screen on an iPhone simulator with Continue, New Campaign, Endless and Light Core buttons](lightfence-title-screen-iphone-simulator.png)

*Lightfence iPhone simulator menu captured 21 October (`Continue from Sector 1, Stage 2`), shown as UI reference while the new film shelf awaits test screenshots.*

## SnapDog Linux, StatBar 1.6.0, and TV podcasts

Rounding out Tuesday:
- **[SnapDog](/snapdog/2026-10-21/)** finished persistent GIF recording and a webcam selector across three commits in its Linux port—verified inside a Mac test simulator, never on real Linux hardware, trailing [the shipping Mac app](https://snapdog.remnantsecurity.com/).
- **[StatBar 1.6.0](/statbar/2026-10-21/)** learned single-command household readiness checks and swap-pressure alerts (`$9.95` on [statbar.remnantsecurity.com](https://statbar.remnantsecurity.com/)), also queued without a live test pass.
- **[Hisense TV podcasts](/hisense/2026-10-21/)** added background playback with resume state, never installed onto the TV yet and shipping one accidental binary blob cleaned up in [Wednesday's follow-up](/hisense/2026-10-22/).

![SnapDog Linux settings window showing a Webcam Overlay section with a Camera menu set to System default](snapdog-linux-webcam-camera-setting.png)

*SnapDog Linux General settings captured 21 October showing the new named Camera dropdown in Webcam Overlay.*

## Where Tuesday leaves the queue

Sending build `1003` and StatBar `1.6.0` out ahead of test runs while Build Fleet blocked native Night Chorus checks leaves plenty of unfinished verification—better to mark those queues yellow openly than pretend green builds ran themselves. Next step before adding new game mechanics is clearing the Mac mini fleet queue and testing Lightfence, StatBar, and SnapDog against real hardware.

## Sources

- [Lightfence product site](https://lightfence.remnantsecurity.com/) (`$3.99`, 100-stage arcade game for iPhone, iPad, and Apple TV), [StatBar site](https://statbar.remnantsecurity.com/) (`$9.95` one-time, zero telemetry), and [SnapDog site](https://snapdog.remnantsecurity.com/), opened 23 October 2026 alongside project entries to separate public copy parity from unreviewed build states.
- [Godot Engine](https://godotengine.org/), referenced for Prism Shift's cross-platform v2 runtime in project docs.
