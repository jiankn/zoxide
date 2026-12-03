# Workflow 07: Export, Back Up, and Sync Your zoxide Database Across Machines

## Why you should NOT sync `db.zo` directly with Dropbox/iCloud
`db.zo` is a binary database rewritten on directory changes; cloud sync tools can corrupt it when two machines write simultaneously.

## Safe plain-text snapshot export
Export your ranked paths to a plain text file inside your dotfiles repo:

```bash
zoxide query --list > ~/dotfiles/zoxide-paths.txt
```

## Importing on a new machine (only paths that exist on that machine)
### zsh / bash
```bash
while IFS= read -r dir; do
  [ -d "$dir" ] && zoxide add "$dir"
done < ~/dotfiles/zoxide-paths.txt
```

### PowerShell 7
```powershell
Get-Content "$HOME\dotfiles\zoxide-paths.txt" | ForEach-Object {
    if (Test-Path -LiteralPath $_ -PathType Container) {
        zoxide add $_
    }
}
```

## Migrating from `autojump` or `z`
zoxide supports direct one-time import:
```bash
zoxide import --from=autojump ~/.local/share/autojump/autojump.txt
zoxide import --from=z ~/.z
```
