# Troubleshooting: Windows PowerShell 7 & Alias Caveats

## 1. `Get-Command z` shows `Alias`, not `Function`
On Windows PowerShell 7, `zoxide init powershell` defines functions `__zoxide_z` and `__zoxide_zi`, and maps `z` and `zi` as **Aliases** pointing to them. Seeing `CommandType: Alias` is expected and healthy.

## 2. Installed via `winget`, but `zoxide` is still not found
`winget` updates the Windows User `PATH` registry value, which existing terminal windows do not inherit automatically.
- **Fix:** Close and open a fresh PowerShell 7 window (or refresh PATH in-place before running `verify-kit.ps1`):
  ```powershell
  $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
  ```

## 3. PowerShell 5.1 (`powershell.exe`) vs PowerShell 7 (`pwsh.exe`)
Windows ships with legacy Windows PowerShell 5.1, which has a separate `$PROFILE` path (`Documents\WindowsPowerShell\`) from PowerShell 7 (`Documents\PowerShell\`). This kit targets **PowerShell 7+ (`pwsh`)**. Check `$PSVersionTable.PSVersion` to verify you are in PowerShell 7.

## 4. Script execution policy blocked `apply-safe.ps1`
If Windows blocks running local `.ps1` scripts, allow user-scoped local scripts once:
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```
