#!/usr/bin/env bash
# Runs Lighthouse (mobile and desktop) on the main pages and prints one line per run.
# Usage: scripts/lighthouse.sh [base-url] [report-dir]
# Needs Google Chrome or Chromium; set CHROME_PATH if it is not found automatically.
set -euo pipefail

base=${1:-https://mikitahimpel.com}
out=${2:-lighthouse-reports}
pages=("/" "/writing/" "/writing/how-bundling-works/")
mkdir -p "$out"

summary='[
  (.categories | to_entries | map("\(.key)=\((.value.score * 100) | round)") | join(" ")),
  "LCP=" + .audits["largest-contentful-paint"].displayValue,
  "TBT=" + .audits["total-blocking-time"].displayValue,
  "CLS=" + .audits["cumulative-layout-shift"].displayValue
] | join("  ")'

for page in "${pages[@]}"; do
  name=$(echo "$page" | tr '/' '_' | sed 's/^_$/home/; s/^_//; s/_$//')
  for preset in mobile desktop; do
    report="$out/$name-$preset.json"
    flags=(--quiet --output=json --output-path="$report" --chrome-flags="--headless=new")
    if [ "$preset" = desktop ]; then
      flags+=(--preset=desktop)
    fi
    pnpm exec lighthouse "$base$page" "${flags[@]}"
    printf '%-28s %-8s %s\n' "$page" "$preset" "$(jq -r "$summary" "$report")"
  done
done
