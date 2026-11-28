#!/usr/bin/env bash
set -euo pipefail

SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "[setup] Checking Stickadox renderer dependencies in ${SKILL_DIR}..."

if ! command -v ffmpeg >/dev/null 2>&1 || ! command -v ffprobe >/dev/null 2>&1; then
  echo "[setup] Installing ffmpeg and fonts-inter..."
  sudo apt-get update -qq
  sudo apt-get install -y -qq ffmpeg fonts-inter fonts-dejavu-core
fi

if ! python3 -c "import edge_tts, numpy, scipy" >/dev/null 2>&1; then
  echo "[setup] Installing edge-tts, numpy, scipy..."
  pip install -q edge-tts numpy scipy
fi

if [ ! -d "${SKILL_DIR}/node_modules/puppeteer-core" ]; then
  echo "[setup] Installing puppeteer-core..."
  (cd "${SKILL_DIR}" && npm install --no-audit --no-fund)
fi

CHROME_BIN="$(command -v google-chrome || command -v chromium || command -v chromium-browser || true)"
if [ -z "${CHROME_BIN}" ]; then
  echo "[setup] WARNING: Chrome/Chromium not found on PATH. Install Google Chrome or set PUPPETEER_EXECUTABLE_PATH."
  exit 1
fi

echo "[setup] All set! Chrome=${CHROME_BIN}, FFmpeg=$(ffmpeg -version | head -n 1)"
