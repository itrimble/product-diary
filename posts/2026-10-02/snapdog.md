---
project: SnapDog
title: SnapDog's Recording Focus Fix Is Still Unfinished
summary: The recording focus fix is still unfinished, and the product site gained new pictures of the order page.
---
Anyone using SnapDog saw zero shipping changes on October 2. The recording focus patch I wrote back on [30 September](/snapdog/2026-09-30/), which followed [Wednesday's bug fixes](/snapdog/2026-10-01/) cleanly on paper, still sits unfinished on the Mac mini. Only the marketing site moved slightly, picking up new order-page visuals.

Checking local timestamps tells a calmer story than raw dirty-tree alerts suggested. All three files behind the focus change (the target resolver helper, capture manager hookup, and three routing unit tests) haven't moved since 22:35 the night before. I haven't run those tests yet, and none of the diff is committed.

Those new product site files pair a clean capture of the order page with an annotated sibling saved around 11:30 the previous morning, sitting beside older editor and history shots. It's tempting to skip logging idle days, yet leaving an honest marker makes sure tomorrow's log doesn't pretend untested code landed.
