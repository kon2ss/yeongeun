const PROD="https://yeongeun.pages.dev";function pick(request,e){const g=request.headers.get("x-yg-gift")==="1";return {DB:(g&&e.GIFT_DB)||e.DB,ADMIN_KEY:e.ADMIN_KEY,_g:g}}
async function relay(request,e){if(e.DB||e.GIFT_DB)return null;const u=new URL(request.url),h=new Headers(request.headers);h.set("x-yg-gift","1");h.delete("host");return fetch(PROD+u.pathname+u.search,{method:request.method,headers:h,body:request.method==="GET"?undefined:await request.text()})}
// 오류 기록 — 게임에서 난 오류를 모아 둠 (오류 내용·버전·화면·기기 종류만, 개인정보·세이브·IP는 저장 안 함) — D1 바인딩 이름 DB
// 보기: 게임 개발자 메뉴 → 오류 기록 (관리자 비밀번호 ADMIN_KEY)
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const day=t=>new Date(t+9*3600e3).toISOString().slice(0,10);
const S=(v,n)=>String(v==null?"":v).replace(/[\u0000-\u0008\u000b-\u001f]/g," ").slice(0,n);
const PER_DAY=40,MAX_ROWS=3000;
const READY=new WeakSet();
async function init(db){if(READY.has(db))return;await db.batch([db.prepare("CREATE TABLE IF NOT EXISTS errs(k TEXT PRIMARY KEY,t0 INTEGER,t INTEGER,n INTEGER,ver TEXT,pg TEXT,kind TEXT,msg TEXT,stk TEXT,src TEXT,dev TEXT,scr TEXT)"),db.prepare("CREATE INDEX IF NOT EXISTS errs_t ON errs(t)"),db.prepare("CREATE TABLE IF NOT EXISTS errq(r TEXT,d TEXT,c INTEGER,PRIMARY KEY(r,d))")]);READY.add(db)}
function dev(ua){ua=String(ua||"");let os="기타",b="";let m;
 if(m=ua.match(/(?:iPhone|iPad|iPod).*? OS (\d+)[_.](\d+)/))os=(/iPad/.test(ua)?"iPad":"iPhone")+" iOS "+m[1]+"."+m[2];else if(m=ua.match(/Android (\d+(?:\.\d+)?)/))os="Android "+m[1];else if(/Macintosh/.test(ua))os="Mac";else if(/Windows/.test(ua))os="Windows";else if(/Linux/.test(ua))os="Linux";
 if(/KAKAOTALK/i.test(ua))b="카카오톡";else if(/Instagram/.test(ua))b="인스타그램";else if(/NAVER/.test(ua))b="네이버";else if(/CriOS|Chrome\//.test(ua)&&!/Edg/.test(ua))b="Chrome";else if(/Edg/.test(ua))b="Edge";else if(/FxiOS|Firefox/.test(ua))b="Firefox";else if(/Safari/.test(ua))b="Safari";else if(/iPhone|iPad/.test(ua))b="홈 화면 앱/웹뷰";
 return (os+" "+b).trim()}
async function hk(s){const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return [...new Uint8Array(d)].slice(0,12).map(x=>x.toString(16).padStart(2,"0")).join("")}
export async function onRequestPost({request,env:E0}){const RL=await relay(request,E0);if(RL)return RL;const env=pick(request,E0);if(!env.DB)return J({err:"nodb"},503);await init(env.DB);
 let b={};try{b=JSON.parse(await request.text())}catch(e){return J({err:"bad"},400)}
 const db=env.DB,now=Date.now();
 // 관리자: 목록 보기 · 비우기
 if(b.admin!=null){if(!env.ADMIN_KEY)return J({err:"nokey"},503);if(String(b.admin)!==String(env.ADMIN_KEY))return J({err:"auth"},403);
  if(b.clear)await db.prepare("DELETE FROM errs").run();
  const r=await db.prepare("SELECT t0,t,n,ver,pg,kind,msg,stk,src,dev,scr FROM errs ORDER BY t DESC LIMIT 300").all();const c=await db.prepare("SELECT COUNT(*) c,COALESCE(SUM(n),0) s FROM errs").first();
  return J({list:r.results||[],kinds:c.c,total:c.s})}
 const rid=String(b.r||"");if(!/^[a-z0-9]{8,40}$/.test(rid))return J({err:"r"},400);
 const msg=S(b.m,400);if(!msg)return J({err:"m"},400);
 const d=day(now);await db.prepare("INSERT INTO errq(r,d,c) VALUES(?,?,1) ON CONFLICT(r,d) DO UPDATE SET c=c+1").bind(rid,d).run();const q=await db.prepare("SELECT c FROM errq WHERE r=? AND d=?").bind(rid,d).first();
 if(q&&q.c>PER_DAY)return J({ok:0,limit:1});
 const ver=S(b.v,20),pg=S(b.p,40),kind=S(b.k,12),stk=S(b.s,1500),src=S(b.f,160),scr=S(b.w,40),dv=dev(request.headers.get("user-agent"));
 const k=await hk([ver,pg,kind,msg,src].join("|"));
 await db.prepare("INSERT INTO errs(k,t0,t,n,ver,pg,kind,msg,stk,src,dev,scr) VALUES(?,?,?,1,?,?,?,?,?,?,?,?) ON CONFLICT(k) DO UPDATE SET t=excluded.t,n=n+1,dev=excluded.dev,scr=excluded.scr,stk=CASE WHEN length(excluded.stk)>length(stk) THEN excluded.stk ELSE stk END").bind(k,now,now,ver,pg,kind,msg,stk,src,dv,scr).run();
 if(Math.random()<.02){await db.batch([db.prepare("DELETE FROM errq WHERE d<?").bind(day(now-3*864e5)),db.prepare("DELETE FROM errs WHERE k IN (SELECT k FROM errs ORDER BY t DESC LIMIT -1 OFFSET ?)").bind(MAX_ROWS)])}
 return J({ok:1})}
