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

# One resolver for every tool: the folder a session opens in is often not the project (static/icons, packages/tui,
# even a draft's own folder).
IFS=$'\t' read -r REAL_CWD PROJ_NAME ALLOWED < <(node "$DIARY_REPO/bin/project-root.mjs" "$CWD" 2>/dev/null) || true
[ -n "${REAL_CWD:-}" ] || skip "outside-projects"
[ "$ALLOWED" = "ok" ] || skip "excluded:$PROJ_NAME"

# Where the autopilot is installed it writes the project up once the work goes quiet. Opening a session only
# tells it where to look, which is also how projects on the network drive get found.
mkdir -p "$LOG_DIR" 2>/dev/null || true
printf '%s\t%s\n' "$(date -u '+%FT%TZ')" "$REAL_CWD" >> "$LOG_DIR/opened.log" 2>/dev/null || true
if [ -f "${DIARY_AUTOPILOT_PLIST:-$HOME/Library/LaunchAgents/com.ian.product-diary-autopilot.plist}" ]; then
  skip "autopilot:$PROJ_NAME"
fi

HEAD_SHA=$(git -C "$REAL_CWD" rev-parse --short HEAD 2>/dev/null || echo none)
COMMITS_TODAY=$(git -C "$REAL_CWD" log --since=midnight --oneline 2>/dev/null | head -1)
# A dirty tree is often last week's work. Only files changed today count.
CHANGED_TODAY=$(find "$REAL_CWD" -maxdepth 4 -type f -newermt "$(date +%F) 00:00:00" -not -path '*/.*' -not -path '*/node_modules/*' \
  -not -path '*/content/*' 2>/dev/null | head -5 | wc -l | tr -d ' ')
if [ -z "$COMMITS_TODAY" ] && [ "${CHANGED_TODAY:-0}" -lt 5 ]; then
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
