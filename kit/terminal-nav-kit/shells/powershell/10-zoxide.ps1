# 10-zoxide.ps1 — Core zoxide initialization for PowerShell 7+
# Note: On Windows PowerShell 7, `z` is registered as an Alias pointing to `__zoxide_z`.
# Place loader.ps1 AFTER Oh My Posh / Starship so the prompt learning hook is not overwritten.

if (-not $env:_ZO_EXCLUDE_DIRS) {
    $env:_ZO_EXCLUDE_DIRS = "$HOME;$HOME\Downloads;$env:TEMP;$env:TEMP\*;*\node_modules;*\node_modules\*;*\.git;*\.git\*;*\target\debug\*"
}
if (-not $env:_ZO_ECHO) { $env:_ZO_ECHO = '0' }
if (-not $env:_ZO_MAXAGE) { $env:_ZO_MAXAGE = '10000' }

if (Get-Command zoxide -ErrorAction SilentlyContinue) {
    if ($env:TNK_REPLACE_CD -eq '1') {
        Invoke-Expression (& { (zoxide init powershell --cmd cd | Out-String) })
    }
    else {
        Invoke-Expression (& { (zoxide init powershell | Out-String) })
    }
}
