const PROD="https://yeongeun.pages.dev";function pick(request,e){const g=request.headers.get("x-yg-gift")==="1";return {DB:(g&&e.GIFT_DB)||e.DB}}
async function relay(request,e){if(e.DB||e.GIFT_DB)return null;const u=new URL(request.url),h=new Headers(request.headers);h.set("x-yg-gift","1");h.delete("host");return fetch(PROD+u.pathname+u.search,{method:request.method,headers:h,body:request.method==="GET"?undefined:await request.text()})}
// 짧은 세이브 코드: 세이브 내용을 서버에 잠깐(7일) 맡기고 낱말 네 개(예: 연꽃 이슬 왕관 별빛)로 꺼내 쓰기
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const W=["연꽃","이슬","왕관","벚꽃","물방울","개구리","무지개","별빛","달빛","햇살","구름","바람","노을","새벽","연잎","꽃잎","반딧불","조약돌","솜사탕","딸기","복숭아","레몬","포도","체리","우산","장화","기타","피아노","북소리","박수","마이크","무대","리본","왕별","하트","풍선","사탕","쿠키","도토리","다람쥐","토끼","고양이","강아지","오리","거북이","붕어","잠자리","나비","꿀벌","무당벌레","해바라기","민들레","클로버","은하수","유성","오로라","메아리","노래","일기장","편지","엽서","선물","촛불","눈사람"],TTL=7*864e5,MAXB=200000;
const READY=new WeakSet();async function init(db){if(READY.has(db))return;await db.prepare("CREATE TABLE IF NOT EXISTS sv(c TEXT PRIMARY KEY,d TEXT,t INTEGER)").run();READY.add(db)}
function mk(){const a=new Uint8Array(4);crypto.getRandomValues(a);return [...a].map(x=>W[x%64]).join(" ")}
const norm=s=>String(s||"").replace(/[^가-힣]/g,"")
export async function onRequestPost({request,env:E0}){const RL=await relay(request,E0);if(RL)return RL;const env=pick(request,E0);if(!env.DB)return J({err:"nodb"},503);await init(env.DB);
 let b={};try{b=await request.json()}catch(e){return J({err:"bad"},400)}const d=String(b.d||"");if(!d||d.length>MAXB)return J({err:"size"},400);try{const j=JSON.parse(d);if(typeof j!=="object"||!j)throw 0}catch(e){return J({err:"bad"},400)}
 const now=Date.now();try{await env.DB.prepare("DELETE FROM sv WHERE t<?").bind(now-TTL).run()}catch(_){}
 for(let k=0;k<5;k++){const c=mk();try{await env.DB.prepare("INSERT INTO sv(c,d,t) VALUES(?,?,?)").bind(norm(c),d,now).run();return J({ok:1,c,exp:now+TTL})}catch(e){}}return J({err:"busy"},500)}
export async function onRequestGet({request,env:E0}){const RL=await relay(request,E0);if(RL)return RL;const env=pick(request,E0);if(!env.DB)return J({err:"nodb"},503);await init(env.DB);
 const c=norm(new URL(request.url).searchParams.get("c"));if(c.length<4)return J({err:"code"},400);
 const r=await env.DB.prepare("SELECT d,t FROM sv WHERE c=?").bind(c).first();if(!r||r.t<Date.now()-TTL)return J({err:"none"},404);return J({ok:1,d:r.d})}
