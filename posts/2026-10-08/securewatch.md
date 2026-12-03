---
project: SecureWatch
title: SecureWatch Sheds Nearly 15,000 Leftover Build Files
summary: The code history was cleared of nearly fifteen thousand leftover build files that were clogging every status check.
---
Every status check inside SecureWatch used to drown in build noise. Nearly fifteen thousand compiler outputs sat tracked inside git history, flashing up as fake file edits every time a check ran. Removing them on October 8 restores readable status output while changing zero product behavior.

Specifically, 14,861 tracked artifacts from Rust agent compiles, installer packages and web build trees got untracked at once. Because they'd been committed before ignore rules existed, git ignored later `.gitignore` additions covering `node_modules` and target directories — October 7 wiped those files off disk, and this commit synced git to match.

Broad ignore rules for build, `dist` and `.next` replaced fragile path-specific lines, landed via `--no-verify` since local `pnpm` and deleted `node_modules` hooks weren't present for an ignore-only cleanup. It doesn't alter how builds run, leaving just 805 mistakenly tracked Python virtual-environment files that shouldn't stay in history either.
