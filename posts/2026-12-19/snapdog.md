---
project: SnapDog
title: SnapDog 1.3.0 Learns to Search Inside Your Recordings
summary: SnapDog's next update can find text inside a recording and jump straight to that moment, and a companion app now reviews recorded calls.
---
SnapDog, the Mac screen recorder, is getting its next feature update ready. Version 1.3.0 adds Video Review: once a window is recorded, you can search for a word that appeared on screen, whether a slide title, an error message or a caption, and jump straight to the moment it showed up. There's also a small standalone companion app that does the same search over saved calls and videos. None of this is in the App Store yet; tonight's work was the preparation.

The release branch took two commits, at 8:14 and 8:20 pm. The big one is the 1.3.0 release itself: Video Review from the Record menu (a new silent capture with text search built in) and from the Tools menu (search inside an existing image or video), saved reviews reopening from History, searching speech transcripts, and opening a paused frame in the annotation editor. Underneath, the recording and reading engines in the app's core grew by several hundred lines, and the Creator Studio side gained a conversation command line.

The second commit is smaller and matters if you care about privacy: when another app asks SnapDog to start a fullscreen capture, SnapDog now asks you to confirm first instead of just doing it. Between the two commits, about 420 lines went into the localisation catalogue alone, which is the unglamorous sign of a release getting serious about shipping everywhere at once.

I haven't seen any of this running. I've only read the commits, and the nightly screenshot pass fell over on a stale simulator setup, so the new menus and the companion app stay unverified on a real screen until I build the thing properly.
