#!/usr/bin/env bash
set -euo pipefail

DRY_RUN=0
if [[ "${1:-}" == "--dry-run" ]]; then
  DRY_RUN=1
fi

APT_PACKAGES=(fzf bat fd-find ripgrep tree curl)

echo "Plan for Ubuntu / WSL:"
echo "  1. apt packages: ${APT_PACKAGES[*]}"
echo "  2. zoxide: official install script -> ~/.local/bin/zoxide"
echo "  3. Note: Ubuntu installs bat as 'batcat' and fd as 'fdfind' — kit modules handle both automatically."

if [[ "$DRY_RUN" -eq 1 ]]; then
  echo "[dry-run] Would run: sudo apt-get update && sudo apt-get install -y ${APT_PACKAGES[*]}"
  echo "[dry-run] Would install zoxide via https://raw.githubusercontent.com/ajeetdsouza/zoxide/main/install.sh"
  exit 0
fi

sudo apt-get update
sudo apt-get install -y "${APT_PACKAGES[@]}"

if ! command -v zoxide >/dev/null 2>&1 && [[ ! -x "${HOME}/.local/bin/zoxide" ]]; then
  curl -sSfL https://raw.githubusercontent.com/ajeetdsouza/zoxide/main/install.sh | sh
else
  echo "zoxide is already installed."
fi

echo "Done. Next step: bash ./scripts/apply-safe.sh --shell bash  (or --shell zsh)"
