#!/usr/bin/env bash
set -euo pipefail

SHELL_NAME="${1:-}"
if [[ "$SHELL_NAME" == "--shell" ]]; then
  SHELL_NAME="${2:-}"
fi
SHELL_NAME="${SHELL_NAME:-zsh}"

echo "=== Terminal Navigation Starter Kit Verification (${SHELL_NAME}) ==="
echo "Date: $(date -u +%Y-%m-%dT%H:%M:%SZ)"

for cmd in zoxide fzf eza bat batcat fd fdfind rg; do
  if command -v "$cmd" >/dev/null 2>&1; then
    printf '[ok]      %-8s -> %s\n' "$cmd" "$(command -v "$cmd")"
  else
    printf '[missing] %-8s (optional unless zoxide)\n' "$cmd"
  fi
done

if ! command -v zoxide >/dev/null 2>&1; then
  echo "[fail] zoxide is not on PATH. Check 00-path.${SHELL_NAME} or reinstall zoxide." >&2
  exit 1
fi

echo "zoxide version: $(zoxide --version)"

# Real non-false-positive database test in an isolated temporary _ZO_DATA_DIR.
# Uses a partial-name query from a DIFFERENT directory so a same-name child directory
# can never produce a false pass.
TMP_ROOT="$(mktemp -d)"
trap 'rm -rf "$TMP_ROOT"' EXIT

TARGET_DIR="${TMP_ROOT}/alpha-workspace/service-billing-api"
OTHER_DIR="${TMP_ROOT}/elsewhere"
DB_DIR="${TMP_ROOT}/zo-db"
mkdir -p "$TARGET_DIR" "$OTHER_DIR" "$DB_DIR"

export _ZO_DATA_DIR="$DB_DIR"
zoxide add "$TARGET_DIR"
MATCH="$(cd "$OTHER_DIR" && zoxide query billing)"

if [[ "$MATCH" == "$TARGET_DIR" ]]; then
  echo "[pass] Isolated partial-name query resolved: 'billing' -> $MATCH"
else
  echo "[fail] Expected '$TARGET_DIR', got '$MATCH'" >&2
  exit 1
fi

if command -v fzf >/dev/null 2>&1; then
  echo "[ok] fzf version: $(fzf --version)"
else
  echo "[warn] fzf not installed — 'zi' interactive picker will not run until fzf is installed."
fi

echo "=== Verification complete ==="
