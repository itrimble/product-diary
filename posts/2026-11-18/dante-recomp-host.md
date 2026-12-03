---
project: Dante Recomp Host
title: Dante Recomp Host Compiles and Links Two Programs
summary: A game-conversion experiment finished an 84-step build on the Mac and linked two programs, but nothing has been run yet.
---

My experimental game-recompilation host finished an 84-step native compile and link on the Mac late Wednesday, emitting two linked binaries for the first time without stopping on missing symbols. Getting two executables cleanly linked proves the generated C translation layer holds together structurally, though nothing has launched on screen yet.

Wrapped at `21:38` in [Wednesday's dual milestone](/dante-recomp-host-links-build-fleet-gitignore-note/2026-11-18/), the build compiled `75` source files (`73` translated chunks plus syscall, entry, and stub layers) into `MyGameRecomp` and `MyGameRecomp_window`, leaving existing compiler warnings intact. Earlier on Wednesday, the toolkit checked `318` files (`46` at `16:18`, with `v0.16.0` depth-rounding behavior still unverified), while a `16:24` check on encrypted retail inputs didn't run.

Those two linked programs haven't launched yet, so nobody knows if `MyGameRecomp` or `MyGameRecomp_window` opens a window, renders pixels, or crashes on startup. Next up is feeding clean game inputs into an interactive smoke run.
