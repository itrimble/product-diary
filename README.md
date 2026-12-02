# Product Diary

Nightly diary of project changes under `/Volumes/nas/projects`, published at
**https://blog.remnantsecurity.com**.

It runs on its own, on the Mac mini, just after midnight: an agent reads the
day's changes, writes the Markdown, and the runner commits, pushes and deploys.

## Layout

Day-first, so a day's entries and its images stay together:

- `posts/YYYY-MM-DD/<project-slug>.md` — one entry per project per day.
  Optional frontmatter: `project` (canonical display name from `PROJECTS.md`),
  `summary`, `title`.
- `posts/YYYY-MM-DD/index.md` — optional overview of that day.
- `posts/YYYY-MM-DD/assets/*.png` — that day's images. Reference them by bare
  filename (`![home](snapdog-home.png)`); the build rewrites the path to
  `/assets/YYYY-MM-DD/`.
- `projects/<project-slug>/index.md` — optional rolling blurb for a project page.
- `index.md` — optional home page intro.

Routes: `/`, `/YYYY-MM-DD/`, `/<project>/`, `/<project>/YYYY-MM-DD/`.

## Running it

```sh
bin/nightly-diary.sh              # last night's entry, start to finish
bin/nightly-diary.sh 2026-10-03   # a specific day
DIARY_SKIP_AGENT=1 bin/nightly-diary.sh   # plumbing only, writes no post
```

The agent's instructions live in `bin/diary-prompt.md` — edit that file to change
what the diary writes or what it keeps out. `DIARY_DATE` in it is substituted at
run time.

Logs land in `logs/YYYY-MM-DD.log`.

## Menu bar status (SwiftBar)

`swiftbar/product-diary.30m.sh` reports the diary's health in the menu bar.
Install it on any Mac with SwiftBar:

```sh
install -m 755 swiftbar/product-diary.30m.sh \
  "$HOME/Library/Application Support/SwiftBar/Plugins/product-diary.30m.sh"
open -g "swiftbar://refreshallplugins"
```

It shows the latest published day, that day's project entries, checkout drift
against `origin/main`, the last run's outcome, and the LaunchAgent's state on
the Mac that runs the diary. Health follows the schedule: the diary writes
*yesterday's* entry just after midnight, so a one-day lag is green, two days
amber, three or more red.

Two details it has to get right:

- **The repo is resolved local-first** — `~/projects/product-diary`, then the
  mini's share, then the NAS — and the menu names which one it used. Reading a
  local checkout means a dropped share cannot make the diary look broken.
- **`logs/` is gitignored**, so only the Mac that ran the diary has real logs.
  `posts/` is tracked and therefore accurate everywhere. The plugin sources the
  log separately (this Mac only if it has the LaunchAgent, else the mini's
  share, else the NAS) and always labels where the log came from, so a stale
  local log is never presented as the last run.

## Installing on the Mac mini

From any Mac that can reach the mini:

```sh
bin/install-on-mini.sh                # over Tailscale (100.120.153.82)
bin/install-on-mini.sh aimacmini      # over the LAN
```

It checks prerequisites, then installs `bin/mini-launch.js` and
`bin/mini-wrapper.sh` into `~/bin` on the mini and loads
`com.ian.product-diary` as a user LaunchAgent firing at **00:12 Central**.

### Two macOS constraints, both learned the hard way

**launchd cannot touch the SMB mount when setting a job up.** A job whose
program, stdout or working directory is under `/Volumes/nas` fails with exit 78
(`EX_CONFIG`) before it runs. So everything launchd itself references lives on
the internal disk, and the wrapper hands off to the NAS copy.

**macOS gates network volumes behind TCC, per binary.** Apple's platform
binaries — `/bin/bash`, `/bin/ls`, `/usr/bin/tee` — have no
`kTCCServiceSystemPolicyNetworkVolumes` grant, so a LaunchAgent running
`/bin/bash` gets "Operation not permitted" on every path under `/Volumes/nas`.
Homebrew's `node` **is** granted, and children inherit the responsible process's
grant, so the job's program is node (`bin/mini-launch.js`) and the whole subtree
— bash, the agent, git, npm — inherits access.

That grant is recorded against node's *versioned* Cellar path, so
`brew upgrade node` can silently revoke it. The wrapper verifies a real read
before doing any work and aborts loudly, because a denied read otherwise looks
exactly like a quiet day. To check:

```sh
sqlite3 ~/Library/Application\ Support/com.apple.TCC/TCC.db   'select client from access where service="kTCCServiceSystemPolicyNetworkVolumes";'
```

### The headless token

launchd cannot reach the login keychain, so `claude -p` fails there with
"OAuth session expired and could not be refreshed" even while the same command
works over SSH. Run this **once on the mini**:

```sh
claude setup-token
mkdir -p ~/.config/product-diary
printf 'CLAUDE_CODE_OAUTH_TOKEN=%s\n' '<token>' > ~/.config/product-diary/env
chmod 600 ~/.config/product-diary/env
```

The wrapper sources that file and refuses to read it unless it is mode 600.
`ANTHROPIC_API_KEY` works there too, but bills the API rather than the
subscription. The file is outside the repo; never commit a token.

A *user* agent, not a daemon, because the NAS is mounted in the login session.
The mini therefore needs to be logged in; the runner aborts loudly rather than
publishing "nothing shipped" if `/Volumes/nas` is missing.

```sh
ssh ian@100.120.153.82 'launchctl kickstart -p gui/$(id -u)/com.ian.product-diary'   # run now
ssh ian@100.120.153.82 'launchctl print gui/$(id -u)/com.ian.product-diary'          # status
```

## Categories and the site layout

The site is laid out like a tech news site: a category bar, a lead story, a list of latest stories, and a sidebar. Each
project belongs to one category in `categories.json` (AI and Local Models, Apps, Games, Security, Homelab and
Hardware, Web, Books and Writing, Weekly Roundups). The nightly agent writes nothing extra: category comes from the
project. A new project with no entry in `categories.json` is filed under the default and the build prints a note;
add it to the map. An entry can carry `category: <slug>` to override. Category pages live at `/category/<slug>/`.
Fonts are self-hosted (Public Sans and IBM Plex Mono, SIL Open Font License, in `assets/fonts/`).

## Writing a long-form article

Long-form pieces follow `bin/ENTRY-CONTRACT.md` (see "Long form requirements"): real captioned screenshots, a Sources
section with verifiable links, and links to related earlier entries (`bin/related-links.py`). The shared
`product-diary-blog` skill is the checklist and the checker: draft outside the repo, run its `blog-check.sh`, then a
branch and pull request, signed on an authorized Mac (the Mac mini or MBP), merged, and only then `./deploy.sh` from `main` (on either machine). Deploying from an
unmerged branch is undone by the next nightly deploy.

## Publishing by hand

```sh
npm run build    # -> dist/
npm run deploy   # builds, then force-pushes dist/ to gh-pages
```

The build swaps `dist/` aside by rename instead of deleting it: on the SMB mount
a recursive delete leaves `.smbdelete*` tombstones behind and every later build
fails with `ENOTEMPTY`.

## Only a local run can publish

The survey receipts that prove a day was really looked at live on the NAS and are
never committed, so CI cannot check them. Anything else holding a token for this
repo could otherwise push a fabricated entry straight to `main`.

So each day is signed before it is committed. `bin/attest-day.sh sign` writes
`posts/<date>/.attest`, a hash of every file in that day, and signs it with an
ed25519 key held only on an authorized Mac (`.github/allowed_signers` authorizes
both the Mac mini and the MBP). `.github/workflows/verify-entries.yml`
re-derives the manifest from what was committed and verifies the signature against
`.github/allowed_signers`, then re-checks the contract's shape.

Nothing secret is given to GitHub: the repo holds the public halves only. Set a key
up once with `bin/mini-attest-setup.sh` on each authorized Mac (mini or MBP), and add
the line it prints to `.github/allowed_signers`. Both machines can run
`bin/attest-day.sh sign` and `./deploy.sh` from clean `main`.

A push fails CI if the day has no signature, if the files no longer match the signed
manifest, or if the signature came from a key that is not in `allowed_signers`.

### Correcting an old day

Do not rewrite an old survey when later evidence shows it missed work. Capture a
separate dated source inventory with `bin/survey-source.mjs`, retain that receipt
privately, and review the actual dated project evidence. A later scan cannot
reconstruct every past checkout, so the overview must say that source coverage was
incomplete. Add `posts/<date>/.correction.json` with version 1, the work date,
an ISO `reviewed_at`, a reason, and SHA-256 hashes named `original_survey_sha256`
and `source_receipt_sha256`. Its optional `entry_folders` maps article filenames
to the source-project folder that supports them. These mappings qualify only
when the source inventory actually reports dated evidence in that folder;
an unreadable folder alone is not evidence of work.

On the mini, run `bin/validate-entries.mjs <date>` with `DIARY_PROJECTS_DIR`
and `DIARY_SOURCE_RECEIPT` pointing to the projects and the retained inventory;
only then sign and verify the complete day. The original survey remains required,
and the correction manifest is included in the signed day. A signature or the
CI shape check does not prove that the source claims were reviewed. `DIARY_HELD_FILES`
is for unchanged, previously signed articles, not newly written corrections.

## The repo is public

GitHub Pages requires it on this plan, so `main` is as public as the site. Never
commit secrets or `.env` contents, `remnant-academy` answer material, unpublished
manuscript text, or learner data. `bin/diary-prompt.md` tells the agent the same
thing, but the rule is on whoever commits.
