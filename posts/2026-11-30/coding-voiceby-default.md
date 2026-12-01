---
project: Voice by Default
title: Voice by Default Makes First Dictation Fast Again
summary: A new kit that lets me dictate into any AI coding tool by voice was stalling for half a minute on first use until I moved its model.
---
I can now talk to my coding tools instead of typing, on every one of them, and the first sentence no longer takes half a minute to appear. Hold the left Option key anywhere on the Mac, or press Space inside Claude Code, and the speech turns into text on this machine. The catch I found today was a slow first use. It is fixed, and the cause was a USB drive.

The speech model is 2.2 GB, and the dictation app Handy was reading it from a hard drive on USB at about 115 MB a second. Whenever macOS had dropped the file from memory, the first dictation stalled for 25 to 38 seconds. From the internal SSD the model loads in 0.45 seconds, the first pass takes 1.2 seconds and a warm one about 0.37 seconds for 9.8 seconds of speech.

The installer now copies the model to the SSD and starts Handy from a login agent pointing there. That was not enough. Opening Handy from Finder, Spotlight or the Dock used the drive's setting and skipped the agent. So the installer moves the drive's copy aside, into a backup folder and not deleted, and links the shared entry to the SSD copy. An `open -a Handy` launch kept the external setting, yet the system's open-files list showed the SSD copy in use. Uninstalling removes the link and restores the drive's copy. I ran that round trip for real.

The health check was lying. It counted failures inside a pipeline, so a FAIL never reached the exit code. It now exits 1 on a broken test setup and 0 on this Mac, and it reads the setting from the running process. A mic-check script measured one more cost: with AirPods, playback drops from 48 kHz to 24 kHz while the microphone is open.

Not verified: other Macs, other microphones, and the left Option key's word-jump side effect in editors.
