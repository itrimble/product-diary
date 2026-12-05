---
project: DeepSeek Harness
title: DeepSeek Harness Now Finds Its Models Without Help
summary: DeepSeek Harness now builds its list of available models by asking the lab's live catalogs, and keeps going when a catalog is half-written or interrupted.
---
DeepSeek Harness, my remote coding workspace, now builds its own list of models. Until today I kept that list up to date by hand, so a model I loaded on one of the lab machines could be missing from the picker or still listed after I'd removed it. The workspace now asks the lab's live catalogs what's available and reconciles its list to match.

Three commits did the work. The first added the discovery code: a small catalog reader, a source for the local oMLX server, discovery settings per machine, a launchd job to keep it running, and tests, including one against an empty live catalog. The second hardened it. A catalog fetch that gets interrupted, or returns something malformed, used to be able to stop discovery. It now keeps running and leaves the last good list alone, and the new tests cover both cases.

The third was an evening fix. The Mac mini's router now reports status, hosts and boxes in a newer shape, and the older "guarded lab" reader rejected that snapshot, so the mini's watcher now reads the lab through the observer instead. A flint alias also maps Halogen's served engine name onto the halogen-flint preset, so that model shows up under the name I actually use.

The commits carry their own tests, but I didn't re-run them tonight, and I haven't watched the picker follow a model through a full load and unload cycle over a day. The first real check is tomorrow, when the benchmark queue starts swapping models on the boxes.
