# Workflow 02: Jump & Open Directly in Your Editor (`ze`)

## Usage
```bash
ze api          # opens top zoxide match for "api" in Cursor / VS Code / $EDITOR
ze              # launches interactive fzf picker, then opens selected folder
```

## How it works
Defined in `30-workflows.*`:
1. Uses `zoxide query -- "$@"` when arguments are provided, or `zoxide query -i` when run with no arguments.
2. Checks `cursor` -> `code` -> `$EDITOR` in order so the same muscle memory works across machines.
3. Never changes your current shell's working directory unless you want it to.

## Customization
Prefer Neovim first? Move the `nvim` check above `cursor` in `30-workflows.*`:
```zsh
if command -v nvim >/dev/null 2>&1; then
  nvim "$target"
```
