---
project: SnapDog
title: SnapDog Tutorial Recording Exposes a Menu Leak, Stale Editor
summary: Recording a SnapDog tutorial caught region captures that included the app's own menu, and an editor that kept showing the previous image.
---
Filming a SnapDog tutorial Sunday caught the Mac app photographing its own open menu twice — once via menu bar, once via keyboard shortcut. I dumped both takes and didn't claim a fix yet; tutorials reliably uncover menu-timing flaws unit tests miss following [Thursday's slide notes](/snapdog/2026-10-29/).

Instead of guessing blindly, I wrote explicit acceptance checks around two clear suspects: starting capture before animations dismiss, plus an empty window exclusion list (keeping care never to hide legitimate SnapDog editor windows inside tutorials).

Runtime logs on build `1.2.0-8` caught two extra bugs too: the picker grabbing an unnamed automation driver overlay (filtered out in new uncommitted source tests keeping TextEdit untitled docs safe) and editors clinging to older `1793`-by-`1041` views past `2080`-by-`1240` captures until restarted cleanly at `900` by `526`. Neither builds nor automated suites executed tonight, so these fixes aren't verified on screen yet.
