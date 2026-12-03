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
      echo "Usage: bash ./scripts/rollback.sh --shell <zsh|bash> [--profile /path/to/rc]" >&2
      exit 1
      ;;
  esac
done

if [[ "$SHELL_NAME" != "zsh" && "$SHELL_NAME" != "bash" ]]; then
  echo "Please specify --shell zsh or --shell bash" >&2
  exit 1
fi

BACKUP_DIR="${HOME}/.config/terminal-nav-kit/backups"
LATEST_FILE="${BACKUP_DIR}/latest-${SHELL_NAME}.txt"

if [[ -n "$PROFILE_OVERRIDE" ]]; then
  PROFILE_FILE="$PROFILE_OVERRIDE"
elif [[ "$SHELL_NAME" == "zsh" ]]; then
  PROFILE_FILE="${ZDOTDIR:-$HOME}/.zshrc"
else
  PROFILE_FILE="${HOME}/.bashrc"
fi

if [[ ! -f "$LATEST_FILE" ]]; then
  echo "No backup record found at ${LATEST_FILE}." >&2
  exit 1
fi

BACKUP_PATH="$(cat "$LATEST_FILE")"
if [[ ! -f "$BACKUP_PATH" ]]; then
  echo "Recorded backup file does not exist: ${BACKUP_PATH}" >&2
  exit 1
fi

cp "$BACKUP_PATH" "$PROFILE_FILE"
echo "Restored ${PROFILE_FILE} from ${BACKUP_PATH}."
echo "Open a fresh ${SHELL_NAME} session to confirm."
