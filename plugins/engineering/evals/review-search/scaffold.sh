#!/usr/bin/env bash
set -euo pipefail
here="$(dirname "$0")"
git init -q -b main .
git config user.name "Eval"
git config user.email "eval@example.com"
cp -R "$here/base/." .
git add -A
git commit -qm "Contacts list and search spec"
git update-ref refs/remotes/origin/main HEAD
git symbolic-ref refs/remotes/origin/HEAD refs/remotes/origin/main
git checkout -qb contact-search
cp -R "$here/change/." .
git add -A
git commit -qm "Add contact search"
