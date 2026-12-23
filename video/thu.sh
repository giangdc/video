#!/bin/bash
# thu.sh <ma...>: chup bang khung hinh voi moc thoi gian uoc tinh (khi chua co giong) -> $OUT/<ma>.jpg
mot(){ i=$1; d=thu_$i; mkdir -p $d; cp $i/canh.js $i/index.html $d/
ts=$(python3 - $i $d <<'P'
import sys,re,json
i,d=sys.argv[1:]; n=.08; C=[]
for l in open(i+'/loi.txt',encoding='utf8'):
    s,x,c,_,_,g=l.rstrip('\n').split('|'); e=n+len(re.findall(r'\w+',x))/4.3+.1; C.append(dict(s=int(s),start=round(n,3),end=round(e,3),text=x if c=='-' else c)); n=e+float(g)
open(d+'/cues.js','w').write(f'export const DUR={n:.3f};export const CUES={json.dumps(C,ensure_ascii=False)};')
print(','.join(str(round(c['end']-.1,2)) for c in C))
P
)
timeout 80 node dung.mjs $d --xem $ts 2>&1 | grep -v 'loi JS: \[\]' | sed "s/^/$i: /" | head -4; mv $d/out/xem.jpg $OUT/$i.jpg 2>/dev/null; rm -rf $d; }
export -f mot; printf '%s\n' "$@" | xargs -P4 -I{} bash -c 'mot {}'
