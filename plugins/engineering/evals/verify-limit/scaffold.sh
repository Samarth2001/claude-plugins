#!/usr/bin/env bash
set -euo pipefail
here="$(dirname "$0")"
git init -q -b main .
git config user.name "Eval"
git config user.email "eval@example.com"
cp -R "$here/base/." .
git add -A
git commit -qm "Todo list"
git update-ref refs/remotes/origin/main HEAD
git symbolic-ref refs/remotes/origin/HEAD refs/remotes/origin/main
git checkout -qb list-limit
cp -R "$here/change/." .
git add -A
git commit -qm "Add --limit to list"
