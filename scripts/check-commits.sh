#!/usr/bin/env bash
set -euo pipefail

# The PR checkout may be a synthetic merge. Check the original commits and
# the title separately so the squash commit is also suitable for release notes.
if [[ -n "${PR_TITLE:-}" ]]; then
  printf '%s\n' "$PR_TITLE" | npm run --silent commitlint
fi

if [[ -n "${BASE_SHA:-}" ]] && git cat-file -e "$BASE_SHA^{commit}" 2>/dev/null; then
  npm run --silent commitlint -- --from "$BASE_SHA" --to "$HEAD_SHA"
else
  # The first push has no parent. Include the root commit in this case.
  npm run --silent commitlint -- --to "$HEAD_SHA"
fi
