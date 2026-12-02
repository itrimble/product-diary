#!/usr/bin/env bash
# Fast, non-blocking Claude Code Stop hook that queues the detached Product Diary
# sidecar when a repo under ~/projects has new commits today without a blog draft yet.
set -uo pipefail

[ -n "${DIARY_DISABLE_STOP_HOOK:-}" ] && exit 0

DIARY_REPO=$(cd "$(dirname "$(readlink -f "$0" 2>/dev/null || echo "$0")")/.." && pwd)
# When installed via symlink in ~/.claude/hooks/, resolve back to ~/projects/product-diary
[ -f "$DIARY_REPO/bin/spawn-diary-draft.sh" ] || DIARY_REPO="$HOME/projects/product-diary"
[ -f "$DIARY_REPO/bin/spawn-diary-draft.sh" ] || exit 0

PROJECTS_ROOT=${DIARY_PROJECTS_ROOT:-$HOME/projects}
PAYLOAD=$(cat 2>/dev/null || true)

CWD=$(python3 -c '
import json, sys
try:
    d = json.loads(sys.argv[1])
    print(d.get("cwd", ""))
except Exception:
    pass
' "$PAYLOAD" 2>/dev/null || true)
[ -n "$CWD" ] && [ -d "$CWD" ] || exit 0

# Must be a project inside ~/projects/<name>
REAL_ROOT=$(cd "$PROJECTS_ROOT" 2>/dev/null && pwd) || exit 0
REAL_CWD=$(cd "$CWD" 2>/dev/null && pwd) || exit 0
case "$REAL_CWD" in
  "$REAL_ROOT"/*) ;;
  *) exit 0 ;;
esac

REL=${REAL_CWD#"$REAL_ROOT"/}
PROJ_NAME=${REL%%/*}
PROJ_DIR="$REAL_ROOT/$PROJ_NAME"
[ "$PROJ_NAME" = "product-diary" ] && exit 0

# Must be a git repo with >=1 non-merge commit dated today
git -C "$PROJ_DIR" rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit 0
TODAY=$(date +%F)
COMMITS_TODAY=$(git -C "$PROJ_DIR" log --no-merges --since="${TODAY} 00:00:00" --oneline 2>/dev/null | wc -l | tr -d ' ')
[ "${COMMITS_TODAY:-0}" -ge 1 ] || exit 0

# Skip if a dated draft directory already exists today
if compgen -G "$PROJ_DIR/content/blog/${TODAY}-*" >/dev/null 2>&1 || compgen -G "$PROJ_DIR/blog/${TODAY}-*" >/dev/null 2>&1; then
  exit 0
fi

if [ -n "${DIARY_STOP_HOOK_DRY_RUN:-}" ]; then
  exec bash "$DIARY_REPO/bin/spawn-diary-draft.sh" --project "$PROJ_DIR" --date "$TODAY" --dry-run
fi

bash "$DIARY_REPO/bin/spawn-diary-draft.sh" --project "$PROJ_DIR" --date "$TODAY" --backend auto >/dev/null 2>&1 &
exit 0
