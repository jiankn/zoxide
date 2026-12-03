# Workflow 08: Keeping Shell Startup Fast (Measurement & Caching)

## Measure before optimizing
Run the included benchmark before and after enabling the kit:
- **macOS / Ubuntu / WSL:** `bash ./scripts/bench-startup.sh --shell zsh --runs 10`
- **Windows PowerShell 7:** `pwsh -File .\scripts\bench-startup.ps1 -Runs 10`

## The 3 real culprits behind slow startup
1. **Un-cached `compinit` in zsh**: Running full `compinit` on every new tab can add 80–250 ms. `10-zoxide.zsh` uses a 24-hour `zcompdump` age check (`compinit -C`) so completion stays fast.
2. **Spawning `zoxide init` repeatedly**: Only initialize zoxide once at the end of your profile. Never put `eval "$(zoxide init ...)"` inside `.zshenv` (which runs for every non-interactive subshell).
3. **Heavy prompt frameworks / NVM eager loading**: If `bench-startup` shows >250 ms, test `zsh -f` vs your full `.zshrc` — usually `nvm`, `conda`, or unused Oh My Zsh plugins account for 80%+ of the delay, not zoxide.
