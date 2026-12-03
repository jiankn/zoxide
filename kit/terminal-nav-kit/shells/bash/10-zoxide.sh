# 10-zoxide.sh — Core zoxide initialization for Bash 4.4+
# Load near the end of ~/.bashrc so PROMPT_COMMAND is not overwritten by themes.

export _ZO_EXCLUDE_DIRS="${_ZO_EXCLUDE_DIRS:-$HOME:$HOME/Downloads:/tmp:/tmp/*:/var/tmp:/var/tmp/*:*/node_modules:*/node_modules/*:*/.git:*/.git/*:*/target/debug/*}"
export _ZO_ECHO="${_ZO_ECHO:-0}"
export _ZO_MAXAGE="${_ZO_MAXAGE:-10000}"

if command -v zoxide >/dev/null 2>&1; then
  if [ "${TNK_REPLACE_CD:-0}" = "1" ]; then
    eval "$(zoxide init bash --cmd cd)"
  else
    eval "$(zoxide init bash)"
  fi
fi
