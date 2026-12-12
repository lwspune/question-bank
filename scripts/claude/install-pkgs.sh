#!/bin/bash
# SessionStart hook (.claude/settings.json): install packages in a Claude Code CLOUD session, so
# typecheck, lint and the tests run there without the laptop (owner, 2026-12-12).
#
# Does nothing on the laptop: CLAUDE_CODE_REMOTE is "true" only on the cloud VM.
# Skips the install while package.json, package-lock.json and this script are unchanged since the
# last good one, so a resumed session starts at once. Never runs `next build`: that prerenders
# ~3,400 pages from the PRODUCTION database (see .githooks/pre-push).

if [ "$CLAUDE_CODE_REMOTE" != "true" ]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR" || exit 1
hashes=node_modules/.install-pkgs.sha256

if ! sha256sum --check --status "$hashes" 2>/dev/null; then
  # Delete the old hashes first, so a failed install runs again next time.
  rm -f "$hashes"
  if npm ci --no-audit --no-fund; then
    sha256sum scripts/claude/install-pkgs.sh package.json package-lock.json > "$hashes" || rm -f "$hashes"
  fi
fi
exit 0
