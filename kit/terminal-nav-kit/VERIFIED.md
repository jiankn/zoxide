# Verified Scope & Environment Notes (v1.0.0)

Last updated: 2026-12-03

This kit follows the zoxide.org evidence rule: only list environments and checks that have been actually verified, and clearly separate baseline upstream runtime evidence from local script checks.

---

## 1. Baseline zoxide Runtime Evidence (Archived on zoxide.org)

Core `zoxide` installation, PATH handling, shell hook initialization, and database learning were tested on clean environments and archived publicly at `https://zoxide.org/evidence/2026-11-08/`:

| Environment | Shell | Install Method | Archived Evidence | Key Findings Built Into This Kit |
|---|---|---|---|---|
| macOS (`macos26` arm64 runner) | `zsh` | Homebrew (`brew install zoxide`) | `evidence/2026-11-08/macos.json` | Homebrew binary path (`/opt/homebrew/bin`) must precede `zoxide init zsh`; `compinit` must run before `zoxide init zsh` for completion. |
| Ubuntu 24.04 container | `bash`, `zsh` | Official install script (`~/.local/bin`) | `evidence/2026-11-08/ubuntu.json` | Official installer installs to `~/.local/bin`, which is often missing from `$PATH` in fresh shells. `00-path.*` conditionally prepends `~/.local/bin` before `10-zoxide.*`. |
| Windows 11 23H2 (build 22631) | `PowerShell 7.6.9` | `winget` (`zoxide 0.10.0`) | `evidence/2026-11-08/windows.json` | `Get-Command z` resolves as an `Alias` pointing to `__zoxide_z` (not a Function). Prompt themes loaded after `zoxide init powershell` can overwrite the learning hook. |

---

## 2. Kit Script Checks (v1.0.0)

- **Windows PowerShell 7 (`pwsh`)**: All `.ps1` modules (`loader.ps1`, `10-zoxide.ps1`, `20-fzf-preview.ps1`, `30-workflows.ps1`, `apply-safe.ps1`, `rollback.ps1`, `verify-kit.ps1`, `bench-startup.ps1`, `install-deps-windows.ps1`) are syntax-parsed with PowerShell's AST parser and dry-run tested (`-WhatIf`, safe profile apply/rollback against an isolated temporary profile).
- **POSIX Shell (`zsh` / `bash`)**: All modules guard missing optional binaries (`zoxide`, `fzf`, `eza`, `bat`, `fd`, `rg`) via `command -v` so sourcing never breaks a clean shell.
- **Not yet tested in v1.0**: `fish`, `nushell`, Arch Linux, NixOS, and Windows PowerShell 5.1 (legacy Desktop edition). On Windows, this kit targets **PowerShell 7+ (`pwsh`)**.

---

## 3. Measuring Your Own Machine

Never trust someone else's startup benchmark screenshot — shell startup depends on your prompt theme, plugins, and disk speed. Run the included 10-iteration benchmark before and after attaching the kit:

- macOS / Ubuntu / WSL: `bash ./scripts/bench-startup.sh --shell zsh` (or `--shell bash`)
- Windows PowerShell 7: `pwsh -File .\scripts\bench-startup.ps1`
