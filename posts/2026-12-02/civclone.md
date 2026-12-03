---
project: Epochs of Power
title: Epochs of Power Gets Two Playable Prototypes
summary: My strategy-game research now has two small browser prototypes built by local AI models, and one of them plays a 30-turn game without breaking.
---
Epochs of Power was a pile of research notes about an old strategy game. It now has something you can click. Two small prototypes landed in the project today, and one of them has computer rivals that take a full 30-turn game in a browser without falling over. It's rough, but it's the first time the touch-first idea has a hex map and a set of rules I can actually run—not just notes about them.

The prototype in the localai folder is plain JavaScript, split into about nine small files for the map, the rules, the computer players, the drawing code and the interface. It draws a hex map with terrain, forests, resources like wheat, horses, iron and gems, and improvements such as farms and mines. Its 12 tests pass here, including a 30-turn run with computer players that stays consistent. I ran them myself tonight, though I haven't played it by hand.

The second folder is a small site that shows off builds from two models, Halogen and GLM, with their screenshots and map data. The Halogen screenshot below looks like the Conquistador game from [my model benchmarks](/aibenchmarksuite/2026-12-01/), so don't read it as a finished Epochs of Power design. I haven't traced how it ended up here.

![A hex map at turn 10, 3280 BC, with a city called Vardholm, a research bar for Agriculture and an End Turn button](epochs-of-power-halogen-built-world-view.png)

*The Halogen-built game's world view at turn 10, from the screenshots committed to the project on 2 December 2026.*

<figure class="compare" data-before-label="24 Oct mesh review" data-after-label="2 Dec world view">
  <img src="/assets/2026-10-24/epochs-of-power-mesh-review.png" alt="Contact sheet of 27 low-poly Epochs of Power cities, units, and terrain meshes from 24 October 2026">
  <img src="/assets/2026-12-02/epochs-of-power-halogen-built-world-view.png" alt="Playable hex world map at turn 10 built during December 2 model tests on 2 December 2026">
  <figcaption>Thirty-nine days between static mesh experiments (24 October 2026) and the Halogen-built turn-10 hex world view committed 2 December 2026.</figcaption>
</figure>

A third commit added about 76 files of image-model experiments, including baseline runs with black-image outputs, a quarantine note, and a first pilot of the Meshy 3D-model service. I haven't opened those, so I can't tell you what they showed. The vendored 3D library alone is 53,000 lines, which is why the commit looks bigger than the work.
