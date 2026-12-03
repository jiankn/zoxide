#!/usr/bin/env bash
set -euo pipefail

DRY_RUN=0
if [[ "${1:-}" == "--dry-run" ]]; then
  DRY_RUN=1
fi

if ! command -v brew >/dev/null 2>&1; then
  echo "Homebrew is required on macOS. Install from https://brew.sh first." >&2
  exit 1
fi

PACKAGES=(zoxide fzf eza bat fd ripgrep)
MISSING=()

for pkg in "${PACKAGES[@]}"; do
  if ! brew list --formula "$pkg" >/dev/null 2>&1; then
    MISSING+=("$pkg")
  fi
done

if [[ "${#MISSING[@]}" -eq 0 ]]; then
  echo "All recommended Homebrew packages are already installed."
  exit 0
fi

echo "Missing Homebrew packages: ${MISSING[*]}"
if [[ "$DRY_RUN" -eq 1 ]]; then
  echo "[dry-run] Would run: brew install ${MISSING[*]}"
  exit 0
fi

brew install "${MISSING[@]}"
echo "Done. Next step: bash ./scripts/apply-safe.sh --shell zsh"
