# X.com Publishing & Growth Playbook

This playbook implements our X growth workflow around two primary technical lanes:
1. **Local AI Hardware & Benchmarks** (`local-ai`): Strix Halo 128 GB (`strix2` / Bosgame M5), `libstrix` / `Halogen` / `llama.cpp` tok/s measurements, IOMMU A/B testing, and multi-editor agent workflows.
2. **Retro Game Recompilation & Porting** (`retro-recomp`): *Eternal Darkness* (Steam Deck / Mac), *Escape from Butcher Bay* Vulkan renderer debugging, and *Comfy Golf*.

---

## 1. Credentials & Local Setup

### Option A: Official X API v2 (OAuth 2.0 User Context — required for Dec 1, 2026+ apps)
For apps created on or after December 1, 2026, X Developer Console uses **OAuth 2.0 keys** (Client ID, Client Secret, Access Token, Refresh Token). Create `~/.config/product-diary/x-env` with strict permissions (`chmod 600`):

```sh
mkdir -p ~/.config/product-diary && chmod 700 ~/.config/product-diary
cat <<'EOF' > ~/.config/product-diary/x-env
X_CLIENT_ID=your_oauth2_client_id
X_CLIENT_SECRET=your_oauth2_client_secret
X_OAUTH2_ACCESS_TOKEN=your_user_access_token
X_OAUTH2_REFRESH_TOKEN=your_refresh_token
X_HANDLE=your_x_handle
EOF
chmod 600 ~/.config/product-diary/x-env
node bin/x-publish.mjs --oauth2-login
node bin/x-publish.mjs --verify-auth
```

Use `node bin/x-publish.mjs --oauth2-login` (with `http://127.0.0.1:8080/callback` registered under **User authentication settings** in `console.x.com`) to grant the full `tweet.read tweet.write users.read media.write offline.access` scopes—one-click tokens generated in the portal without `media.write` fail on v2 media upload with `403 Forbidden`. Because X rotates refresh tokens whenever an OAuth 2.0 access token is refreshed, `bin/x-publish.mjs` atomically writes the updated `X_OAUTH2_ACCESS_TOKEN`, `X_OAUTH2_REFRESH_TOKEN`, and `X_OAUTH2_EXPIRES_AT` back into `x-env` at mode `600`. *(Legacy apps created before December 1, 2026 can still use OAuth 1.0a keys `X_API_KEY`, `X_API_SECRET`, `X_ACCESS_TOKEN`, `X_ACCESS_TOKEN_SECRET`.)*

`bin/x-publish.mjs` refuses to read `x-env` if its file mode is looser than `600`.

### Option B: Browser Cookie Auth for `bird` (List Radar & Reply Watcher)
`bin/x-radar.mjs` uses `/opt/homebrew/bin/bird` (`v0.8.0`) for read-only Core List scanning and first-hour reply alerts, and `bin/x-publish.mjs` uses `bird` as a fallback publishing transport when `x-env` is absent.

1. Sign in to `https://x.com` in Safari or Chrome on this Mac.
2. Verify cookies are detected:
   ```sh
   bird check
   ```

---

## 2. Publishing Safety Gates (`bin/x-publish.mjs`)

Every draft passes seven checks before `--dry-run` or live posting succeeds:
1. **Shape, Stranger Test & Link-in-Reply hygiene:** Post 1 (`posts[0]`) must be `<= 280` characters, pass the **3-Second Stranger Test** (lead with a recognizable problem + concrete surprise/number, zero unexplained internal slash commands like `/foo-bar`, internal hostnames, or raw level IDs), and contain **no URL** (`blog_url` goes in the automated reply).
2. **Content & Privacy:** Rejects secrets, RFC1918/Tailscale IPs, `/Users/<name>/` filesystem paths, and AI cliché phrases.
3. **Media & Catalog compliance:** Verifies media files exist, enforces `>= 3` words of `alt` text, validates H.264 + `yuv420p` MP4 encoding via `ffprobe`, and blocks restricted `CATALOG.md` titles (`Astral Forge`, `yolkSouls`, `Hotdog City`, `Leaving Kentucky`, `Pocket Genie`, `Prism Shift`).
4. **Live URL check:** Confirms `blog_url` returns HTTP `2xx`/`3xx` before posting.
5. **SHA-256 Duplicate Ledger:** Tracks hashes in `~/.config/product-diary/x-ledger.json` (`0600`).
6. **Pacing:** Enforces daily cap (`2` posts/day default) and spacing (`180` minutes between posts).
7. **Payoff (Stealable Takeaway):** Every draft must carry a `takeaway` string (12–200 characters, no URL) stating the rule the reader can steal, and that sentence must appear inside the thread. A draft whose takeaway is missing, too short, carries a URL, or is never actually said in a post fails. This is the gate that stops a technically valid post from saying nothing to a stranger.

---

## 3. Daily Operating Workflow

### A. Core List Reply Radar (Month 1 Priority: Reply Before Posting)
Create a private X List of 10–15 local AI, compiler/recomp, and Apple/Mac developers, then scan it daily:

```sh
node bin/x-radar.mjs scan --list <list-id-or-url> --limit 25
```

**Month-1 Rule:** Reply with real benchmark figures, code snippets, or reproducible debugging checks. **Do not drop links to your own projects during Month 1.**

### B. Queue Week 1 Pack & Review
Queue the 7 daily posts + 4-post thread from `docs/x-week1-pack.json` and review before any live posting:

```sh
node bin/x-publish.mjs --dry-run --pack docs/x-week1-pack.json
node bin/x-queue.mjs add --pack docs/x-week1-pack.json
node bin/x-queue.mjs list
node bin/x-queue.mjs review   # single-keystroke: [y] approve, [p] publish, [d] dry-run, [s] skip, [r] reject
```

Publish one approved item from the paced queue:

```sh
node bin/x-queue.mjs run
```

### B2. Session scribe (background drafting + gated publishing)

A coding session can run a background scribe for its whole duration: it watches for milestones, captures screenshots as they happen, drafts the blog package, writes the X draft with its `takeaway`, and queues it. Publishing is still decided by the seven gates, not by the scribe's opinion.

```sh
# queue a validated draft (stays pending)
node bin/x-queue.mjs add <draft.json>

# use the ID printed by add to publish this milestone when its gates pass
X_PUBLISH_AUTO=1 node bin/x-queue.mjs run --auto --id <queue-id>

# kill switch: stop background publishing without touching queued drafts
DIARY_SCRIBE_PUBLISH=0 node bin/x-queue.mjs run --auto --id <queue-id>
```

Auto-publish requires **both** `--auto` and `X_PUBLISH_AUTO=1`, and `DIARY_SCRIBE_PUBLISH=0` overrides both. A draft that fails any gate stays pending and is never posted.

### C. First-Hour Reply Watcher
After publishing a post or thread, monitor replies for the first hour so you can respond quickly while X's ranking boost applies:

```sh
node bin/x-radar.mjs watch --tweet <tweet-id-or-url> --interval 300
```

New replies trigger desktop notifications via `~/bin/notify.sh` (when installed) and are deduplicated in `~/.config/product-diary/x-seen-replies.json`.

---

## 4. Week 1 Content Preview (`docs/x-week1-pack.json`)

- **Day 1 (`local-ai`):** Pruned draft vocab (201,024 -> 32,768 tokens across 17.7M tokens) lifted `libstrix` Inkling 2 Mini to `164 tok/s` across 8 sessions (`246.8 tok/s` at 16 sessions) with quality unchanged (`19/20` tool calling).
- **Day 2 (`retro-recomp`):** *Eternal Darkness* Steam Deck build hit `60.01 Hz` after uncovering KDE Desktop Mode's 20 Hz unfocused throttle and fixing linker-by-name shared libraries.
- **Day 3 (`local-ai`):** Debunked the Strix Halo "disable IOMMU for +37%" rumor on `strix2` (`-0.2%` to `+0.9%` on Halogen, USB4 dropped, encrypted disk reboot stalled).
- **Day 4 (`retro-recomp`):** Retracted an erroneous `0.52 ms` ray-traced shadow speedup claim in *Butcher Bay* after catching batch-sum math confusion.
- **Day 5 (`retro-recomp`):** Cut 4 vs Cut 6 *Eternal Darkness* trailer grader audit (`96/100` looping 5 clips 19 times vs `80/100` across 11 shots) + square motion card MP4.
- **Day 6 (`local-ai`):** Root-caused 25–38 s voice dictation stalls to cold-loading `2.2 GB` weights off USB (`~115 MB/s` -> `0.45 s` on internal SSD).
- **Day 7 (`retro-recomp`):** Stamped a 72-byte verification footer onto every *Butcher Bay* frame capture to kill false-positive warp screenshots.
- **Thread 1 (`local-ai`, 4 posts):** Deep-dive breakdown of the Strix Halo IOMMU A/B experiment, cold-cache traps, USB4 side effects, and BIOS rollback checklist.
