#!/usr/bin/env bash
# Read frame filenames (one per line) from stdin, encode them in that order to out/<name>.mp4.
# Usage: <order> | ./scripts/to-mp4.sh <clip> [name] [fps]
#   docker run --rm --network none -v "$PWD/examples/run-circles:/frames:ro" frame-order \
#     | ./scripts/to-mp4.sh run-circles run-circles-solver
#   ./scripts/to-mp4.sh run-circles < examples/run-circles.expected.txt
set -euo pipefail

clip="${1:?usage: to-mp4.sh <clip> [name] [fps]}"
name="${2:-$clip}"
fps="${3:-12}"
dir="examples/$clip"

mkdir -p out
while IFS= read -r frame; do
  [[ -z "$frame" ]] && continue
  cat "$dir/$frame"
done | ffmpeg -y -loglevel error -f image2pipe -framerate "$fps" -c:v png -i - \
  -c:v libx264 -pix_fmt yuv420p -vf "pad=ceil(iw/2)*2:ceil(ih/2)*2" "out/$name.mp4"

echo "out/$name.mp4"
