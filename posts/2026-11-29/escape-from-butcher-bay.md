---
project: Escape from Butcher Bay
title: Butcher Bay Withdraws Its Ray Tracing Cost Claim
summary: I pulled my claim that ray-traced shadows cost half a millisecond a frame, because the benchmark behind it added numbers that should not be added.
---
I took back a number in the README of my Mac conversion of Escape from Butcher Bay. I had said the optional ray-traced shadows cost half a millisecond a frame. That figure came from a measurement I summed wrongly, so I have removed it, along with the totals and headroom figures around it. I do not yet know what the shadows cost.

The mistake was in the benchmark. It added up the average run time of each batch of graphics work the game sent to the chip, and then treated the sum as one frame. A batch is not guaranteed to happen once per frame, so the sum is not a frame time. The 4.37 and 4.89 millisecond totals that gave the 0.52 difference are gone from the README and the draft post. The raw results stay in the repository, labelled as historical. I also withdrew an estimated cost for the older console graphics path, which divided an interval by an assumed frame count.

The same pass softened other text. The README no longer says the frame cache hits 100 percent in steady state, and no longer says lamps cast correct shadows. They are candidate lights until I look at the results. My [28 November entry](/escape-from-butcher-bay/2026-11-28/) made no cost claim and stands.

Alongside the correction, the renderer gained six new header files and five new test programs, covering depth copying, frame seeding and visibility. One records which draw last wrote depth, and treats pointer equality as a necessary check, not proof that the scene matches. The level sweep script had about 800 lines changed. None of it is committed, and I did not build or run any of it for this entry.
