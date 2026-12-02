---
project: Daily Story
title: Inkling Hits 164 Tokens a Second, Butcher Bay Retracts a Claim
summary: A local coding model hit 164 tokens a second across eight jobs, my Butcher Bay shadow-cost claim was withdrawn, and Eternal Darkness got a Deck-size window.
format: longform
stats: Inkling 2 Mini, eight at once = 164 tok/s | Inkling 2 Mini, one conversation = 84.5 tok/s | Eternal Darkness window floor = 960 x 600 | Golfprompt browser run = 127 of 127
---
November 29 turned into a day of pulling back shaky numbers and sharpening the benchmarks behind them. Two projects ended the evening with fewer claims than they started with, which I still count as a win, while local coding throughput nearly doubled once the draft model stopped scoring 201,024 tokens per step.

## Inkling 2 Mini: 164 tokens a second, with a morning catch

I've been chasing 100 tokens a second on a single local coding session so waiting stops breaking flow, and [today's benchmark entry](/aibenchmarksuite/2026-11-29/) lays out why one stream hits a hardware wall while batch throughput flies.

| Measurement | Result |
|---|---|
| One conversation, tuned | 84.5 tokens a second |
| One conversation, upstream recipe | 71.2 tokens a second |
| Eight at once, shipped settings | 92 tokens a second combined |
| Eight at once, tuned | 164 tokens a second combined |
| Sixteen at once, tuned | 246.8 tokens a second combined |
| Cold read of a 32,000-token prompt | 13.2 seconds |
| Pinball game written by the model | 74.8 tokens a second for 10,376 tokens |

Because the Bosgame boxes read memory at 242 GB/s and Inkling loops its middle twelve layers three times per token (48 layer visits total), one stream tops out around 107 tokens a second on paper and roughly 90 in practice. Narrowing the draft network from all 201,024 vocabulary tokens to the top 32,768 tokens from 17.7 million tokens of my own code and notes kept quality flat (19 of 20 on tool calling, 10 of 10 on coding) while nearly doubling eight-session speed from 92 to 164 tokens a second.

The catch was mine: the flag I passed to disable thinking mode did nothing on Inkling, so early runs spent their budget planning in prose. Re-running pure code output gave the 74.8 tok/s pinball figure, though that game still traps the ball and hasn't been routed through the lab proxy or played by a human yet (building on [the Bosgame rollout](/ai-benchmark-suite-bosgame-quiet-links-golf/2026-11-25/) and [this week's roundup](/weekly-roundup/2026-11-27/)).

## Escape from Butcher Bay: retracting half a millisecond

In the [Butcher Bay entry](/escape-from-butcher-bay/2026-11-29/), I pulled my claim that optional ray-traced shadows cost 0.52 ms a frame. The underlying benchmark summed average GPU batch times and treated the sum as one frame time, which breaks the moment batches don't map 1-to-1 to frames. Out went the 4.37 ms and 4.89 ms totals, the legacy path estimate, and overconfident README lines about 100 percent frame-cache hits.

My [28 November entry](/escape-from-butcher-bay/2026-11-28/) skipped cost claims and still stands. Six new renderer headers, five test programs, and roughly 800 lines of level-sweep updates landed in the tree today too, though none of it is committed, built, or run yet — so there's deliberately no screenshot here.

## Eternal Darkness: a handheld floor and first Linux frames

Because menus overlapped below 960 by 600, [today's Eternal Darkness entry](/eternal-darkness/2026-11-29/) locks the window floor there and bumps smaller saved configs up at launch, keeping every footer hint and version string readable at the [Steam Deck's 1280 by 800 panel size](https://www.steamdeck.com/en/tech).

![Eternal Darkness launcher showing disc choice, New game, Options and Quit on a parchment panel](eternal-darkness-launcher-deck-size.png)

*The launcher in a 1280 by 800 window, captured 29 November 2026 with the footer hints and version line cleanly visible.*

Over on `strix1`, a five-minute Linux build pushed 57 frames a second over Vulkan on the Poe screen, though a tiling window manager pinched the window to 922 by 980 and a pause-menu input missed. On the Mac mini, 45 mansion hall samples held 60 fps (leaving the 1440p zombie combat test from [28 November](/eternal-darkness/2026-11-28/) as the latest fight metric), and I dropped a 4K pass on my 165 Hz monitor after remembering it's 1080p. Without a physical Deck on my desk, real hardware, Game Mode, controller bindings, and Proton are all still unverified.

![Eternal Darkness bedroom scene with a lamp, a bed and the heroine, with a 60 FPS counter in the corner](eternal-darkness-bedroom-720p-60fps.png)

*A bedroom frame from the Mac build at 60 fps, saved 29 November 2026; the 45-sample hall run carries the actual measurement.*

## Golfprompt: rain and a stubborn driver

Switching weather on Quiet Links hole 2 used to discard your club and aim for the caddie's suggestion, and camera jumps left all 1,920 raindrops stranded outside the view box. [The Golfprompt entry](/golfprompt/2026-11-29/) covers both fixes — locking user club/aim choices across rain and fog, wrapping rain across any camera jump (16.7 ms at the 95th percentile on desktop, phones untested), and holding sideways orbit drag at 5.745 metres — plus one flaky 129/130 Playwright run after an initial 127/127 pass (for context, see [the three-course milestone](/golfprompt/2026-11-27/)).

![Quiet Links hole 2 in rain with the golfer addressing the ball and the Driver selected in the club panel](quiet-links-rain-weather-choice.png)

*Quiet Links 2 in a MacBook browser at 12:15 a.m. on 29 November 2026, holding the chosen Driver after rain starts.*

## What the numbers bought

The MacBook source receipt came back partial today with several unreadable checkouts and internal-only bot notes omitted, so this covers only the checkouts I could inspect directly. Even so, catching the Inkling thinking-mode flag and killing a flawed Butcher Bay frame-time formula beats shipping another week of flattering benchmarks. Fixing how I measure takes less glamour than raising FPS, yet it's the only way tomorrow's numbers mean anything.

## Sources

- [Steam Deck tech specs](https://www.steamdeck.com/en/tech), Valve's hardware sheet, opened 30 November 2026 for the 1280 by 800 display spec.
- [Steam Deck on Steam](https://store.steampowered.com/steamdeck), store listing opened the same day confirming the same panel resolution.
- Daily measurements come from today's project entries: [AI Benchmark Suite](/aibenchmarksuite/2026-11-29/), [Escape from Butcher Bay](/escape-from-butcher-bay/2026-11-29/), [Eternal Darkness](/eternal-darkness/2026-11-29/), and [Golfprompt](/golfprompt/2026-11-29/).
