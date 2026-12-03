---
project: Eternal Darkness
title: Eternal Darkness Deck Builds Move Off Docker
summary: The container I use to build the Steam Deck version of Eternal Darkness had to be replaced, and I haven't yet proven the new one builds the same game.
---
Nothing new reached the game today, but the way I make the Steam Deck version of Eternal Darkness changed underneath me, and I wrote down why before I forgot. The tool I used to build it is gone from my laptop, and the replacement hasn't built a full copy of the game yet. Until it does, the Deck package I [tested on real hardware on 30 November](/eternal-darkness/2026-11-30/) is the only one I trust, and I can't promise I could rebuild it tomorrow.

The Deck needs a build made against an older system library than most of my machines use, and the reliable way to get that is a Fedora 42 container with a matching library version. I had used Docker Desktop for that. It's now removed from the MacBook Pro, and when I went looking, the source folder for that build wasn't inside the old containers either. The finished package folder was intact, and its program matched the one the old container produced, down to the checksum.

So I made a new container with Apple's own container tool, version 1.7.1. It runs the Intel-flavoured Fedora image through Rosetta, with six processors and 8 GB of memory, and the project folder mounted into it. The build tools are installed, and the configure step ran cleanly: 142 chunks, 2,403 steps. I stopped there. The full compile hasn't been run, so I haven't compared its output against the known-good program.

I also backed up the old Docker volumes to an external drive and put the commands in the project's handover notes, so the recipe lives in the repository rather than in my head. The one fact worth remembering is the version trap: a build made on Arch needs a newer library than SteamOS ships and won't start on a Deck at all.
