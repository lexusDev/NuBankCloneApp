#!/usr/bin/env bash
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"

echo "Starting backend..."
(cd "$ROOT/backend" && npm run dev) &
BACKEND_PID=$!

echo "Starting mobile..."
(cd "$ROOT/mobile" && npx expo start) &
MOBILE_PID=$!

trap 'kill $BACKEND_PID $MOBILE_PID 2>/dev/null' EXIT
wait
