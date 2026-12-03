# 30-workflows.ps1 — Practical zoxide + fzf developer workflow helpers (PowerShell 7+)

function ze {
    [CmdletBinding()]
    param(
        [Parameter(ValueFromRemainingArguments = $true)]
        [string[]]$Query
    )

    if (-not (Get-Command zoxide -ErrorAction SilentlyContinue)) {
        Write-Error 'zoxide is not installed.'
        return
    }

    $target = if ($Query -and $Query.Count -gt 0) {
        zoxide query -- @Query 2>$null
    }
    else {
        zoxide query -i 2>$null
    }

    if (-not $target) { return }

    if (Get-Command cursor -ErrorAction SilentlyContinue) {
        cursor $target
    }
    elseif (Get-Command code -ErrorAction SilentlyContinue) {
        code $target
    }
    else {
        Write-Output $target
    }
}

function zg {
    $root = git rev-parse --show-toplevel 2>$null
    if ($LASTEXITCODE -ne 0 -or -not $root) {
        Write-Error 'Not inside a git repository.'
        return
    }
    Set-Location -LiteralPath $root
}

function zf {
    if (-not (Get-Command fzf -ErrorAction SilentlyContinue)) {
        Write-Error 'fzf is not installed.'
        return
    }

    $preview = if ($env:TNK_FILE_PREVIEW) { $env:TNK_FILE_PREVIEW } else { 'pwsh -NoProfile -Command "Get-Content -TotalCount 120 -LiteralPath ''{}''"' }
    $file = fzf --height=55% --layout=reverse --border=rounded --preview="$preview" --preview-window="right,55%,border-left"
    if (-not $file) { return }

    $parent = Split-Path -Parent -Path $file
    if ($parent) {
        Set-Location -LiteralPath $parent
    }
}

function ztop {
    param([int]$Limit = 15)
    if (-not (Get-Command zoxide -ErrorAction SilentlyContinue)) {
        Write-Error 'zoxide is not installed.'
        return
    }
    zoxide query --list --score | Select-Object -First $Limit
}
