#!/usr/bin/env sh
# Build for alchemy.run.ts: docs/ (the committed Hugo output) under .site/blog,
# so asset paths match the /blog/ URLs.
set -eu
cd "$(dirname "$0")/.."
rm -rf .site
mkdir -p .site
cp -r docs .site/blog
