#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
DESKTOP_DIR="${XDG_DESKTOP_DIR:-$HOME/Desktop}"

mkdir -p "$DESKTOP_DIR"

LAUNCHER_PATH="$DESKTOP_DIR/ChronoStates-AI.desktop"
TEMPLATE_PATH="$PROJECT_DIR/desktop/ChronoStates-AI.desktop"

sed "s|__PROJECT_DIR__|$PROJECT_DIR|g" "$TEMPLATE_PATH" > "$LAUNCHER_PATH"
chmod +x "$PROJECT_DIR/scripts/start-game.sh"
chmod +x "$LAUNCHER_PATH"

echo "Desktop launcher created:"
echo "  $LAUNCHER_PATH"
echo ""
echo "Double-click 'ChronoStates AI' on your desktop to play."
echo "If the icon does not start, run once:"
echo "  chmod +x \"$LAUNCHER_PATH\""
echo "  $PROJECT_DIR/scripts/start-game.sh"
