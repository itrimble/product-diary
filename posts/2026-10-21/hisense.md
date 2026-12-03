---
project: Hisense TV Tune-up
title: The Hisense TV Gets a Podcasts App That Resumes
summary: The television now has a podcasts app that keeps playing with the screen off and picks up where you stopped.
---
Listening to a podcast on the Hisense set doesn't force you to keep the panel lit anymore. Extending [earlier TV repairs](/hisense/2026-10-12/), I built a dedicated podcasts client that keeps playing smoothly once the screen shuts off, asks to resume your last episode when reopened, drifts a screensaver-friendly Now Playing view after idle time, and lists Apple episode chapters.

Underneath sits practical plumbing: the player reports track metadata, artwork, playback position, speed and seek controls while holding wake and Wi-Fi locks for audio playback. Idle drift triggers after 3 minutes, video episodes push position updates back to Apple every 30 seconds and on pause or exit, and the blue remote key opens chapter lists.

A final patch scoped resume prompts and local scripts strictly to Apple podcasts pages alongside an A4 tune-up baseline bundling the TV Home launcher. A compiled Python cache slipped into git that'll need removing later, and because the app hasn't been installed onto the physical TV yet, none of it's verified on real hardware.
