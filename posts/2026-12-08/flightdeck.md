---
project: Flightdeck
title: Flightdeck Gets a Mac Menu Bar Item and Terminal Tricks
summary: My tool for watching every coding session on every machine gained a Mac version, plus message handling that no longer sends stale text along.
---
Flightdeck is a small tool I built to see every coding assistant I have running, on every computer I own, in one place. On Tuesday it learned to live on a Mac as a menu bar item, and it stopped doing something annoying: sending my reply glued to whatever was already half typed in the assistant's box. It is a personal tool, not something you can download.

Six commits landed between 5:33 pm and 6:43 pm. The first one clears the message box before a reply goes in, because tmux adds text to whatever is already there. It also recognises an agent that tmux launches directly, with no shell in between. Then came slash commands, which now come from a list of 250 lines in a commands file, plus dropped files and link clicks. A link or a localhost page opened in a session on any machine now opens here. Long messages go to tmux in parts, and a message is held back if the box already has text. I also drew a new icon, a terminal with a plane leaving it.

The Mac version is the biggest piece. One bundle holds the window, the background service and the terminal version, with a menu bar item written in Objective-C++ and an installer script. That's 28 files and about 640 added lines in one commit. I wrote the commit message honestly: it has not been built on a Mac. So the first real build will probably find something.

The last commit is a handover note so the project can be picked up as its own thing. I haven't confirmed the menu bar item runs, or that the new slash commands behave on a Mac.
