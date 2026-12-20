const PROD="https://yeongeun.pages.dev";function pick(request,e){const g=request.headers.get("x-yg-gift")==="1";return {DB:(g&&e.GIFT_DB)||e.DB,ADMIN_KEY:e.ADMIN_KEY}}
async function relay(request,e){if(e.DB||e.GIFT_DB)return null;const u=new URL(request.url),h=new Headers(request.headers);h.set("x-yg-gift","1");h.delete("host");return fetch(PROD+u.pathname+u.search,{method:request.method,headers:h,body:request.method==="GET"?undefined:await request.text()})}
// 만든 사람에게 말하기 — 개인정보 안내의 '여기'에서 적은 글을 모아 둠 (글·닉네임·버전·기기 종류만, IP는 저장 안 함) — D1 바인딩 이름 DB
// 보기: 게임 개발자 메뉴 → 받은 메시지 (관리자 비밀번호 ADMIN_KEY)
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const day=t=>new Date(t+9*3600e3).toISOString().slice(0,10);
const S=(v,n)=>String(v==null?"":v).replace(/[\u0000-\u0008\u000b-\u001f]/g," ").slice(0,n);
const PER_DAY=5,MAX_ROWS=2000;const READY=new WeakSet();
async function init(db){if(READY.has(db))return;await db.batch([db.prepare("CREATE TABLE IF NOT EXISTS asks(id INTEGER PRIMARY KEY AUTOINCREMENT,t INTEGER,r TEXT,nick TEXT,msg TEXT,ver TEXT,dev TEXT,done INTEGER DEFAULT 0)"),db.prepare("CREATE INDEX IF NOT EXISTS asks_t ON asks(t)"),db.prepare("CREATE TABLE IF NOT EXISTS askq(r TEXT,d TEXT,c INTEGER,PRIMARY KEY(r,d))")]);READY.add(db)}
function dev(ua){ua=String(ua||"");let m;if(m=ua.match(/(?:iPhone|iPad|iPod).*? OS (\d+)[_.](\d+)/))return (/iPad/.test(ua)?"iPad":"iPhone")+" iOS "+m[1]+"."+m[2];if(m=ua.match(/Android (\d+(?:\.\d+)?)/))return "Android "+m[1];if(/Macintosh/.test(ua))return "Mac";if(/Windows/.test(ua))return "Windows";return "기타"}
export async function onRequestPost({request,env:E0}){const RL=await relay(request,E0);if(RL)return RL;const env=pick(request,E0);if(!env.DB)return J({err:"nodb"},503);await init(env.DB);
 let b={};try{b=JSON.parse(await request.text())}catch(e){return J({err:"bad"},400)}
 const db=env.DB,now=Date.now();
 if(b.admin!=null){if(!env.ADMIN_KEY)return J({err:"nokey"},503);if(String(b.admin)!==String(env.ADMIN_KEY))return J({err:"auth"},403);
  if(b.del!=null)await db.prepare("DELETE FROM asks WHERE id=?").bind(+b.del).run();
  if(b.done!=null)await db.prepare("UPDATE asks SET done=1-done WHERE id=?").bind(+b.done).run();
  const r=await db.prepare("SELECT id,t,r,nick,msg,ver,dev,done FROM asks ORDER BY t DESC LIMIT 300").all();
  return J({list:r.results||[]})}
 const rid=String(b.r||"");if(!/^[a-z0-9]{8,40}$/.test(rid))return J({err:"r"},400);
 const msg=S(b.m,1000).trim();if(!msg)return J({err:"m"},400);
 const d=day(now);await db.prepare("INSERT INTO askq(r,d,c) VALUES(?,?,1) ON CONFLICT(r,d) DO UPDATE SET c=c+1").bind(rid,d).run();const q=await db.prepare("SELECT c FROM askq WHERE r=? AND d=?").bind(rid,d).first();
 if(q&&q.c>PER_DAY)return J({ok:0,limit:1});
 await db.prepare("INSERT INTO asks(t,r,nick,msg,ver,dev) VALUES(?,?,?,?,?,?)").bind(now,rid,S(b.n,20),msg,S(b.v,20),dev(request.headers.get("user-agent"))).run();
 if(Math.random()<.05){await db.batch([db.prepare("DELETE FROM askq WHERE d<?").bind(day(now-3*864e5)),db.prepare("DELETE FROM asks WHERE id IN (SELECT id FROM asks ORDER BY t DESC LIMIT -1 OFFSET ?)").bind(MAX_ROWS)])}
 return J({ok:1})}
