---
project: AI Router
title: AI Router Decides Which Assistant Gets Each Coding Job
summary: I built a small referee that decides whether a coding job goes to my two local AI boxes, Claude Code or Codex, and it stays off any box that's busy running a benchmark.
format: longform
category: ai-local-models
stats: Tests passing = 59 | Labelled tasks = 26 (21 clear, 5 ambiguous) | Clear-task agreement = 21/21 | Classifier reply (4 Dec) = 0.88 s vs a 2 s budget
---
I now have three places a coding job can go: my two small local AI computers, which cost nothing to run, or one of two paid cloud assistants, Claude Code and Codex. Until this week I picked by hand. AI Router makes that call for me. It picks the cheapest place that can do the job, sends risky work to the strongest one, refuses jobs it shouldn't touch, and leaves a machine alone while it's busy running a benchmark. Every decision says why it went that way, including the ones where it refuses to pick anything at all. It only decides so far. It hasn't handed a real job to an assistant yet, and the week of measuring that would prove it useful hasn't started.

## Three lanes, and a rule for ties

The router thinks in lanes, ordered by strength. LOCAL is the pair of AMD Strix Halo boxes, strix1 and strix2 (the [two Bosgame M5s](/two-m5s-one-deepseek/2026-11-25/) that once shared a 748B model between them), serving the lab's everyday model. CODEX is Codex CLI and CLAUDE is Claude Code, each working in its own git worktree on its own branch, so neither can trample the other's files.

The name invites confusion with something I already had, so here's the distinction. The lab router I wrote about in [late November](/aibenchmarksuite/2026-11-28/) is a forwarder: it takes a request for a local model and passes it to whichever box serves it, and since [yesterday](/aibenchmarksuite/2026-12-04/) it spreads that work across both boxes. AI Router sits one level up and decides whether the job should go local at all.

The decision comes in two layers. Four hard rules fire first and settle the lane on their own: anything touching auth, payments, migrations, build config or signing goes to the strongest lane; so do architecture and security reviews; and a code review always goes to a lane other than the one that wrote the code. Everything else runs through a points table. One checkable file with a test command scores toward LOCAL, two to five files toward CODEX, a huge prompt or high risk toward CLAUDE.

The part I care about most is the tie rule. If the top two lanes land within 3 points of each other, the stronger one wins, and the decision is stamped ambiguous with a confidence of at most 0.54 so the log shows the doubt. A cheap lane that guesses wrong costs a fix round and a cloud escalation anyway, so on a coin flip I'd rather pay up front.

The whole thing is one Python file with no dependencies outside the standard library. The core function takes a task and returns a decision without writing a file or making a request, which is what makes it testable.

## What the self-test proves, and what it doesn't

The suite carries 26 labelled tasks: 21 with an obvious right lane and 5 deliberately ambiguous. All 21 clear ones land where I labelled them, and the confusion table across all 26 has nothing off the diagonal: 9 LOCAL, 6 CODEX, 11 CLAUDE. The 5 ambiguous ones all go to the stronger lane with confidence of 0.54 or less.

![Terminal output of the AI Router self-test showing 59 tests passing and a three-by-three confusion table with every task on the diagonal](ai-router-self-test-confusion-table-2026-12-05.png)

*The self-test on my MacBook Pro under Python 3.14, captured on 5 December 2026 in the evening: 59 tests pass, and all 26 labelled tasks sit on the diagonal of the confusion table.*

I'd be overselling that 100% if I left it there. The labels were written alongside the policy, by the same session, so the score shows that the code does what the table says. It doesn't show that the table matches how I actually work. Only the decision log from real jobs can show that.

The rest of the suite covers the behaviour I'd least like to discover in production. A task escalates to the other lane after exactly two failed test rounds (a failed build or an agent admitting uncertainty escalates at once), and never a second time without me approving it. The reviewer lane never equals the author lane, checked for all three possible authors. With strix1 full at 4 of 4 slots, work goes to strix2.

I re-ran the 59 tests myself for this post. The coding session also reports them passing on the Mac mini under Python 3.14 and under the system's old Python 3.9.6, but the mini was asleep this evening, so I didn't repeat those runs. The project's README carried a stale test count earlier today, which is exactly the kind of thing that turns a number in a blog post into a guess. It says 59 now, and that is the number in the picture above.

## Three decisions from the command line

![Terminal showing three AI Router decisions: a single-file bug fix routed to LOCAL with no box because both boxes were benchmarking, a review of a Claude branch sent to CODEX, and a payments migration sent to CLAUDE](ai-router-three-lane-decisions-2026-12-05.png)

*Three real decisions from the router's command line on 5 December 2026, run with the decision log off and a scratch state file so my evaluation data stays clean. The first decision has no box: both boxes were running benchmarks, and it says which one on which.*

A one-file bug fix with a test command goes LOCAL, on the model the lab is serving right now, and that model name comes from the lab itself rather than from a list I wrote down. It has no box, though: both boxes were running benchmark batches when I ran this, so the router named the batch on each one instead of picking a box and hoping. A review of a branch Claude Code wrote goes to Codex, because the author can't review its own work. A change to a payments migration goes straight to Claude Code on the risk rule.

That third decision's explanation used to be wrong. It read "task touches high", because the reason string printed the risk level where it should have printed what it actually found. It now reads "task touches payments, migrations, so the strongest lane runs it", which is what I meant, and the picture above shows the fixed wording.

## The guard that keeps it off a benchmarking box

The Strix boxes are a benchmark lab first and my coding machines second. When a benchmark batch owns a box, the lab's health report says so, in two different ways, and the router needs both. Each box carries a mode of either regular or bench, and each box also lists the benchmark containers running on it. Before every decision the router makes one read-only request for that report. A box gets zero free slots, and is never chosen, if its mode says bench or if a benchmark container is present.

![Terminal output of the bench guard check: the live lab with both boxes running batches, a poll that failed, the partial case recorded earlier the same evening, the 4 December case, and the health report identical before and after](ai-router-bench-guard-live-2026-12-05.png)

*The bench guard against the live lab on 5 December 2026 in the evening, in five parts: the live report, a poll that failed, the partial case I recorded earlier the same evening, the 4 December case, and the before-and-after comparison. The last line is the one I wanted: the health report came back identical, so "nothing was touched" is something I can show rather than promise.*

Here is what the five parts say. Live: both boxes were running benchmark containers, so the router chose neither one and named the container on each. Then a poll that failed with nothing remembered from earlier, which the router treats as no box at all, because a report that never arrived is not a report that says the boxes are free. Then the partial case I recorded earlier in the evening, when strix1 carried a container while its mode still said regular and strix2 was free: the router skipped strix1, said which container, and used strix2. Then the 4 December payload, where both boxes were in bench mode and nothing was dispatched at all.

That third case is the one I had not planned for. I had assumed the mode was the signal, that a box is either in a batch or not. The lab can report a benchmark container while the mode is still regular, which is what a batch starting or finishing looks like. Keying off the mode alone would have put work on a box a batch was using.

The failed poll is the other one, and it is the one that should worry me most. My lab router restarted on this Mac in the middle of the session, the health request came back empty, and with a fresh state file there was no earlier report to fall back on. Both boxes looked idle. The router would have picked one, and it would have picked the box that was running a benchmark container. Now the registry remembers two things: whether a report has ever been applied, and whether the last poll failed. An unknown report means no box is chosen, and the decision says why. A remembered report still stands, so a poll that fails after a good one keeps the last known state.

While writing this I also found out why the poll was failing at all. The lab builds its health report by asking both boxes over ssh and caches the answer for fifteen seconds, so a poll that lands on a cold cache can take a second or two. My router's budget for that call was one and a half seconds. It now waits up to five and tries twice, which sounds like nothing until you notice that the failure mode was a guard quietly switching itself off.

## What the live lab changed on day two

Two other assumptions from the 4 December build didn't survive the 5th. The lab's everyday model is pinned on both boxes, and the pin moved: it changed from halogen-qwen3.8-flash-next to qwen4-35b-a3b. The per-box engine ports moved too, from 18102 to 18140 and 18145, and then again. Anything that hard-coded either would have broken quietly.

So the router now reads the live model name from the same health report it already polls, and its decisions name the model the lab is actually serving. The report also started naming the port each box serves and the id it serves it under, so the router stopped guessing those too. The LiteLLM config stopped pointing at individual boxes and points at the lab router on port 18150, the only local address that hasn't moved. One loose end: the config file can't read the report, so its model line still has to be edited by hand when the pin changes.

## A two-second classifier that says when it didn't help

The points table works from keywords, and keywords miss things. So there's an optional hook that asks a small local model to name the task type, with a two-second budget. The hook can only refine the type. It can't clear a risk finding or override a hard rule, and if it fails, the decision falls back to the keyword score.

On 4 December, against the lab endpoint and the model pinned at the time, it answered in 0.88 seconds and turned a task the keywords had typed as "unknown" into a single-file bug, which moved the decision from the generic scoring policy to the single-file-bug rule. I haven't re-measured it against the new pin.

Pointing the hook at a slower model on the Mac mini, through the LiteLLM proxy, showed me where it was weak. With a 30-second budget the whole run took 3.72 seconds and the refinement came through. With the default two seconds it timed out. The first version swallowed that failure, so a decision looked exactly like one where the hook had never been asked. Now the decision carries a note: "classifier hook did not contribute: TimeoutError: timed out", or "HTTP 401 from the classifier endpoint" when the key is wrong. The same testing turned up two parser bugs as well. One model replied with a list of candidate answers in place of a single answer, and a thinking model left the content field empty and put its answer in the reasoning field.

## LiteLLM on the Mac mini, end to end but not to the boxes

LiteLLM 1.112.2 runs on the Mac mini as an isolated uv tool, and it's plumbing, not the decision-maker. A real request through the proxy came back "BOX-OK" with the header x-litellm-model-id: mini-ollama, and two calls carrying the same x-litellm-session-id stayed on the same deployment, which is the [session affinity LiteLLM documents](https://docs.litellm.ai/docs/routing). Be clear about which box answered, though: that was the Mac mini's own Ollama model, not a Strix box, because both boxes were benchmarking on 4 December. A request through the proxy to strix1 or strix2 is still untested.

## Safeguards that fail closed

The router refuses to dispatch into a repository's main worktree, the primary checkout [git distinguishes from linked worktrees](https://git-scm.com/docs/git-worktree), and refuses main or master even inside a linked one. It blocks destructive git commands such as reset --hard, clean -f and push --force. It caps escalations at 10 a day and cloud use at 200,000 tokens per task. When the daily cloud budget is gone, safe work drops to LOCAL and risky work is refused outright, because the cheap lane isn't allowed to touch it. Two agents on the same file are serialized or one is reassigned. The tests cover the git blocklist, the main-worktree refusal, the budget failing closed, the per-task token cap and both conflict outcomes. The benchmark guard fails closed in the same way: an unknown health report means no box, not a hopeful one. I haven't yet watched any of them fire on a real agent.

## A week to earn its place

This is where I have to be blunt with myself. The router decides; it doesn't run anything. No real Claude Code or Codex job has gone through it, and the decision log records a decision with no outcome, no token count and no wall-clock time unless whatever runs the agent writes them back. Wire the command line in alone and next week's metrics are noise. The project isn't even a git repository yet.

The README sets out a one-week trial with exit criteria I wrote before seeing any data, which is the only honest way to set them. Routing gets switched off if any of these hold at the end of the week:

| Metric | Turn routing off if |
| --- | --- |
| Escalation rate | more than 40% of tasks escalated |
| LOCAL pass rate | under 60% of local tasks passed their check |
| Wall-clock | routed tasks ran more than 25% slower than my manual baseline |
| Cloud spend avoided | zero or negative |
| Wrong lane | more than 10% landed where I wouldn't have sent them |
| Refusals | more than 5% of tasks refused |

It stays on with an escalation rate under 25%, a LOCAL pass rate over 80%, and a positive number for spend avoided. Writing the policy took two days. Finding out whether it matches how I actually work takes a week of real jobs and an outcome written back for each one. That plumbing comes next. The one-line fix for "task touches high" is in, and so is the guard's answer to a health report that never arrived.

## Sources

- LiteLLM, [Router load balancing documentation](https://docs.litellm.ai/docs/routing), read on 5 December 2026 for the least-busy strategy, the per-process max_parallel_requests cap, and session affinity via the x-litellm-session-id header. I didn't read the auto-routing pages for this post, so I've left out claims about LiteLLM's complexity router.
- Git, [git-worktree documentation](https://git-scm.com/docs/git-worktree), read on 5 December 2026 for the main-versus-linked worktree distinction the router enforces.
- Earlier entries: [the lab router that refuses jobs during benchmarks](/aibenchmarksuite/2026-11-28/) and [the lab sharing work across both boxes](/aibenchmarksuite/2026-12-04/).
- Everything else comes from the project's code, tests, README and the session's own run logs. The test suite, the bench guard and the three decisions above I re-ran myself on the evening of 5 December. The LiteLLM proxy results and the 0.88-second classifier timing come from the coding session's log of 4 and 5 December, and the Mac mini runs come from its log of 4 December: the mini was asleep when I re-ran the suite, so I did not repeat those.
