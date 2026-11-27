#!/bin/sh
# 📡 Signals → https://194-242-56-10.sslip.io/m/gh

set -eu

cd "$(dirname "$0")/../.."
exec bun run e2e --platform ios "$@"
