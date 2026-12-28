#!/usr/bin/env python3
"""Sync the Product Diary editorial sidecar instructions into every installed coding CLI."""
import argparse
import os
from pathlib import Path
import shutil
import sys

START = "<!-- product-diary-sidecar:start -->"
END = "<!-- product-diary-sidecar:end -->"

TARGETS = {
    "mcode": (".minimax", ".minimax/AGENTS.md"),
    "claude": (".claude", ".claude/CLAUDE.md"),
    "codex": (".codex", ".codex/AGENTS.md"),
    "gemini": (".gemini", ".gemini/GEMINI.md"),
    "opencode": (".config/opencode", ".config/opencode/AGENTS.md"),
    "pi": (".pi/agent", ".pi/agent/AGENTS.md"),
    "hermes": (".hermes", ".hermes/SOUL.md"),
    "grok": (".grok", ".grok/rules/product-diary.md"),
    "qwen": (".qwen", ".qwen/QWEN.md"),
}

SKILL_TARGETS = {
    "mcode": (".minimax", ".minimax/skills"),
    "claude": (".claude", ".claude/skills"),
    "codex": (".codex", ".codex/skills"),
    "gemini": (".gemini", ".gemini/skills"),
    "opencode": (".config/opencode", ".config/opencode/skills"),
    "pi": (".pi/agent", ".pi/agent/skills"),
    "hermes": (".hermes", ".hermes/skills"),
    "grok": (".grok", ".grok/skills"),
    "qwen": (".qwen", ".qwen/skills"),
    "cursor": (".cursor", ".cursor/skills"),
}

MANAGED_SKILLS = ("product-diary-blog", "lab-remotion-clips", "x-thread-preview")

BLOCK = f"""{START}
## Product Diary Editorial Sidecar (auto-managed by ~/projects/product-diary/bin/sync-editor-rules.py)

When you finish a **public-ready milestone** in any repo under `~/projects` or `/Volumes/nas/projects` — a user-visible feature, UI/visual or game progress, a bug fix with a clear root cause, benchmark/hardware numbers, a release, or a new prototype — spin up the blog/media subtask automatically **without blocking the user's main coding turn**:

- **Skip when:** changes are trivial/WIP, inside `product-diary` itself, or in an infra/private/do-not-promote repo listed in `~/projects/PROJECTS.md`.
- **Session start is wired:** `~/projects/product-diary/bin/diary-session-start.sh` runs as a `SessionStart` hook in the harnesses that support one and tells the autopilot where work is happening across `~/projects` and `/Volumes/nas/projects` (where the autopilot is not installed, it launches one drafter per project per HEAD); `DIARY_SCRIBE=0` silences it.
- **Mode A (native background subagent — Claude Code, Codex, MCode, Antigravity):** Start **one session scribe at the beginning of the session** and leave it running for the session's duration. It watches for milestones throughout the day, captures screenshots as they happen, drafts each milestone, and returns control to the user immediately. Give it a Milestone Brief whenever a milestone lands (what changed, exact commands/numbers observed, files/captures available).
- **Mode B (detached worker — OpenCode, Grok, Qwen, Pi, Hermes, or fallback):** Run:
  `bash ~/projects/product-diary/bin/spawn-diary-draft.sh --project "$PWD" --brief "<1-3 sentence milestone summary>"`
  It detaches, locks per project/day, and generates the draft asynchronously.
- **Mid-session capture loop (never wait until code closes):** When a visible UI state, benchmark output, game frame, or before/after delta appears on screen, log it in under 3s to the central moment ledger (keeps repo `git status` clean):
  `node ~/projects/product-diary/bin/capture-moment.mjs --project "<slug>" --kind <screenshot|before|after|iteration|metric> [--scene <view>] [--pair <name>] [--file <png>]`
- **Standard inside every sidecar run:**
  1. Read `~/projects/product-diary/STYLE-GUIDE.md`, `~/projects/product-diary/bin/ENTRY-CONTRACT.md`, `product-diary-blog`, and `x-thread-preview` (`~/.agents/skills/x-thread-preview/SKILL.md`).
  2. **Visual Story Playbook (pick what fits the milestone — never force templates):**
     - *Benchmarks / Hardware:* `stats:` strip + static `.svg` (`~/projects/product-diary/bin/chart-svg.mjs`) + `GroupedCompare` Remotion MP4; for AI/lab projects only, pull opt-in verified data/crops via `node ~/projects/product-diary/bin/benchmaxxer-harvest.mjs`.
     - *Multi-day iterations / Build evolution:* Stitch dated captures with `node ~/projects/product-diary/bin/build-evolution.mjs` -> `<div class="evolution-strip">`, interactive `<figure class="compare">` slider, `1600x900` X grid PNG, and `IterationReel` MP4.
     - *UI / Game / Recomp / Bug fix:* 1–3 single-window screenshots (Peekaboo / `screencapture -l` / Playwright / game frames) + `BeforeAfter` / `TelemetryTimeline` / `CodeToAppShowcase` MP4 when visual delta proves a claim.
     - Package blog + X media (`blog-square`, `x-landscape`, `universal-vertical`) via `node ~/projects/product-diary/bin/visual-pack.mjs`. Always inspect every image for privacy and write dated italic captions.
  3. Follow "Who Is Talking" in the style guide: "I" is Ian, and only for what Ian did, said, decided or owns; name the AI that did the work, and never invent his feelings, jokes or admissions of fault. Use natural contractions and narrative caveats (no `"journey"`, no stamped `"Not verified:"` checklists, no `"What I would tell you"` aphorisms), run `~/projects/product-diary/bin/related-links.py`, apply the `humanizer` 2-step anti-AI pass, and iterate `bash ~/.agents/skills/product-diary-blog/scripts/blog-check.sh` until `PASS`.
  4. Save to `<project>/content/blog/YYYY-MM-DD-<slug>/{{post.md, assets/, manifest.json}}` and update `content/x/posts.md`.
  5. **X threads default to the 5-part builder blueprint & strict crop QA:** Follow `x-thread-preview` (`Hook + Visual Proof, 0 URLs` -> `Proof & Numbers` -> `Surprise + Stealable Takeaway` -> `Real Workflow / UX` -> `Honest Caveats + Link + Question`). Use 1 full-width uncropped landscape PNG or native MP4 per post (never 2 wide screenshots in a `7:8` 2-up grid, never raw `.svg`), earn 2–4 ecosystem tags only when tested/used, omit `blog_url` when final-post links are inline, and run `node ~/.agents/skills/x-thread-preview/scripts/render-x-preview.mjs --strict --expect-parts 5` + `x-publish.mjs --dry-run`. Every draft JSON carries a `takeaway` of 12 to 200 characters, no URL, stated verbatim in the thread (`Gate 7`).
  6. **Blog posts publish themselves:** on Ian's Mac `bin/diary-autopilot.mjs` writes up a project about 45 minutes after it goes quiet, then judges every finished draft (post, assets and `manifest.json`, written last) and publishes the ones that pass. Never place, sign or deploy a post yourself. Put an empty `HOLD` file in a draft folder to keep it back; `node ~/projects/product-diary/bin/diary-autopilot.mjs status` says what is held and why.
  7. **X publishing is decided by the gates, not by the scribe:** queue with `node ~/projects/product-diary/bin/x-queue.mjs add <draft.json>`, then publish the item whose ID the add command returned with `X_PUBLISH_AUTO=1 node ~/projects/product-diary/bin/x-queue.mjs run --auto --id <queue-id>`. A draft that fails any of the seven gates stays pending. `DIARY_SCRIBE_PUBLISH=0` disables background publishing without touching queued drafts. **Never** auto-push, merge, deploy, edit `product-diary/posts/`, or post to X by any other route.
{END}"""


def upsert_block(existing: str, block: str) -> str:
    if START in existing and END in existing:
        before, rest = existing.split(START, 1)
        _, after = rest.split(END, 1)
        updated = before.rstrip("\n")
        if updated:
            updated += "\n\n"
        updated += block
        if after.strip():
            updated += "\n\n" + after.lstrip("\n")
        else:
            updated += "\n"
        return updated
    base = existing.rstrip("\n")
    return (base + "\n\n" + block + "\n") if base else (block + "\n")


def sync_home(home: Path, dry_run: bool = False) -> list[tuple[str, Path, str]]:
    results = []
    for name, (marker_rel, target_rel) in TARGETS.items():
        marker = home / marker_rel
        target = home / target_rel
        if not marker.exists():
            results.append((name, target, "skipped (not installed)"))
            continue
        existing = target.read_text(encoding="utf-8") if target.exists() else ""
        updated = upsert_block(existing, BLOCK)
        if updated == existing:
            results.append((name, target, "unchanged"))
            continue
        if not dry_run:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(updated, encoding="utf-8")
        results.append((name, target, "would update" if dry_run else ("created" if not existing else "updated")))
    return results


def sync_skills(home: Path, dry_run: bool = False) -> list[tuple[str, Path, str]]:
    """Symlink canonical ~/.agents/skills entries into every installed coding CLI."""
    results = []
    canonical_root = home / ".agents" / "skills"
    for skill in MANAGED_SKILLS:
        canonical = canonical_root / skill
        if not canonical.exists():
            continue
        for name, (marker_rel, skills_rel) in SKILL_TARGETS.items():
            marker = home / marker_rel
            if not marker.exists():
                continue
            dest = home / skills_rel / skill
            if dest.is_symlink() and dest.exists() and dest.resolve() == canonical.resolve():
                results.append((f"{name}:{skill}", dest, "unchanged"))
                continue
            had_existing = dest.exists() or dest.is_symlink()
            status = (
                "would link"
                if (dry_run and not had_existing)
                else ("would relink" if dry_run else ("relinked" if had_existing else "linked"))
            )
            if not dry_run:
                dest.parent.mkdir(parents=True, exist_ok=True)
                if dest.is_symlink() or dest.is_file():
                    dest.unlink()
                elif dest.exists():
                    shutil.rmtree(dest)
                rel_target = os.path.relpath(canonical, dest.parent)
                dest.symlink_to(rel_target)
            results.append((f"{name}:{skill}", dest, status))
    return results


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--home", default=str(Path.home()), help="Target home directory")
    ap.add_argument("--dry-run", action="store_true", help="Report changes without writing")
    args = ap.parse_args()
    home = Path(args.home).expanduser().resolve()
    for name, target, status in sync_home(home, dry_run=args.dry_run):
        print(f"{name:10} {status:24} {target}")
    for name, target, status in sync_skills(home, dry_run=args.dry_run):
        print(f"{name:28} {status:16} {target}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
