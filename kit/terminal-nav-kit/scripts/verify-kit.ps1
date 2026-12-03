[CmdletBinding()]
param()

Write-Host '=== Terminal Navigation Starter Kit Verification (PowerShell 7) ==='
Write-Host ("Date: {0}" -f (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ'))
Write-Host ("PowerShell: {0}" -f $PSVersionTable.PSVersion.ToString())

foreach ($cmd in @('zoxide', 'fzf', 'eza', 'bat', 'fd', 'rg')) {
    $found = Get-Command $cmd -ErrorAction SilentlyContinue
    if ($found) {
        Write-Host ("[ok]      {0,-8} -> {1}" -f $cmd, $found.Source)
    }
    else {
        Write-Host ("[missing] {0,-8} (optional unless zoxide)" -f $cmd)
    }
}

if (-not (Get-Command zoxide -ErrorAction SilentlyContinue)) {
    Write-Error 'zoxide is not on PATH. Open a new window after winget install or inspect $env:PATH.'
    exit 1
}

Write-Host ("zoxide version: {0}" -f (zoxide --version))

# Check z alias/function in current session if loaded
$zCmd = Get-Command z -ErrorAction SilentlyContinue
if ($zCmd) {
    Write-Host ("[ok]      z resolves as {0} -> {1}" -f $zCmd.CommandType, $zCmd.Definition)
}
else {
    Write-Host '[info]    z is not loaded in this non-interactive script run (normal when run via pwsh -File).'
}

# Real isolated partial-name query test from a different directory (no same-name child false positive)
$tmpRoot = Join-Path ([System.IO.Path]::GetTempPath()) ("tnk-verify-" + [System.Guid]::NewGuid().ToString('N'))
$targetDir = Join-Path $tmpRoot 'alpha-workspace\service-billing-api'
$otherDir = Join-Path $tmpRoot 'elsewhere'
$dbDir = Join-Path $tmpRoot 'zo-db'

$prevDb = $env:_ZO_DATA_DIR
try {
    New-Item -ItemType Directory -Force -Path $targetDir, $otherDir, $dbDir | Out-Null
    $env:_ZO_DATA_DIR = $dbDir
    zoxide add $targetDir
    Push-Location $otherDir
    $match = (zoxide query billing | Out-String).Trim()
    Pop-Location

    if ($match -eq $targetDir) {
        Write-Host "[pass] Isolated partial-name query resolved: 'billing' -> $match"
    }
    else {
        Write-Error "Expected '$targetDir', got '$match'"
        exit 1
    }
}
finally {
    $env:_ZO_DATA_DIR = $prevDb
    Remove-Item -LiteralPath $tmpRoot -Recurse -Force -ErrorAction SilentlyContinue
}

if (Get-Command fzf -ErrorAction SilentlyContinue) {
    Write-Host ("[ok] fzf version: {0}" -f (fzf --version))
}
else {
    Write-Host "[warn] fzf not installed — 'zi' interactive picker requires fzf."
}

Write-Host '=== Verification complete ==='
