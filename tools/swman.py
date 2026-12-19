# sw.js의 자산 목록(MAN)을 파일 해시로 갱신: 바뀐 파일만 폰이 다시 받게 함
import re,hashlib,os,json,sys
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
s=open('sw.js',encoding='utf-8').read()
m=re.search(r'const MAN=(\{.*?\});',s,re.S)
if m: names=list(json.loads(m.group(1)).keys())
else: names=re.findall(r'"([^"]+)"',re.search(r'const FILES=\[(.*?)\];',s,re.S).group(1))
man={}
for f in names:
    if os.path.exists(f) and not f.endswith(('.html','.js')): man[f]=hashlib.md5(open(f,'rb').read()).hexdigest()[:8]
js='const MAN='+json.dumps(man,separators=(',',':'))+';'
s=re.sub(r'const MAN=\{.*?\};',lambda _:js,s,flags=re.S) if m else re.sub(r'const FILES=\[.*?\];',lambda _:js,s,flags=re.S)
open('sw.js','w',encoding='utf-8').write(s);print(len(man),'files')
