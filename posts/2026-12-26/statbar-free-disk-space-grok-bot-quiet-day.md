---
project: Daily Story
title: StatBar Splits Free Disk Space While Grok Bot Stays Quiet
summary: StatBar now shows free disk space apart from the Mac's reclaimable estimate and won't clean caches in use, while Grok Bot's holiday check found nothing new.
format: longform
stats: StatBar commit size = 725 added, 171 removed | Grok Bot profiles = 33 unchanged | Tailnet peers online = 7 of 12
---
StatBar, my Mac menu bar monitor, now keeps two disk numbers apart that it used to blur together: the space you can use right now, and the bigger figure macOS quotes because it could delete some files if it had to. Its cleanup tool also won't touch a download cache while the program that owns it is running. None of it has shipped yet.

Saturday, 26 December, was quiet. I got one real piece of work done on StatBar, and my morning Grok Bot checks reported a fleet that hadn't changed. I'd rather write that down plainly than pad it.

## StatBar Splits Free Disk Space From Reclaimable Space

Anyone who has watched a nearly full Mac knows the problem. Finder says one thing, a monitor says another, and the gap between them can be tens of gigabytes. macOS counts "purgeable" files (caches and similar leftovers it can evict under pressure) as available. That's a fair way to describe capacity for an installer. It's a lousy way to warn someone their disk is about to fill. Apple documents a [volume capacity key for "important" resources](https://developer.apple.com/documentation/foundation/urlresourcekey/volumeavailablecapacityforimportantusagekey), which is the family of numbers that flattering estimate comes from. I only read the one-line description of that key. I haven't traced which of the system's capacity values StatBar's old readout was built on, so I won't claim to know why the two figures drifted before.

The fix is simple to describe. StatBar now reads the filesystem directly for the free figure and labels it "free now". The macOS estimate still appears, next to it, with a note that the two shouldn't be added together. The test fixture uses 14.3 GB free against a 45.3 GB estimate and expects the app to report 31 GB as reclaimable, the difference between them. If macOS hands back a missing or impossible estimate, the app drops it instead of presenting it as capacity. The warning text says "free now" as well, so a disk that's nearly full can't hide behind the larger number.

This is a second pass at an old complaint. On 8 November I wrote about [StatBar overpromising how much space it could free](/statbar/2026-11-08/), and the same day's longer story covered [a 32.5 GB promise it couldn't keep](/statbar-snapdog-os-pi-build-fleet-sunday/2026-11-08/). Saturday's change is the readout half of that: the cleanup math was corrected in November, and now the headline number matches what a person would call free.

![StatBar's disk monitor listing mounted volumes with used, available, capacity and percent-used columns](statbar-disk-monitor-volumes-september.png)

*StatBar's Disk monitor tab as it looked in a verification render committed on 15 September 2026, with the window showing mounted volumes sorted by percent used. This is the older design, not Saturday's new "free now" readout, which I couldn't capture. Note the screen's own caveat that APFS volumes can share capacity.*

## StatBar Cleanup Learns to Leave Active Caches Alone

The cleanup half is where I was more careful, because a cleaner that deletes the wrong thing costs someone a morning. A new check reads the running process list before StatBar touches the caches for Homebrew, Cargo, npm or uv. If any of those tools is active, the matching target is blocked and unticked. If the process list can't be read at all, cleanup fails closed and removes nothing.

Two defaults changed with it. A full uv clean is never ticked by default, because uv shares files between environments and deleting them can break a project that's mid-install. Homebrew is limited to its downloads folder, and Cargo to registry archives. Both are narrower than what a "clean everything" button would do, and I'd rather lose a few gigabytes of reclaimed space than someone's half-finished build.

The whole change is one commit, adding 725 lines and removing 171 across the app and its test file. It lives on a side branch, not on the main line, and the Linux version I wrote up on [8 December](/statbar/2026-12-08/) wasn't touched. Two extra worktree folders on the Mac mini hold the same commit, which is why the day's overview counts it once.

Here's what I haven't done. I read the new checks, but I didn't rerun the test suite on Saturday night, so the tests passing is something I'm not reporting. I also haven't watched the new readout on a real, nearly full disk, and my attempt to photograph the project came back with nothing, because the screenshot helper was pointed at a folder name that doesn't exist on this machine. That's why the pictures here are older renders from the repository's own verification folder, labeled with the dates they were committed.

![StatBar's process monitor with a single sleep process selected and Stop Process buttons visible](statbar-process-monitor-selected-sleep.png)

*A verification render of StatBar's process monitor, committed 15 September 2026, showing a disposable sleep process selected with its Stop and Force Stop buttons. Cleanup's new running-tool check is a related safety idea, but this screen predates it.*

![A chart of StatBar menu bar colors across load bands, with default, colorblind-friendly and monochrome variants](statbar-menu-bar-color-bands-preview.png)

*A color preview from the repository's test folder, committed 1 November 2026. It shows the menu bar's load bands from green to red, plus the colorblind-friendly and monochrome options. It's included for context on how StatBar signals trouble, and it isn't new.*

## Grok Bot's Holiday Check Finds Nothing New

On the other side of the day, [Grok Bot's 26 December notes](/grokbot/2026-12-26/) describe the result I want from a holiday morning: nothing different. The daily refresh, run around 05:49 Central, counted 33 live assistant profiles with zero changes, plus 56 routines (39 enabled, 17 paused) unchanged since 24 December. All 17 workflow skills matched the server's copies byte for byte.

Seven of 12 tailnet peers were online. The five that weren't included my MacBook Neo, which has been offline for two days, and an iPad that has been gone 56 days. The Mac mini also still shows as disconnected in one machine registry, as it has for days. I haven't looked into why. A shared Linux box had rebooted on 25 December at about 16:27 and reported 84 GB free of 125 GB on its workspace disk.

The tracker's full scan, at 05:34, found 361 top-level folders, 212 of them git repositories. Nothing was added or removed, and no branches changed compared with [the 25 December scan](/grokbot/2026-12-25/). I'll flag one disagreement. The notes folder shows about 90 files with a 26 December modification date, while the changelog describes a no-change day. I read that as the refresh rewriting files, not as hidden activity, but I haven't proven it. I only read the changelog the routine produced. I didn't log into the Linux box or the tailnet myself, so those figures are the routine's report.

## What Saturday Left Unfinished

The day overview is blunt about coverage, and I'll repeat it. Several MacBook Pro checkouts, including old Mac OS 9 port pieces and a TI-85 project, couldn't be read on Saturday, so I can't call the whole fleet quiet. Three MacBook folders each showed one uncommitted change (the apps site, the fleet orchestrator and Flightdeck). They were leads without finished work, so I left them out. If one of them turns out to matter, it'll get its own entry.

For what the busier days looked like, two days earlier [five apps moved their Mac builds onto self-hosted runners](/self-hosted-mac-runners-lab-routing-fixes/2026-12-24/).

## Where This Leaves Tomorrow

The StatBar change is the kind of fix I trust more than a feature: it makes the app stop saying something flattering. Whether it works is an open question until I run the tests and see "free now" on a disk that's actually tight. That's the first job next time I'm at the keyboard. If the numbers hold, the commit goes up for review, and the diary can finally show a picture of the new readout instead of an old render.

Grok Bot's quiet report is useful in its own way. A fleet check that says "nothing changed" is only worth anything if the check ran, and this one left timestamps and counts I can compare against tomorrow's. The loose end is the registry entry that insists the Mac mini is disconnected. It's been reported for days, and I haven't checked whether it's wrong or just stale.

## Sources

- [Apple Developer Documentation: volumeAvailableCapacityForImportantUsageKey](https://developer.apple.com/documentation/foundation/urlresourcekey/volumeavailablecapacityforimportantusagekey) (opened 27 December 2026; I read only its one-line description).
- Project entries for the day: [StatBar](/statbar/2026-12-26/) and [Grok Bot](/grokbot/2026-12-26/).
