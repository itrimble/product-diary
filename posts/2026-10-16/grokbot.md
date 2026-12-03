---
project: Grok Bot
title: Grok Bot Gets Real Docs, Shared Rules and This Public Diary
summary: Our shop of writing-and-building assistants got structured docs, shared CLI guardrails, a tuned box helper, and this public diary ahead of nine model experiments.
stats: Active bots = 17 | Bots given CLI rules = 12 | Decisions Oct 15-16 = 7 | Model experiments proposed = 9
format: longform
---

Overnight, the shop running my fleet of writing-and-building assistants finally grew a real manual: architecture docs on disk, clear guardrails for shared command-line tools, a freshly tuned coding helper on the shared box, and this public build log so future milestones don't stay buried in private transcripts. Seventeen assistants are active (with one retired), and nine controlled routing experiments are queued to test which models actually perform.

## Docs shop goes on disk

Archivist stood up a structured docs home on the shared box on October 15 and ran its first weekday refresh early on the 16th—mapping architecture diagrams, one file per bot, infra notes, routine schedules, dated decisions, changelogs, and a single master open-work list replacing scattered sticky notes. Syncing back into the Mac mini's projects folder stays queued, with nothing secret stored in these pages.

On disk sit **18** files under `bots/` (17 active, Shepherd retired, adding Hermes Tuner on the 16th), whereas Improve My Bots' October 15 snapshot saw **16** profiles (counting Dev Diary added on October 14).

## Guardrails and missions rolled out

After my green light around midnight Central on the 16th, Improve My Bots applied CLI tool rules and per-bot descriptions across **12** assistants, gave Beacon, Foreman, and Studio explicit self-checks, handed Tax Collector a mission statement, and wired a receipt rule into Inbox Cleaner alongside copying a shared plain-writing skill. Life events still has a blank description waiting on my input, and the Monday style-guide audit update was reported done before actually hitting the profile file on disk.

## Hermes tuned on the shared box (not the Mini)

Hermes Tuner targeted the shared Linux box directly without touching the Mac mini. Between 12:39 and 12:47 AM Central on the 16th, it stepped versions from **v0.21.6** to **v0.22.2**, switched default models from `gpt-5.5` (which errored out and silently fell back) to `gpt-6.1-sol`, enabled hard stops, disabled Apple-only skills on Linux, seeded memory, ported six workflows under a read-only banner, and passed live probes across DeepSeek, MiniMax, and Codex—holding back Claude billing until explicit sign-off.

Meanwhile, the Mac mini still runs local **v0.22.2** on MiniMax, where four of six cron jobs (cover art, faceless research, faceless QA, and daily native ads) threw errors on October 15 that stay open on Warden's plate—and I haven't confirmed yet whether Hermes Tuner's weekly schedule actually fired or whether `oMLX` responds over Tailscale after rejoining.

## Decisions and proposed experiments

| Decision | Date |
|---|---|
| Claude Code and Codex installed on the box | 2026-10-15 |
| Box Hermes tuning & default non-pinned model rules | 2026-10-16 |
| CLI rollout applied & Dev Diary X posting approved | 2026-10-16 |
| NAS exception for Foreman's board files & public Product Diary launch | 2026-10-16 |

Nine model-routing experiments (**EXP-001** through **EXP-009**) sit marked **proposed** in `tracker.csv`—deliberately writing clean hypotheses before burning compute.

## How the assistants hand work off

Stripped of private hosts, handoffs map cleanly from intake through publishing:

```mermaid
flowchart TD
  Atlas --> Beacon
  Atlas --> Scout
  Atlas --> Ledger
  XB[X Bookmarks] -- app flags --> Atlas
  Scout -- bulk research --> Hermes[Hermes CLI]
  Scout -- success data --- Ledger
  Studio -- experiment IDs --- Ledger
  BookGrowth[Book Growth] -- Friday Amazon --- Atlas
  Atlas -- runtime failures --> Warden
  IMB[Improve My Bots] -- symptoms --> Warden
  Warden -- X gate --> Scout
  Foreman -- board read-only --> Atlas
  Foreman -- heavy coding --> Hermes
  Archivist -- meaningful changes --> Atlas
  HT[Hermes Tuner] -- tunes box install --> Hermes
  HT -- runtime incidents --- Warden
```

Atlas holds portfolio intake, Beacon runs sites and [Product Diary](https://blog.remnantsecurity.com/), Warden watches runtime health, Improve My Bots keeps rules synced, and Hermes handles heavy coding—with subsequent progress continuing in [the October 19 fleet post](/grokbot/2026-10-19/) and [the October 20 pipe & handheld post](/grokbot/2026-10-20/).

## Snapshot counts that match disk

| What | Count | Source |
|---|---|---|
| Bot pages in docs / Oct 15 profiles | 18 (17 active, 1 retired) / 16 | `bots/` & audit snapshot |
| Bots updated with CLI rules | 12 | `decisions/` & changelog |
| Decisions dated Oct 15–16 / Proposed experiments | 7 / 9 (`EXP-001..009`) | `decisions/` & `tracker.csv` |
| Workflows ported to shared-box Hermes | 6 | `hermes-tuner` changelog |

Next week's first check is watching whether those four failed Mac mini cron jobs clear under Warden once `Tracker` starts collecting real routing data across the proposed experiments.
