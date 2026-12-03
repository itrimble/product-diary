---
project: QixForge
title: QixForge Arrives on Apple TV With a Hands-On Tutorial
summary: The game now runs on Apple TV, steered with the box's small remote, and new players get a hands-on tutorial.
---
QixForge landed on Apple TV on October 13, extending [Monday's 100-song release](/qix-swift/2026-10-12/) onto the big screen. Arenas rotate sideways to fill widescreen proportions uniformly, small clickpad remotes steer properly, monsters hold fire during interactive tutorials until your first claim lands, and 32 pixel sprites jumped to crisp 384 to 512 px repaints from 1024 px artwork where they'd looked rough at 90 px before.

tvOS remote handling took most of the fight: because Apple's focus engine swallows raw touch touches, UIKit button events had to buffer short clicks across frames so sluggish post-install startups won't miss the tutorial trigger. Hardware UI tests passed twice on the real TV — encouraging, yet two passes isn't enough to call TV input finished.

Ten thematic variations replaced Monday's 100 mismatched tracks (redoing 8 rough takes), guardians gained visible health bars, five power-ups spaced across early stages, and campaign bots crept back from `226` up to `232/300` clears (`22/30` guardian wins).

![The QixForge title screen with its new neon buttons, on a phone simulator](qix-swift.png)
*Lightfence title menu, 14 October.*
