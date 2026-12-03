---
project: mac-bin
title: My Skill-Sync Tool Stops Treating Backups as Skills
summary: The tool that keeps Claude's skills in step across three Macs stopped treating its own backups as skills.
---
Twelve of my Claude skills turned out to be bogus duplicates on October 8 — backup copies left inside folders where Claude Code scans, causing every single one to load twice. The sync tool keeps all three of my Macs aligned on the same skill set. Now backups store completely outside the scan path so tools don't lose skills, duplicate entries, or scribble through links.

Its add-only rule is intentional: build a skill on one Mac and it fans out to the others, while no host deletes a skill blindly across machines I haven't inspected.

Symlinks taught a sharp second lesson. My first script skipped links altogether, accidentally ignoring five of eleven real skills on the mini sitting behind shared agent pointers. Links staying inside shared agent trees follow cleanly now, while outside pointers stay local per machine — an essential guard since `rsync` resolves links into developer checkouts like `video-use`. Parking replaced skills under dot-folders hadn't fooled Claude Code either, so moving backups out completely stopped all twelve fakes without overwriting shared repos.
