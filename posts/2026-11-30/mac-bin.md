---
project: mac-bin
title: mac-bin Restore Kit Survives a Fresh macOS 27.2 Test
summary: My rebuild-a-Mac scripts were tried on a blank virtual machine and the test found several quiet failures, which are now fixed.
---
I can now rebuild a blank Mac from my backup repository with fewer surprises, because I finally tried it on a blank one. A fresh virtual machine running the newest Mac system found problems that my real Macs had hidden for months. Two of them would have made a restore look finished while installing nothing. The test machine itself now lives on the file server, with notes on how to bring it back.

The first find was the package list. Homebrew 7 refuses to load software from a source it has not been told to trust, so two tools failed on a fresh Mac, though both had installed fine on old ones that predated the rule. The lists now mark those sources as trusted. They also drop three programs Homebrew has since removed. The mini's list had been named after its old machine name, so a restore skipped 79 packages until I regenerated it.

The second was a long wait. With no Apple ID signed in, the App Store installer sat on Xcode for an hour instead of failing. The restore script now skips store apps and lists them as a step for me. On a bare Mac the dotfile step also called a stub Python that pops up the Command Line Tools installer, so it no longer does.

Along the way I fixed an update script that wrote a malformed success record on every clean run, an app check that reported ffmpeg, node and llvm as missing, and a check that said Hermes was present when only its launcher was. Separately, a login-listener on the mini had crashed 8,576 times because it took an error message for an address. It now accepts only a real Tailscale address and waits 60 seconds.

A second VM pass reran the shared list clean. The mini's list was clean except one tool that needs the full Xcode from the App Store. I did not test a real bare-metal restore.
