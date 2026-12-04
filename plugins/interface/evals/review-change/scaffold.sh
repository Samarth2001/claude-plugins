#!/usr/bin/env bash
# Builds a repository whose branch changes the settings page: base/ is main,
# change/ is one commit on top of it.
set -euo pipefail
here="$(dirname "$0")"
git init -q -b main .
git config user.name "Eval"
git config user.email "eval@example.com"
cp -R "$here/base/." .
git add -A
git commit -qm "Settings page"
git update-ref refs/remotes/origin/main HEAD
git symbolic-ref refs/remotes/origin/HEAD refs/remotes/origin/main
git checkout -qb compact-settings
cp -R "$here/change/." .
git add -A
git commit -qm "Compact settings layout"
