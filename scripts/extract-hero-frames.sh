#!/usr/bin/env bash
set -euo pipefail

# Extract a lightweight WebP frame sequence for the scroll-scrubbed hero.
# Usage:
#   ./scripts/extract-hero-frames.sh path/to/flythrough.mp4
# Optional overrides:
#   FRAME_COUNT=120 WIDTH=1280 QUALITY=80 ./scripts/extract-hero-frames.sh path/to/flythrough.mp4

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${1:-}"
OUT_DIR="${OUT_DIR:-$ROOT/public/hero-frames}"
FRAME_COUNT="${FRAME_COUNT:-120}"
WIDTH="${WIDTH:-1280}"
QUALITY="${QUALITY:-80}"

if [[ -z "$SRC" ]]; then
  echo "Usage: $0 path/to/flythrough.mp4" >&2
  exit 1
fi

if [[ ! -f "$SRC" ]]; then
  echo "Video not found: $SRC" >&2
  exit 1
fi

if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "ffmpeg is required to extract hero frames." >&2
  exit 1
fi

mkdir -p "$OUT_DIR"
rm -f "$OUT_DIR"/frame-*.webp

DURATION="$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$SRC")"
FPS="$(awk -v frames="$FRAME_COUNT" -v duration="$DURATION" 'BEGIN { printf "%.6f", frames / duration }')"

ffmpeg -y -i "$SRC" \
  -vf "fps=${FPS},scale=${WIDTH}:-2:flags=lanczos" \
  -frames:v "$FRAME_COUNT" \
  -c:v libwebp \
  -quality "$QUALITY" \
  -compression_level 6 \
  -start_number 1 \
  "$OUT_DIR/frame-%04d.webp"

COUNT="$(find "$OUT_DIR" -name 'frame-*.webp' | wc -l | tr -d ' ')"
echo "Wrote ${COUNT} frames to ${OUT_DIR}"
