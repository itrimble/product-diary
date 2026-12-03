---
project: Daily Story
title: SnapDog Linux Rebuild, Pipe Flow's Sea, a Blank TV Library
summary: A freshness check caught stale SnapDog Linux installers, Pipe Flow got a reactive sea, and a Hisense sign-in fix blanked my podcasts library.
format: longform
stats: SnapDog Linux version = 0.2.59 | Pipe Flow iPhone tests = 633 passed | Tile-memory warnings = 336 in 4 minutes
---

Tuesday was a string of things that looked done until they were tested properly. I caught SnapDog's three Linux installers shipping yesterday's Python code, gave Pipe Flow a living reef behind its first puzzle chapter, and watched a tiny password-cursor fix on my Hisense TV wipe the entire podcasts screen blank.

## SnapDog Linux packages weren't as fresh as their checksums

The best catch of the day was a script failing on purpose. SnapDog's three Linux archives—built right after [Monday's Loom work](/hisense-podcasts-snapdog-loom-night-chorus-worlds/2026-11-02/)—had clean SHA checksums and still held old code because three backend files changed afterward (`deb: stale backend.py`). Valid doesn't mean current. Bumping manifests to `0.2.59`, fixing a dead homepage URL, and repackaging produced clean bundles in [Tuesday's SnapDog entry](/snapdog/2026-11-03/):

| Package | Size (bytes) |
|---|---|
| Debian | 169,420 |
| Fedora | 179,793 |
| Arch | 197,235 |

Linux ran `117` tests (`1` skipped), and the Mac-hosted Linux simulator produced a PNG plus a 5,304-byte test video, though both the computer-use GUI relay and my Omarchy SSH alias failed before auth—leaving real distro installs unverified for `0.2.59`. Alongside it, the Mac Loom parser learned case-insensitive matching for all-caps links, though those Mac tests didn't run overnight either.

## Pipe Flow gets a living reef behind First Drop

Over in [Pipe Flow](/pipe-flow/2026-11-03/), chapter one (*First Drop*) picked up a reactive ocean floor built from pixel factories and a `349`-line backdrop controller wrapped around a `126`-line state model: turtles drift across the backdrop, kelp sways, anemones and clownfish brighten as pipes link up, fish scatter during leaks, and coral blooms on victory while never obscuring controls or allocating per frame.

![Pipe Flow on an iPhone simulator showing a level in progress with kelp and clownfish along the bottom edge](pipe-flow-first-drop-sea-iphone.png)

*An iPhone simulator running Pipe Flow's First Drop chapter on the evening of 3 November 2026, keeping kelp, coral, and clownfish cleanly tucked beneath the controls.*

![Six frames of Pipe Flow with a red leak alert and coral and fish at the bottom](pipe-flow-coral-ladder-leak-frames.png)

*Six consecutive frames from a simulator leak sequence captured 3 November 2026 showing the red pressure alert alongside reacting coral and clownfish.*

Twelve new tests enforce animated idle states and smooth current easing across `633` passing iPhone tests (`7` skipped), while the Apple TV build converter also caught and synced a drifted status bar. Real-device iPhone checks and the Godot desktop port still haven't caught up to this layer.

## Hisense Podcasts: the CSS hint that wiped the library

After [fixing TV focus theft on Monday](/hisense/2026-11-02/), Tuesday's password box had a stray cursor drawing underneath the input field. Applying a compositing hint globally to the form fixed alignment cleanly—then blanked the entire podcasts library right after real sign-in because the TV web view logged `"tile memory limits exceeded"` `336` times inside four minutes. Restricting that hint strictly to the small form box restored both aligned password boxes and all `30` shows in [today's Hisense entry](/hisense/2026-11-03/) (also tying back to [Sunday's overhaul](/hisense/2026-11-01/)), though freeing 7 GB of build caches slowed queue turnaround and the TV dropped off Wi-Fi before I pulled a post-fix log or tested two-factor sign-in.

![Apple Podcasts-style Shows grid on the Hisense television listing 30 shows in rows of six](hisense-podcasts-shows-grid-30-shows.png)

*The Shows screen on the Hisense TV captured at 12:57 PM on 3 November 2026 showing 30 podcast tiles restored cleanly outside the overflowing login session.*

## Night Chorus liquid slag sits unbuilt on disk

Finally, [Night Chorus](/prismshift/2026-11-03/) turned flooded tile boundaries from segmented squares into unified dark slag with soft perimeter shading—pure working-copy source for now, accompanied by pixel-level seam tests across four button widths (`224–480 px`) and bundle-inclusion checks that haven't compiled or captured yet after a timed-out build. (More context on Tuesday's split sits in [the day overview](/2026-11-03/).)

## Where Tuesday leaves the queue

Every bug worth fixing Tuesday came from assuming a passing checksum or scoped CSS hint behaved identically under real payloads. Tomorrow's workbench picks up with verifying those `0.2.59` Linux packages over a healthy SSH session and running a clean Mac test pass on SnapDog's Loom parser before adding any new features.

## Sources

- [SnapDog public product page](https://snapdog.remnantsecurity.com/), opened 4 November 2026 to cross-check public packaging copy while updating the Linux manifest URL.
- [Apple App Store Connect Help](https://developer.apple.com/help/app-store-connect/), opened 4 November 2026 while checking companion simulator & tvOS pipeline constraints around Tuesday's parity fixes.
