# Workflow 05: Isolate Work vs Personal Databases with `_ZO_DATA_DIR`

## Problem
If you use one laptop for both client work and personal projects, `z api` often jumps to the wrong repo.

## Solution: Switchable database profiles
Add two tiny helpers to `30-workflows.*`:

### zsh / bash
```bash
zo-work() {
  export _ZO_DATA_DIR="${HOME}/.local/share/zoxide-work"
  mkdir -p "$_ZO_DATA_DIR"
  echo "Switched zoxide DB -> $_ZO_DATA_DIR"
}

zo-personal() {
  export _ZO_DATA_DIR="${HOME}/.local/share/zoxide-personal"
  mkdir -p "$_ZO_DATA_DIR"
  echo "Switched zoxide DB -> $_ZO_DATA_DIR"
}
```

### PowerShell 7
```powershell
function zo-work {
    $env:_ZO_DATA_DIR = Join-Path $HOME '.local\share\zoxide-work'
    New-Item -ItemType Directory -Force -Path $env:_ZO_DATA_DIR | Out-Null
    Write-Host "Switched zoxide DB -> $env:_ZO_DATA_DIR"
}
```

## Pairing with `direnv`
If you use `direnv`, put `export _ZO_DATA_DIR="$HOME/.local/share/zoxide-work"` inside `~/work/.envrc` so entering any folder under `~/work/` switches databases automatically.
