---
project: AI Benchmark Suite
title: Inkling 2 Mini Reaches 164 Tokens a Second Across Eight Jobs
summary: A local coding model now writes code for eight conversations at once at a combined 164 tokens a second, though one alone tops out near 85.
---
I wanted a local coding model to write code at 100 tokens a second, quick enough that waiting stops mattering. One conversation cannot get there on this hardware, and now I can say why. What I got is a box that serves eight conversations at once at a combined 164 tokens a second, up from 92 with the settings it shipped with. The model scored the same on my checks as before, 19 of 20 on tool calling and 10 of 10 on coding.

The model is Inkling 2 Mini, on my two Bosgame boxes under libstrix. Memory reads at 242 GB/s, and the model runs its middle twelve layers three times over, so every token makes 48 layer visits. That puts one conversation's ceiling near 107 tokens a second on paper and about 90 in practice. I measured 84.5 tuned, against 71.2 for the upstream recipe.

The gains came from the draft network that guesses upcoming tokens. It was scoring all 201,024 possible tokens each time. I counted 17.7 million tokens of my own code and notes, and the most common 32,768 covered 99.74 percent of a held-out set, so the draft now picks only from those. The big model still checks every token, so its output is unchanged. At 16 conversations the total reached 246.8 tokens a second. Reading a 32,000-token prompt took 13.2 seconds cold.

Then I caught my own mistake. The switch I used to turn thinking off does nothing on Inkling, so my morning numbers were mostly the model planning in prose. Comparisons held because every run had the same handicap, but I redid the absolute numbers on real code output. The pinball game it wrote ran at 74.8 tokens a second for 10,376 tokens.

Not verified: any real coding job through the lab router, and human play of the pinball game, which has a bug that traps the ball. The raw data is on both boxes.
