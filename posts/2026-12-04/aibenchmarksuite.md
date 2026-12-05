---
project: AI Benchmark Suite
title: My AI Lab Now Shares Work Across Both Boxes
summary: My AI lab's router now sends work to whichever of my two mini PCs is less busy, and the dashboard grew switches, a Serving view and a new theme.
stats: Commits on the dashboard = 20 | Models in the model picker = 22 | Runs in explorer = 117 | Judging queue = 96 entries
---
My AI lab used to treat its two mini PCs as one big machine and one spare. Today it started treating them as two workers. The same coding model now runs on both, and a small router in front decides which one gets each new request, so jobs stop queueing behind each other on one box while the other sits idle. The dashboard I watch it all from, BenchmaXXer, picked up about twenty changes to match.

![The lab dashboard's model page showing the same Halogen model running on both machines, strix1 and strix2](aibenchmarksuite-halogen-running-on-both-boxes.png)

*The AI Models page on 4 December 2026, with the Halogen model marked Running on both machines. Each shows roughly 92 GiB of GPU memory free.*

The rule is short. A new conversation goes to the box with fewer requests in flight, alternating on a tie. A conversation that's already started stays where it began, because that box has its prompt cached, until the box has four requests going. I copied the 114 GB model onto the second machine in the morning and deployed the router to the Mac and both boxes. One bug along the way: the launchd restart failed with an input/output error until the script waited for the old router to let go.

The evening commits were about not breaking things. The everyday "pinned" model can't be unloaded by the loader, and each box's router reloads it only after the box has sat empty in coding mode for five minutes, so the gap between two benchmark passes doesn't get a surprise load. A box lending its GPU to its neighbour is never chosen as a load target.

On the dashboard, the Overview machine cards were rebuilt, there are pin and split switches, a Rankings Serving view reads the latest serving benchmark, and there's a new Industry theme with light and dark variants. The runs explorer listed 117 runs but counted 113 until aborted runs were included. Late on, concurrent pin and split writes were racing each other, which the final commit fixed with a lock and a test of 20 rounds.

There are three write-ups sitting in the repository as drafts, including a two-box job race and a pair of agent-team results. I haven't checked their numbers against the raw runs, so none of them is published here. I also haven't measured the new routing myself beyond the dashboard check above.
