---
project: Golfprompt
title: Golfprompt's Comfy Golf Now Runs Offline on a Steam Deck
summary: My browser golf game now launches from the Steam Deck library, plays offline with controller buttons, and has a bigger swing meter for a small screen.
---
My browser golf game, Comfy Golf, now runs on my Steam Deck. It starts from the Steam library with no network, takes controller buttons, and plays all three courses. I also made the swing meter easier to read, because on a seven-inch screen held close I could not tell ten percent power from full. What is not proven yet is how the shoulder buttons feel after nine holes. An automated round cannot tell me that.

Twenty-five changes went in on 1 December. The Deck ones: an offline package, a compact shot display with fullscreen launch, and button pictures that match the controller in your hands. The shoulder buttons now sit beside the club name, and View brings the yardage book back. In desktop mode, simulated button presses changed clubs and played a scored shot on Quiet Links. A windowed check also caught a button that fit in the game window but ended up under the desktop dock: the game area stopped at 522.2 pixels and the dock began at 527. The viewport now stays above the panel.

The meter work was the visible part. I spread the six percentage marks around the swing arc, each with a short line back to its tick, and the middle number shows live power during the swing. My first larger version covered the distance on the course sign, so I raised the sign. In the automated check the scale lettering measured 15.5 to 21.1 pixels tall across three test window sizes. The verdict from eight inches away still belongs to the next handheld round.

On the Mac side, the release candidate disk image is now signed and verified locally, and I mounted it and launched the app from inside it. A production browser run passed 163 of 164 checks first time. One browser closed during a course switch and passed on retry, and the automated round covered 27 holes in 90 strokes with no penalties. Other fixes: mirrored club soles stay above sand after bunker reactions, the first follow-camera step after a late swing frame is bounded, and the perf overlay now accepts the Deck's graphics driver.

I did not verify sound on speakers, the trailer edits by ear, or play on a phone or television. The [29 November entry](/golfprompt/2026-11-29/) has the weather fix that started this run.
