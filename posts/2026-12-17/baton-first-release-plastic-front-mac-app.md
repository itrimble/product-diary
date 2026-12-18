---
project: Daily Story
title: Baton Ships Its First Release as Plastic Front Gets a Mac App
summary: Baton, my tool that lets a cloud AI direct a local coding model, shipped its first release, and my toy soldier game Plastic Front became a Mac app.
format: longform
---
Baton, my tool for pairing a cloud AI that plans and reviews with a local AI that actually writes the code, shipped its first public release on Thursday, December 17. Anyone can now download one small file and try a scripted fix offline. The same day, my toy soldier game Plastic Front got a Mac app icon and a double-clickable build, though only I have run it.

## Baton's first release

The headline is small on purpose. Baton is a free, MIT-licensed harness for macOS and Linux, and the public page describes the idea in one line: a cloud assistant directs, a model on your machine codes, and you decide what lands. The [full Baton entry](/baton/2026-12-17/) has the details. Here's the part I'd want to know as a reader.

The release is a single download of about 36 KB, plus a guided first run. You get a practice repository, a live dashboard, and a scripted demo that proposes a fix, reviews it and applies it to a throwaway copy. Nothing touches your real code until you approve the patch and run a separate apply step. I like that boundary a lot, and I'd rather ship a cautious first release than a clever one.

There were eight commits behind it. The bulk was the first-run flow and transport tests that run full provider exchanges over paired sockets, so the suite doesn't need real keys. A React guide with replayable recordings went up on GitHub Pages. A CI workflow now blocks a release unless Linux, macOS, the recorded patches and the exact Pages artifact all check out. The docs picked up setup, harness, prompt and security pages.

![Baton's run review screen for the cache fix, showing plan steps, the local model name and a one-line diff](baton-cache-fix-review-screen.png)

*Baton's run review for the cache fix, captured from the release site on December 17, 2026. The diff on the right swaps a "not found" check for a key-membership check.*

## Eight tiny bugs and one honest test

I didn't want to announce this with a demo alone, so I ran a real trial. I gave a local Qwen4 model eight deliberately small Python bugs, each with a failing check in a fresh Git repository. All eight first replies passed.

| Measure | Result |
|---|---|
| Tasks | 8 small Python bugs |
| First replies that passed | 8 of 8 |
| Median local call | 1.98 seconds |
| Slowest local call | 3.03 seconds |
| Tokens in / out | 3,970 / 1,362 |

My favorite was the cache. Ask for a stored zero and the old code called the factory again, because zero looks empty to a truthiness check. The model changed one conditional, and the screenshot above shows exactly that diff. A second recording covers a queue that should report zero percent when it's empty.

![Baton's review screen for a queue percentage fix with acceptance checks and file access listed](baton-queue-percent-fix-review-screen.png)

*The review screen for the empty-queue fix, from the same release site on December 17, 2026. Notice the file access panel: one file is editable, one is read-only.*

That's a nice result and a bad reason to claim an AI can run a whole codebase. Every local call went through a private single-machine adapter, so the trial says nothing about cloud API behavior, cost savings or the public network path. I also wrote 16 extra checks after the model replied, which makes them a convenience and not a pre-registered holdout. One more loose end: a one-line fix to how the cache looks up keys was still sitting uncommitted in my working copy at the end of the day, so it isn't in the release yet.

![Baton's social card reading Agent coding harness, Baton, Cloud AI directs, Local AI codes](baton-release-social-card.png)

*The share card Baton's site uses, from the December 17, 2026 build. It's marketing art, not a product screen, so treat it as the logo.*

## Plastic Front becomes a Mac app

[Plastic Front](/armymen/2026-12-17/) is my toy soldier tower defense game, and it's still in development. On Thursday the upgrade art and the native Mac packaging branches were both merged into the main line. The game also has a real app icon now instead of the stock Godot one.

The icon was the awkward part. A stock Godot export doesn't carry a native Mac icon, so the project keeps the editable Icon Composer file, the generated Info.plist keys, and two resources: an icon file and a compiled asset catalog. Anyone rebuilding has to copy both resources into the app and merge both plist keys before signing. The handover guide now spells that out in plain steps, and I rewrote it as a current guide with the history moved elsewhere.

The merged tree passed the full check script on my second Strix box: 5,575 checks, 76 audio assets and 298 pack checks. Forty-five Regular-difficulty runs across the three maps went the way they should. The maze bot won 15 of 15, the no-maze bot won 15 of 15, and the undefended run won none.

The commit count needs a caveat. The day logged 401 commits, and most weren't mine. A local Qwen4 model on that Strix box writes code in short rounds, and a cloud model reviews each round before it merges. That's the project working as designed, but 401 says almost nothing about how much changed. My own work was a Godot identifier fix for the lunar opening and rematch checks, the icon, two merges and the handover.

I have no new Plastic Front screenshot to show. The captures in the project folder date from early December, so I left them out. I also only launched the installed app on an Apple silicon Mac, it's ad hoc signed, and I haven't watched a full game in it. This entry also disagrees a little with the project folder on my mini, which mirrors the game only up to December 14, so I wrote it from the MacBook's history. The earlier chapters are [the upgrade art and sound rebuild](/plastic-front-upgrade-art-sound-library-rebuild/2026-12-14/) and [the moon level](/plastic-front-moon-level-meridian-religion-fog/2026-12-13/).

## Grok Bot's quiet morning

[The Grok Bot notes](/grokbot/2026-12-17/) were the quiet entry. Nothing new appeared among my assistants and nothing broke. One scheduled one-off post, held back earlier by a message router bug, ran, succeeded and paused itself. The fleet now stands at 59 scheduled routines, 43 running and 16 paused.

The new weekly graphics card price checker hasn't run, and its first run is Monday, December 21. I can't tell you it works. I also read the changelog and the notes it touched without diffing everything else, because that folder has no version history.

## Where this leaves tomorrow

Source coverage was incomplete on Thursday. Several MacBook checkouts couldn't be read, so I can't call the rest of the fleet quiet, only the three projects above.

Next for Baton is the cache lookup fix, which needs a proper commit, and then a trial that includes a cloud model, since I've only measured the local half. For Plastic Front it's a full game played in the installed app, and a check on hardware that isn't mine. And Monday's price checker will tell me if the Grok Bot notes were right about anything.

## Sources

- [Baton's public site](https://itrimble.github.io/baton/), opened December 18, 2026, for the product description, license and the December 17 cache-fix replay.
- [Baton on GitHub](https://github.com/itrimble/baton), opened December 18, 2026, for the repository description and install paths.
