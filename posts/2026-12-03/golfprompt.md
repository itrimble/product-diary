---
project: Golfprompt
title: Comfy Golf's Pond Reflection Sheds a Million Triangles
summary: The reflected pond on Quiet Links hole two now draws less than half the geometry, and a hard putt that clips the cup rim kicks out instead of rolling on.
stats: Triangles with reflections = 2,114,966 to 899,998 | Draw calls = 149 to 79 | Putts re-run = 2,025 | Scenarios audited = 3,645
---
The reflection in the pond on the second hole at Quiet Links used to cost the game far more than it needed to, and now it doesn't. The water was redrawing nearly the whole course, including the crowd and small props you can barely pick out in a mirror image. I trimmed what the water sees, and the game now draws less than half as much for the same view. Reflections are still a setting you turn on yourself. I also changed what happens when a fast putt catches the edge of the cup.

![Quiet Links hole two with the original reflected pond](golfprompt-quiet-links-pond-reflection-before.png)

*Quiet Links hole two on 3 December 2026, reflections on, before the change; look just below the far shore.*

![Quiet Links hole two with the lighter reflected pond](golfprompt-quiet-links-pond-reflection-after.png)

*The same view on 3 December 2026 after the change. The water below the far bank is darker and the reflected tree line breaks up less.*

Softening the ripples alone barely moved things: the far-bank contrast went from 0.741 to 0.738, and the frame still held 2,114,966 triangles. The real saving came from giving the two small cameras that draw the water their own scenery: sky, trees, distant terrain and a coarser copy of the ground. From the same spot the frame dropped to 899,998 triangles and draw calls went from 149 to 79. In Chromium on my MacBook the 95th-percentile frame time was 16.7 milliseconds before and after, so this was headroom, not a visible speedup. A low viewing angle now also fades the ripple detail so the far-bank silhouette stops shimmering.

On the green, a ball slow enough could previously drop from anywhere within 10.8 centimetres of the cup, while a fast one could touch the lip and carry on unchanged. Now gentle putts keep the full assist up to 1.4 metres per second, and the accepted line narrows to 3.27 centimetres at 3.5. A grazing fast ball loses some speed and goes toward the side it clipped. At 1.2 metres per second a putt 6.2 centimetres off centre dropped; at 3.3 it clipped once and left on its entry side. This is a tuned rule, not a model of a real cup.

I re-ran the 2,025-putt sweep: the same 1,125 went in and every endpoint matched. The wider audit covered 3,645 scenarios with no safety caps hit and no invalid numbers. I haven't checked physical Steam Deck pacing, iPhone heat, or how the rim kick feels with a controller. The other draft from the day, about two new courses, I left unpublished until I've checked it.
