---
project: MacbookPro
title: My MacBook Turned 76 MB of iPhone Photos Into 549 MB
summary: My laptop converts the phone photos I send it, and the copies were seven times bigger than the originals. I shrank them without losing a pixel, then gave up and switched format.
format: longform
category: homelab-hardware
stats: Originals = 76 MB | First copies = 549 MB | Squeezed = 416 MB | As JPEG = 105 MB
---

Since 11 December my MacBook has converted new iPhone photos that land in its Downloads folder into a more common picture format, then deleted the originals. It worked, but the copies were huge: the 27 photos still in that folder had arrived as 76 MB and were taking up 549 MB. On 22 December I shrank them without touching a single pixel, and that got me to 416 MB. Then I did what I should've done first and picked a different format. They're 105 MB now.

## Seven times the size, for the same picture

iPhones save photos as HEIC. Apple says the format [offers better compression than JPEG](https://support.apple.com/en-us/116944), and my numbers agree. My converter is a small Python script that watches Downloads, converts each HEIC to PNG with `sips` (the image tool built into macOS), checks the result and removes the HEIC.

PNG is lossless, which sounds like the careful choice when a script is about to delete the original. It doesn't buy much here, though. An iPhone's HEIC has already thrown some detail away by the time the photo reaches my Mac. A PNG can't bring any of it back, so it spends a lot of space faithfully storing what's left.

One 3.7 MB photo became a 25.4 MB PNG.

## The converter was using the fastest setting

Some of that was waste. PNG data is packed with zlib, and [the zlib header has a field](https://www.rfc-editor.org/rfc/rfc1950.txt) that records how hard the compressor tried. The PNGs from `sips` carry a 0, which the specification defines as "compressor used fastest algorithm". On a small test image, none of the quality options in `sips` changed the PNG's size by a byte.

So I repacked that 25.4 MB photo a few ways:

| Method | Size | Time |
|---|---|---|
| As `sips` wrote it | 25.4 MB | |
| zlib, level 6 | 22.1 MB | 3.5 s |
| zlib, level 9 | 20.3 MB | 26.0 s |
| oxipng, level 2 | 19.2 MB | 12.9 s |

[oxipng](https://github.com/oxipng/oxipng) is a free, lossless PNG optimizer, and it beat zlib's hardest setting in half the time. It doesn't only pack harder. It also tries different ways of preparing each row of pixels before packing, so the lazy setting in `sips` explains only part of the saving.

I ran it over all 27 photos and got 549 MB down to 416 MB, a 24% cut. That's a decent result for a free lunch. It also left me with files more than five times the size of the originals.

## Then I switched to JPEG

Five times the size was still silly for phone photos. A few minutes after the squeeze finished I had all 27 turned into JPEGs at quality 80, and 416 MB became 105 MB. That's still about 1.4 times what the HEICs took.

![Chart of total size for 27 photos: HEIC to PNG goes from 75.7 to 549.3 MB, oxipng takes it to 416.1 MB, and JPEG at quality 80 takes it to 105.3 MB](iphone-photo-size-by-step.svg)
*All 27 photos at each step, charted on 22 December 2026. The HEIC total comes from rounded sizes in the converter's log, because those files are gone.*

Quality 80 was a judgement call from one photo. It came out at 5.2 MB at 80, 7.0 MB at 95 and 14.7 MB on the setting `sips` calls "best". I haven't compared the results side by side at full size, so I can't tell you 80 is the sweet spot.

JPEG does cost something. To see how much, I made a fresh HEIC from one of the photos and put it through each step. oxipng changed no pixels at all. The JPEG changed 86% of them, though never by more than 28 steps out of 255 in any colour channel.

![Terminal table for one test photo: 25.1 MB PNG, 18.9 MB after oxipng with no pixels changed, and 5.2 MB as a JPEG with 86 percent of pixels changed](photo-size-and-pixel-check.png)
*One test photo through each step on my MacBook Pro, 22 December 2026. The last line is the one that embarrassed me.*

## Thirteen seconds of work I throw away

New photos now take the same route: HEIC to PNG, PNG through oxipng, then JPEG. The middle step is pointless. oxipng is lossless, so the JPEG encoder sees identical pixels with or without it, and in my test the two JPEGs matched byte for byte.

![Terminal output of the converter turning a 2.8 MB test HEIC into a 5.2 MB JPEG in about 15 seconds](converter-test-run-jpeg.png)
*The updated converter on a test copy, 22 December 2026. Nearly all of that time is the squeeze it no longer needs.*

It takes about 15 seconds a photo, and roughly 13 of those go on a PNG that gets deleted a moment later. That's what happens when you bolt a new last step onto a pipeline without rereading the ones before it. The squeeze still makes sense if I tell the script to keep PNGs, so it should run only then.

## What's still rough

The script's 37 tests pass on my Mac, but they switch oxipng off so the results don't depend on what's installed. The code hasn't been committed or been through a pull request yet, either. And no real photo has arrived since the change, so the script's JPEG route has only handled test copies. The batch of 27 went through a one-off command with the same quality setting.

The log also turned up something I'd missed. Between the last photo on 19 December and the next one on 21 December, the script crashed 455 times while listing the Downloads folder, each time with "Interrupted system call". It runs again every two minutes, which is probably why I never noticed. I don't know the cause, and it isn't fixed.

The bit I'd do differently is the deleting. The HEICs were the smallest files and the closest to what the camera saved, and the script erased them on the strength of a good PNG. Now the PNGs are gone from Downloads too, so if quality 80 turns out to be too low, I can't redo it from anything in that folder. Earlier this month I went to a lot of trouble [making sure my backup check told the truth](/macbook-backup-check-was-wrong-three-different-ways/2026-12-06/). Holding on to 76 MB of originals for a few weeks would've been a lot less work.

## Sources

I opened all three pages on 22 December 2026. The sizes and times come from my own logs and test runs that day.

- [RFC 1950, the zlib format](https://www.rfc-editor.org/rfc/rfc1950.txt), for what the compression level field means.
- [oxipng on GitHub](https://github.com/oxipng/oxipng), for what it does and what its default level is.
- [Apple: Using HEIF or HEVC media on Apple devices](https://support.apple.com/en-us/116944), for Apple's claim about size, and for how to make an iPhone shoot JPEG in the first place.
