#!/usr/bin/env bash
# Build and render the Edo canal concept still (480x270 internal -> 1920x1080, nearest-neighbour x4).
# The pixelcore engine (MIT, ~/.claude/skills/pixelcore) is copied into the BUILD folder only, never into this repo folder.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
S="${PIXELCORE:-$HOME/.claude/skills/pixelcore}"
OUT="${OUT:-$HERE/../../../output/concepts/history/b-edo}"
WORK="$OUT/work"
mkdir -p "$OUT"
node "$S/scripts/new-project.mjs" "$WORK" --kind still --size 480x270 --force >/dev/null
cp "$HERE/main.js" "$HERE/edo.js" "$HERE/brief.json" "$HERE/index.html" "$WORK/"
cd "$WORK"
node "$S/scripts/refkit.mjs" plan --brief brief.json --out plan.json >/dev/null
PORT="${PX_PORT:-8824}"; export PX_PORT="$PORT"
node "$S/scripts/serve.mjs" --port "$PORT" --detach >/dev/null
node "$S/scripts/shot.mjs" index.html --out "$OUT/edo-rain-canal.png" --t 0 --scale 4 --strict
sips -z 180 320 "$OUT/edo-rain-canal.png" --out "$OUT/thumb-320x180.png" >/dev/null 2>&1 || true
echo "wrote $OUT/edo-rain-canal.png"
