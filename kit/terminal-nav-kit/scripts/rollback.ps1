[CmdletBinding(SupportsShouldProcess = $true)]
param(
    [string]$ProfilePath = $PROFILE
)

$backupDir = Join-Path $HOME '.config\terminal-nav-kit\backups'
$latestRecord = Join-Path $backupDir 'latest-powershell.txt'

if (-not (Test-Path -LiteralPath $latestRecord)) {
    Write-Error "No backup record found at $latestRecord."
    exit 1
}

$backupFile = (Get-Content -LiteralPath $latestRecord -Raw).Trim()
if (-not (Test-Path -LiteralPath $backupFile)) {
    Write-Error "Recorded backup file does not exist: $backupFile"
    exit 1
}

if ($PSCmdlet.ShouldProcess($ProfilePath, "Restore backup from $backupFile")) {
    Copy-Item -LiteralPath $backupFile -Destination $ProfilePath -Force
    Write-Host "Restored $ProfilePath from $backupFile."
    Write-Host 'Open a new PowerShell 7 window to confirm.'
}
