# Workflow 06: Safely Replacing `cd` (`--cmd cd`) Without Breaking Scripts

## Default behavior in this kit
By default, `10-zoxide.*` keeps built-in `cd` untouched and exposes `z` and `zi`.

## Turning on `cd` replacement
Set `TNK_REPLACE_CD=1` **before** sourcing `loader.*` in your profile:

- **zsh / bash:**
  ```bash
  export TNK_REPLACE_CD=1
  ```
- **PowerShell 7:**
  ```powershell
  $env:TNK_REPLACE_CD = '1'
  ```

## Why scripts stay safe
- Non-interactive scripts (`#!/usr/bin/env bash`) do not source `.bashrc` / `.zshrc`, so their `cd` stays the shell built-in.
- Inside an interactive shell, if you ever need the raw built-in without triggering zoxide matching, run `builtin cd /path` (zsh/bash) or `Set-Location /path` (PowerShell).
- Remember that `cdi` becomes your interactive fzf picker when `--cmd cd` is active.
