---
project: Daily Story
title: SnapDog 1.2.2 Goes to Apple Review, Golf Game Gets Built
summary: SnapDog 1.2.2 went to Apple for review after I restored three fixes an old change had undone, and a one-hole browser golf game appeared overnight.
format: longform
---
SnapDog, my Mac screenshot and recording app, went to Apple for review on Monday as version 1.2.2. It brings Loom video import alongside three older bug fixes that had silently broken after a revert. That same night, a browser golf game called Quiet Links went from blank directory to playable opening hole in two hours, wearing a loud red missing-art banner right where the golfer should stand.

## SnapDog 1.2.2 goes to Apple review

I pushed build 10 to App Store Connect Monday afternoon — the first release shipping the Loom importer from [early November](/hisense-podcasts-snapdog-loom-night-chorus-worlds/2026-11-02/). Live store shoppers still see 1.2.1 while Apple reviews 1.2.2, and nobody knows which day approval hits.

More interesting was tracking down Sunday's red test board. Last night's [SnapDog entry](/snapdog/2026-11-15/) left 16 unexplained failures. Tracing git history pinned all 16 to one October commit that accidentally reverted three working patches while leaving their unit tests behind — leaving CI complaining about regressions nobody spotted in review:

- Arrows drew mirrored whenever you dragged left or up.
- Click-ripple rings vanished during screen recordings.
- Scrolling stitched captures snapped short on shallow drags.

Restoring all three fixes bumped the app cleanly to 1.2.2 (build 10) with a green Mac suite ([Monday's SnapDog log](/snapdog/2026-11-16/)).

![The SnapDog settings window open on its Capture page with display, window and region options](snapdog-capture-settings-window.png)

*SnapDog's Capture settings page, taken from the product site's own media on 29 September 2026. It is not a new capture and it is not 1.2.2; it is here so you can see the app. The 16 November simulator build failed, so I had no fresh shot.*

## Getting build 10 past a headless export

Fixing those three regressions was the easy part. Exporting a Mac App Store archive from an unattended runner died with `"No Accounts"` because Xcode expected an interactive Apple ID login. Patching the release script to stage the distribution provisioning profile locally and export with manual signing plus an explicit installer certificate cleared Apple's preflight with zero errors and zero warnings.

In store metadata, What's New notes across all 13 languages now mention Loom, leaving description, subtitle and keywords free of third-party trademarks, and cleaning an old test credential out of reviewer instructions. Two Linux test skips traced back to missing host packages instead of broken code, and a Creator Studio failure came from an unbuilt CLI binary. Before closing the night, I documented the open verification gaps directly in the repo's status file so tomorrow doesn't inherit optimism: Loom import hasn't hit live accounts, store screenshots stay English-only, App Privacy Portal toggles weren't checked live, and Monday's failed simulator run left zero fresh captures.

## Quiet Links: a golf game and a warning card

Quiet Links opens with a 340-yard par-4 hole in Three.js and TypeScript, scaffolded from prompt to playable hole across seven commits between 22:46 and 23:39 ([Golfprompt entry](/golfprompt/2026-11-16/)). It supports four weather states, classic three-click or gesture swings across mouse, keyboard and controller, and procedural sound with zero server backend. Reported checks list 44 unit tests (covering rain bounce damping vs dry turf), 9 browser checks, zero strict TypeScript errors, and a 1.4-second boot hitting 51 fps on the Mac mini — figures pulled from Monday's report, not re-timed locally.

![The golf game in rain, dark fairway, with a red warning card in the middle of the screen](golfprompt-quiet-links-rain-weather.png)

*Quiet Links in the rain setting, captured 16 November 2026 at about 23:41. Notice the wind reading of 11 mph and the red card where the golfer should be.*

Visual inspection caught ugly striped banding across the fairway caused by turf shading repeating faster than terrain vertex density; shortening wavelength and halving amplitude smoothed the grass cleanly.

## The warning card is the point

Monday's closing commit turned missing character assets into a hard visible failure. Quiet Links expects 16 files — golfer rig, clubs, turf/sand PBR maps and sky dome — and prints every missing path on an impossible-to-ignore red overlay instead of shipping an invisible stand-in. Nobody has swung a real club animation yet because no model files exist in the tree.

![The Quiet Links tee with a red missing-art card and the distance to the cup](golfprompt-quiet-links-asset-pack-missing.png)

*The Quiet Links tee on 16 November 2026, clear weather, 335 yards to the cup. The orange panel at left lists the missing files.*

![A close view of the green with a flag, a ball and a faint grid showing the slope](golfprompt-quiet-links-putting-grid.png)

*The putting view with the slope grid switched on, captured 16 November 2026. The cup is 3 feet 3 inches away; the golfer is still absent.*

Monday's other active directories — private agent prompts in Grokbot and generated fleet inventories in `hermes-fleet` — held internal housekeeping only and stayed out of product logs.

## Clean reverts and ugly red cards

Reverts become multi-day mysteries whenever tests stay behind after code vanishes, and silent fallback geometry hides missing game art until late QA. Making build 10 sign cleanly unattended clears SnapDog's release path, while Quiet Links' red status card keeps the exact missing-asset list front and center until the golfer arrives.

## Sources

- [SnapDog product site](https://snapdog.remnantsecurity.com/): Mac screenshot, recording and annotation overview.
- [SnapDog on the Mac App Store](https://apps.apple.com/us/app/snapdog-capture-annotate/id6783121166): live App Store listing showing version 1.2.1.
- [Three.js documentation](https://threejs.org/docs/): rendering framework behind Quiet Links.
- Monday entries cited above: [SnapDog](/snapdog/2026-11-16/) and [Golfprompt](/golfprompt/2026-11-16/).
