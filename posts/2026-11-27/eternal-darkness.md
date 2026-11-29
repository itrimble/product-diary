---
project: Eternal Darkness
title: Eternal Darkness Opens a Windows Test Window
summary: A Windows test reached a game window but stopped before drawing a frame, leaving the graphics path unverified.
---
The Windows build of my Eternal Darkness conversion got as far as opening a window in a virtual machine. It did not draw a frame. That is a useful step beyond merely producing an executable, but it is not a playable Windows build.

The [earlier Mac story](/eternal-darkness/2026-11-20/) covered a different part of the conversion. The November 27 project log records the game asking for a graphics device, then stopping when the shader compiler library would not load. The graphics layer fell back to its null device and the process aborted. An earlier Wine attempt also stopped without a frame. I have not repeated either run for this entry, and neither result establishes how the game behaves on a physical Windows computer with a suitable graphics card.
