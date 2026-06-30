#!/usr/bin/env sh
set -eu

REPO_URL="${1:-}"
PROJECT_NAME="${2:-}"
TEMPLATE="${3:-frontend}"
INSTALL_FLAG="${4:-}"
BRANCH="${5:-main}"

if [ -z "$REPO_URL" ] || [ -z "$PROJECT_NAME" ]; then
  echo "Usage: ./scripts/bootstrap-from-git.sh <repo-url> <project-name> [frontend|fullstack] [--install] [branch]"
  exit 1
fi

if [ "$TEMPLATE" != "frontend" ] && [ "$TEMPLATE" != "fullstack" ]; then
  echo "Template must be frontend or fullstack"
  exit 1
fi

if [ "$INSTALL_FLAG" = "--install" ]; then
  node ./scripts/bootstrap-from-git.mjs "$REPO_URL" "$PROJECT_NAME" "$TEMPLATE" --install --branch "$BRANCH"
else
  node ./scripts/bootstrap-from-git.mjs "$REPO_URL" "$PROJECT_NAME" "$TEMPLATE" --branch "$BRANCH"
fi
