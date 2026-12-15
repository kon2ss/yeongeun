// 방문자 수 (기기별 무작위 ID, 하루 한 번만 셈 · 개인정보 없음) — D1 바인딩 이름 DB
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const day=t=>new Date(t+9*3600e3).toISOString().slice(0,10);
let ready=false;
async function init(db){if(ready)return;await db.batch([db.prepare("CREATE TABLE IF NOT EXISTS vis(uid TEXT,d TEXT,PRIMARY KEY(uid,d))"),db.prepare("CREATE INDEX IF NOT EXISTS vis_d ON vis(d)")]);ready=true}
export async function onRequestPost({request,env}){if(!env.DB)return J({err:"nodb"},503);await init(env.DB);let b={};try{b=await request.json()}catch(e){}
 const uid=String(b.uid||"");if(!/^[a-z0-9]{12,40}$/.test(uid))return J({err:"uid"},400);
 await env.DB.prepare("INSERT OR IGNORE INTO vis(uid,d) VALUES(?,?)").bind(uid,day(Date.now())).run();return J({ok:1})}
export async function onRequestGet({env}){if(!env.DB)return J({err:"nodb"},503);await init(env.DB);const d=day(Date.now());
 const [a,b,c]=await Promise.all([env.DB.prepare("SELECT COUNT(*) c FROM vis WHERE d=?").bind(d).first(),env.DB.prepare("SELECT COUNT(DISTINCT uid) c FROM vis").first(),env.DB.prepare("SELECT COUNT(*) c FROM vis").first()]);
 return J({today:a.c,total:b.c,visits:c.c})}
