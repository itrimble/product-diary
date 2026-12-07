---
project: filelabel
title: filelabel Now Labels New Files by Itself in the Background
summary: My Finder labelling tool now watches Desktop, Documents and Downloads and labels new files on its own, skipping files it already read.
stats: Fingerprints on rerun = 111 to 2 | Rerun time = 0.08 s | Commits = 3
---
filelabel, the tool that [gives my scratch files readable Finder comments and tags](/filelabel-local-ai-file-labels/2026-12-04/), no longer waits for me to run it. A background job now watches Desktop, Documents and Downloads on the MacBook Pro and labels new or changed files by itself. It also stopped re-reading everything each time, which was the thing that made leaving it running a bad idea.

The skipping fix went in first, at 1:53 pm. If a file's size and modified time match what the tool saw last time, it doesn't read it again. A file that was only touched gets its record refreshed, and content is compared without the date. On the MacBook Pro a rerun that had been fingerprinting 111 files, about 101 MB, did 2 fingerprints in 0.08 seconds.

The background job landed three minutes after that, at 1:56 pm. It's a launchd job that fires when those folders change, waits for the files to settle and then rescans. Every writer takes an index lock so two runs can't trample each other, and an installer script sets it up. It runs under the same bounded-job wrapper as my other background work, so it can't eat the machine. I checked it live on the MacBook Pro, which closed the issue, and added tests plus a shellcheck and plist check in CI.

The first commit, at 1:46 pm, was the plumbing: CI with a linter, a secrets scan over full history and macOS unit tests, issue forms, a PR template and a hook that blocks direct pushes to the main branch.

I haven't watched it over several days, so I don't know how it behaves when a download is still growing for minutes. The labels themselves come from a local model, and I didn't re-check their quality today.
