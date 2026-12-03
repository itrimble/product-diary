---
project: SnapDog
title: SnapDog Gets a First Silent Film Cut for Its Website
summary: The first complete demo film for SnapDog's website exists as a silent two-minute story, and the notes say plainly which features it does not yet prove.
---
SnapDog now has an actual website demo cut you can watch end to end instead of sitting inside a storyboard doc — a muted two-minute narrative paired with a 20-second teaser showing one teammate capturing, marking up, recording and searching answers for three coworkers, building smoothly on [Monday's filed proof](/snapdog/2026-10-26/).

`make_video.py` concatenates 15 lossless `1920` by `1080` 30 fps segments into a `129.367`-second full film and an exact `20`-second cut using frame captions written specifically for muted browser playback. Running `ffprobe` plus single-frame grabs at 30 and 106 seconds caught an overlapping bar hiding the failure screenshot — fixed cleanly by recropping before re-checking at 106 seconds so it isn't blocked anymore.

Notes spell out sharp scope boundaries too: region grabs, arrows, saved recording (post-[Sunday fix](/snapdog/2026-10-25/)) and History search appear, whereas window/scrolling/OCR/camera/audio/sharing workflows don't yet have accepted takes, editor shots use older footage, picker crosshairs never hit recordings, and Tuesday's 23:09 commit landed without re-rendering tonight.
