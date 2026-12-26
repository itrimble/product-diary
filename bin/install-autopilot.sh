#!/usr/bin/env bash
# Install the blog autopilot on the Mac where the work happens. Run from any checkout:  bash bin/install-autopilot.sh
# It runs from its own clone of main, so a half-edited checkout can never be what publishes. Run again to update.
set -euo pipefail
REPO=$(cd "$(dirname "$0")/.." && pwd)
LABEL=com.ian.product-diary-autopilot
HOMEDIR="$HOME/.local/share/product-diary-autopilot"
CONFIG="$HOME/.config/product-diary/autopilot.json"
for tool in node git gh claude tesseract magick rsvg-convert ffmpeg timeout; do
  command -v "$tool" >/dev/null || { echo "$tool is missing" >&2; exit 1; }
done
[ -f "$HOME/.config/product-diary/attest_key" ] || { echo "this Mac has no signing key; run bin/mini-attest-setup.sh" >&2; exit 1; }
[ -d "$HOMEDIR/.git" ] || git clone -q "$(git -C "$REPO" remote get-url origin)" "$HOMEDIR"
git -C "$HOMEDIR" fetch -q origin
git -C "$HOMEDIR" checkout -q -f --detach origin/main
( cd "$HOMEDIR" && npm ci --silent )
mkdir -p "$HOME/Library/Logs/product-diary" "$HOME/Library/LaunchAgents" "$(dirname "$CONFIG")"
# Only drafts dated from the day after installation publish by themselves. The backlog waits for Ian.
[ -f "$CONFIG" ] || printf '{\n  "enabled": true,\n  "since": "%s",\n  "exclude": []\n}\n' "$(date -v+1d +%F)" > "$CONFIG"
DEST="$HOME/Library/LaunchAgents/$LABEL.plist"
install -m 644 "$HOMEDIR/bin/$LABEL.plist" "$DEST"
plutil -lint "$DEST" >/dev/null
launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$DEST"
echo "installed $LABEL from $(git -C "$HOMEDIR" rev-parse --short HEAD), every 30 minutes"
node "$HOMEDIR/bin/diary-autopilot.mjs" status
