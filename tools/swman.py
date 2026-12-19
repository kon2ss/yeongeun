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
# common.js 버전 꼬리표: 페이지마다 맞는 common.js를 폰 캐시에서 바로 꺼내 쓰게 함
ch=hashlib.sha256(open('common.js','rb').read()).hexdigest()[:8]
only=sys.argv[1:]  # 특정 html만 고칠 때
for f in sorted(os.listdir('.')):
    if not f.endswith('.html') or (only and f not in only): continue
    h=open(f,encoding='utf-8').read()
    h2=re.sub(r'src="common\.js(\?v=[0-9a-f]*)?"','src="common.js?v='+ch+'"',h)
    if h2!=h: open(f,'w',encoding='utf-8').write(h2)
print('common.js?v='+ch)
