---
project: QixForge
title: Lightfence Menus Now Read From the Couch on Apple TV
summary: Lightfence's menus now read from the couch on Apple TV, and the tutorial teaches the game's pickups and the glowing orb.
---
Reading Lightfence menus across a living room on Apple TV used to strain your eyes, so Thursday pushed tvOS type straight up to comfortable couch dimensions while keeping long translations like Arabic from smashing into toggles ([Wednesday's rename](/qix-swift/2026-10-14/), [dev diary](/lightfence-dev-diary/2026-10-14/)). Interactive onboarding also grew smarter so advanced pickups introduce sequentially without ambushing newcomers mid-stage.

Sub-screens had topped out around 12–20 pt under a hard `1.6x` cap despite Apple's 23 pt tvOS floor. Scaling TV UI cleanly around a rotated widescreen phone grid at `2.2x` puts scores, options and settings right at `22–25` pt so iPhone and iPad layouts don't change, matching `RUMBLE` labels cleanly across both panels.

Onboarding fixed a brutal fresh-save collision where level 27 fired Snarl, Tracers, mini-Snarls, glowing orbs and Nexus prompts all at once; three-second cooldowns plus 73 lines of new tutorial tests tame the rush. Proportional Arabic fonts, compact toggles that don't cram labels, proper Portuguese (`DESLIGADO`) and direct sector-map launches polished out the sofa pass.
