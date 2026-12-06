#!/usr/bin/env bash
# Fast, non-blocking session-start hook for the Product Diary session scribe.
# It only prints an instruction into the session; it never starts a model run,
# so a session with no milestones costs nothing. DIARY_SCRIBE=0 silences it.
# Every run appends one line to the state log, so a hook that never fired is visible.
set -uo pipefail

LOG_DIR=${DIARY_SCRIBE_LOG_DIR:-$HOME/.local/state/product-diary}
log() {
  mkdir -p "$LOG_DIR" 2>/dev/null || true
  printf '%s %s %s\n' "$(date '+%F %T')" "$1" "${2:-}" >> "$LOG_DIR/session-start.log" 2>/dev/null || true
}
skip() { log "skip" "$1"; exit 0; }

[ "${DIARY_SCRIBE:-}" = "0" ] && skip "kill-switch"

DIARY_REPO=$(cd "$(dirname "$(readlink -f "$0" 2>/dev/null || echo "$0")")/.." && pwd)
# When installed via a symlink in a harness hooks directory, resolve back to the repo.
[ -f "$DIARY_REPO/bin/spawn-diary-draft.sh" ] || DIARY_REPO="$HOME/projects/product-diary"
[ -f "$DIARY_REPO/bin/spawn-diary-draft.sh" ] || skip "no-diary-repo"

PROJECTS_ROOT=${DIARY_PROJECTS_ROOT:-$HOME/projects}
PAYLOAD=$(cat 2>/dev/null || true)
CWD=$(printf '%s' "$PAYLOAD" | python3 -c 'import json,sys; print(json.load(sys.stdin).get("cwd",""))' 2>/dev/null || true)
[ -n "$CWD" ] || CWD="$PWD"
[ -d "$CWD" ] || skip "cwd-missing"

REAL_ROOT=$(cd "$PROJECTS_ROOT" 2>/dev/null && pwd) || skip "no-projects-root"
REAL_CWD=$(cd "$CWD" 2>/dev/null && pwd) || skip "cwd-unresolvable"
case "$REAL_CWD" in
  "$REAL_ROOT"/*) ;;
  *) skip "outside-projects" ;;
esac

PROJ_NAME=$(basename "$REAL_CWD")
[ "$PROJ_NAME" = "product-diary" ] && skip "product-diary"
[ "$REAL_CWD" = "$DIARY_REPO" ] && skip "diary-repo"

# Respect PROJECTS.md exclusions (infra / do not promote).
PROJECTS_MD="$PROJECTS_ROOT/PROJECTS.md"
if [ -f "$PROJECTS_MD" ]; then
  excluded=$(python3 - "$PROJECTS_MD" "$PROJ_NAME" <<'PY'
import sys
path, name = sys.argv[1], sys.argv[2].lower()
items, active = set(), False
for line in open(path, encoding='utf-8', errors='replace'):
    s = line.strip()
    if s.startswith('## '):
        low = s.lower()
        active = low.startswith('## infra') or low.startswith('## do not promote')
        continue
    if active and s and not s.startswith('#'):
        for tok in s.split(','):
            t = tok.strip().lower()
            if t:
                items.add(t)
print('1' if name in items else '0')
PY
  )
  [ "$excluded" = "1" ] && skip "excluded:$PROJ_NAME"
fi

# A scribe works from commits, so a plain directory needs nothing.
git -C "$REAL_CWD" rev-parse --is-inside-work-tree >/dev/null 2>&1 || skip "not-a-git-repo:$PROJ_NAME"

log "instruct" "$PROJ_NAME"
cat <<'MSG'
Product Diary session scribe: start one now and keep it for this whole session.
- Native background agents: spawn one scribe subagent and leave it running; give it a Milestone Brief whenever a milestone lands (what changed, the exact commands and numbers observed, which files and captures exist).
- No native background agent: run `bash ~/projects/product-diary/bin/spawn-diary-draft.sh --project "$PWD" --brief "<1-3 sentences>"` for each milestone.
- Log raw captures as they happen with `node ~/projects/product-diary/bin/capture-moment.mjs` so the repo worktree stays clean.
- Publish only through the seven gates: `X_PUBLISH_AUTO=1 node ~/projects/product-diary/bin/x-queue.mjs run --auto`. `DIARY_SCRIBE_PUBLISH=0` stops publishing; `DIARY_SCRIBE=0` silences this instruction.
MSG
exit 0
