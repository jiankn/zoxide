# Terminal Navigation Starter Kit — bash loader
# Source this file near the END of ~/.bashrc (after prompt themes such as Starship).
# Comment out any module below to disable it.

_tnk_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"

for _tnk_mod in \
  "00-path.sh" \
  "10-zoxide.sh" \
  "20-fzf-preview.sh" \
  "30-workflows.sh"
do
  if [ -r "${_tnk_dir}/${_tnk_mod}" ]; then
    # shellcheck disable=SC1090
    source "${_tnk_dir}/${_tnk_mod}"
  fi
done

unset _tnk_dir _tnk_mod
