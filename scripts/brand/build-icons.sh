#!/usr/bin/env bash
# Regenerates favicon.svg, mark.svg, favicon.ico and apple-touch-icon.png in public/.
# Needs python3 and rsvg-convert.
set -euo pipefail

here=$(cd "$(dirname "$0")" && pwd)
public="$here/../../public"
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT

python3 "$here/mark.py" "$public" "$scratch"

for size in 16 32 48; do
  rsvg-convert -w "$size" -h "$size" "$public/favicon.svg" -o "$scratch/$size.png"
done
python3 "$here/ico.py" "$public/favicon.ico" "$scratch/16.png" "$scratch/32.png" "$scratch/48.png"

rsvg-convert -w 180 -h 180 "$scratch/touch.svg" -o "$public/apple-touch-icon.png"
