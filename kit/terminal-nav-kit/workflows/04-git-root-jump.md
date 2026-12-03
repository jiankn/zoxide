# Workflow 04: Jump to Current Git Repository Root (`zg`) & File Parent (`zf`)

## `zg` — Snap back to repository root
When you are deep inside `packages/web/src/components/forms/`, type `zg` to jump straight to the git repo top level (`git rev-parse --show-toplevel`).

## `zf` — Search a file with `fzf` + `bat` preview and jump to its directory
Sometimes you remember a filename (`stripe.ts`), not the folder name. Run `zf`:
- Uses `fd` (via `FZF_DEFAULT_COMMAND`) to skip `.git` and `node_modules`.
- Previews the first 120 lines with `bat` / `batcat`.
- `cd`s into the chosen file's parent directory automatically — which also teaches zoxide that folder.
