#!/usr/bin/env sh
set -eu

PROJECT_NAME="${1:-}"
TEMPLATE="${2:-frontend}"
INSTALL_FLAG="${3:-}"

if [ -z "$PROJECT_NAME" ]; then
  echo "Usage: ./scripts/create-template.sh <project-name> [frontend|fullstack] [--install]"
  exit 1
fi

if [ "$TEMPLATE" != "frontend" ] && [ "$TEMPLATE" != "fullstack" ]; then
  echo "Template must be frontend or fullstack"
  exit 1
fi

if [ "$INSTALL_FLAG" = "--install" ]; then
  node ./bin/create-adaptive-react-template.mjs "$PROJECT_NAME" --template "$TEMPLATE" --yes --install
else
  node ./bin/create-adaptive-react-template.mjs "$PROJECT_NAME" --template "$TEMPLATE" --yes
fi
