#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [ -x "./node_modules/.bin/electron" ]; then
  echo "[SELENE-L1] Masaüstü uygulaması (Electron) başlatılıyor..."
  exec ./node_modules/.bin/electron .
fi

echo "[SELENE-L1] Yerel sunucu başlatılıyor: http://127.0.0.1:4880"
if command -v xdg-open >/dev/null 2>&1; then
  (sleep 1 && xdg-open "http://127.0.0.1:4880" >/dev/null 2>&1 || true) &
elif command -v open >/dev/null 2>&1; then
  (sleep 1 && open "http://127.0.0.1:4880" >/dev/null 2>&1 || true) &
fi

exec node server/local-app-server.js
