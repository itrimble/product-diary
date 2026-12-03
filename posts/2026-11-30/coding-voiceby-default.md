---
project: Voice by Default
title: Voice by Default Makes First Dictation Fast Again
summary: My local voice dictation kit stalled for half a minute on the first sentence until I moved its speech model off a slow external drive.
stats: USB cold stall = 25-38 s | SSD model load = 0.45 s | SSD cold dictation = 1.2 s | SSD warm dictation = 0.37 s | Audio sample = 9.8 s
---
I can talk to any of my coding tools instead of typing now, and the first sentence doesn't hang for half a minute before it appears. Holding left Option anywhere on the Mac (or pressing Space inside Claude Code) transcribes speech locally on the machine. Today's fix went after an annoying cold-start stall, and the culprit turned out to be a USB hard drive.

![Dumbbell chart showing Handy speech model cold stalls dropping from 25-38 s on USB to 0.45 s load, 1.2 s cold dictation, and 0.37 s warm dictation on internal SSD](voice-dictation-usb-vs-ssd-2026-11-30.svg)
*External USB stall vs. internal SSD cold and warm dictation timings on 9.8 seconds of speech, verified 30 November 2026.*

The 2.2 GB speech model used by Handy was sitting on external USB storage at roughly 115 MB/s. Every time macOS evicted it from the page cache, the first dictation stalled for 25 to 38 seconds just reading weights off disk. Moving the model onto the internal SSD dropped load time to 0.45 seconds, putting cold transcription at 1.2 seconds and warm runs at 0.37 seconds for 9.8 seconds of audio.

<video controls preload="none" playsinline aria-label="Animated timing comparison showing local voice dictation cold-start drop from USB to SSD" poster="/assets/2026-11-30/voice-dictation-blog-square-poster.png"><source src="/assets/2026-11-30/voice-dictation-blog-square.mp4" type="video/mp4">Your browser cannot play this video.</video>

*Animated breakdown of USB page-cache cold stalls against internal SSD timings from 30 November 2026.*

Just updating the login agent wasn't enough, because launching Handy from Finder, Spotlight, or the Dock still picked up the external drive's config. The installer now moves the external copy aside into a backup folder and symlinks the shared path to the SSD, which I verified end-to-end with `open -a Handy` and `lsof` plus a full uninstall round trip back to the original drive.

I also caught the health check lying: it counted failures inside a shell pipeline, so broken setups still exited 0. It now reads settings from the running process and properly exits 1 when something's off. One trade-off surfaced by the mic-check script stays unresolved for now: over AirPods, output playback drops from 48 kHz to 24 kHz whenever the mic opens, and I haven't yet checked other Macs, external mics, or left Option's word-jump side effect in editors (summarized alongside today's other fixes in the [Daily Story](/eternal-darkness-steam-deck-iommu-tip-fails/2026-11-30/)).
