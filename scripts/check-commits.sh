#!/usr/bin/env bash
set -euo pipefail

# The PR checkout may be a synthetic merge. Check the original commits and
# the title separately so the squash commit is also suitable for release notes.
if [[ -n "${PR_TITLE:-}" ]]; then
  printf '%s\n' "$PR_TITLE" | npm run --silent commitlint
fi

if [[ -n "${BASE_SHA:-}" ]] && git cat-file -e "$BASE_SHA^{commit}" 2>/dev/null; then
  # Let commitlint report incomplete history in a shallow checkout.
  if git merge-base "$BASE_SHA" "$HEAD_SHA" >/dev/null ||
    [[ "$(git rev-parse --is-shallow-repository)" == true ]]; then
    exec npm run --silent commitlint -- --from "$BASE_SHA" --to "$HEAD_SHA"
  fi
fi

# First pushes and rewrites from the root have no common ancestor.
# Check every incoming commit, including the root.
npm run --silent commitlint -- --to "$HEAD_SHA"
