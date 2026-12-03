# Workflow 03: Jump & Switch `tmux` Project Sessions (`zt`)

## Usage (macOS / Ubuntu / WSL)
```bash
zt billing      # switches to (or creates) tmux session for the matching directory
zt              # pick a directory with fzf, then attach or switch tmux session
```

## Why it saves time
Instead of manually running `tmux new -s ...`, `cd ...`, or juggling detached sessions:
- Sanitizes the folder basename (`tr '.: ' '___'`) because `tmux` treats `.` and `:` as window/pane separators.
- Creates a detached session starting in `$target` if it does not exist yet.
- Uses `tmux switch-client` when already inside `tmux`, or `tmux attach-session` from outside.

## Note on Windows
`zt` is included in `shells/zsh/30-workflows.zsh` and `shells/bash/30-workflows.sh`. On Windows, use it inside WSL where `tmux` runs natively.
