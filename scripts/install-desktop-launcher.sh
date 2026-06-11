#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
DESKTOP_DIR="${XDG_DESKTOP_DIR:-$HOME/Desktop}"

mkdir -p "$DESKTOP_DIR"

install_launcher() {
  local template_name="$1"
  local output_name="$2"
  local template_path="$PROJECT_DIR/desktop/$template_name"
  local launcher_path="$DESKTOP_DIR/$output_name"

  sed "s|__PROJECT_DIR__|$PROJECT_DIR|g" "$template_path" > "$launcher_path"
  chmod +x "$launcher_path"
  echo "  $launcher_path"
}

chmod +x "$PROJECT_DIR/scripts/start-game.sh"

echo "Desktop labels created:"
install_launcher "ChronoStates-AI.desktop" "ChronoStates-AI.desktop"
install_launcher "ChronoStates-AI-Guide.desktop" "ChronoStates-AI-Guide.desktop"
echo ""
echo "On your desktop:"
echo "  • ChronoStates AI — Играть"
echo "  • ChronoStates — инструкция LM Studio"
