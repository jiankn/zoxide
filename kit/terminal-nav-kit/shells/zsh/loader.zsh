# Terminal Navigation Starter Kit — zsh loader
# Source this file near the END of ~/.zshrc (after Oh My Zsh, Starship, or Powerlevel10k).
# Comment out any module below to disable it.

_tnk_dir="${${(%):-%x}:A:h}"

for _tnk_mod in \
  "00-path.zsh" \
  "10-zoxide.zsh" \
  "20-fzf-preview.zsh" \
  "30-workflows.zsh"
do
  if [[ -r "${_tnk_dir}/${_tnk_mod}" ]]; then
    source "${_tnk_dir}/${_tnk_mod}"
  fi
done

unset _tnk_dir _tnk_mod
