---
project: QixForge
title: QixForge Now Explains Why You Lost a Life
summary: QixForge now explains why you lost a life, plays properly sideways, and starts on a dark screen.
---
Losing a life in QixForge used to leave players guessing what actually clipped them. Now the game calls out the exact cause on screen: a monster cutting your trail, self-crossing, timed bolt or edge decay. Across fourteen play-testing commits, sideways layouts also stopped running off phones and tablets, and startup now opens dark ahead of the neon menu instead of flashing bright white.

Cause pills log at death (`Qix cut`, `mini cut`, `Sparx`, `self-cross`, `decay`, `bolt`) using the same pill chrome as upgrades, shield saves and boss phase alerts so every event reads consistently.

Fitting sideways play took the heaviest layout work. Options, High Scores and Achievements now anchor titles on the left beside full-width content, Sector Complete splits across two columns, opening unlaid screens no longer crashes, and iPad column math scales off matching rotated phone sizes so side rails don't crush thin. A few smaller bugs fell too: zero scores won't register `"PLAYER 0"` anymore, stuck stages end cleanly, and timed shields don't freeze a permanent `"1"` in the tray — all backed by UI tests walking all seven sideways screens plus debug pickup tracks.
