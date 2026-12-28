#!/usr/bin/env bash
# Renders scripts/brand/og.html to public/og-image.png (1200×630). Needs agent-browser.
set -euo pipefail

here=$(cd "$(dirname "$0")" && pwd)
export AGENT_BROWSER_SESSION=brand-og

agent-browser set viewport 1200 630 1 >/dev/null
agent-browser open "file://$here/og.html" >/dev/null
agent-browser wait 500 >/dev/null
agent-browser screenshot "$here/../../public/og-image.png" >/dev/null
agent-browser close >/dev/null
