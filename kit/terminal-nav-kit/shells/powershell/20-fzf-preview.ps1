# 20-fzf-preview.ps1 — Interactive zi preview for Windows PowerShell 7+
# Uses eza / bat when installed; falls back to PowerShell Get-ChildItem cleanly.

if (Get-Command fzf -ErrorAction SilentlyContinue) {
    if (Get-Command eza -ErrorAction SilentlyContinue) {
        $dirPreview = 'eza --tree --level=2 --color=always --icons=auto --group-directories-first {2..}'
    }
    else {
        $dirPreview = 'pwsh -NoProfile -Command "Get-ChildItem -Force -LiteralPath ''{2..}'' | Select-Object -First 40 Mode,Name"'
    }

    if (Get-Command bat -ErrorAction SilentlyContinue) {
        $env:TNK_FILE_PREVIEW = 'bat --style=numbers --color=always --line-range=:120 {}'
    }
    else {
        $env:TNK_FILE_PREVIEW = 'pwsh -NoProfile -Command "Get-Content -TotalCount 120 -LiteralPath ''{}''"'
    }

    $env:_ZO_FZF_OPTS = "--height=55% --layout=reverse --border=rounded --info=inline --cycle --exit-0 --select-1 --preview=`"$dirPreview`" --preview-window=`"right,55%,border-left`" --bind=`"ctrl-/:toggle-preview,ctrl-d:preview-half-page-down,ctrl-u:preview-half-page-up`""

    if (Get-Command fd -ErrorAction SilentlyContinue) {
        $env:FZF_DEFAULT_COMMAND = 'fd --type f --strip-cwd-prefix --hidden --follow --exclude .git --exclude node_modules'
    }

    Remove-Variable -Name dirPreview -ErrorAction SilentlyContinue
}
