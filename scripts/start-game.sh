#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$PROJECT_DIR"

echo "=============================================="
echo "  ChronoStates AI"
echo "=============================================="
echo ""
echo "Project: $PROJECT_DIR"
echo ""

if ! command -v npm >/dev/null 2>&1; then
  echo "Error: npm is not installed. Install Node.js 20+ first."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "Installing dependencies (first run only)..."
  npm install
  echo ""
fi

echo "Starting game server..."
echo "  Game:      http://localhost:5173"
echo "  LM Studio: http://127.0.0.1:1234 (optional, for AI)"
echo ""
echo "Keep this window open while playing."
echo "Press Ctrl+C to stop the server."
echo ""

(
  sleep 2
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "http://localhost:5173" >/dev/null 2>&1 || true
  elif command -v sensible-browser >/dev/null 2>&1; then
    sensible-browser "http://localhost:5173" >/dev/null 2>&1 || true
  fi
) &

npm run dev -- --host 127.0.0.1 --port 5173
