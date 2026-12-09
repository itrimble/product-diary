---
project: Daily Story
title: Meridian Gets a Public Page as Flightdeck Hits Mac
summary: Tuesday gave my strategy game Meridian: Landfall a public page, Flightdeck a Mac menu bar version and StatBar a Linux release, with caveats on each.
format: longform
stats: Flightdeck commits = 6 | StatBar Linux lines = 1,767 | Butcher Bay packages checked = 39 | Meridian turns = 260
---
Tuesday was a day for front doors. My turn-based strategy game, Meridian: Landfall, got its first public page with a trailer and an email list. Flightdeck, the tool I use to watch my coding assistants, grew a Mac version I haven't built yet. StatBar learned to run on Linux desktops. The Butcher Bay port got maintenance and no visible change.

## Meridian: Landfall finally has a page

The big one is the game. For months it has been a private project that I called Epochs of Power in these notes, and the folder on disk still carries a placeholder name. As of Tuesday it's Meridian: Landfall, and it has [a public page](https://meridian.remnantsecurity.com/) with a 45-second trailer, a gallery, the four factions and a sign-up form. I wrote up the details in [the Meridian entry](/meridian-landfall/2026-12-08/), so I'll keep this version to what changed for me.

What changed is that I now have to be accurate in public. The page says the game is in development with no store listing, and I checked it again on Wednesday morning: that's still what it says. There's no price, no release date and no demo. The sign-up form is the only way to follow along, which is a deliberately low-key way to start.

![Meridian: Landfall title screen with the new campaign panel and four playable civilizations](meridian-title.webp)

*The title screen from the development build, captured on 8 December 2026. The four civilizations, the world seed and the difficulty picker are all on one screen.*

The numbers I'm comfortable repeating come from the page and the entry: a 60 by 38 hex world, 260 turns, five eras, 54 technologies in six branches and four factions. The trailer is real gameplay, recorded by a deterministic capture mode so the same seed gives the same camera move. I haven't watched a full campaign played start to finish by a human, and neither the entry nor the page claims I have.

I did catch one inconsistency while reading the screenshots. The title screen blurb talks about a campaign across four hundred Landfall Years, while the status bar in the map shot reads 280 LY at turn 141. Those may both be right if the calendar speeds up in later eras, but I haven't confirmed it, and I'd rather flag it than paper over it.

![Meridian map at turn 141 with the capital city panel, the rival list and the diplomacy panel open](meridian-map.webp)

*Gameplay at turn 141, captured on 8 December 2026. The capital's production queue is on the left and the rival scores are on the right; the whole thing is the running build, not a mockup.*

There's a second discrepancy I should own. The page's browser tab title says "for PC and Steam Deck", while the body text says Windows, Linux, macOS and Steam Deck are planned and in development. I haven't played the game on a Steam Deck. The tab title is ahead of the truth.

## Flightdeck gets a Mac version it hasn't earned yet

[Flightdeck](/flightdeck/2026-12-08/) is a personal tool that shows every coding session on every computer I own in one place, built on tmux. It's not something you can download. Tuesday's work was six commits, and the entry says they started around 5:30 pm. Git says otherwise: the first landed at 4:57 pm and the second at 5:08, so the entry undercounted the afternoon by a bit over half an hour.

The fix users would notice is small and satisfying. tmux adds text to whatever's already in a box, so my replies used to be glued onto half-typed input. Flightdeck now clears the box first, holds a message back if the box has text, and sends long ones in parts. Slash commands come from a list of about 250 lines, and links clicked in a session on any machine now open on the one I'm sitting at.

The Mac version is the headline, and it's the part I trust least. One commit adds 639 lines across 28 files: a menu bar item written in Objective-C++, a background service and an installer script. The commit message says plainly that it has never been built on a Mac, and I'm repeating that here. The first real build will almost certainly find something, so I'm not counting the Mac version as shipped.

## StatBar crosses over to Linux

[StatBar](/statbar/2026-12-08/) is my Mac menu bar monitor, and Tuesday afternoon one commit of 1,767 lines gave it a Linux sibling. One Python script reads the machine's vitals as a systemd user service. Three thin front ends draw them: a panel for Omarchy, a widget for KDE Plasma 6 and an extension for GNOME Shell. If you use a different Hyprland bar, there's a `statbar waybar` command.

The part I'm happiest with is dull on purpose. The thresholds that turn a reading amber or red are copied from the Mac app, and a test fails if the two lists drift. I'd rather be nagged by a test than find my Mac and my Linux box disagreeing about whether 80 percent CPU is a problem.

The testing was uneven, and the entry says so. I ran it live on Omarchy 4.6, in a headless GNOME Shell 51 and in the Plasma 6.8 widget viewer. A full Plasma session didn't happen, and GNOME 45 through 50 handle extensions differently, so those are untested. Nothing has shipped.

## Butcher Bay: tooling nobody will see

The [Butcher Bay port](/escape-from-butcher-bay/2026-12-08/) had the least visible day. Four commits landed at 11:25 pm. The mod loader's load-order logic moved out of the overlay file into its own catalog module (the new module is about 415 lines and the overlay file shrank by roughly 350, going by the entry), flat 2D menu screens stop getting squeezed into a 4:3 box by the Metal renderer, and a kernel log line now warns when a thread handle looks fake.

The most useful addition is a coverage script that merges scene checks across 39 packages, plus a boot check that can verify a level transition without warping. It builds on the Linux and Steam Deck work I wrote up on [4 December](/butcher-bay-linux-crash-ai-lab-two-boxes/2026-12-04/).

![A before, after and reference strip for the Pa2 courtyard scene from the scene-ready check](butcher-bay-courtyard-scene-ready-compare.jpg)

*A scene-ready comparison strip from the verification script, generated at 6:41 pm on 8 December 2026. Left to right: the frame before the warp, the frame after the guest says the level is ready, and the stored reference.*

![A before, after and reference strip for the Pa1 opening scene produced by the boot transition check](butcher-bay-thedream-boot-check-compare.jpg)

*The boot-transition variant for the opening scene, generated at 6:42 pm on 8 December 2026. The before panel is empty by design, because a boot has nothing to compare against.*

Those two strips predate the 11:25 pm commits by about five hours, so they come from the evening's checks rather than from the final code. The summary tables beside them both report an "ok" status, and I haven't played the game on these builds today. The widescreen fix is covered by tests and diagnostics only, not by eye.

## Where this leaves tomorrow

Four projects moved forward on Tuesday, and each is one honest step short of finished. Meridian has a page but no demo. Flightdeck has a Mac version nobody has compiled. StatBar's Linux release has been tried on three desktops but not a real Plasma session. Butcher Bay has better checks and the same picture.

Source coverage was also incomplete. Several MacBook checkouts couldn't be read when the day's survey ran, so this is the Mac mini's view of the day and not a whole-fleet account. The craftanything, site and announcement commits all feed the Meridian piece, and I've left them to that entry.

Next up is the unglamorous part. I need to build the Flightdeck Mac bundle and see what breaks, correct the Meridian tab title and pin down the Landfall Years question, and run StatBar through a full Plasma session. After that Meridian needs a Windows build and a Steam Deck test before the page can honestly say more.

## Sources

- [Meridian: Landfall public page](https://meridian.remnantsecurity.com/), opened on 9 December 2026 for the status line, platform list and gameplay numbers.
- [Meridian announcement on the diary](https://blog.remnantsecurity.com/meridian-landfall/2026-12-08/), opened on 9 December 2026 to confirm the entry is live.
- Flightdeck, StatBar and Butcher Bay commit histories on my own machine, checked on 9 December 2026 for commit times and line counts.
