---
project: Daily Story
title: Inkling Hits 164 Tokens a Second, Butcher Bay Retracts a Claim
summary: A local coding model hit 164 tokens a second across eight jobs, my Butcher Bay shadow-cost claim was withdrawn, and Eternal Darkness got a Deck-size window.
format: longform
stats: Inkling 2 Mini, eight at once = 164 tok/s | Inkling 2 Mini, one conversation = 84.5 tok/s | Eternal Darkness window floor = 960 x 600 | Golfprompt browser run = 127 of 127
---
Inkling 2 Mini, the local coding model on my lab boxes, now serves eight conversations at once at a combined 164 tokens a second, up from 92. One conversation still tops out near 85. The day's other lesson was about my own numbers: I withdrew one from my Butcher Bay README and caught a mistake in another.

Most of 29 November was spent correcting what I thought I knew. Two of the four projects with real work ended the day with fewer claims than they started with. I count that as progress. A number you cannot defend is worse than no number.

## Inkling 2 Mini: 164 tokens a second, with a hole in my morning

I wanted one conversation at 100 tokens a second, fast enough that waiting stops mattering. It cannot get there on this hardware, and now I can say why. The full write-up is in the [AI Benchmark Suite entry](/aibenchmarksuite/2026-11-29/), and the short version fits in a table.

| Measurement | Result |
|---|---|
| One conversation, tuned | 84.5 tokens a second |
| One conversation, upstream recipe | 71.2 tokens a second |
| Eight at once, shipped settings | 92 tokens a second combined |
| Eight at once, tuned | 164 tokens a second combined |
| Sixteen at once, tuned | 246.8 tokens a second combined |
| Cold read of a 32,000-token prompt | 13.2 seconds |
| Pinball game written by the model | 74.8 tokens a second for 10,376 tokens |

The ceiling comes from memory. The two Bosgame boxes read memory at 242 GB/s, and the model runs its middle twelve layers three times over, so every token makes 48 layer visits. On paper that caps a single conversation near 107 tokens a second. In practice it is about 90. I measured 84.5.

The gain came from the small draft network that guesses upcoming tokens. It was scoring all 201,024 possible tokens every time. I counted 17.7 million tokens of my own code and notes, and the most common 32,768 covered 99.74 percent of a held-out set. So the draft now picks only from those. The big model still checks every token, which is why the model scored the same as before: 19 of 20 on tool calling and 10 of 10 on coding.

Then I caught myself. The switch I used to turn thinking off does nothing on Inkling. My morning numbers were mostly the model planning in prose, not writing code. The comparisons held, because every run carried the same handicap. The absolute numbers did not, so I redid them on real code output. That is where the 74.8 comes from.

What I did not verify: any real coding job through my lab router, and any human playing the pinball game. The game has a bug that traps the ball. I will not call it done until someone plays it. The raw data sits on both boxes.

## Escape from Butcher Bay: I took back the half-millisecond

In the README for my Mac conversion of Escape from Butcher Bay I had claimed that optional ray-traced shadows cost half a millisecond a frame. I removed it. I do not yet know what the shadows cost.

The benchmark behind the claim added up the average run time of each batch of graphics work and treated the sum as one frame. A batch is not guaranteed to happen once per frame, so that sum is not a frame time. The 4.37 and 4.89 millisecond totals that produced the 0.52 difference are gone from the README and from my draft post. I also withdrew an estimated cost for the older console graphics path, which divided an interval by an assumed frame count.

I softened two other lines while I was there. The README no longer says the frame cache hits 100 percent in steady state, and no longer says lamps cast correct shadows. They are candidate lights until I look at results. My [28 November entry](/escape-from-butcher-bay/2026-11-28/) made no cost claim, so it stands. The [full correction](/escape-from-butcher-bay/2026-11-29/) has the detail.

Alongside the retraction, the renderer gained six new header files and five new test programs, covering depth copying, frame seeding and visibility. The level sweep script had about 800 lines changed. None of it is committed, and I did not build or run any of it for the entry. I have no screenshot for this section, on purpose. A picture of a renderer I did not run would be decoration.

## Eternal Darkness: a window that fits a Steam Deck

My Eternal Darkness conversion now refuses to open smaller than a handheld's screen, because its menus fell apart below that. The Steam Deck's panel is 1280 by 800, per [Valve's tech specs](https://www.steamdeck.com/en/tech), and everything fits at that size. I do not own a Deck. None of this proves the game works on one.

I opened the launcher, the options pages, Controls and Button Mapping at 1280 by 800. All of them fit, footer and version line included. At 960 by 600 they still read. At 640 by 480 the footer ran into the page and the version line was cut off. The window now has a floor of 960 by 600, and a smaller size in the settings file is raised to that at startup. I tested a 640 by 480 setting and the launcher opened clean at 960 by 600. The Windows package was rebuilt with the change and comes to 64 MB.

![Eternal Darkness launcher showing disc choice, New game, Options and Quit on a parchment panel](eternal-darkness-launcher-deck-size.png)

*The launcher in a 1280 by 800 window, captured 29 November 2026. The footer hints and the version line in the corner are both fully visible, which was the point.*

The Linux build came up on strix1, one of my two lab boxes. A fresh build took about five minutes, and a frame dump of the Poe screen came back at 57 frames a second through Vulkan on its Radeon chip. The compositor on that desk tiled the window into a 922 by 980 column no matter what the game asked for, so I could not check a true 1280 by 800 window there. A pause menu press during the mansion hall walk did not open the menu either, so that frame is the hall alone.

On the Mac mini, a wander through the hall held 60 in all 45 gameplay samples. No creature appeared, so the one measured fight is still the zombie at 1440p from the [previous entry](/eternal-darkness/2026-11-28/). Numbers for this day are restated for 1280 by 720 play sessions. I also dropped the idea of a 4K pass on the 165 Hz screen. That panel is 1920 by 1080, so the combination does not exist on this desk.

![Eternal Darkness bedroom scene with a lamp, a bed and the heroine, with a 60 FPS counter in the corner](eternal-darkness-bedroom-720p-60fps.png)

*A dark bedroom scene in the Mac build, window title and counter both reading 60 fps, from the project's blog assets (file saved 29 November 2026). It is one frame, not a measurement. The 45-sample hall run is the measurement.*

The full [Eternal Darkness entry](/eternal-darkness/2026-11-29/) lists what I did not verify: Deck hardware, Steam's Game Mode, the pad, and the Windows route Proton uses.

## Golfprompt: rain and a stubborn driver

In my browser golf game, changing the weather used to undo your decision. I would pick a driver and line up a shot, switch to rain, and the game would quietly replace both with the caddie's advice. That is fixed. Club, aim and distance now stay put while the caddie reads the new conditions.

On the second hole at Quiet Links 2, my 32.1 metre target and aim of minus 1.633 radians became the caddie's 64.4 metres and minus 0.491 after the switch. In a browser check of the new code, everything held after rain advice finished, and again when I changed rain to fog with the on-screen button. A regression test, run on an older build, showed the driver turning into a wedge.

![Quiet Links hole 2 in rain with the golfer addressing the ball and the Driver selected in the club panel](quiet-links-rain-weather-choice.png)

*Quiet Links 2 in a MacBook browser at 12:15 a.m. on 29 November 2026. Rain has arrived, the caddie's rain note is showing, and the Driver I chose is still selected.*

The rain fix was a distance cap. Drops moved at most one rain-box width per frame, so a camera cut from tee to flag left all 1,920 of them outside the box. Now they wrap across any distance, and all 1,920 landed inside after the flag, overhead and return cuts. A short rain sample measured 16.7 ms at the 95th percentile with no frame over 33 ms. That is one browser, not a phone. The [Golfprompt entry](/golfprompt/2026-11-29/) has more, and the [earlier three-course entry](/golfprompt/2026-11-27/) has the background.

The test record is not clean. The full browser run passed 127 of 127 after the rain fix. A later run passed 129 of 130, with the weather test losing its page and no cause found. A daily-challenge test had a race in its three-click input, and I added waits. Tree collision is a scratch experiment only: a ball struck beside a tree rebounded about 60 degrees, my candidate held near 12 degrees, and it is not in the game.

## What the day left out

The survey could not read several checkouts on the other machine, including a few project folders, so this is not a whole-fleet account. I left out script, bot-note and handover changes as internal. The earlier [Bosgame story](/ai-benchmark-suite-bosgame-quiet-links-golf/2026-11-25/) and the [weekly roundup](/weekly-roundup/2026-11-27/) cover the machines in more detail.

## What I would tell you

Check what your number is a number of. My shadow cost was a sum of things that are not a frame. My Inkling speeds were a model talking to itself.

Quote a ceiling next to your result. 84.5 against a paper limit near 107 tells you more than 84.5 alone.

Say what you did not test. I do not own a Steam Deck, and I will keep saying so until I do.

## Sources

- [Steam Deck tech specs](https://www.steamdeck.com/en/tech): Valve's page, opened 30 November 2026 to confirm the 1280 by 800 display.
- [Steam Deck on Steam](https://store.steampowered.com/steamdeck): the store listing, opened the same day, which repeats the 1280 by 800 figure.
- Project measurements are from my own entries for 29 November: [AI Benchmark Suite](/aibenchmarksuite/2026-11-29/), [Escape from Butcher Bay](/escape-from-butcher-bay/2026-11-29/), [Eternal Darkness](/eternal-darkness/2026-11-29/) and [Golfprompt](/golfprompt/2026-11-29/).
