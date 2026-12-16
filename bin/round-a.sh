#!/bin/bash
source "$HOME/makefun-news17/bin/env-a.sh"
n="$1"; pf="$2"
cd "$SDIR"
claude -p --resume "$SID" --permission-mode acceptEdits --add-dir "$MAKEFUN_KIT" \
  --allowedTools Read Write Edit Glob Grep "Bash(node:*)" "Bash(git:*)" "Bash(ls:*)" "Bash(cd:*)" "Bash(sips:*)" \
  --disallowedTools "Bash(cp:*)" "Bash(mv:*)" "Bash(sed:*)" "Bash(cat:*)" "Bash(tee:*)" "Bash(echo:*)" "Bash(printf:*)" "Bash(python:*)" "Bash(python3:*)" "Bash(curl:*)" "Bash(touch:*)" \
  --output-format json < "$pf" > "$W/logs/a-round-$n.json" 2> "$W/logs/a-round-$n.err"
echo "exit $?" >> "$W/logs/a-round-$n.err"
echo done > "$W/logs/a-round-$n.done"
