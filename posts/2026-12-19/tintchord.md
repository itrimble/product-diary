---
project: TintChord
title: Why TintChord looks for a darker shade of gray
summary: I built a Mac app to help four displays agree on color. In three phone photos, only the darker gray squares gave me usable readings.
format: longform
category: apps
---
Drag a gray window halfway across two screens. If one half turns beige, which monitor do you fix? I had four to choose from. I built TintChord for the Mac so I could pick the screen I liked and use a phone photo to bring the others closer to it.

[TintChord 1.0 is free for macOS 14 or later](https://apps.remnantsecurity.com/tintchord/). I put a four-screen example in the app so you can try it without changing a thing on your desk. Pick Studio as the reference and look at the strip along the bottom of each little screen. The sunset makes a much nicer picture. The strip tells you which monitor has turned gray into beige.

![Four sample displays with different casts across the gray strips beneath a sunset](tintchord-sample-overview.png)

*The sample setup on December 19, 2026. Start at A and follow the gray strips to the right. By D, gray has turned green.*

## I wanted one photo of all four screens

The [setup guide](https://apps.remnantsecurity.com/tintchord/guide/) starts with extended displays in standard dynamic range. Get the brightness reasonably close with the buttons on the monitors first. Then click Show cards in TintChord, hold your phone at eye level and take one picture of the whole set with the flash off. That way every card shares the same exposure. If a big gray square looks white, turn the exposure down and try again.

You can leave a screen out. The picture only needs the reference and one other screen. Drop it into TintChord and the app looks for the code on each card, which tells it the screen letter. If it misses one, I can select that letter and click the middle of the gray square myself. The photo stays on the Mac.

![Four sample cards with lettered markers and a row of color readings](tintchord-sample-photo.png)

*TintChord's Photo tab on December 19, 2026. In this built-in example, A reads 104 for red, green and blue. The much warmer B reads 122, 105 and 92.*

## A tiny gray square caught a bug

I made [a test picture](https://github.com/itrimble/tintchord/blob/v1.0.0/Tests/ChordKitTests/PhotoTests.swift#L51-L69) 1,440 pixels on a side with a little gray square in the middle. The square was nine pixels across. TintChord tried to read a box 17 pixels across, picked up the border and rejected a perfectly good sample. Now it [shrinks the box around the same point](https://github.com/itrimble/tintchord/blob/v1.0.0/Sources/ChordKit/Photo.swift) and tries again. A click in the middle works and a click on the edge still fails.

Three phone photos told me something I hadn't expected. I supplied the patch locations by hand so I could test the readings separately from the marker detector. TintChord rejected all 12 brighter patches. It stops trusting a highlight as soon as one color channel goes above 242 out of 255. The darker squares gave me 12 usable readings. That's why the large square on the card is a fairly dark gray, with red, green and blue each set to 104.

I haven't checked the result with a colorimeter. Even if every monitor matched my favorite one perfectly, I'd still have to hope I picked the right monitor.

## I want a way back in 30 seconds

Take B in the example above. Blue is the lowest reading, at 92. TintChord leaves it alone and [turns down the other two channels](https://github.com/itrimble/tintchord/blob/v1.0.0/Sources/ChordKit/Match.swift). Divide 92 by 122 and you get the 75.4 percent on the red slider. Green comes out to 87.6 percent. I can change either one in Fine-tune, or skip the photo and start there.

The Mac can [adjust the red, green and blue curves for a particular display](https://developer.apple.com/documentation/coregraphics/cgsetdisplaytransferbytable%28_%3A_%3A_%3A_%3A_%3A%29). I don't particularly want to go hunting through settings to undo a bad guess. TintChord gives me 30 seconds to choose Keep match. I can also switch back to the original colors during the countdown or let the preview expire.

<video controls preload="none" playsinline aria-label="Compare TintChord's original sample colors and the estimate" poster="/assets/2026-12-19/tintchord-blog-square-poster.png"><source src="/assets/2026-12-19/tintchord-blog-square.mp4" type="video/mp4"></video>

*I edited two screenshots of the sample setup into this comparison on December 19, 2026. Watch the strip below the sunset as the divider moves. Both views are illustrations.*

I found a bug in that comparison button. What if I click See original and another utility changes the screen while I'm looking at it? TintChord could mistake that change for part of the original setup. [Three tests failed](https://github.com/itrimble/tintchord/blob/v1.0.0/Tests/ChordKitTests/PlaybackTests.swift#L51-L103) when I tried that and related cases with simulated displays. In one, I set the second screen's brightness to 90 percent behind TintChord's back. With the fix, TintChord notices the conflict and leaves the other utility's settings alone, even if I click Keep match.

I copied the signed app out of the disk image, loaded the sample setup and tried the awkward case. I clicked See original and then Keep match, without going back to the preview first. The app kept the match. In earlier runs through the sample setup I also let a preview expire, closed and reopened the window, and paused and resumed from the menu bar.

![Menu bar popover showing a reference screen and three channel adjustments](tintchord-sample-menubar.png)

*The menu bar on December 19, 2026. The sample match is active, and the switch at the top pauses it.*

## What happens when I sign in tomorrow?

[Opening an app at login](https://developer.apple.com/documentation/servicemanagement/smappservice/mainapp) and applying a saved match are separate choices in TintChord. Both are off by default. If I want the same colors after I sign in, I keep the match and enable both switches in Settings. TintChord checks that the same set of screens is connected before applying it. Pausing the match turns automatic application off again. I tested the code that checks which screens are connected. I haven't tried a fresh sign-in.

## The copy I downloaded from GitHub

I even ran into trouble ejecting the disk image. The Mac reported it was busy right after the signature check. The [packaging script](https://github.com/itrimble/tintchord/blob/v1.0.0/script/detach.sh) now gives that test disk five tries, one second apart. If it's still busy, the script leaves it mounted.

All 33 tests passed when I ran `swift test --jobs 3` on a MacBook Pro. Apple notarized both the app and the disk image. The 6,150,078-byte [disk image I downloaded from GitHub](https://github.com/itrimble/tintchord/releases/tag/v1.0.0) had the same checksum as the copy I signed.

I tried the Intel build under Rosetta, where it picked out four of four sample cards. I haven't tried it on a physical Intel Mac or used this release to adjust my own displays.

The window I want to try first is Terminal. I just made [nine color themes for it](/hue-dunnit/2026-12-19/). Now I'd like to drag the same window across the desk and have absolutely nothing interesting happen.

## Sources

I checked Apple's [Core Graphics reference on display adjustments](https://developer.apple.com/documentation/coregraphics/cgsetdisplaytransferbytable%28_%3A_%3A_%3A_%3A_%3A%29) and [Service Management reference on login items](https://developer.apple.com/documentation/servicemanagement/smappservice/mainapp) on December 19, 2026. I also checked [the Mac build on GitHub](https://github.com/itrimble/tintchord/actions/runs/50573154724). I used my own photos for the sampling test. All the screenshots show the app's sample setup.
