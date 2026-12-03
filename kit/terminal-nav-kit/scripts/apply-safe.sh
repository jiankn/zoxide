#!/usr/bin/env bash
set -euo pipefail

SHELL_NAME=""
PROFILE_OVERRIDE=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --shell)
      SHELL_NAME="${2:-}"
      shift 2
      ;;
    --profile)
      PROFILE_OVERRIDE="${2:-}"
      shift 2
      ;;
    *)
      echo "Usage: bash ./scripts/apply-safe.sh --shell <zsh|bash> [--profile /path/to/rc]" >&2
      exit 1
      ;;
  esac
done

if [[ "$SHELL_NAME" != "zsh" && "$SHELL_NAME" != "bash" ]]; then
  echo "Please specify --shell zsh or --shell bash" >&2
  exit 1
fi

KIT_ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)"
INSTALL_DIR="${HOME}/.config/terminal-nav-kit"
BACKUP_DIR="${INSTALL_DIR}/backups"
MARKER_BEGIN="# >>> terminal-nav-kit >>>"
MARKER_END="# <<< terminal-nav-kit <<<"

if [[ -n "$PROFILE_OVERRIDE" ]]; then
  PROFILE_FILE="$PROFILE_OVERRIDE"
elif [[ "$SHELL_NAME" == "zsh" ]]; then
  PROFILE_FILE="${ZDOTDIR:-$HOME}/.zshrc"
else
  PROFILE_FILE="${HOME}/.bashrc"
fi

LOADER_REL="shells/zsh/loader.zsh"
if [[ "$SHELL_NAME" == "bash" ]]; then
  LOADER_REL="shells/bash/loader.sh"
fi

mkdir -p "${INSTALL_DIR}/shells" "${BACKUP_DIR}"
cp -R "${KIT_ROOT}/shells/${SHELL_NAME}" "${INSTALL_DIR}/shells/"

touch "$PROFILE_FILE"
STAMP="$(date +%Y%m%d-%H%M%S)"
BACKUP_FILE="${BACKUP_DIR}/$(basename "$PROFILE_FILE").${STAMP}.bak"
cp "$PROFILE_FILE" "$BACKUP_FILE"
printf '%s\n' "$BACKUP_FILE" > "${BACKUP_DIR}/latest-${SHELL_NAME}.txt"

if grep -Fq "$MARKER_BEGIN" "$PROFILE_FILE"; then
  echo "Loader block already exists in ${PROFILE_FILE}. Updated module files in ${INSTALL_DIR}/shells/${SHELL_NAME}."
  echo "Backup saved to: ${BACKUP_FILE}"
  exit 0
fi

{
  printf '\n%s\n' "$MARKER_BEGIN"
  printf 'if [ -r "%s/%s" ]; then\n' "$INSTALL_DIR" "$LOADER_REL"
  printf '  source "%s/%s"\n' "$INSTALL_DIR" "$LOADER_REL"
  printf 'fi\n'
  printf '%s\n' "$MARKER_END"
} >> "$PROFILE_FILE"

echo "Attached terminal-nav-kit (${SHELL_NAME}) to: ${PROFILE_FILE}"
echo "Original profile backed up to: ${BACKUP_FILE}"
echo "Next: open a fresh shell and run: bash ./scripts/verify-kit.sh --shell ${SHELL_NAME}"
