# Troubleshooting: Ubuntu / WSL & `$PATH` Pitfalls

## 1. `zoxide: command not found` right after official install script
On Ubuntu 24.04 / WSL, the official install script puts `zoxide` in `~/.local/bin/zoxide`, which is often missing from `$PATH` in fresh shells (documented in `zoxide.org/evidence/2026-11-08/ubuntu.json`).

**How this kit solves it:** `00-path.sh` / `00-path.zsh` conditionally prepends `~/.local/bin` before `10-zoxide.*` runs `command -v zoxide`.

## 2. `bat` and `fd` command names on Ubuntu / Debian
Debian/Ubuntu apt packages install:
- `bat` as `batcat`
- `fd-find` as `fdfind`

`20-fzf-preview.*` automatically detects both `bat`/`batcat` and `fd`/`fdfind`. You do not need to create manual symlinks unless you want to invoke `bat` or `fd` directly.

## 3. Slow directory previews on WSL under `/mnt/c/...`
WSL 2 cross-filesystem I/O on `/mnt/c/` is dramatically slower than native Linux paths under `~/`.
- Keep active git repositories inside your Linux home (`~/code/...`), not `/mnt/c/Users/...`.
- If you frequently visit `/mnt/c/`, press `Ctrl-/` inside `zi` to toggle the `eza` preview pane off when browsing Windows drives.
