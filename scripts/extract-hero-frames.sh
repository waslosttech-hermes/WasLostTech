#!/usr/bin/env bash
set -euo pipefail

# Extract a lightweight WebP frame sequence for the scroll-scrubbed hero.
# Usage:
#   ./scripts/extract-hero-frames.sh path/to/flythrough.mp4
# Optional overrides:
#   FRAME_COUNT=120 WIDTH=1280 QUALITY=80 ./scripts/extract-hero-frames.sh path/to/flythrough.mp4
#   TARGET_SIZE=30000 ./scripts/extract-hero-frames.sh path/to/flythrough.mp4
# TARGET_SIZE is a per-frame byte budget used with cwebp when available.

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${1:-}"
OUT_DIR="${OUT_DIR:-$ROOT/public/hero-frames}"
FRAME_COUNT="${FRAME_COUNT:-120}"
WIDTH="${WIDTH:-1280}"
QUALITY="${QUALITY:-80}"
TARGET_SIZE="${TARGET_SIZE:-}"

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

if [[ -n "$TARGET_SIZE" ]]; then
  if ! command -v cwebp >/dev/null 2>&1; then
    echo "cwebp is required when TARGET_SIZE is set." >&2
    exit 1
  fi

  TMP_DIR="$(mktemp -d)"
  trap 'rm -rf "$TMP_DIR"' EXIT

  ffmpeg -y -i "$SRC" \
    -vf "fps=${FPS},scale=${WIDTH}:-2:flags=lanczos" \
    -frames:v "$FRAME_COUNT" \
    -start_number 1 \
    "$TMP_DIR/frame-%04d.png"

  shopt -s nullglob
  for png in "$TMP_DIR"/frame-*.png; do
    base="$(basename "$png" .png)"
    cwebp -quiet -size "$TARGET_SIZE" -m 6 -af -sharp_yuv -mt -pass 10 \
      "$png" -o "$OUT_DIR/${base}.webp"
  done
else
  ffmpeg -y -i "$SRC" \
    -vf "fps=${FPS},scale=${WIDTH}:-2:flags=lanczos" \
    -frames:v "$FRAME_COUNT" \
    -c:v libwebp \
    -quality "$QUALITY" \
    -compression_level 6 \
    -start_number 1 \
    "$OUT_DIR/frame-%04d.webp"
fi

COUNT="$(find "$OUT_DIR" -name 'frame-*.webp' | wc -l | tr -d ' ')"
BYTES="$(find "$OUT_DIR" -name 'frame-*.webp' -printf '%s\n' | awk '{ total += $1 } END { print total + 0 }')"
echo "Wrote ${COUNT} frames to ${OUT_DIR} (${BYTES} bytes)"
