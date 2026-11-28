#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="/home/antigravity/daily-youtube"
MANIFEST="/home/antigravity/faceless-shorts/output/weekly-batch/weekly_manifest.json"
MSG="${1:-Add verified Stickadox Shorts to 28-day drip queue}"

cd "${REPO_DIR}"
git pull --rebase origin main
python3 /home/antigravity/faceless-shorts/scripts/build_drip_queue.py "${MANIFEST}" "${REPO_DIR}"
git add -A weekly-batch/
if git diff --cached --quiet; then
  echo "[sync] No new videos to push."
  exit 0
fi
git commit -m "${MSG}"
git push origin main
echo "[sync] Pushed cleanly to origin/main!"
