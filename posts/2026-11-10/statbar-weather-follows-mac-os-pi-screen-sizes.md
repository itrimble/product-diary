---
project: Daily Story
title: StatBar Weather Follows Your Mac, OS Pi Gets Screen Sizes
summary: I taught StatBar's menu-bar weather to follow a traveling Mac safely and shipped 30 runtime screen sizes across five OS Pi builds.
format: longform
stats: StatBar commits since 10 Nov = 13 | OS Pi builds promoted = 5 | OS Pi screen modes = 30
---

StatBar's menu bar weather had a subtle loyalty bug I didn't notice until I got in a car: set once to Gonzales, Louisiana, it kept forecasting Louisiana sunshine while I sat in Harrisburg, Pennsylvania. On Tuesday I fixed that with a strictly one-shot opt-in location toggle, while across the desk OS Pi stopped hardcoding one fixed canvas and promoted five builds supporting 30 dynamic screen sizes.

## StatBar learns to travel without tracking you

Because [StatBar](/statbar/2026-11-10/) previously promised zero Location access anywhere, adding travel support meant deciding privacy rules before touching Swift (`1,184`-line design plan first, then `13` commits squashing async location race conditions):

- Clicking **Use my location** triggers one timed lookup instead of continuous background tracking, refreshing once every 30 minutes and on system wake.
- Instead of sending GPS coordinates through Apple reverse geocoding for prettier labels, US forecasts use the National Weather Service place name while international spots read *"Current location"*.
- Two evening passes updated README, guide, website, and sales copy (`1.11.0` unreleased; [Gumroad copy](https://remnantsecurity.gumroad.com/l/statbar) stays unchanged until release), catching seven missed references on round two.

| Weather race bug | Fix |
|---|---|
| Fetch fired before place settled | Wait for location before querying forecast |
| Slow old-city reply overwrote new city | Discard stale responses & reset cached city label |
| Status line guessed; interrupted tests stuck | Read real CoreLocation auth & self-heal broken test harness |

Honestly, StatBar's weather code isn't proven live until I carry the laptop across city lines: unit tests were extended without running overnight, and no live `1.11.0` screenshot exists yet (`1 November` site renders illustrate chrome only).

![StatBar's menu panel on a MacBook Pro with live readings for processor, memory, disk, network and battery](statbar-menu-panel-sample-readings.png)

*Staged StatBar menu panel rendered 1 November 2026 with masked serial and older pre-weather layout.*

![The StatBar menu bar strip showing processor, graphics, memory, disk, network, battery, temperature and fan readings](statbar-menu-bar-strip-sample-readings.png)

*Staged StatBar menu-bar strip from 1 November 2026 showing core sensors alongside optional layout slots.*

![StatBar's busiest apps panel listing Xcode, Safari and Terminal with processor percentages](statbar-busiest-apps-panel-sample.png)

*Staged busiest-apps dropdown from 1 November 2026 for UI reference alongside Tuesday's backend changes.*

## OS Pi gains 30 screen sizes and catches a font bug

Over in [OS Pi](/macos9port/2026-11-10/) (continuing [Sunday's 127-commit marathon](/statbar-snapdog-os-pi-build-fleet-sunday/2026-11-08/)), Monitors & Display replaced its single hardcoded window with `30` wide and tall screen presets (`4:3`, `16:10`, `16:9`, defaulting `1024x768`) promoted cleanly across five builds culminating in **Build 24**. Whenever a mode switches, narrow menu bars fold extra titles, dialogs clamp safely inside bounds, Finder/browser/music windows reposition themselves, and wide control panels gain smooth panning.

| Build or change | What it shipped |
|---|---|
| Usage log toggle | Disabled until clicked in the Help menu |
| Global version string | Stamps build numbers across release apps, not only test builds |
| Movie Player / Browser | Added window title; bumped browser core to `156.0.26` |
| Build 23 runtime root | Hides logs, browser cache, Quake saves & mock keychain cleanly |
| Build 24 Desktop Size | 30 runtime display sizes backed by separated host buffer ownership |

Testing screen switches under AddressSanitizer also uncovered an unrelated six-line heap read bug where 1-bit bitmap font glyphs walked bytes per row instead of packed bit rows—proof that running strict memory sanitizers against routine UI features pays for itself fast. Windowed Build 24 evidence is saved on disk (note the missing Build 24 desktop screenshot: the automated capture script declined to photograph this window type, and I won't pretend a November 7 mobile mockup is Tuesday's window), though the full end-to-end suite didn't run on Tuesday's final state and Monkey Island's doubled audio stays open. Earlier [Sunday OS Pi progress](/statbar-snapdog-os-pi-build-fleet-sunday/2026-11-08/) laid the groundwork here, while background helper folders (`Dividend Buddy`, `Crawfish App`, `Hermes Fleet`, `PassCheckBuddy`, and OS Pi parity mirrors) only held churn and icon updates outside this run.

## Where Tuesday leaves shipping copy

Rewriting every privacy document twice caught seven stray lines that would've contradicted one-shot Location, and AddressSanitizer turned a resolution table into a genuine memory fix. Next up: launching signed StatBar `1.11.0` builds on real macOS screens and verifying Friday's error-recovery retries in the field.

## Sources

- [StatBar product site](https://statbar.remnantsecurity.com) and [StatBar Gumroad listing](https://remnantsecurity.gumroad.com/l/statbar), fetched 11 November 2026 via HTTP confirming public copy still predates pre-release `1.11.0` location behavior.
- Today's detailed entries: [StatBar location weather](/statbar/2026-11-10/) and [OS Pi Build 24 screen modes](/macos9port/2026-11-10/).
