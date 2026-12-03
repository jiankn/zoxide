# Workflow 01: `zi` with Live `eza` Directory Tree & `bat` File Previews

## What it does
Upgrades zoxide's interactive picker (`zi`) with a right-hand preview pane showing a 2-level colored directory tree (`eza` / `tree` / `ls`) and keyboard controls (`Ctrl-/` to toggle preview, `Ctrl-D`/`Ctrl-U` to scroll preview).

## Why `{2..}` matters
When `zi` invokes `fzf`, each line contains two columns: `<frecency_score> <directory_path>`. Passing `{}` to `eza` fails because the score is included. `{2..}` slices from field 2 to the end so paths with spaces still work.

## Key snippet (already wired in `20-fzf-preview.*`)

```zsh
export _ZO_FZF_OPTS="--height=55% --layout=reverse --border=rounded --info=inline --cycle --exit-0 --select-1 --preview='eza --tree --level=2 --color=always --icons=auto --group-directories-first {2..}' --preview-window='right,55%,border-left' --bind='ctrl-/:toggle-preview,ctrl-d:preview-half-page-down,ctrl-u:preview-half-page-up'"
```

## Tips
- Ubuntu/Debian installs `bat` as `batcat` and `fd` as `fdfind`. Module `20-fzf-preview.*` detects both automatically.
- On narrow terminals (<90 cols), press `Ctrl-/` to collapse the preview pane temporarily.
