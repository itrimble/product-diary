---
project: AI Models
title: AI Models Catalog Adds What Is Already on My Macs
summary: The model catalog gained a view of files already on two Macs, with source and backup notes beside the inventory.
---

Sunday's update adds a local inventory layer to the AI model catalog, showing which downloaded weights already sit on two of my Macs right beside their source and backup notes. Instead of guessing whether a checkpoint lives on local SSDs or cold storage, I can check both machines from one page.

Merged in [Nov 15 PR #2](https://github.com/itrimble/aimodels-site/pull/2), the catalog now tracks `39` unique models spanning my MacBook Pro and Mac mini, capturing file formats, exact disk sizes, licensing origins, and backup status alongside [Saturday's initial hardware guide](/aimodels-site/2026-11-14/). Writing that snapshot straight from stored manifests cuts down on guessing where bulky GGUF weights live.

Even with both Macs cataloged cleanly, the page reflects scanned file metadata and doesn't run fresh inference checks on every entry yet. I'll still need automated benchmark jobs before claiming any newly spotted weight runs reliably out of the box.
