---
project: baton-agent_coding_harness
title: Baton Gains Milestones, Two-Coder Mode, and Honest Stats
summary: Fourteen commits across seven branches gave Baton multi-milestone runs, two-coder modes, a 200,000-character review cap, and a lab-router API fix.
category: ai-local-models
lifecycle: development
---

Baton can now carry a whole project through numbered milestones on its own, put two coding models on the same job at once, and save approved changes without letting unreviewed edits sneak in. Baton is an internal development harness and is not yet available as a public release, and all fourteen commits from December 24 and early December 25 still sit on stacked feature branches waiting to merge into main.

The first wave on December 24 fixed blind spots discovered during real runs. On `honest-stats`, the reviewer diff limit jumped from 18,000 to 200,000 characters so later files stopped disappearing from reviews, and fake CLI speed spikes like 28,563 tokens per second were replaced with `--` when a CLI dumps its whole reply at once. On `less-friction`, an approved run ends in a one-line status and suggests a follow-up prompt while stripping any leading `/` so a suggestion can't trigger `/test`. Terminal key collisions were also fixed: machine switching moved from `Ctrl+M` (which terminals send as Enter) to `Ctrl+L`, and Import moved off `Ctrl+I` (Tab).

On `save-and-links`, Baton learned to auto-commit approved coder files while fingerprinting them before review so mid-review edits aren't committed as approved, and withholding potential secret files even across git renames. `readable-panes` turned review fixes into numbered lists with coloured script source and explicit header labels.

The afternoon closed with two major workflow jumps: `milestones` breaks a project goal into sequential milestones that build, review, commit, pause on repeated rejection, wait out model outages, and resume via `/continue`; `two-coders` adds `/compare` and `/share` across isolated project copies, hardening landing against symlink clashes and unreadable private ignore rules. Finally, at 04:06 CT on December 25, a fix for issue 35 stopped Baton from saving the lab router's health status page as the API endpoint when no `lab` provider was configured. On `main`, `bun test` across `handoff.test.ts` and `machines.test.ts` passes 18 tests with 73 assertions in 458 ms; the `two-coders` worktree sits on an external volume that returned `Interrupted system call` over SSH, so its branch tests weren't re-run from the box.
