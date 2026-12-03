[CmdletBinding(SupportsShouldProcess = $true)]
param(
    [string]$ProfilePath = $PROFILE
)

$kitRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$installDir = Join-Path $HOME '.config\terminal-nav-kit'
$backupDir = Join-Path $installDir 'backups'
$targetShellDir = Join-Path $installDir 'shells\powershell'
$loaderPath = Join-Path $targetShellDir 'loader.ps1'

$markerBegin = '# >>> terminal-nav-kit >>>'
$markerEnd = '# <<< terminal-nav-kit <<<'

if ($PSCmdlet.ShouldProcess($ProfilePath, 'Back up profile and attach terminal-nav-kit loader')) {
    New-Item -ItemType Directory -Force -Path $targetShellDir, $backupDir | Out-Null
    Copy-Item -Path (Join-Path $kitRoot 'shells\powershell\*') -Destination $targetShellDir -Recurse -Force

    $profileDir = Split-Path -Parent $ProfilePath
    if ($profileDir -and -not (Test-Path -LiteralPath $profileDir)) {
        New-Item -ItemType Directory -Force -Path $profileDir | Out-Null
    }
    if (-not (Test-Path -LiteralPath $ProfilePath)) {
        New-Item -ItemType File -Force -Path $ProfilePath | Out-Null
    }

    $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
    $backupFile = Join-Path $backupDir "profile.$stamp.bak"
    Copy-Item -LiteralPath $ProfilePath -Destination $backupFile -Force
    Set-Content -LiteralPath (Join-Path $backupDir 'latest-powershell.txt') -Value $backupFile -Encoding UTF8

    $existing = Get-Content -LiteralPath $ProfilePath -Raw -ErrorAction SilentlyContinue
    if ($existing -and $existing.Contains($markerBegin)) {
        Write-Host "Loader block already exists in $ProfilePath. Updated module files in $targetShellDir."
        Write-Host "Backup saved to: $backupFile"
        return
    }

    $block = @"

$markerBegin
if (Test-Path -LiteralPath '$loaderPath') {
    . '$loaderPath'
}
$markerEnd
"@
    Add-Content -LiteralPath $ProfilePath -Value $block -Encoding UTF8
    Write-Host "Attached terminal-nav-kit (PowerShell) to: $ProfilePath"
    Write-Host "Original profile backed up to: $backupFile"
    Write-Host "Next: open a new PowerShell 7 window and run: pwsh -File .\scripts\verify-kit.ps1"
}
