# 10-zoxide.zsh — Core zoxide initialization with compinit order protection
# Place loader.zsh near the end of ~/.zshrc so prompt frameworks do not clobber zoxide hooks.

# Keep zoxide database clean from temporary or build artifact directories
export _ZO_EXCLUDE_DIRS="${_ZO_EXCLUDE_DIRS:-$HOME:$HOME/Downloads:/tmp:/tmp/*:/var/tmp:/var/tmp/*:*/node_modules:*/node_modules/*:*/.git:*/.git/*:*/target/debug/*}"

# Optional: set to 1 to print the matched directory before jumping
export _ZO_ECHO="${_ZO_ECHO:-0}"

# Cap database score ceiling (default 10000 is fine for most developers)
export _ZO_MAXAGE="${_ZO_MAXAGE:-10000}"

if command -v zoxide >/dev/null 2>&1; then
  # Ensure zsh completion system is initialized once before zoxide registers completions.
  # Uses a 24-hour zcompdump cache check to avoid slowing down shell startup.
  if ! (( $+functions[compdef] )); then
    autoload -Uz compinit
    local _tnk_zcompdump="${ZDOTDIR:-$HOME}/.zcompdump"
    if [[ -f "$_tnk_zcompdump" && -z $(find "$_tnk_zcompdump" -mtime +1 2>/dev/null) ]]; then
      compinit -C -d "$_tnk_zcompdump"
    else
      compinit -d "$_tnk_zcompdump"
    fi
    unset _tnk_zcompdump
  fi

  # Default mode keeps `cd` untouched and exposes `z` and `zi`.
  # To replace `cd` safely, see workflows/06-safe-cd-replacement.md.
  if [[ "${TNK_REPLACE_CD:-0}" == "1" ]]; then
    eval "$(zoxide init zsh --cmd cd)"
  else
    eval "$(zoxide init zsh)"
  fi
fi
