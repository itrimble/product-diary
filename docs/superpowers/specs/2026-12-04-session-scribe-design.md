# Session scribe — background drafting and gated publishing

Date: 2026-12-04. Status: approved by Ian, implemented.

## Problem

Work done in a coding session was only reaching the blog and X when someone remembered to write it up. The 2 December test post went live, passed every technical check, and said nothing to a stranger. Drafts then sat in the queue for weeks because nothing published them.

## Design

A **session scribe** runs in the background for the duration of a coding session and turns milestones into verified public writing.

1. **Trigger.** At session start, in a harness with native background agents, spawn one scribe. Elsewhere, call `bin/spawn-diary-draft.sh --project "$PWD" --brief "..."` per milestone.
2. **Loop.** The scribe watches for milestones, captures real screenshots into the moment ledger as they happen (`bin/capture-moment.mjs`), drafts `content/blog/<date>-<slug>/` and an X draft, and runs `blog-check.sh` until it passes.
3. **Gates.** Nothing publishes unless all seven gates in `bin/x-publish.mjs` pass: shape and Stranger Test, content and privacy, media and catalog, live blog URL, duplicate ledger, pacing, and the new payoff gate.
4. **Publishing.** The scribe queues the draft (`x-queue.mjs add`) and may run `X_PUBLISH_AUTO=1 x-queue.mjs run --auto`. A draft that fails any gate stays pending.
5. **Kill switch.** `DIARY_SCRIBE_PUBLISH=0` disables background publishing without touching queued drafts.

## The payoff gate (Gate 7)

Every draft needs a `takeaway`: one sentence, 12–200 characters, no URL, stating a rule the reader can apply. The sentence must also appear inside the thread (case-insensitive, punctuation collapsed). This is enforced in code because a post can satisfy every other gate and still be worthless.

## Why auto-publish is acceptable

The failure mode of the old pipeline was a valid-but-empty post. Gate 7 plus the existing six gates make that the one thing that cannot ship. The kill switch exists for the cases the gates cannot judge, such as a story that is simply not interesting yet.

## Scope

- In: drafting, capture, queueing, gated publishing, rules text in every installed harness, and the Mac mini.
- Out: publishing the existing backlog. Queued drafts stay pending until Ian fires them.
- Out: blog deployment. Repo policy and tooling changes do not touch `posts/`.
