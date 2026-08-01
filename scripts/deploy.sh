#!/usr/bin/env bash
# Build the static export and publish it to the gh-pages branch.
#
#   npm run deploy
#
# GitHub Pages serves this repo from /doubass_ws, so the build needs that
# prefix (see src/lib/asset.ts). Pushing to `main` also triggers the same
# deploy via .github/workflows/deploy.yml — this script is the manual path.
set -euo pipefail

REPO_SSH="git@github.com:Ayangoel17/doubass_ws.git"
BASE_PATH="/doubass_ws"
SSH_KEY="$HOME/.ssh/id_ed25519_ayan"

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

echo "▸ building with basePath=$BASE_PATH"
rm -rf out
NEXT_PUBLIC_BASE_PATH="$BASE_PATH" npx next build

echo "▸ publishing out/ to gh-pages"
cd out
touch .nojekyll
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="Ayan Goel" -c user.email="goelayan16@gmail.com" \
  commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
GIT_SSH_COMMAND="ssh -i $SSH_KEY -o IdentitiesOnly=yes" \
  git push -q --force "$REPO_SSH" gh-pages
rm -rf .git

echo "▸ live in ~1 min: https://ayangoel17.github.io/doubass_ws/"
