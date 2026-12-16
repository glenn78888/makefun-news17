#!/bin/bash
# usage: round.sh <n> <prompt file>   (round 1 starts the session; later rounds resume it)
source "$HOME/makefun-news17/bin/env.sh"
n="$1"; pf="$2"
cd "$REPO"
args=(-p --permission-mode acceptEdits --add-dir "$MAKEFUN_KIT"
  --allowedTools Read Write Edit Glob Grep "Bash(node:*)" "Bash(git:*)" "Bash(ls:*)"
  --disallowedTools "Bash(cp:*)" "Bash(mv:*)" "Bash(sed:*)" "Bash(cat:*)" "Bash(tee:*)" "Bash(echo:*)" "Bash(printf:*)" "Bash(python:*)" "Bash(python3:*)" "Bash(curl:*)" "Bash(touch:*)"
  --output-format json)
if [ "$n" != "1" ]; then args+=(--resume "$(cat "$W/session-id")"); fi
claude "${args[@]}" < "$pf" > "$W/logs/round-$n.json" 2> "$W/logs/round-$n.err"
echo "exit $?" >> "$W/logs/round-$n.err"
node -e "const r=JSON.parse(require('fs').readFileSync(process.argv[1],'utf8'));if(r.session_id)require('fs').writeFileSync(process.argv[2],r.session_id)" "$W/logs/round-$n.json" "$W/session-id" 2>/dev/null
echo done > "$W/logs/round-$n.done"
