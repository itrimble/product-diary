---
project: AdGenerator
title: AdGenerator Renders a First SnapDog Promo Video
summary: A first finished promo video for SnapDog was assembled and rendered, in both widescreen and phone-shaped versions.
---
SnapDog now has its first promotional spot, generated straight from code instead of sitting inside a timeline editor. The 25-second cut renders in both widescreen for product pages and upright portrait for phones, moving from hook to [SnapDog's core pitch](/snapdog/2026-10-01/) across four short demo clips before pointing viewers straight to the Mac App Store. Generating ready-to-post ads from app captures is AdGenerator's whole premise, making this the first proof it works.

Captions cycle cleanly (`"Capture any region"` for 5s, then 3s each for `"Point at the bug"`, `"Blur the sensitive stuff"`, `"Save & share"`, closed by `"Capture. Annotate. Done."`), cut from German product-demo footage.

Both video shapes build from a single 282-line React scene in Remotion at 30 fps — exporting 1920-by-1080 (~3.0 MB) and 1080-by-1920 (~2.5 MB) after checking four cheap layout stills so it doesn't waste full render time. Device-frame wrappers and GIF exports shipped alongside, while a 19.8 GB macOS restore image landed in the tree (likely future VM capture prep, though I didn't confirm that guess).
