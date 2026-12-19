const PROD="https://yeongeun.pages.dev";function pick(request,e){const g=request.headers.get("x-yg-gift")==="1";return {DB:(g&&e.GIFT_DB)||e.DB,ADMIN_KEY:e.ADMIN_KEY,_g:g}}
async function relay(request,e){if(e.DB||e.GIFT_DB)return null;const u=new URL(request.url),h=new Headers(request.headers);h.set("x-yg-gift","1");h.delete("host");return fetch(PROD+u.pathname+u.search,{method:request.method,headers:h,body:request.method==="GET"?undefined:await request.text()})}
// 방문자 수 (기기별 무작위 ID, 하루 한 번만 셈 · 개인정보 없음) — D1 바인딩 이름 DB
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const day=t=>new Date(t+9*3600e3).toISOString().slice(0,10);
const READY=new WeakSet();
async function init(db){if(READY.has(db))return;await db.batch([db.prepare("CREATE TABLE IF NOT EXISTS vis(uid TEXT,d TEXT,PRIMARY KEY(uid,d))"),db.prepare("CREATE INDEX IF NOT EXISTS vis_d ON vis(d)")]);READY.add(db)}
export async function onRequestPost({request,env:E0}){const RL=await relay(request,E0);if(RL)return RL;const env=pick(request,E0);if(!env.DB)return J({err:"nodb"},503);await init(env.DB);let b={};try{b=await request.json()}catch(e){}
 const uid=String(b.uid||"");if(!/^[a-z0-9]{12,40}$/.test(uid))return J({err:"uid"},400);
 await env.DB.prepare("INSERT OR IGNORE INTO vis(uid,d) VALUES(?,?)").bind(uid,day(Date.now())).run();return J({ok:1})}
export async function onRequestGet({request,env:E0}){const RL=await relay(request,E0);if(RL)return RL;const env=pick(request,E0);if(!env.DB)return J({err:"nodb"},503);await init(env.DB);const d=day(Date.now());
 const [a,b,c]=await Promise.all([env.DB.prepare("SELECT COUNT(*) c FROM vis WHERE d=?").bind(d).first(),env.DB.prepare("SELECT COUNT(DISTINCT uid) c FROM vis").first(),env.DB.prepare("SELECT COUNT(*) c FROM vis").first()]);
 return J({today:a.c,total:b.c,visits:c.c})}
