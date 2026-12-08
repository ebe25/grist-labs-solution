#!/usr/bin/env bash
# Build the image, run it on examples/<clip>, render the order to out/<clip>-solver.mp4, then run that clip's test.
# Usage: ./scripts/run-image.sh [clip]   (default: short-clips)
set -euo pipefail

clip="${1:-short-clips}"

docker build -t frame-order .
# tee keeps the solver order visible while to-mp4.sh consumes it
docker run --rm --network none -v "$PWD/examples/$clip:/frames:ro" frame-order \
  | tee /dev/stderr | ./scripts/to-mp4.sh "$clip" "$clip-solver"
node --test --test-name-pattern="^$clip$" "test/*.test.js"
