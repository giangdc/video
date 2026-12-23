#!/bin/bash
# Ve avatar tu chinh nhan vat ba + be cua video -> avatar.png (1080x1080)
cd "$(dirname "$0")"; T=$(mktemp -d)
{ echo '<!doctype html><body style="margin:0"><canvas id=k width=1080 height=1080 style="display:block"></canvas><script>
const c=k.getContext("2d"),TAU=Math.PI*2,{sin,cos}=Math;'
grep -E '^export const (FONT|SKIN|at|rr|el|line|curve)\b' ../video/chung.js | sed 's/^export //'
sed -n '/^export function kid/,/^}/p;/^export function dad/,/^}/p' ../video/chung.js | sed 's/^export //'
cat ve.js; echo '</script>'; } > $T/a.html
google-chrome --headless=new --disable-gpu --hide-scrollbars --user-data-dir=$T/p --window-size=1080,1080 --screenshot="$PWD/avatar.png" file://$T/a.html >/dev/null 2>&1
rm -rf "$T"
