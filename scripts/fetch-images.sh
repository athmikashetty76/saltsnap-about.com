#!/usr/bin/env bash
# Downloads the placeholder originals referenced in process-images.mjs into .image-cache/
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .image-cache
for id in $(grep -oE '"1[0-9]+-[0-9a-f]+"' scripts/process-images.mjs | tr -d '"' | sort -u); do
  [ -s ".image-cache/$id.jpg" ] || curl -fsS --max-time 60 -o ".image-cache/$id.jpg" "https://images.unsplash.com/photo-$id?w=2600&q=90&fm=jpg"
done
echo "Cached $(ls .image-cache | wc -l) originals"
