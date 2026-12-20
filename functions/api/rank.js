const PROD="https://yeongeun.pages.dev";function pick(request,e){const g=request.headers.get("x-yg-gift")==="1";return {DB:(g&&e.GIFT_DB)||e.DB,ADMIN_KEY:e.ADMIN_KEY,_g:g}}
async function relay(request,e){if(e.DB||e.GIFT_DB)return null;const u=new URL(request.url),h=new Headers(request.headers);h.set("x-yg-gift","1");h.delete("host");return fetch(PROD+u.pathname+u.search,{method:request.method,headers:h,body:request.method==="GET"?undefined:await request.text()})}
// 연근이 키우기 순위 (물 주기 한 판 최고 점수) — Cloudflare Pages Functions + D1(바인딩 이름 DB)
const BAD=["시발","씨발","씨바","시바","씨빨","시빨","씨팔","시팔","ㅅㅂ","ㅆㅂ","병신","븅신","빙신","ㅂㅅ","ㅄ","좆","존나","졸라","ㅈㄴ","지랄","ㅈㄹ","개새","개색","개쌔","새끼","쌔끼","섹스","보지","자지","미친놈","미친년","염병","니애미","니미","애미","애비","엠창","느금","ㄴㄱㅁ","년아","닥쳐","꺼져","일베","운지","틀딱","한남충","김치녀","fuck","fck","fuk","shit","bitch","sex","porn","dick","pussy","nigg","fag"];
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
function week(t){const d=new Date(t+9*3600e3);const wd=(d.getUTCDay()+6)%7;const m=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()-wd));return m.toISOString().slice(0,10)}
function nextMon(t){const d=new Date(week(t)+"T00:00:00Z");return d.getTime()+7*864e5-9*3600e3}
const READY=new WeakSet();
async function init(db){if(READY.has(db))return;await db.batch([db.prepare("CREATE TABLE IF NOT EXISTS sc(uid TEXT,score INTEGER,wk TEXT,t INTEGER)"),db.prepare("CREATE INDEX IF NOT EXISTS sc_wk ON sc(wk,score)"),db.prepare("CREATE INDEX IF NOT EXISTS sc_uid ON sc(uid,t)"),db.prepare("CREATE TABLE IF NOT EXISTS us(uid TEXT PRIMARY KEY,name TEXT,t INTEGER)"),db.prepare("CREATE TABLE IF NOT EXISTS lk(k TEXT PRIMARY KEY,name TEXT,h TEXT)"),db.prepare("CREATE TABLE IF NOT EXISTS bw(w TEXT PRIMARY KEY)")]);READY.add(db)}
function okName(n){n=(n||"").trim();if(n.length<2||n.length>8)return null;const l=n.toLowerCase().replace(/[\s0-9_.\-]/g,"").replace(/[ㅣ]/g,"");if(BAD.some(b=>l.includes(b)))return null;if(!/^[0-9A-Za-z가-힣ㄱ-ㅎㅏ-ㅣ _.\-]+$/.test(n))return null;return n}
// 연정 본인 이름("연정", "연정 공식" 등)은 비밀 코드가 있어야 씀 — 코드는 해시로만 보관
const VIPH="fee5b390df1dcd5c3262907103964273b984fdb1fb79cea36bb62ed78d595780";
function vipName(n){const k=n.toLowerCase().replace(/[^가-힣a-z]/g,"");return k==="연정"||k==="연정이"||k==="연돌이"||k==="연돌"||k==="yeonjeong"||(/연정|yeonjeong/.test(k)&&/공식|본인|진짜|official|real/.test(k))}
async function hc(c){const h=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("yg-vip:"+String(c).replace(/\s/g,"")));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,"0")).join("")}
const nk=n=>String(n||"").toLowerCase().replace(/[^가-힣a-z0-9]/g,"");
// 잠금 닉네임: 기본(연정·연돌이) + 관리자가 등록한 것(lk 테이블, 이름마다 코드 해시)
async function lockH(db,n){if(vipName(n))return VIPH;const r=await db.prepare("SELECT h FROM lk WHERE k=?").bind(nk(n)).first();return r?r.h:null}
// 관리자가 추가한 금지어(bw 테이블)
const bn=n=>String(n||"").toLowerCase().replace(/[\s0-9_.\-]/g,"").replace(/[ㅣ]/g,"");
async function badDB(db,n){const l=bn(n);const r=(await db.prepare("SELECT w FROM bw").all()).results||[];return r.some(x=>x.w&&l.includes(x.w))}
function dayStart(t){const d=new Date(t+9*3600e3);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-9*3600e3}
async function board(db,uid,kind,now){
 const W=kind==="week"?["s.wk=?",[week(now)]]:kind==="day"?["s.t>=?",[dayStart(now)]]:["1=1",[]];const w2=W[0].replace("s.","");
 const top=(await db.prepare(`SELECT s.uid,u.name,MAX(s.score) b,s.t t FROM sc s JOIN us u ON u.uid=s.uid WHERE ${W[0]} GROUP BY s.uid ORDER BY b DESC,t ASC LIMIT 30`).bind(...W[1]).all()).results||[];let me=null;
 if(uid){const mb=await db.prepare(`SELECT MAX(score) b,t FROM sc WHERE uid=? AND ${w2}`).bind(uid,...W[1]).first();
  if(mb&&mb.b!=null){const r=await db.prepare(`SELECT COUNT(*) c FROM (SELECT uid,MAX(score) b FROM sc WHERE ${w2} GROUP BY uid) WHERE b>?`).bind(...W[1],mb.b).first();const nm=await db.prepare("SELECT name FROM us WHERE uid=?").bind(uid).first();me={rank:r.c+1,b:mb.b,t:mb.t,name:nm&&nm.name}}}
 return {top:top.map((x,i)=>({r:i+1,name:x.name,b:x.b,t:x.t,me:x.uid===uid})),me}}
export async function onRequestGet({request,env:E0}){const RL=await relay(request,E0);if(RL)return RL;const env=pick(request,E0);
 if(!env.DB)return J({err:"nodb"},503);await init(env.DB);
 const u=new URL(request.url),uid=(u.searchParams.get("uid")||"").slice(0,40),now=Date.now();
 const [d,w,a]=await Promise.all([board(env.DB,uid,"day",now),board(env.DB,uid,"week",now),board(env.DB,uid,"all",now)]);
 return J({day:d,week:w,all:a,reset:nextMon(now)})}
export async function onRequestPost({request,env:E0}){const RL=await relay(request,E0);if(RL)return RL;const env=pick(request,E0);
 if(!env.DB)return J({err:"nodb"},503);await init(env.DB);
 let b;try{b=await request.json()}catch(e){return J({err:"bad"},400)}
 if(b.admin!=null){if(!env.ADMIN_KEY)return J({err:"nokey"},503);if(String(b.admin)!==String(env.ADMIN_KEY))return J({err:"auth"},403);const now=Date.now(),db=env.DB;
  if(b.del){const u2=String(b.del);await db.batch([db.prepare("DELETE FROM sc WHERE uid=?").bind(u2),db.prepare("DELETE FROM us WHERE uid=?").bind(u2)])}
  if(b.lock){const ln=okName(b.lock.name),lc=String(b.lock.code||"").replace(/\s/g,"");if(!ln||nk(ln).length<1||lc.length<4)return J({err:"lockbad"},400);await db.prepare("INSERT INTO lk(k,name,h) VALUES(?,?,?) ON CONFLICT(k) DO UPDATE SET name=excluded.name,h=excluded.h").bind(nk(ln),ln,await hc(lc)).run()}
  if(b.addw){const w=bn(b.addw).slice(0,20);if(!w)return J({err:"wbad"},400);await db.prepare("INSERT OR IGNORE INTO bw(w) VALUES(?)").bind(w).run()}
  if(b.delw)await db.prepare("DELETE FROM bw WHERE w=?").bind(String(b.delw)).run();
  if(b.unlock)await db.prepare("DELETE FROM lk WHERE k=?").bind(nk(b.unlock)).run();
  if(b.clear==="day")await db.prepare("DELETE FROM sc WHERE t>=?").bind(dayStart(now)).run();
  if(b.clear==="week")await db.prepare("DELETE FROM sc WHERE wk=?").bind(week(now)).run();
  if(b.clear==="all")await db.prepare("DELETE FROM sc").run();
  const L=(await db.prepare("SELECT s.uid,u.name,MAX(s.score) b,COUNT(*) n FROM sc s LEFT JOIN us u ON u.uid=s.uid GROUP BY s.uid ORDER BY b DESC LIMIT 100").all()).results||[];
  const LK=((await db.prepare("SELECT name FROM lk ORDER BY name").all()).results||[]).map(x=>x.name);const BW=((await db.prepare("SELECT w FROM bw ORDER BY w").all()).results||[]).map(x=>x.w);return J({ok:1,list:L,locks:LK,words:BW,base:BAD.length})}
 const uid=String(b.uid||"");if(!/^[a-z0-9]{12,40}$/.test(uid))return J({err:"uid"},400);
 const now=Date.now();
 if(b.name!=null){const n=okName(b.name);if(!n||await badDB(env.DB,n))return J({err:"name"},400);const LH=await lockH(env.DB,n);if(LH){if(b.vip==null)return J({err:"vip"},403);if(await hc(b.vip)!==LH)return J({err:"vipbad"},403)}else{const k=n.toLowerCase().replace(/\s/g,"");const d=await env.DB.prepare("SELECT 1 FROM us WHERE lower(replace(name,' ',''))=? AND uid<>? LIMIT 1").bind(k,uid).first();if(d)return J({err:"dup"},409)}await env.DB.prepare("INSERT INTO us(uid,name,t) VALUES(?,?,?) ON CONFLICT(uid) DO UPDATE SET name=excluded.name,t=excluded.t").bind(uid,n,now).run()}
 if(b.score!=null){
  const sc=Math.floor(+b.score),dur=+b.dur,ph=Math.floor(+b.ph||0);
  if(!(sc>0&&sc<1e6&&dur>=5&&dur<=7200&&ph>=0&&ph<=8))return J({err:"range"},400);
  // 실측: 잘하는 자동 플레이가 실제 1초에 물방울 약 3개 → 넉넉히 1초 12개 + 미션·보스 보너스 600까지만 인정
  if(sc>dur*12+600)return J({err:"fast"},400);
  // 한 판이 dur초 걸렸으면 직전 기록 뒤 최소 그만큼(80%)은 지나야 함 (최소 8초)
  const last=await env.DB.prepare("SELECT MAX(t) t FROM sc WHERE uid=?").bind(uid).first();
  if(last&&last.t&&now-last.t<Math.max(8000,dur*800))return J({err:"often"},429);
  const has=await env.DB.prepare("SELECT 1 FROM us WHERE uid=?").bind(uid).first();if(!has)return J({err:"noname"},400);
  await env.DB.prepare("INSERT INTO sc(uid,score,wk,t) VALUES(?,?,?,?)").bind(uid,sc,week(now),now).run()}
 const [d,w,a]=await Promise.all([board(env.DB,uid,"day",now),board(env.DB,uid,"week",now),board(env.DB,uid,"all",now)]);return J({ok:1,day:d,week:w,all:a,reset:nextMon(now)})}
