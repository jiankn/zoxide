# 30-workflows.zsh — Practical zoxide + fzf developer workflow helpers

# ze [query] — Jump to a zoxide match and open it in your editor (Cursor / VS Code / $EDITOR)
ze() {
  if ! command -v zoxide >/dev/null 2>&1; then
    echo "zoxide is not installed." >&2
    return 1
  fi

  local target
  if [[ $# -gt 0 ]]; then
    target="$(zoxide query -- "$@" 2>/dev/null)" || return 1
  else
    target="$(zoxide query -i 2>/dev/null)" || return 0
  fi
  [[ -n "$target" ]] || return 0

  if command -v cursor >/dev/null 2>&1; then
    cursor "$target"
  elif command -v code >/dev/null 2>&1; then
    code "$target"
  elif [[ -n "${EDITOR:-}" ]]; then
    "$EDITOR" "$target"
  else
    echo "$target"
  fi
}

# zt [query] — Jump to a directory via zoxide and attach/create a matching tmux session
zt() {
  if ! command -v tmux >/dev/null 2>&1; then
    echo "tmux is not installed." >&2
    return 1
  fi

  local target session_name
  if [[ $# -gt 0 ]]; then
    target="$(zoxide query -- "$@" 2>/dev/null)" || return 1
  else
    target="$(zoxide query -i 2>/dev/null)" || return 0
  fi
  [[ -n "$target" ]] || return 0

  session_name="$(basename "$target" | tr '.: ' '___')"
  if ! tmux has-session -t "=${session_name}" 2>/dev/null; then
    tmux new-session -ds "$session_name" -c "$target"
  fi

  if [[ -n "${TMUX:-}" ]]; then
    tmux switch-client -t "=${session_name}"
  else
    tmux attach-session -t "=${session_name}"
  fi
}

# zg — Jump to the root directory of the current git repository
zg() {
  local root
  root="$(git rev-parse --show-toplevel 2>/dev/null)" || {
    echo "Not inside a git repository." >&2
    return 1
  }
  cd "$root" || return 1
}

# zf — Pick a file with fzf (with bat preview) and jump to its parent directory
zf() {
  if ! command -v fzf >/dev/null 2>&1; then
    echo "fzf is not installed." >&2
    return 1
  fi

  local file preview_cmd
  preview_cmd="${TNK_FILE_PREVIEW:-head -n 120 {}}"
  file="$(fzf --height=55% --layout=reverse --border=rounded --preview="$preview_cmd" --preview-window='right,55%,border-left')" || return 0
  [[ -n "$file" ]] || return 0
  cd "$(dirname "$file")" || return 1
}

# ztop [n] — Show top N highest-ranked directories in your zoxide database
ztop() {
  local limit="${1:-15}"
  zoxide query --list --score | head -n "$limit"
}
