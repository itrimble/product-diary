---
project: Daily Story
title: Golfprompt's Quiet Links Gets a Golfer and Phone Controls
summary: My browser golf game Quiet Links got a real golfer, a swing that hits the ball and touch controls on Tuesday, while my assistant fleet's notes stayed quiet.
format: longform
stats: Golfprompt commits = 17 | Art pack size = 70 MB to 9.6 MB | Phone frame rate under 4x throttle = 76 fps
---
Quiet Links, the one-hole browser golf game inside my Golfprompt workspace, finally gained a real golfer on Tuesday. Instead of [Monday's red warning card](/snapdog-apple-review-golfprompt-missing-art/2026-11-16/), a character now stands over the tee, swings cleanly through impact, and drives the ball with thumb controls built for phones. Elsewhere my assistant fleet stayed mostly quiet, except that the coding tools missing from its shared host were restored.

## Golfprompt: the art arrives and the page hangs

The 16-file asset pack dropped around 09:30 — golfer model, eight swing animations, four clubs, grass and bunker maps, and sky dome — totaling 70 MB raw, which froze page load ([Golfprompt entry](/golfprompt/2026-11-17/)). Compressing textures dropped the bundle to 9.6 MB cleanly, only to trigger a nastier snag: repacking binary offsets broke mesh bindings so the golfer vanished altogether while his floating driver still hovered over the grass. Fixing the pack script and adding byte-offset sanity tests guarantees an empty golfer trips CI immediately.

![The golf game on a desktop browser, with the golfer standing at the tee behind the ball and a row of trees down the fairway](golfprompt-quiet-links-golfer-at-address-desktop.png)

*Quiet Links in a desktop browser, captured at about 11:05 on 17 November from the project's screenshot folder (file timestamp). The golfer is in place and the status panel reads "PBR pack OK". Notice the driver estimate in the top right says about 236 yards, which is the figure before I tuned the club.*

## The swing that missed the ball

First playable swings looked comic: the driver swung clean past the ball and yanked the golfer 1.8 metres downward into the sod. Five separate bugs overlapped, starting with reading the wrong end of the club head and mismatched shaft units. Fixing bone attachment put ball impact cleanly on the club face and pushed driver carry out to 249 yards — though note Tuesday's 11:05 capture above still prints 236 yards from right before final tuning.

| Check | Before | After |
|---|---|---|
| Golfer on screen | Invisible after the texture shrink | Visible, tests guard it |
| Impact | Golfer pulled 1.8 m into the turf | Ball launches from where it sits |
| Driver carry | Estimate on screen about 236 yd | Tuned to 249 yd from the tee |

![A wide view down the fairway just after a drive, with the golfer small in the middle of the frame and the shot line running to the horizon](golfprompt-quiet-links-driver-shot-after-impact.png)

*A driver shot just after impact, captured at about 11:03 on 17 November (file timestamp). The stroke counter reads 1 and the distance to the cup has dropped to 308.9 yards, so the ball left the tee.*

One last rig fix cured a scarecrow finish: binding mesh skin in a pose absent from the idle clip froze arms outstretched after any single swing. Resetting cleanly to the address stance after one-shot animations cleared it up.

## Golfprompt on a phone: 1 frame a second to 76

Desktop looked slick while mobile phones choked at roughly 1 fps thanks to 320,000 terrain triangles and 655,628 total frame triangles. Handing phones a coarser mesh and an adaptive frame-time governor cut scene geometry to 157,460 triangles, hitting 76 fps even under 4x CPU throttling while preserving full touch swings. Dual aim and swing pads, live megabyte progress on load, and a reboot-safe preview server rounded out Tuesday's 17 commits ([Monday's scaffold log](/golfprompt/2026-11-16/)). Commit logs put the evening pass at 62 unit tests and 20 browser tests, though I didn't rerun them after writing and haven't played a full hole on physical iPhone hardware yet — only throttled browser emulation.

![The game on a phone-sized screen, with the golfer after a swing and aim and swing pads at the bottom corners](golfprompt-quiet-links-phone-touch-controls.png)

*Quiet Links in a phone-sized window on 17 November, with stat panels, club buttons, an aim pad bottom left and a swing pad bottom right. The golfer's trousers still look speckled up close, so the art is not finished.*

## Grok Bot: a quiet day with good news about the server

Over in [Grok Bot](/grokbot/2026-11-17/), Tuesday's 05:50 refresh still counted 30 live profiles with zero edits — though Claude Code 2.1.301 and Codex 0.163.0 returned to `PATH` after Sunday's server rebuild alongside Hermes v0.22.2 (who restored them isn't logged in the changelog). Host telemetry still shows Neo missing roughly three days and `omarchy` seven; reading only the changelog header left 83 untracked file diffs unexamined without opening individual bot profiles.

## Why a fast desktop hides a slow phone

Shrink binary assets only beside automated mesh tests — my texture pass hid an invisible character under a clean build — and profile under heavy CPU throttling early so 1 fps mobile frame times don't hide behind a desktop workstation. Next step is simple: load Quiet Links on a real iPhone and verify that the 249-yard driver carry holds end to end.

## Sources

- [three.js documentation](https://threejs.org/docs/): 3D scene and skeletal skinning runtime used by Quiet Links.
- [Playwright](https://playwright.dev/): browser automation and throttled mobile verification harness.
- Project entries cited above: [Golfprompt (17 Nov)](/golfprompt/2026-11-17/), [Golfprompt (16 Nov)](/golfprompt/2026-11-16/) and [Grok Bot](/grokbot/2026-11-17/).
