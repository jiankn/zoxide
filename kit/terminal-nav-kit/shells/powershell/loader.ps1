# Terminal Navigation Starter Kit — PowerShell 7 loader
# Dot-source this file near the END of $PROFILE (after Oh My Posh / Starship).
# Comment out any module below to disable it.

$tnkModules = @(
    '10-zoxide.ps1'
    '20-fzf-preview.ps1'
    '30-workflows.ps1'
)

foreach ($mod in $tnkModules) {
    $modPath = Join-Path -Path $PSScriptRoot -ChildPath $mod
    if (Test-Path -LiteralPath $modPath) {
        . $modPath
    }
}

Remove-Variable -Name tnkModules, mod, modPath -ErrorAction SilentlyContinue
