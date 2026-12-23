#!/usr/bin/env bash
# Copies the site to publish into the given folder.
# After closing time, only the goodbye page is published.
set -euo pipefail

out="$1"
now="${NOW:-$(date +%s)}"
closes_at="$(cat docs/closes-at.txt)"

mkdir -p "$out"
if [ "$now" -ge "$closes_at" ]; then
  cp docs/closed.html "$out/index.html"
  echo "Closed: publishing the goodbye page only."
else
  cp -r docs/. "$out/"
  echo "Open: publishing the birthday page."
fi
