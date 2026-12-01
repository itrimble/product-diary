---
project: Eternal Darkness
title: Eternal Darkness Runs at 60 on a Steam Deck
summary: My Eternal Darkness conversion ran on a real Steam Deck for the first time, held 60 frames a second, and the shipped package turned out to be broken.
---
My Eternal Darkness conversion ran on a real Steam Deck today, and it held 60 frames a second once I launched it the way the Deck wants. Yesterday I wrote that I had no Deck and could only vouch for the screen size. A Deck was on my network this time, so that caveat is partly retired. The catch: the download I would have handed to a player would not have started at all.

The first run looked bad. The Windows build died under Proton with a graphics error. My Linux build refused to load because it wanted a newer system library than the Deck has, so I rebuilt it in an Ubuntu 24.04 container on strix1. That one drew, found the Deck's controller, and crawled at exactly 20 frames a second. I suspected the renderer. It was the desktop. Desktop Mode throttles a window that is not in focus to 20 Hz. Under gamescope, or launched fullscreen, presents landed every 16.6 to 18.9 ms and the in-game counter read 60. Fullscreen measured 60.01 Hz.

Then I unpacked the release folder as a player would, 140 MB without the 7.6 GB texture pack. It failed. Two interface libraries were missing, because the packaging script only copied libraries that appear on the link line as paths, and these were linked by name. The script now copies them. With the fix the launcher found the disc, showed my slot-1 save and drew at 60 under gamescope.

![The recomp launcher from the Deck package, with Continue, New game, Load game, Options and Quit](eternal-darkness-steam-deck-package-launcher.png)

*The launcher from the unpacked Deck package, captured 30 November 2026 at 1280 by 800.*

Buttons took three fixes. Steam's layout sends the pad's B as Escape, so pressing A paused the game and B opened the recomp's own pause overlay. I stopped keyboard actions while a controller is connected, gated the Escape check, and removed a third mapping. B now closes the game's Tome as it should. The first Deck clip came out as stillness, because the scripted pad counted frames from the wrong starting point after a quicksave load. I fixed that, and the next clip showed 30 per cent of pixels moving. Not verified: playing it by hand for a long stretch, any in-game save (the memory card is untouched), the first-launch path where the Deck translates the player's disc, and Windows 11 on real hardware. The Deck measurements came over SSH from a saved fight, not a play session.
