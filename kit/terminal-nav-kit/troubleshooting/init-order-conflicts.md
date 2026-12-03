# Troubleshooting: Init-Order Conflicts (Oh My Zsh, Starship, Powerlevel10k, `compinit`)

## Symptom 1: `zoxide-doctor` says healthy, `z` exists, but new folders are never learned
**Root cause:** A prompt theme loaded **after** `zoxide init` overwrote the shell's prompt hook (`precmd_functions` in zsh, `PROMPT_COMMAND` in bash, or `function prompt` in PowerShell).

**Fix:** Always keep the `# >>> terminal-nav-kit >>>` block at the very **bottom** of `~/.zshrc`, `~/.bashrc`, or `$PROFILE` — strictly **after**:
- `source $ZSH/oh-my-zsh.sh`
- `eval "$(starship init ...)"`
- `source ~/.p10k.zsh`
- `oh-my-posh init pwsh | Invoke-Expression`

## Symptom 2: `z <Tab>` completion does not work in zsh
**Root cause:** `zoxide init zsh` ran before `compinit`, so `compdef` did not exist yet.

**Fix:** `10-zoxide.zsh` checks `(( $+functions[compdef] ))` and initializes cached `compinit` automatically before `eval "$(zoxide init zsh)"`. If you use Oh My Zsh, keep `loader.zsh` below `source $ZSH/oh-my-zsh.sh` so OMZ's `compinit` runs first.

## Symptom 3: `No match found` even though `zoxide query --list` shows the directory
**Rule to remember:** The **last keyword** in `z foo bar` must match the **final path component** of the directory. For example, `~/work/web-app/src` ends in `src`, so `z web` will not match it — use `z web src` or `zi web`.
