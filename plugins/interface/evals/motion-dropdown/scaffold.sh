#!/usr/bin/env bash
# Copies the sample app into the run's empty workspace.
set -euo pipefail
cp -R "$(dirname "$0")/app" .
