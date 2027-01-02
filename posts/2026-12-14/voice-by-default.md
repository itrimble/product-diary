---
project: Voice by Default
title: Voice by Default, My Mac Dictation App, Is Free to Download
summary: My Mac dictation app is free to download. A day of using it turned up dropped recordings, old text in place of new, and an AirPods setting that failed.
format: longform
category: apps
---

Voice by Default, my dictation app for the Mac, is now free for anyone to download. You hold a key, talk and let go, and your words appear where you were typing. I spent the day of the release using it, and it kept failing in ways I couldn't see: recordings that stopped by themselves, and old text where new text should've been.

I used the app and reported what broke. Codex tracked down the causes, wrote the fixes and built the release.

## I couldn't tell if it was recording

I held down Left Shift, which was my dictation key that morning, and nothing happened, even though the permissions looked right. The approval macOS was showing belonged to an older signed copy of the app. macOS had given the new copy a keyboard listener that was switched off, and the app took that as good enough and reported itself ready. It now checks that the listener is running, and tries again if it drops.

With the key working, recordings kept starting and stopping. I had to ask whether I was supposed to hold the key while I talked, or press it, talk and press it again.

Both are supposed to work. A tap shorter than 300 milliseconds starts hands-free recording, and anything longer counts as a hold, which ends when you let go. But the app didn't look at the release until the microphone had finished opening. On four of my attempts that took between 350 and 1,186 milliseconds, so even a quick tap could be read as a hold, and the recording ended almost as soon as it began.

The app now uses the times macOS stamps on the key presses themselves, so a slow microphone doesn't count against you. A later check with a few taps and one long hold matched what the microphone was doing.

I'd also said I couldn't tell much from the menu bar icon. It faded in and out through every stage and never changed color. Now the icon and the pill at the bottom of the screen turn amber while the microphone opens, red while it's recording and blue while it's working out the text. There's an optional chime at each end, too.

![A dark pill with an amber clock that says Opening the microphone, wait for the red light](voice-by-default-opening-microphone.png)
*The pill while the microphone opens. Anything you say before it turns red can be lost. Shown with simulated input, December 14, 2026.*

![A dark pill with a red record symbol that says Listening, tap again to finish, with a three-second timer](voice-by-default-listening-hands-free.png)
*A hands-free recording. The line under "Listening" tells you which gesture ends it, and the dashes under the timer are the sound meter. In use, the microphone's name appears beside "Listening"; this is simulated input, so there isn't one. December 14, 2026.*

## Two recordings I didn't get back

Early that afternoon, two recordings in a row didn't paste. When I went to copy the transcript from the menu instead, I got something older.

I thought I was talking into my AirPods. The Mac had switched its input to a USB audio device about half an hour earlier, and nothing on screen said so. The app made it worse by saving a transcript only after a successful paste, so if a paste failed, "copy last transcript" gave you the one before it. I can't tell you whether the microphone missed me or the paste failed, because nothing recorded that day shows which. The app doesn't keep audio, so both recordings are gone.

The pill now names the microphone and has a meter that moves when you speak. If the app recognizes your words but can't paste them, they stay in the Recent menu, as long as you've left history on. If it heard nothing, it says so.

It also gained a "Bluetooth headset only" setting, which warns you if the headset is missing instead of falling back to another microphone. When I tried it that evening, it didn't pick up my AirPods. Going back to the system default did. The setting was forcing a switch to a headset the Mac was already using, and in at least one failed attempt the app was expecting audio at twice the rate the AirPods were sending. Once that was fixed, I dictated a test sentence straight into Codex through the AirPods, and it arrived.

## What's in the download

With that working, I decided to release it. First I asked for help choosing a speech model, a way to update models, and a way to update the app.

The model window looks at your language, chip, memory and free space, then recommends one and says why. It won't switch without you. On my Mac it picks an English-only model for English and a multilingual one for French. It can also compare the speed of two models from your own short dictations, but it can't tell you which makes fewer mistakes, and I don't have accuracy figures to offer.

![The Manage Models window recommending Parakeet v2 for English, above a list of four speech models](voice-by-default-model-recommendation.png)
*The recommendation on my M4 Max, with the reason under the model's name. Captured with a clean set of test settings, December 14, 2026.*

The app can check for its own updates. On release day it found the update feed and reported that it was current, but with no newer version to fetch, installing one is still untested.

You'll need an Apple silicon Mac with macOS 14 or later. Transcription happens on the Mac, the audio is thrown away, and the app's list of recent transcripts stays on your machine, where you can clear it or turn it off. The app is [free on GitHub](https://github.com/itrimble/coding_voiceby_default/releases/tag/v0.3.0), or [pay what you want on Gumroad](https://remnantsecurity.gumroad.com/l/voice-by-default), including nothing. The [setup guide](https://itrimble.github.io/coding_voiceby_default/) covers the permissions it needs. I wrote about [getting it into Apple's sandbox](/voice-defaults-windows-vanished-sandbox/2026-12-12/) two days earlier.

## Sources

These pages were checked again on December 28, 2026.

- [Voice by Default release notes and download](https://github.com/itrimble/coding_voiceby_default/releases/tag/v0.3.0)
- [Setup guide, privacy notes and troubleshooting](https://itrimble.github.io/coding_voiceby_default/)
- [The release pull request, with the tests that were run and what they left out](https://github.com/itrimble/coding_voiceby_default/pull/9)
