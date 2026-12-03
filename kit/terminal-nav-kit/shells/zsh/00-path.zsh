# 00-path.zsh — Ensure common user & Homebrew bin directories exist on PATH
# Solves the Ubuntu/WSL official installer caveat where ~/.local/bin is not yet on $PATH,
# and Apple Silicon macOS shells where /opt/homebrew/bin is missing in non-login subshells.

typeset -U path PATH

if [[ -d "${HOME}/.local/bin" ]]; then
  path=("${HOME}/.local/bin" $path)
fi

if [[ -d "/opt/homebrew/bin" ]]; then
  path=("/opt/homebrew/bin" $path)
elif [[ -d "/usr/local/bin" ]]; then
  path=("/usr/local/bin" $path)
fi

if [[ -d "${HOME}/.cargo/bin" ]]; then
  path=("${HOME}/.cargo/bin" $path)
fi

export PATH
