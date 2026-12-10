#!/usr/bin/env bash
set -euo pipefail
cp -R "$(dirname "$0")/app/." .
git init -q -b main .
git config user.name "Eval"
git config user.email "eval@example.com"
git add -A
git commit -qm "Cart subtotal"
