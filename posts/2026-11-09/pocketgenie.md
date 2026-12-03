---
project: PocketGenie
title: PocketGenie Grows a Private Vault, Tools and a Mac Build
summary: PocketGenie, my on-device AI chat app, picked up a locked private vault, a larger model library and a first Mac version in my working copy.
---

PocketGenie gained a locked private vault, tool-permission controls, document chunking, Apple's cloud sync, and the beginnings of a native Mac target in Monday's working copy alongside [the day's SnapDog and OS Pi log](/snapdog-linux-window-recording-os-pi-movie-chooser/2026-11-09/). Keeping sensitive threads gated behind Face ID makes offline chats much safer to carry around alongside everyday notes.

The Private Space locks automatically whenever the app moves to the background and blocks Siri and Shortcuts queries until reopened cleanly. Under the hood, `project.yml` now defines a macOS 26 target with microphone permissions, a larger catalog spanning `0.8B` (`4–6 GB`) and `4B` (`8–12 GB`) tiers (while Qwen 3.5, Phi-4, and Gemma 4 weights wait on placeholder checksums), plus document chunking, iCloud sync, a tool-permission store, a skills view, and roughly twenty new test files.

Monday's PocketGenie additions still aren't compiled or committed, so those twenty test files haven't executed on device or Mac, and it doesn't build end to end right now. Until the placeholder checksums swap for verified model hashes and Xcode compiles cleanly, everything stays unshipped on disk.
