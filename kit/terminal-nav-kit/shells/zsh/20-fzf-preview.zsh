# 20-fzf-preview.zsh — Interactive zi preview with eza/tree + bat fallbacks
# Only sets _ZO_FZF_OPTS when fzf is installed; degrades cleanly if eza or bat is absent.

if command -v fzf >/dev/null 2>&1; then
  # Pick the best available directory previewer
  if command -v eza >/dev/null 2>&1; then
    _tnk_dir_preview='eza --tree --level=2 --color=always --icons=auto --group-directories-first {2..}'
  elif command -v tree >/dev/null 2>&1; then
    _tnk_dir_preview='tree -C -L 2 {2..} | head -n 60'
  else
    _tnk_dir_preview='ls -la {2..}'
  fi

  # Pick the best available file previewer for general fzf workflows
  if command -v bat >/dev/null 2>&1; then
    _tnk_file_preview='bat --style=numbers --color=always --line-range=:120 {}'
  elif command -v batcat >/dev/null 2>&1; then
    _tnk_file_preview='batcat --style=numbers --color=always --line-range=:120 {}'
  else
    _tnk_file_preview='head -n 120 {}'
  fi

  # zoxide interactive (`zi`) options:
  # {2..} strips the numeric frecency score column returned by `zoxide query --list --score`.
  export _ZO_FZF_OPTS="--height=55% --layout=reverse --border=rounded --info=inline --cycle --exit-0 --select-1 --preview='${_tnk_dir_preview}' --preview-window='right,55%,border-left' --bind='ctrl-/:toggle-preview,ctrl-d:preview-half-page-down,ctrl-u:preview-half-page-up'"

  # Use fd for faster fzf file search if available
  if command -v fd >/dev/null 2>&1; then
    export FZF_DEFAULT_COMMAND='fd --type f --strip-cwd-prefix --hidden --follow --exclude .git --exclude node_modules'
  elif command -v fdfind >/dev/null 2>&1; then
    export FZF_DEFAULT_COMMAND='fdfind --type f --strip-cwd-prefix --hidden --follow --exclude .git --exclude node_modules'
  fi

  export TNK_FILE_PREVIEW="${_tnk_file_preview}"
  unset _tnk_dir_preview _tnk_file_preview
fi
