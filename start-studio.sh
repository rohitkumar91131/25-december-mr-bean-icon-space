#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
PORT="${PORT:-4101}"
echo "Starting Mr. Bean Icon & Theme Studio on http://localhost:${PORT} ..."
exec node studio/server.mjs
