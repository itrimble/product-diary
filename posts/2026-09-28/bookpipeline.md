---
project: BookForge pipeline
title: BookForge Stops Claiming a Book Has No Chapters
summary: The BookForge Mac app got a consistent look and stopped claiming a book had no chapters while it loaded.
---
Open a 17-chapter book in BookForge and, for a moment, the app insisted it was empty. "No chapters yet," it warned while the chapter list was still arriving from disk. That wasn't just confusing — it was a small lie. The manuscript tab now holds on a loading message until the real list arrives.

The bug came from mixing up two states: the tab was still waiting on data and misread "not loaded yet" as "zero chapters." In the same edit, Persona Review was renamed to plain Review everywhere so action bars wrap less tightly.

Most of Monday went into an interface unification called Imprint across seven commits in twenty minutes. Before then, screens and pop-up sheets didn't feel like one app. Now empty states, sheets and Settings share one ink colour and a printed-book feel — fixing a cover-picker bug where selected model cards pulled macOS system blue instead of the app's own tint. Setting window and Settings tints once ensures greens consistently mean ready across KDP, print, production, release evidence and ship tabs, saving orange and red strictly for warnings.

Three empty screens also got custom illustrations instead of stock placeholders: Bring Existing Books shows loose sheets forming a bound volume, Analytics paints a single-day axis properly, and New Book previews cloth bindings dynamically alongside a debug toggle for quick screenshots.
