---
project: Civic Fortune 2026
title: "Civic Fortune 2026: Three Ways to Win Now Work"
summary: Three of the game's five ways to win could never be won; they now can, and a run saves itself so you can quit and come back.
---
Nobody noticed at first that three of Civic Fortune 2026's five victory paths couldn't ever be won, because no check complained. Closing the app mid-run also wiped out an entire 52-week game without warning. Both bugs are gone: mid-run exits resume straight back onto the active week, every win track opens up, and VoiceOver users won't get blocked from shop purchase buttons anymore.

Randomized outcomes came from Swift's default string hashing shifting per launch. Using fixed FNV-1a hashing across both call sites keeps probe simulations byte-identical, guarded by a source grep failing builds if randomized hashes return. Once routing stabilized, balance logs revealed Mutual Resilience hogged wins on week 4 while unique-buy rules and cash-drain limits blocked Runway, Influence and Stabilized altogether — forcing designed wins past week 16 and baselines past week 28.

Atomic `RunStore` saves validate formats, warn on corruption, wipe on completion, and survived a manual week-7 kill-and-resume test alongside haptic feedback and unmerged VoiceOver buy labels — all backed by 47 passing tests.

![The Civic Fortune 2026 game screen](civic-fortune-2026-ios.png)
*Civic Fortune 2026's start screen on a phone simulator, with the How to Play rules listed under the Start Run button. Screenshot added to the diary on 5 October 2026.*
