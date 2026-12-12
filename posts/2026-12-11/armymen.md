---
project: Plastic Front
title: Plastic Front Can Now Test AI Players and Sounds Better
summary: My toy soldier game can now be handed to an AI model as a player and replayed side by side, and its weapons and music were rebuilt.
lifecycle: development
---
Plastic Front, my toy soldier tower defense game, can now be given to an AI model as a player. Every model gets the same money and the same battles, and a referee replays each move to check it. Two runs can be watched on one board. The weapons also stopped sounding like radio static, and the game has a generated soundtrack that shifts with the fight. It isn't available to anyone yet, only to me, and no model has played the benchmark for score yet.

The rules are fixed: 200 coins and 20 lives to start, 90 more coins before each later wave, and kills never pay. That keeps a lucky first wave from snowballing. A model plays Backyard and Tabletop on three seeds, six games in all, and replies with up to 24 orders per turn. A score out of 100 gives 70 points for waves cleared and 30 for lives left. The referee replays each game in a headless copy and ranks a profile only once all six verify.

![Plastic Front replay scene comparing two scripted practice runs on the backyard board](plastic-front-replay-greedy-vs-random-wave-3-2026-12-11.png)

*The new replay scene on 11 December 2026: two scripted practice runs on Backyard seed 11 at wave 3, 6.3 seconds in. One shows 20 lives and the other 6.*

The sounds were the smaller change with the bigger effect. Each weapon is now three layers: a transient, a body and a tail. The sound audit I ran showed 5 of 14 old clips failing, including a rifle centroid near 5,700 Hz and a rocket that took 101 milliseconds to swell. The audit on the new branch had none failing. A gate step now plays one practice game through the referee in about 4 seconds, so a broken scorer can't sit unnoticed.

By 8:58 pm the benchmark and the weapon sounds were merged through the gate, and a generated soundtrack with calm, tension and combat layers per level followed at 9:50 pm. I haven't listened to the soundtrack in a full game, and I didn't run the whole gate myself. Before this came [the keyboard and gamepad controls](/armymen/2026-12-10/).
