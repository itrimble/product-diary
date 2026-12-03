---
project: Hermes Fleet
title: Hermes Fleet Notices That One Computer Has Gone Missing
summary: My house assistant re-checked which computers it can reach overnight and found one of them no longer answers to its name.
---
My house assistant swept the household machines again after midnight and came back missing one computer it reached cleanly the night before. Instead of guessing, it logged the laptop as unknown, kept three responding machines verified, and left the two perpetually dead targets flagged down after [Friday's initial census](/hermes-fleet/2026-10-23/).

At 03:01 on October 24, `neo` flipped from verified to a failed hostname lookup with a timeout across the capability matrix and status table, while both duplicate `adgen` rows kept timing out against the same unreachable address and haven't moved since.

Beside inventory, the speech pipeline picked up an auto markdown preview flag (`120`-word threshold) with ~18 folders appearing under `deliverables/` (not inspected inside source yet) and an 08:00 healthy summary — though none of the diff sits in git and logs can't distinguish a sleeping laptop from an offline outage.
