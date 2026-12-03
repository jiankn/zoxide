# Terminal Navigation Starter Kit (v1.0.0)

Independent modular shell configuration kit built around `zoxide`, `fzf`, `eza`, `bat`, `fd`, and `ripgrep`.

Created and maintained by Jacky Jian (`https://zoxide.org/kit/`).  
**Independent project:** not affiliated with `ajeetdsouza/zoxide` or any upstream CLI tool author. All upstream tools remain free and open source.

---

## Design Principles

1. **Never overwrite your existing profile.** `apply-safe` creates a timestamped backup and appends a single commented `source` / dot-source block to your profile.
2. **Pick only what you want.** Each shell directory is split into numbered modules (`00-path`, `10-zoxide`, `20-fzf-preview`, `30-workflows`). Comment out any line in `loader.*` to disable a module.
3. **Graceful fallbacks.** If `eza` or `bat` is not installed yet, preview functions fall back cleanly to `ls` / `dir` instead of throwing errors.
4. **Honest verification.** `verify-kit` tests real database learning and partial-name jumps from another directory (never relying on a same-name child directory false positive).

---

## 5-Minute Quick Start

### 1. macOS (`zsh` + Homebrew)

```bash
# Optional: preview dependencies first (no changes made)
bash ./scripts/install-deps-macos.sh --dry-run

# Install missing CLI tools (zoxide, fzf, eza, bat, fd, ripgrep)
bash ./scripts/install-deps-macos.sh

# Safely back up ~/.zshrc and attach the modular loader
bash ./scripts/apply-safe.sh --shell zsh

# Start a fresh login shell and verify
exec zsh -l
bash ./scripts/verify-kit.sh --shell zsh
```

### 2. Ubuntu 24.04 / WSL (`bash` or `zsh`)

```bash
# Preview dependencies first
bash ./scripts/install-deps-ubuntu.sh --dry-run

# Install dependencies (zoxide official installer + apt packages)
bash ./scripts/install-deps-ubuntu.sh

# Attach modular loader (use --shell bash or --shell zsh)
bash ./scripts/apply-safe.sh --shell bash

# Start a fresh shell and verify
exec bash -l
bash ./scripts/verify-kit.sh --shell bash
```

### 3. Windows 11 (`PowerShell 7`)

```powershell
# Preview dependencies first (no changes made)
pwsh -File .\scripts\install-deps-windows.ps1 -WhatIf

# Install dependencies via winget
pwsh -File .\scripts\install-deps-windows.ps1

# Safely back up $PROFILE and attach the modular loader
pwsh -File .\scripts\apply-safe.ps1

# Open a new PowerShell 7 window and verify
pwsh -File .\scripts\verify-kit.ps1
```

---

## Rollback / Uninstall

Every `apply-safe` run records a backup in `~/.config/terminal-nav-kit/backups/`.

- **macOS / Ubuntu / WSL:**
  ```bash
  bash ./scripts/rollback.sh --shell zsh   # or --shell bash
  ```
- **Windows PowerShell 7:**
  ```powershell
  pwsh -File .\scripts\rollback.ps1
  ```

---

## What's Inside

- `shells/zsh/`, `shells/bash/`, `shells/powershell/` — Modular configs + single-line loader
- `workflows/` — 8 copy-paste workflow recipes (`zi` previews, editor open, tmux switcher, git root, isolated work/personal DB, safe `--cmd cd`, DB export/sync, startup speed measurement)
- `scripts/` — Dependency installers (`--dry-run` / `-WhatIf`), safe apply, rollback, verification, and 10-run cold-start benchmark
- `troubleshooting/` — Init-order conflicts (Oh My Zsh / Starship / Powerlevel10k / `compinit`), WSL & PATH pitfalls, Windows PowerShell 5 vs 7 & Alias issues
- `VERIFIED.md` — Exact tested scope, known caveats, and support contact

---

## Support

If any script fails on a listed supported environment in `VERIFIED.md`, run `verify-kit` and email the output to `support@zoxide.org` (or via `https://zoxide.org/contact/`) for a fix in the next v1.x update.
