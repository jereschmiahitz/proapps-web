#!/bin/sh
# Builds one site into dist/<site>/: the site's own folder plus shared/ served at /shared/.
# Usage: sh scripts/build.sh protrade      (Cloudflare Pages: build command, output dist/protrade)
set -eu
site="${1:?Which site? e.g. sh scripts/build.sh protrade}"
cd "$(dirname "$0")/.."
[ -d "sites/$site" ] || { echo "No folder sites/$site"; exit 1; }
rm -rf "dist/$site"
mkdir -p "dist/$site"
cp -R "sites/$site/." "dist/$site/"
cp -R shared "dist/$site/shared"
find "dist/$site" -name .gitkeep -delete
echo "Built dist/$site"
