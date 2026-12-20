#!/usr/bin/env bash
# Session-start and first-prompt hook that LAUNCHES the Product Diary drafter.
# It runs the detached sidecar once per project per HEAD, and only when the
# project actually moved today, so a quiet session costs nothing.
# DIARY_SCRIBE=0 silences it. DIARY_SCRIBE_DRY_RUN=1 decides without launching.
set -uo pipefail

LOG_DIR=${DIARY_SCRIBE_LOG_DIR:-$HOME/.local/state/product-diary}
log() {
  mkdir -p "$LOG_DIR" 2>/dev/null || true
  printf '%s %s %s\n' "$(date '+%F %T')" "$1" "${2:-}" >> "$LOG_DIR/session-start.log" 2>/dev/null || true
}
skip() { log "skip" "$1"; exit 0; }

[ "${DIARY_SCRIBE:-}" = "0" ] && skip "kill-switch"

DIARY_REPO=$(cd "$(dirname "$(readlink -f "$0" 2>/dev/null || echo "$0")")/.." && pwd)
[ -f "$DIARY_REPO/bin/spawn-diary-draft.sh" ] || DIARY_REPO="$HOME/projects/product-diary"
[ -f "$DIARY_REPO/bin/spawn-diary-draft.sh" ] || skip "no-diary-repo"

PAYLOAD=$(cat 2>/dev/null || true)
CWD=$(printf '%s' "$PAYLOAD" | python3 -c 'import json,sys; print(json.load(sys.stdin).get("cwd",""))' 2>/dev/null || true)
[ -n "$CWD" ] || CWD="$PWD"
[ -d "$CWD" ] || skip "cwd-missing"

REAL_CWD=$(cd "$CWD" 2>/dev/null && pwd) || skip "cwd-unresolvable"
MATCHED_ROOT=""
if [ -n "${DIARY_PROJECTS_ROOT:-}" ]; then
  REAL_ROOT=$(cd "$DIARY_PROJECTS_ROOT" 2>/dev/null && pwd) || skip "no-projects-root"
  case "$REAL_CWD" in
    "$REAL_ROOT"/*) MATCHED_ROOT="$REAL_ROOT" ;;
    *) skip "outside-projects" ;;
  esac
else
  for cand in "$HOME/projects" "/Volumes/nas/projects"; do
    [ -d "$cand" ] || continue
    REAL_CAND=$(cd "$cand" 2>/dev/null && pwd) || continue
    case "$REAL_CWD" in
      "$REAL_CAND"/*) MATCHED_ROOT="$REAL_CAND"; break ;;
    esac
  done
  [ -n "$MATCHED_ROOT" ] || skip "outside-projects"
fi

PROJ_NAME=$(basename "$REAL_CWD")
[ "$PROJ_NAME" = "product-diary" ] && skip "product-diary"
[ "$REAL_CWD" = "$DIARY_REPO" ] && skip "diary-repo"

# Respect PROJECTS.md exclusions (infra / do not promote).
PROJECTS_MD="$MATCHED_ROOT/PROJECTS.md"
[ -f "$PROJECTS_MD" ] || PROJECTS_MD="$HOME/projects/PROJECTS.md"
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

git -C "$REAL_CWD" rev-parse --is-inside-work-tree >/dev/null 2>&1 || skip "not-a-git-repo:$PROJ_NAME"

# Only launch when the project actually moved today: commits since midnight, or a dirty tree.
HEAD_SHA=$(git -C "$REAL_CWD" rev-parse --short HEAD 2>/dev/null || echo none)
COMMITS_TODAY=$(git -C "$REAL_CWD" log --since=midnight --oneline 2>/dev/null | head -1)
DIRTY=$(git -C "$REAL_CWD" status --porcelain 2>/dev/null | head -1)
if [ -z "$COMMITS_TODAY" ] && [ -z "$DIRTY" ]; then
  skip "no-activity:$PROJ_NAME"
fi

# One launch per project per HEAD, so a long session does not re-draft the same state.
STATE_DIR="$LOG_DIR/launched"
STATE_FILE="$STATE_DIR/$PROJ_NAME-$(date +%F).state"
if [ -f "$STATE_FILE" ] && [ "$(cat "$STATE_FILE" 2>/dev/null)" = "$HEAD_SHA" ]; then
  skip "same-head:$PROJ_NAME"
fi

if [ "${DIARY_SCRIBE_DRY_RUN:-}" = "1" ]; then
  log "would-launch" "$PROJ_NAME head=$HEAD_SHA"
  echo "Product Diary drafter would launch for $PROJ_NAME at HEAD $HEAD_SHA."
  exit 0
fi

mkdir -p "$STATE_DIR" 2>/dev/null || true
printf '%s' "$HEAD_SHA" > "$STATE_FILE" 2>/dev/null || true
if bash "$DIARY_REPO/bin/spawn-diary-draft.sh" --project "$REAL_CWD" --date "$(date +%F)" >> "$LOG_DIR/launch.log" 2>&1; then
  log "launched" "$PROJ_NAME head=$HEAD_SHA"
  echo "A Product Diary drafter was launched for $PROJ_NAME at HEAD $HEAD_SHA; it writes to $PROJ_NAME/content/blog/ and $PROJ_NAME/content/x/ (following x-thread-preview 5-part blueprint + --strict QA) and logs to $LOG_DIR/launch.log. Keep logging raw captures with node ~/projects/product-diary/bin/capture-moment.mjs so it can use them."
else
  log "launch-failed" "$PROJ_NAME head=$HEAD_SHA"
fi
exit 0
