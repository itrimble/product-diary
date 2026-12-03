---
project: QixForge
title: "Lightfence Dev Diary: A New Name and 13 Languages"
summary: In one long day the game became Lightfence, learned twelve more languages, went to Apple for review, gained a tutorial you learn by playing, and its last sectors got fairer.
format: longform
---
The game this diary has been calling QixForge has a name of its own now, Lightfence, and in one long day it went from a working build to something that looks finished and is waiting on Apple's review. It speaks thirteen languages, plays cleanly with the small Apple TV remote, teaches its first stage through play instead of instruction cards, and gives ordinary players fairer odds in the hardest late sectors.

## Midnight: a name of its own

Qix is an arcade game from 1981, and its name is still a trademark. Before this could go on the App Store it needed an identity that wasn't borrowed. Lightfence says straight up what you do: you fence off ground with a line of light. The monster roaming the board became the Snarl, the sparks chasing you along the edge became Tracers, and the progression system became the Light Core. The title also got new lettering, LIGHT over FENCE, with a line of light drawn underneath.

![The Lightfence title screen on Apple TV, with the menu in three centred rows of glowing buttons](lightfence-title-tv.jpg)
*The Lightfence title screen on Apple TV, with Continue and New Campaign buttons and the line Campaign complete, all 10 sectors restored. Screenshot from 14 October 2026.*

<div class="evolution-strip">
  <figure class="evo-card"><img src="/assets/2026-10-07/qix-swift.png" alt="Early QIX Sectors title menu on phone simulator from 7 October 2026"><figcaption><span class="evo-date">7 Oct</span> QIX Sectors prototype</figcaption></figure>
  <figure class="evo-card"><img src="/assets/2026-10-10/qix-swift.png" alt="Highlighted Continue menu in QIX Sectors on 10 October 2026"><figcaption><span class="evo-date">10 Oct</span> Focused menu polish</figcaption></figure>
  <figure class="evo-card"><img src="/assets/2026-10-13/qix-swift.png" alt="QixForge neon button redesign on phone simulator from 13 October 2026"><figcaption><span class="evo-date">13 Oct</span> QixForge neon UI</figcaption></figure>
  <figure class="evo-card"><img src="/assets/2026-10-14/lightfence-title-tv.jpg" alt="Final Lightfence Apple TV title screen on 14 October 2026"><figcaption><span class="evo-date">14 Oct</span> Lightfence Apple TV</figcaption></figure>
</div>

## Morning: thirteen languages

Four helpers worked through the codebase side by side, marking every string on screen so it could be translated: 897 lines of interface copy and 111 lines of story. Before a word went out for translation, a glossary pinned down 80 of the game's own terms across all thirteen languages, so a Japanese boss card and a Japanese tutorial call the monster by the same name. Because the Snarl is treated as a proper name just like Lightfence itself, it stays "Snarl" in German and Spanish and is spelled out phonetically in Japanese, Korean, Chinese, Russian and Arabic.

Translating the script turned up English bugs we'd missed. The final sector's banner read THE SNARL TRIUMPHS at the exact moment you'd beaten it. An achievement called "Five Digits" fired at 5,000 points — four digits — so it's now "Five Grand". And because Arabic reads right to left, every "next" arrow flips the other way.

![The first lesson of the game in Japanese and in Arabic, side by side on an iPhone](lightfence-languages.jpg)
*The first lesson in Japanese and in Arabic, side by side on two iPhone screens, with the prompt to drag to move. Screenshots from 14 October 2026.*

## Midday: off to Apple, and back again

The second build went to Apple for review, and right after upload we caught the game lying. Area calculation was counting empty open ground trapped between two separate claims, so a board that was 62% filled could report 100% and end the stage early. We pulled the build, fixed the geometry check, and added a regression test using the exact shapes that fooled it.

Honesty made the game harder overnight. The automated test bots that play every stage after each build cleared far fewer late levels because they'd been winning on inflated counts. We kept the sector targets where they were and sent the third build to Apple in the afternoon for iPhone, iPad and Apple TV.

![The App Store screenshots for iPhone, iPad and Apple TV](lightfence-app-store.jpg)
*A grid of App Store screenshots for Lightfence: the title menu, gameplay in several sectors, a sector map and the Light Core screen. Shown in this 14 October 2026 post.*

## The remote in the shed

That afternoon the game met a real television in the shed, driven by the standard Apple TV remote. Clicking the edges of the round pad steered cleanly. Swiping on its touch surface didn't: a single thumb flick often turned twice or reversed — six direction changes in a third of a second in one run. So swiping no longer steers at all, and the prompt reads CLICK THE RING TO STEER in all thirteen languages.

Pause had two bugs of its own on the TV. Returning from the Home screen or screensaver restarted the music underneath the pause overlay, and the remote's buttons couldn't reach Resume, trapping you there. Both are fixed, and two UI tests now drive the pause menu with a simulated remote, including a round trip out of the app and back.

![The pause screen on the shed television, with resume, restart and quit](lightfence-tv-pause.jpg)
*The pause screen photographed on the shed television, with Resume, Restart and Quit and Sector 1, stage 8 in the header. Photographed on 14 October 2026.*

## Evening: worlds and a title screen

Each of the ten sectors carries its own backdrop painting: a drowned reef, crystal caverns, a magma core, ice spires, a neon city, a void, a rift in time, a nebula, an eclipse and the grid itself. Those paintings are tall while televisions are wide, so the TV crop only showed a narrow horizontal slice that often missed the focal point — the void's glowing ring and the nebula's eye were both off screen. The TV camera now frames what each painting is actually about.

Opening stages also used to sit under a heavy dark veil, hiding most of the world until you'd won a few rounds. Now the scene starts visible and brightens as you progress. Meanwhile the title screen was rebuilt to match the mockup, with lightning running up the L and down the T of the logo.

![The ten sector paintings, from the reef to the grid](lightfence-paintings.jpg)
*The ten sector paintings in one strip, from the reef on the left to the grid and core worlds on the right. From 14 October 2026.*

## Night: a game that teaches itself

The old tutorial forced players through static cards. The new one watches what you actually do. A prompt appears when you need it and clears once you've performed the action — even if you pulled it off before the card showed — so experienced arcade players aren't lectured. Stage one walks you through moving, cutting into open ground, returning to the perimeter to claim it, and hitting the percentage goal, complete with a small "+12%" chip flying into the meter after your first claim.

Threats enter one at a time. The Snarl waits still until your first claim, then the game introduces it directly: it cuts your line, not you. Tracers hold back until you've claimed ground with the Snarl loose. Prompt wording follows whichever input you're holding: "drag" on a phone, "click the ring edges" on the TV remote, or "D-pad or stick" on a controller.

![The first lesson on Apple TV: click the ring edges to move](lightfence-lesson-move.jpg)
*The first lesson on Apple TV, with the prompt Click ring edges to move over the Aqua Reef grid. Screenshot from 14 October 2026.*

![The Snarl is named and released after the first claim: it cuts lines, not you](lightfence-lesson-snarl.jpg)
*The second lesson: the Snarl is named and a caption reads The Snarl cuts lines, not you. Screenshot from 14 October 2026.*

When you lose a life early on, the toast now pairs cause with cure: "the Snarl cut your line" sits over "short cuts are safer". Hints stop appearing once you've shown you know the move, TV captions are sized for sofa distance, hints can be toggled off, and the tutorial stays replayable in settings.

![The claim target lesson on an iPhone, after the first claim](lightfence-lesson-target-phone.jpg)
*The claim target lesson on an iPhone, with the prompt Fill 66% to win and a First Claim banner after the first area is claimed. Screenshot from 14 October 2026.*

Writing the flow uncovered a test that had been silently failing since yesterday's tutorial build. It checks that steering back into your own line lights a fuse instead of killing you outright, but the tutorial had frozen the fuse on that exact stage. The test now holds the enemies while letting the fuse burn.

## Making the end fairer

Once the area math stopped lying, the last four sectors became brutal for anyone short of an expert. Our simulated average player — reacting a fraction late and planning less — cleared only 40 of those 120 stages. Tonight's retune lowers the final sector targets from 78% to 74%, caps the Snarl's top speed, and dials back late-game enemy pace slightly. That same simulated player now clears 59 stages, while the expert player's clear rate shifted no more than three-try variance.

![Stages an average player clears per sector, before and after the retune](lightfence-late-game.png)
*A bar chart of stages a simulated average player clears in each of the ten sectors, before and after the late-game retune. The last four sectors changed most. Chart made on 14 October 2026.*

A respawn fix shipped alongside it. When you reappeared on the perimeter after losing a life, a fast Tracer could reach your spot right as spawn protection expired, killing a player who hadn't touched the controls yet. Now respawn picks an edge point no Tracer can reach before the shield settles. When sectors 1 to 40 dipped by two or three clears in the broader run, we replayed those forty stages with identical RNG seeds, with and without the fix: 98 clears vs 99 for the expert, 105 vs 106 for the average player. The respawn fix isn't the tax; the noise came from earlier tweaks and three-try variance.

## Moving house halfway through

Midway through the night the laptop ran low on disk space, dragging a balance simulation that usually takes minutes out to ninety minutes. The rest of the shift moved over to the Mac mini, which shares the workspace. Every build, test suite and balance pass from that point ran there before changes landed.

## Last thing: the world comes back where you claim it

The opening story promises that wherever you draw a line, light returns to the world. Until tonight that meant only a dim brighten pass and ambient sprites around the border, while captured territory stayed a flat tinted panel. Now claimed ground reveals the painting underneath, lit in full colour with its own ambient life moving through it: fish and bubbles in the reef, fireflies in the caverns, neon-lit rain traffic in the city, stars in the void. Those creatures roam the whole board, visible only inside territory you've won back, while open ground under the Snarl stays dark beneath the grid.

![On the TV, the claimed staircase shows the magma world as it was painted, while open ground stays under the grid](lightfence-won-back.jpg)
*Lightfence on television in Sector 3, Magma Core, with a claimed staircase of territory over the lava world. Screenshot from 14 October 2026.*

Two small polish fixes rode along with it. Ambient creatures near a lost life now scatter briefly and drift back instead of jerking the whole canvas at once. And on Apple TV, border life meant for the margins had been swimming straight across the open playfield because the TV board sits rotated and the stencil mask had been reading its corners out of order.

## Next

Build three is still in Apple's review queue, remote steering needs another evening on the shed television, and the worlds still have room to grow — creatures that react when the Snarl passes nearby, and ground that remembers what you won on the stage before.
