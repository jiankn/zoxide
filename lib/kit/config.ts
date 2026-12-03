// Configuration & static copy for Terminal Navigation Starter Kit (/kit)

export const KIT_CONFIG = {
  name: 'Terminal Navigation Starter Kit',
  version: '1.0.0',
  priceUsd: 9,
  standardPriceUsd: 12,
  // Live Stripe Payment Link for Terminal Navigation Starter Kit v1.0 ($9 USD one-time)
  stripePaymentLink:
    process.env.NEXT_PUBLIC_STRIPE_KIT_PAYMENT_LINK ||
    'https://buy.stripe.com/fZufZhdtj3Ytc6Y94uaVa00',
  stripePaymentLinkId:
    process.env.STRIPE_KIT_PAYMENT_LINK_ID || 'plink_1UibyIGyZFspLS1SgCZjnUno',
  supportUrl: '/contact',
  githubUpstreamUrl: 'https://github.com/ajeetdsouza/zoxide',
} as const;

export const KIT_FREE_SAMPLES = [
  {
    id: 'zsh-core',
    filename: 'shells/zsh/10-zoxide.zsh',
    shell: 'zsh',
    lineColor: 'var(--line-zsh)',
    summary:
      'Protects compinit order with a 24-hour zcompdump cache, excludes noisy build/temp paths, and lets you toggle --cmd cd safely via TNK_REPLACE_CD=1.',
    code: `# 10-zoxide.zsh — Core zoxide initialization with compinit order protection
# Place loader.zsh near the end of ~/.zshrc so prompt frameworks do not clobber zoxide hooks.

# Keep zoxide database clean from temporary or build artifact directories
export _ZO_EXCLUDE_DIRS="\${_ZO_EXCLUDE_DIRS:-$HOME:$HOME/Downloads:/tmp:/tmp/*:/var/tmp:/var/tmp/*:*/node_modules:*/node_modules/*:*/.git:*/.git/*:*/target/debug/*}"

# Optional: set to 1 to print the matched directory before jumping
export _ZO_ECHO="\${_ZO_ECHO:-0}"

# Cap database score ceiling (default 10000 is fine for most developers)
export _ZO_MAXAGE="\${_ZO_MAXAGE:-10000}"

if command -v zoxide >/dev/null 2>&1; then
  # Ensure zsh completion system is initialized once before zoxide registers completions.
  # Uses a 24-hour zcompdump cache check to avoid slowing down shell startup.
  if ! (( $+functions[compdef] )); then
    autoload -Uz compinit
    local _tnk_zcompdump="\${ZDOTDIR:-$HOME}/.zcompdump"
    if [[ -f "$_tnk_zcompdump" && -z $(find "$_tnk_zcompdump" -mtime +1 2>/dev/null) ]]; then
      compinit -C -d "$_tnk_zcompdump"
    else
      compinit -d "$_tnk_zcompdump"
    fi
    unset _tnk_zcompdump
  fi

  # Default mode keeps \`cd\` untouched and exposes \`z\` and \`zi\`.
  # To replace \`cd\` safely, see workflows/06-safe-cd-replacement.md.
  if [[ "\${TNK_REPLACE_CD:-0}" == "1" ]]; then
    eval "$(zoxide init zsh --cmd cd)"
  else
    eval "$(zoxide init zsh)"
  fi
fi`,
  },
  {
    id: 'zsh-fzf',
    filename: 'shells/zsh/20-fzf-preview.zsh',
    shell: 'zsh',
    lineColor: 'var(--line-zsh)',
    summary:
      'Wires zi with a 2-level eza/tree directory preview (stripping zoxide score via {2..}), handles Ubuntu batcat/fdfind naming, and degrades cleanly if optional binaries are missing.',
    code: `# 20-fzf-preview.zsh — Interactive zi preview with eza/tree + bat fallbacks
# Only sets _ZO_FZF_OPTS when fzf is installed; degrades cleanly if eza or bat is absent.

if command -v fzf >/dev/null 2>&1; then
  # Pick the best available directory previewer
  if command -v eza >/dev/null 2>&1; then
    _tnk_dir_preview='eza --tree --level=2 --color=always --icons=auto --group-directories-first {2..}'
  elif command -v tree >/dev/null 2>&1; then
    _tnk_dir_preview='tree -C -L 2 {2..} | head -n 60'
  else
    _tnk_dir_preview='ls -la {2..}'
  fi

  # Pick the best available file previewer for general fzf workflows
  if command -v bat >/dev/null 2>&1; then
    _tnk_file_preview='bat --style=numbers --color=always --line-range=:120 {}'
  elif command -v batcat >/dev/null 2>&1; then
    _tnk_file_preview='batcat --style=numbers --color=always --line-range=:120 {}'
  else
    _tnk_file_preview='head -n 120 {}'
  fi

  # zoxide interactive (\`zi\`) options:
  # {2..} strips the numeric frecency score column returned by \`zoxide query --list --score\`.
  export _ZO_FZF_OPTS="--height=55% --layout=reverse --border=rounded --info=inline --cycle --exit-0 --select-1 --preview='\${_tnk_dir_preview}' --preview-window='right,55%,border-left' --bind='ctrl-/:toggle-preview,ctrl-d:preview-half-page-down,ctrl-u:preview-half-page-up'"

  # Use fd for faster fzf file search if available
  if command -v fd >/dev/null 2>&1; then
    export FZF_DEFAULT_COMMAND='fd --type f --strip-cwd-prefix --hidden --follow --exclude .git --exclude node_modules'
  elif command -v fdfind >/dev/null 2>&1; then
    export FZF_DEFAULT_COMMAND='fdfind --type f --strip-cwd-prefix --hidden --follow --exclude .git --exclude node_modules'
  fi

  export TNK_FILE_PREVIEW="\${_tnk_file_preview}"
  unset _tnk_dir_preview _tnk_file_preview
fi`,
  },
] as const;

export const KIT_DIRECTORY_GROUPS = [
  {
    folder: 'shells/zsh/',
    accent: 'var(--line-zsh)',
    tag: 'macOS & Linux zsh',
    description: 'Modular loader + 00-path, 10-zoxide (cached compinit), 20-fzf-preview (eza/tree/bat), and 30-workflows (ze, zt, zg, zf, ztop).',
  },
  {
    folder: 'shells/bash/',
    accent: 'var(--line-bash)',
    tag: 'Ubuntu / WSL bash',
    description: 'Conditional ~/.local/bin PATH guard, bash 4.4+ init, Debian/Ubuntu batcat & fdfind detection, and matching workflow helpers.',
  },
  {
    folder: 'shells/powershell/',
    accent: 'var(--line-powershell)',
    tag: 'Windows PowerShell 7+',
    description: 'Non-destructive dot-source loader, PowerShell 7 Alias/hook handling, fzf preview with Get-ChildItem fallback, and ze/zg/zf/ztop.',
  },
  {
    folder: 'workflows/',
    accent: 'var(--ink)',
    tag: '8 practical recipes',
    description: 'zi previews, editor jump (Cursor/VS Code/Neovim), tmux project session switcher, git-root jump, isolated _ZO_DATA_DIR, safe --cmd cd, cross-machine DB sync, and startup speed tuning.',
  },
  {
    folder: 'scripts/',
    accent: 'var(--ink)',
    tag: 'Install, backup, rollback & verify',
    description: 'Dependency installers (--dry-run / -WhatIf), apply-safe (timestamped backup + single-line loader), rollback, isolated non-false-positive verify-kit, and 10-run bench-startup.',
  },
  {
    folder: 'troubleshooting/',
    accent: 'var(--state-caution)',
    tag: '3 focused handbooks',
    description: 'Oh My Zsh / Starship / Powerlevel10k init-order conflicts, WSL /mnt/c/ & ~/.local/bin PATH pitfalls, and Windows PowerShell 5.1 vs 7 Alias traps.',
  },
] as const;

export const KIT_TEST_MATRIX = [
  {
    platform: 'macOS (Homebrew)',
    shell: 'zsh',
    shellColor: 'var(--line-zsh)',
    status: 'tested' as const,
    statusLabel: 'Baseline tested',
    evidence: 'Core zoxide runtime verified on GitHub-hosted macOS arm64 runner (2026-11-08); POSIX modules guard all optional binaries.',
    evidenceHref: '/evidence/2026-11-08/macos.json',
  },
  {
    platform: 'Ubuntu 24.04 / WSL',
    shell: 'bash & zsh',
    shellColor: 'var(--line-bash)',
    status: 'tested' as const,
    statusLabel: 'Baseline tested',
    evidence: 'Core zoxide official installer + ~/.local/bin PATH caveat verified in ubuntu:24.04 container (2026-11-08).',
    evidenceHref: '/evidence/2026-11-08/ubuntu.json',
  },
  {
    platform: 'Windows 11',
    shell: 'PowerShell 7+',
    shellColor: 'var(--line-powershell)',
    status: 'tested' as const,
    statusLabel: 'Baseline + scripts tested',
    evidence: 'zoxide 0.10.0 on PowerShell 7.6.9 verified (2026-11-08); all 9 kit .ps1 files AST-parsed and apply-safe/rollback round-trip tested (2026-12-03).',
    evidenceHref: '/evidence/2026-11-08/windows.json',
  },
  {
    platform: 'fish / Arch / NixOS / PS 5.1',
    shell: 'Not in v1.0',
    shellColor: 'var(--state-untested)',
    status: 'untested' as const,
    statusLabel: 'Not tested yet',
    evidence: 'Explicitly out of v1.0 scope. Do not buy v1.0 expecting tested fish, NixOS, or legacy PowerShell 5.1 configs.',
    evidenceHref: null,
  },
] as const;

export const KIT_FAQS = [
  {
    q: 'Will this overwrite my existing .zshrc, .bashrc, or $PROFILE?',
    a: 'No. apply-safe copies your current profile into ~/.config/terminal-nav-kit/backups/ with a timestamp, then appends one marked block that sources loader.*. Run rollback at any time to restore your exact previous profile.',
  },
  {
    q: 'Are you affiliated with the official zoxide project?',
    a: 'No. This is an independent configuration kit maintained by Jacky Jian on zoxide.org. zoxide, fzf, eza, bat, fd, and ripgrep are all free and open-source tools — you are only paying for the tested integration configs, scripts, and troubleshooting playbooks.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'No. Because this is an instant digital download containing plain-text configs and scripts, all sales are final. Inspect the full file list, tested environments, and both free sample modules above before buying. If a script breaks on one of the listed tested environments, send your verify-kit output via the Contact page and I will fix it.',
  },
  {
    id: 'kit-download-help',
    q: 'How do I download the file and get v1.x updates?',
    a: 'Right after Stripe checkout, you are redirected to a verified download page on zoxide.org with the zip file and SHA-256 checksum. Bookmark that link to re-download anytime, or reply to your Stripe receipt email if you ever need a fresh link or a v1.x update.',
  },
] as const;
