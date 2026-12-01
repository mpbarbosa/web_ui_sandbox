#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
PORT="${1:-8000}"
HOST="${2:-127.0.0.1}"

if ! [[ "$PORT" =~ ^[0-9]+$ ]] || (( PORT < 1 || PORT > 65535 )); then
  echo "Error: port must be an integer between 1 and 65535." >&2
  exit 1
fi

if command -v python3 >/dev/null 2>&1; then
  PYTHON_BIN="python3"
elif command -v python >/dev/null 2>&1; then
  PYTHON_BIN="python"
else
  echo "Error: python3 or python is required to run the local web server." >&2
  exit 1
fi

cd "$REPO_ROOT"

echo "Serving $(pwd) at http://${HOST}:${PORT}"
exec "$PYTHON_BIN" -m http.server "$PORT" --bind "$HOST"
