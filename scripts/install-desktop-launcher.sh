#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

if [ "${CI:-}" = "true" ] || [ "${CI:-}" = "1" ]; then
  exit 0
fi

if [ ! -d "$PROJECT_DIR" ]; then
  exit 0
fi

DESKTOP_DIR="${XDG_DESKTOP_DIR:-$HOME/Desktop}"

if [ -z "${HOME:-}" ] || [ ! -d "$HOME" ]; then
  exit 0
fi

mkdir -p "$DESKTOP_DIR"

TEMPLATE_PATH="$PROJECT_DIR/desktop/ChronoStates-AI.desktop"
LAUNCHER_PATH="$DESKTOP_DIR/ChronoStates-AI.desktop"

if [ ! -f "$TEMPLATE_PATH" ]; then
  exit 0
fi

chmod +x "$PROJECT_DIR/scripts/start-game.sh" 2>/dev/null || true

sed "s|__PROJECT_DIR__|$PROJECT_DIR|g" "$TEMPLATE_PATH" > "$LAUNCHER_PATH"
chmod +x "$LAUNCHER_PATH" 2>/dev/null || true

if command -v gio >/dev/null 2>&1; then
  gio set "$LAUNCHER_PATH" metadata::trusted true 2>/dev/null || true
fi

if [ "${CHRONO_STATES_SETUP_VERBOSE:-}" = "1" ]; then
  echo "Desktop shortcut: $LAUNCHER_PATH"
fi

exit 0
