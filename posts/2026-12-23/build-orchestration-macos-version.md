---
project: Build Fleet
title: Conductor Built Fine on My Mac mini and Died on My MacBook
summary: My Mac mini runs newer system software than my MacBook, and an app it built wouldn't start here. A new check can refuse builds like that.
format: longform
stats: Program files that needed macOS 27 = 55 of 67 | macOS the app claimed to support = 13 | macOS on my MacBook = 26.6.2 | Same problem in the public download = none
---
My Mac mini built a new copy of Conductor on Tuesday, and it worked perfectly there. On my MacBook it couldn't start at all. The mini runs macOS 27.2, my MacBook is still on 26.6.2, and the app had picked up the mini's newer system as a requirement. Nothing in its own details said so. I now have a check that can refuse a build like that before it's packaged, although it isn't installed yet.

[Conductor](/conductor-the-21-hour-wait/2026-12-20/) is the app I use to share work among my computers. The queue underneath it is still the one from Build Fleet, and that's where the check lives.

## It passed every test on the wrong Mac

The build finished on the mini and passed its own checks. Claude, which was handling the install, then signed the app and ran its self-test on the MacBook. It failed. (The same self-test passes on the mini.) The install script carried on and replaced my working copy anyway.

Claude noticed and put the old version back about ten seconds later. I'd have preferred the version of this story where a failed test stops the install. The next one is supposed to.

I still have the broken copy, so I ran it again today.

![Command output on a MacBook running macOS 26.6.2: Conductor fails to load its Python library, which was built for macOS 27.0](conductor-mini-build-will-not-start.png)

*The mini's build on my MacBook, 23 December 2026. This is the real output, drawn on a plain background. The highlighted parts are the useful bit.*

Conductor is written in Python and carries its own copy around. The copy from the mini wanted something called `dup3` from macOS, and 26.6.2 doesn't have it.

## The app said macOS 13

A Mac app states the oldest system it supports in a setting called [`LSMinimumSystemVersion`](https://developer.apple.com/documentation/bundleresources/information-property-list/lsminimumsystemversion). Conductor's says 13. The part that launches first is fine with that too. It's what the app loads next that isn't.

I counted the program files inside three copies of Conductor and sorted them by the oldest macOS each was built for.

![Bar chart of three Conductor builds: 55 of 67 files need macOS 27 in the Mac mini build, 55 need macOS 26 in the MacBook build, and all 64 in the public download run on macOS 11 or later](conductor-files-by-minimum-macos.png)

*Counted on 23 December 2026. For the mini's build and the public download, I compared every file with Apple's `vtool` and got the same answers.*

My build script uses [Homebrew's](https://brew.sh) Python when it finds one, and on each Mac that Python was made for the macOS it's running. The app is put together by PyInstaller, whose [documentation](https://pyinstaller.org/en/stable/requirements.html) says its apps work on the macOS you build on and later ones. I can't say I wasn't told.

The middle bar is a little awkward. The copy I use every day also claims macOS 13 and needs 26. I hadn't noticed, because I have 26.

If you've downloaded [Conductor 0.5.0](https://github.com/itrimble/conductor-fleet/releases/tag/v0.5.0), yours is the bottom bar. Nothing in it needs anything newer than macOS 11. I've only run it on 26.6.2, though, so I can't promise how it behaves on 13.

## A warning unless I ask for more

The new check opens a finished app or zip, reads the version stamped on each program file, and compares it with what was promised. It doesn't have to run the app, so the mini can check for a macOS it doesn't have.

I pointed it at Tuesday's build.

![Two checks of the Mac mini build: with no target it gives a warning only, and with macOS 26 as the target it is refused](macos-check-warns-then-refuses.png)

*Both runs are from 23 December 2026, using a short script that calls the new check directly.*

The first result surprised me. Left to itself, the check would've warned about the very build that prompted it and let it through. A bundled library with a newer version stamp might still load, so it only gets a warning. To have the build refused, I need to say which macOS I'm building for, with `--min-macos 26`.

I think that's the right default for a queue that handles all sorts of jobs. It also means I have to remember to use the option for anything I plan to give someone else.

## It can't see inside a disk image

Lots of Mac apps are delivered in a disk image, so I put the broken copy in one and tried again.

![Two checks of a disk image holding the broken app: with no target it raises no objection, and with macOS 26 as the target it is refused because it cannot be read](macos-check-disk-image-blind-spot.png)

*The same broken app inside a disk image, checked on 23 December 2026. "No objection" here means it couldn't look.*

With a target, the check refuses the disk image and asks for the app or a zip as well. Without one, the job's record lists the file as unread, but nothing warns me. I'd like it to speak up there.

The check also skips plug-ins and helper apps, because those can have their own requirements. An old Mac could still trip over one of them.

## Before I trust it

The check is waiting in a pull request, along with [the matching option for Conductor](https://github.com/itrimble/conductor-fleet/pull/19). Its nine tests pass, including one that sends a made-up program through a job and sees it refused. No real build has gone through the queue with it yet. The full set of 490 tests had one failure on my MacBook today, in the part that measures memory. That test was already failing before this change.

The better fix is to build Conductor with a Python made for older Macs, as the public download seems to be. Until I do that, anything meant for my MacBook gets built on my MacBook. The mini can keep running the tests. It's very good at telling me an app works on the mini.

## Sources

- Apple, [LSMinimumSystemVersion](https://developer.apple.com/documentation/bundleresources/information-property-list/lsminimumsystemversion), on how an app states the oldest macOS it supports. Read 23 December 2026.
- PyInstaller, [Requirements](https://pyinstaller.org/en/stable/requirements.html), on which macOS versions a finished app will run on. Read 23 December 2026.
- Swift Forums, [a thread on missing symbols at launch](https://forums.swift.org/t/missing-symbol-makeuniqueandreservecapacityifnot-in-libswiftcore-dylib/81439), where Apple's Quinn suggests `vtool` for reading these version stamps. I read the first few replies on 23 December 2026.
- Conductor, [version 0.5.0](https://github.com/itrimble/conductor-fleet/releases/tag/v0.5.0), downloaded and checked 23 December 2026.
