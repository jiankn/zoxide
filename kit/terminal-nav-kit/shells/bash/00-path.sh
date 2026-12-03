# 00-path.sh — Conditionally prepend ~/.local/bin and ~/.cargo/bin without duplicates
# Prevents the Ubuntu / WSL official installer caveat where zoxide is installed to ~/.local/bin
# but not found on $PATH in a fresh shell.

_tnk_prepend_path() {
  local dir="$1"
  if [ -d "$dir" ]; then
    case ":${PATH}:" in
      *":${dir}:"*) ;;
      *) PATH="${dir}:${PATH}" ;;
    esac
  fi
}

_tnk_prepend_path "${HOME}/.cargo/bin"
_tnk_prepend_path "${HOME}/.local/bin"

export PATH
unset -f _tnk_prepend_path
