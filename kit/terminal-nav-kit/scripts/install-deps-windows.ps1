[CmdletBinding(SupportsShouldProcess = $true)]
param()

if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {
    Write-Error 'winget was not found on PATH. Install App Installer from Microsoft Store or use Scoop.'
    exit 1
}

$packages = @(
    @{ Name = 'zoxide';  Id = 'ajeetdsouza.zoxide';   Cmd = 'zoxide' }
    @{ Name = 'fzf';     Id = 'junegunn.fzf';         Cmd = 'fzf' }
    @{ Name = 'eza';     Id = 'eza-community.eza';    Cmd = 'eza' }
    @{ Name = 'bat';     Id = 'sharkdp.bat';          Cmd = 'bat' }
    @{ Name = 'fd';      Id = 'sharkdp.fd';           Cmd = 'fd' }
    @{ Name = 'ripgrep'; Id = 'BurntSushi.ripgrep.MSVC'; Cmd = 'rg' }
)

foreach ($pkg in $packages) {
    if (Get-Command $pkg.Cmd -ErrorAction SilentlyContinue) {
        Write-Host "[ok] $($pkg.Name) is already on PATH."
        continue
    }

    if ($PSCmdlet.ShouldProcess($pkg.Id, 'winget install')) {
        Write-Host "[install] Installing $($pkg.Name) ($($pkg.Id))..."
        winget install --id $pkg.Id -e --accept-source-agreements --accept-package-agreements
    }
}

Write-Host 'Done. Open a new PowerShell 7 window, then run: pwsh -File .\scripts\apply-safe.ps1'
