// 안드로이드 카카오톡 안에서 열면 아래 도구 모음이 화면을 덮어서(맨 아래 버튼이 가려짐) 아래 여백을 도구 모음 높이만큼 더 줌
try{const ua=navigator.userAgent||"";if(/KAKAOTALK/i.test(ua)&&/Android/i.test(ua)){document.documentElement.style.setProperty("--sab","calc(env(safe-area-inset-bottom, 0px) + 52px)");document.documentElement.classList.add("kakaoA")}}catch(e){}
if(location.hostname==="yeongeun.pages.dev"){try{window.stop()}catch(e){}try{navigator.serviceWorker&&navigator.serviceWorker.getRegistrations().then(a=>a.forEach(r=>r.unregister()))}catch(e){}document.documentElement.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>연근이 키우기</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#cfe8d8;font-family:-apple-system,sans-serif;color:#4A3A2A;text-align:center"><div style="padding:28px 24px;background:#FFF8EE;border-radius:20px;box-shadow:0 4px 16px rgba(0,0,0,.12);max-width:300px"><div style="font-size:42px">🪷</div><h2 style="margin:10px 0 6px;font-size:19px">이 주소는 닫혔어요</h2><p style="margin:0;font-size:14px;line-height:1.5;color:#7A6A5A">지금은 이 주소로 들어올 수 없어요</p></div></body>';throw new Error("closed")}
// 오류 기록: 게임에서 오류가 나면 서버에 알려 줌 (오류 내용·버전·화면 크기만, 세이브·개인정보는 안 보냄) · 한 번 열 때 최대 6개, 같은 오류는 한 번만
(function(){try{if(!/^https?:$/.test(location.protocol)||/^(localhost|127\.)/.test(location.hostname))return;let n=0;const seen=new Set();
 const rid=()=>{let r=null;try{r=localStorage.getItem("ygRid")}catch(e){}if(!r||!/^[a-z0-9]{8,40}$/.test(r)){r=window.__ygEr||(window.__ygEr=(Date.now().toString(36)+Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/g,"").slice(0,20))}return r};
 const send=(k,m,st,f)=>{try{m=String(m||"").slice(0,400);if(!m||n>=6)return;const key=k+"|"+m+"|"+f;if(seen.has(key))return;seen.add(key);n++;let v="";try{v=VER}catch(e){}let w="";try{w=Math.round(innerWidth)+"x"+Math.round(innerHeight)+(()=>{try{return YGZ.on?" "+YGZ.mode:""}catch(e){return ""}})()}catch(e){}
  const body=JSON.stringify({r:rid(),v,p:location.pathname.replace(/\.html$/,"")||"/",k,m,s:String(st||"").slice(0,1500),f:String(f||"").slice(0,160),w});
  setTimeout(()=>{try{fetch("/api/err",{method:"POST",headers:{"content-type":"application/json"},body,keepalive:true}).catch(()=>{})}catch(e){}},0)}catch(e){}};
 const fl=s=>String(s||"").replace(location.origin,"");
 addEventListener("error",e=>{try{if(e.target&&e.target!==window)return;const m=e.message||"";if(!m||/^Script error\.?$/i.test(m))return;send("error",m,e.error&&e.error.stack,fl(e.filename)+":"+(e.lineno||0)+":"+(e.colno||0))}catch(_){}},true);
 addEventListener("unhandledrejection",e=>{try{const r=e.reason;const m=r&&r.message?String(r.message):(typeof r==="string"?r:(()=>{try{return JSON.stringify(r)}catch(_){return String(r)}})());if(!m||m==="undefined")return;send("promise",m,r&&r.stack,"")}catch(_){}});
 window.YGERR=(m,st)=>send("manual",m,st,"");
 if(/[?&]errtest\b/.test(location.search))addEventListener("load",()=>{fetch("/api/err",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({r:rid(),v:(()=>{try{return VER}catch(e){return ""}})(),p:location.pathname,k:"test",m:"오류 기록 시험",s:"",f:"",w:innerWidth+"x"+innerHeight})}).then(r=>r.text().then(t=>{document.title="errtest "+r.status+" "+t})).catch(e=>{document.title="errtest fail "+e})})}catch(e){}})();
// 화면 맞춤: (1) 가로 화면·넓은 화면이면 세로 화면(430×931)을 통째로 가운데에 두고 바깥은 까맣게 (2) 홈 화면 앱으로 열면 시계·배터리 줄 아래부터 화면 시작. 팝업·효과·누르는 위치까지 같은 기준으로 맞춤
const YGZ=(function(){const LW=430,LH=Math.round(LW/.462),de=document.documentElement,W0=window;
 const gd=(o,p)=>{try{return Object.getOwnPropertyDescriptor(o,p)}catch(e){return null}};
 const dW=gd(W0,"innerWidth"),dH=gd(W0,"innerHeight");
 const rW=()=>{try{return dW&&dW.get?dW.get.call(W0):de.clientWidth}catch(e){return de.clientWidth}},rH=()=>{try{return dH&&dH.get?dH.get.call(W0):de.clientHeight}catch(e){return de.clientHeight}};
 let ins=null;const getIns=()=>{if(ins)return ins;try{if(!document.body)return {t:0,r:0,b:0,l:0};const p=document.createElement("div");p.style.cssText="position:absolute;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";(document.body.parentNode||de).appendChild(p);const c=getComputedStyle(p);ins={t:parseFloat(c.paddingTop)||0,r:parseFloat(c.paddingRight)||0,b:parseFloat(c.paddingBottom)||0,l:parseFloat(c.paddingLeft)||0};p.remove();return ins}catch(e){return {t:0,r:0,b:0,l:0}}};
 const SA=(()=>{try{return /[?&]sbtest\b/.test(location.search)||!!navigator.standalone||W0.matchMedia("(display-mode: standalone)").matches||W0.matchMedia("(display-mode: fullscreen)").matches}catch(e){return false}})();
 const Z={on:false,s:1,ox:0,oy:0,W:LW,H:LH,th:0,mode:"",key:""};
 const RT=(()=>{try{const m=location.search.match(/[?&]rottest(=r)?\b/);return m?(m[1]?2:1):0}catch(e){return 0}})();
 const isPh=()=>{if(RT)return true;try{return Math.min(screen.width,screen.height)<600&&("ontouchstart" in W0||navigator.maxTouchPoints>0)}catch(e){return false}};
 const ang=()=>{if(RT)return RT===2?270:90;let a=0;try{a=screen.orientation&&typeof screen.orientation.angle==="number"?screen.orientation.angle:(typeof W0.orientation==="number"?W0.orientation:90)}catch(e){a=90}a=((a%360)+360)%360;return a===270?270:90};
 // 화면 좌표 ↔ 게임 화면 좌표
 const toL=(X,Y)=>Z.th===-90?[Z.W-Y,X-Z.ox]:Z.th===90?[Y,Z.H-X]:[(X-Z.ox)/Z.s,(Y-Z.oy)/Z.s];
 const toS=(x,y)=>Z.th===-90?[Z.ox+y,Z.W-x]:Z.th===90?[Z.H-y,x]:[x*Z.s+Z.ox,y*Z.s+Z.oy];
 function calc(){const W=rW(),H=rH();if(!W||!H)return {on:false,key:"off"};if(W>H&&isPh()){const i=getIns(),a=ang(),T=Math.round(a===90?i.l:i.r),Wl=H,Hl=W-T,th=a===90?-90:90;return {on:true,mode:"rot",th,W:Wl,H:Hl,s:1,ox:a===90?T:0,oy:0,key:"rot"+W+"x"+H+"@"+a+"-"+T}}if(W>H){const i=getIns(),aw=Math.max(50,W-i.l-i.r),ah=Math.max(50,H-i.t-i.b),s=Math.min(aw/LW,ah/LH);return {on:true,mode:"z",W:LW,H:LH,s,ox:i.l+(aw-LW*s)/2,oy:i.t+(ah-LH*s)/2,key:"z"+W+"x"+H+"@"+s.toFixed(4)}}
  if(SA){let t=getIns().t;if(t<20){let sh=0,ih=0;try{sh=Math.max(screen.height,screen.width);ih=Math.max(W,H)}catch(e){}
   // 안전영역 값이 0일 때: 화면이 상태표시줄 밑까지 꽉 차 있을 때만(아이폰 홈 화면 앱) 기본값을 씀. 듀오 바깥 화면·안드로이드 홈 화면 앱처럼 상태표시줄이 이미 화면 밖이면 0 그대로 → 위 검은 띠 없음
   const under=sh>0&&ih>0&&Math.abs(sh-ih)<=2;t=under?(sh>=812?59:20):0}t=Math.round(t);return {on:true,mode:"sb",W,H:H-t,s:1,ox:0,oy:t,key:"sb"+W+"x"+H+"-"+t}}
  return {on:false,key:"off"}}
 // CSS 안의 vw·vh·안전영역 값을 맞춘 화면 기준 px로 바꾸고, 화면 크기 조건(@media)도 그 기준으로 맞춤
 let recs=[],done=new WeakSet();const RX=/(-?\d*\.?\d+)(?:s|l|d)?v(w|h|min|max)\b/g,EXA=/env\(\s*safe-area-inset-(?:top|bottom|left|right)\s*(?:,[^()]*)?\)/g,EXT=/env\(\s*safe-area-inset-top\s*(?:,[^()]*)?\)/g;
 const EX=()=>Z.mode==="sb"?EXT:EXA;
 const cv=v=>{const w=Z.W,h=Z.H;return v.replace(RX,(m,n,u)=>{const d=u==="w"?w:u==="h"?h:u==="min"?Math.min(w,h):Math.max(w,h);return (parseFloat(n)*d/100).toFixed(2)+"px"}).replace(EX(),"0px")};
 const has=v=>{const e=EX();RX.lastIndex=0;e.lastIndex=0;const r=RX.test(v)||e.test(v);RX.lastIndex=0;e.lastIndex=0;return r};
 function fixDecl(st){for(let k=st.length-1;k>=0;k--){const p=st.item(k),v=st.getPropertyValue(p);if(v&&has(v)){const pr=st.getPropertyPriority(p),nv=cv(v);recs.push({st,p,v,pr});st.setProperty(p,nv,pr)}}}
 function mqOk(q){q=q.trim();if(!q)return true;let neg=false;if(/^not\s/i.test(q)){neg=true;q=q.slice(4)}q=q.replace(/^only\s+/i,"");let ok=true;for(const part of q.split(/\s+and\s+/i)){const t=part.trim();if(!t)continue;const m=t.match(/^\(\s*(min-|max-)?(width|height|aspect-ratio|orientation)\s*:\s*([^)]+)\)$/i);if(m){const pre=(m[1]||"").toLowerCase(),f=m[2].toLowerCase(),val=m[3].trim();let r;if(f==="orientation")r=(val==="portrait")===(Z.H>=Z.W);else if(f==="aspect-ratio"){const a=val.split("/").map(parseFloat),x=a[0]/(a[1]||1),y=Z.W/Z.H;r=pre==="min-"?y>=x:pre==="max-"?y<=x:Math.abs(y-x)<1e-3}else{const n=parseFloat(val)*(/em$/.test(val)?16:1),d=f==="width"?Z.W:Z.H;r=pre==="min-"?d>=n:pre==="max-"?d<=n:d===n}if(!r)ok=false}else{try{if(!W0.matchMedia(t).matches)ok=false}catch(e){}}}return neg?!ok:ok}
 function fixRules(rules){if(!rules)return;for(let k=0;k<rules.length;k++){const r=rules[k];try{if(r.media&&r.cssRules&&/width|height|orientation|aspect/i.test(r.media.mediaText)){const t=r.media.mediaText;const ok=t.split(",").some(mqOk);recs.push({m:r.media,t});r.media.mediaText=ok?"all":"not all"}if(r.style)fixDecl(r.style);if(r.cssRules)fixRules(r.cssRules)}catch(e){}}}
 function fixSheet(sh){if(!sh||done.has(sh))return;done.add(sh);try{fixRules(sh.cssRules)}catch(e){}}
 function fixEl(el){try{const a=el.getAttribute&&el.getAttribute("style");if(a&&has(a)){const nv=cv(a);el.__zst={o:(el.__zst&&el.__zst.n===a)?el.__zst.o:a,n:nv};el.setAttribute("style",nv)}}catch(e){}}
 function fixAll(){try{for(const sh of document.styleSheets)fixSheet(sh)}catch(e){}try{document.querySelectorAll("[style]").forEach(fixEl)}catch(e){}}
 function undoAll(){for(let k=recs.length-1;k>=0;k--){const r=recs[k];try{if(r.m)r.m.mediaText=r.t;else r.st.setProperty(r.p,r.v,r.pr)}catch(e){}}recs=[];done=new WeakSet();try{document.querySelectorAll("[style]").forEach(el=>{const z=el.__zst;if(z){if(el.getAttribute("style")===z.n)el.setAttribute("style",z.o);el.__zst=null}})}catch(e){}}
 let mo=null;function watch(){if(mo||!W0.MutationObserver)return;mo=new MutationObserver(ms=>{if(!Z.on)return;for(const m of ms){if(m.type==="attributes"){fixEl(m.target)}else{const tg=m.target;if(tg&&tg.nodeName==="STYLE"){try{done.delete(tg.sheet)}catch(e){}fixSheet(tg.sheet)}m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.nodeName==="STYLE"||n.nodeName==="LINK"){fixSheet(n.sheet);if(n.nodeName==="LINK")n.addEventListener("load",()=>fixSheet(n.sheet),{once:true})}fixEl(n);if(n.querySelectorAll){n.querySelectorAll("style").forEach(x=>fixSheet(x.sheet));n.querySelectorAll("[style]").forEach(fixEl)}})}}});mo.observe(de,{subtree:true,childList:true,attributes:true,attributeFilter:["style"]})}
 let stT=0;function settle(){if(!de.classList.contains("yhold"))return;clearTimeout(stT);stT=setTimeout(()=>{requestAnimationFrame(()=>de.classList.remove("yhold"))},160)}
 let busy=false;function apply(){if(busy)return;busy=true;try{const c=calc();if(c.key===Z.key){busy=false;return}const was=Z.on;Z.key=c.key;if(was)undoAll();Z.on=c.on;if(c.on){Z.mode=c.mode;Z.W=c.W;Z.H=c.H;Z.s=c.s;Z.ox=c.ox;Z.oy=c.oy;Z.th=c.th||0;const ds=de.style;ds.setProperty("--yzt",Z.th===-90?"translate("+Z.ox+"px,"+Z.W+"px) rotate(-90deg)":Z.th===90?"translate("+Z.H+"px,0px) rotate(90deg)":"translate("+c.ox.toFixed(2)+"px,"+c.oy.toFixed(2)+"px) scale("+c.s.toFixed(4)+")");ds.setProperty("--yzs",c.s.toFixed(4));ds.setProperty("--yzx",c.ox.toFixed(2)+"px");ds.setProperty("--yzy",c.oy.toFixed(2)+"px");ds.setProperty("--yzw",c.W+"px");ds.setProperty("--yzh",c.H+"px");de.classList.add("yzoom");de.classList.toggle("ysb",c.mode==="sb");fixAll();watch()}else{Z.mode="";Z.s=1;Z.ox=0;Z.oy=0;Z.th=0;de.classList.remove("yzoom","ysb")}settle()}catch(e){}busy=false}
 Z.sync=()=>{if(!busy&&calc().key!==Z.key)apply();return Z.on};
 // 자바스크립트가 보는 화면 크기·터치 좌표도 맞춘 화면 기준으로
 try{Object.defineProperty(W0,"innerWidth",{configurable:true,get(){return Z.sync()?Z.W:rW()}});Object.defineProperty(W0,"innerHeight",{configurable:true,get(){return Z.sync()?Z.H:rH()}})}catch(e){}
 const wrap=(P,px,py)=>{try{const dx=gd(P,px),dy=gd(P,py);if(!dx||!dx.get||!dy||!dy.get)return;Object.defineProperty(P,px,{configurable:true,enumerable:dx.enumerable,get(){const X=dx.get.call(this);return Z.on?toL(X,dy.get.call(this))[0]:X}});Object.defineProperty(P,py,{configurable:true,enumerable:dy.enumerable,get(){const Y=dy.get.call(this);return Z.on?toL(dx.get.call(this),Y)[1]:Y}})}catch(e){}};
 if(W0.MouseEvent){const P=MouseEvent.prototype;wrap(P,"clientX","clientY");wrap(P,"pageX","pageY");wrap(P,"x","y")}
 if(W0.Touch){const P=Touch.prototype;wrap(P,"clientX","clientY");wrap(P,"pageX","pageY")}
 const vr=r=>{if(!Z.th)return new DOMRect((r.left-Z.ox)/Z.s,(r.top-Z.oy)/Z.s,r.width/Z.s,r.height/Z.s);const a=toL(r.left,r.top),b=toL(r.right,r.bottom),x=Math.min(a[0],b[0]),y=Math.min(a[1],b[1]);return new DOMRect(x,y,Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))},vl=L=>{const a=Array.from(L,vr);a.item=i=>a[i]||null;return a};
 try{const g=Element.prototype.getBoundingClientRect;Element.prototype.getBoundingClientRect=function(){const r=g.call(this);return Z.on?vr(r):r}}catch(e){}
 try{const gc=Element.prototype.getClientRects;Element.prototype.getClientRects=function(){const L=gc.call(this);return Z.on?vl(L):L};if(W0.Range){const rb=Range.prototype.getBoundingClientRect,rc=Range.prototype.getClientRects;Range.prototype.getBoundingClientRect=function(){const r=rb.call(this);return Z.on?vr(r):r};Range.prototype.getClientRects=function(){const L=rc.call(this);return Z.on?vl(L):L}}}catch(e){}
 try{const ef=Document.prototype.elementFromPoint;Document.prototype.elementFromPoint=function(x,y){if(!Z.on)return ef.call(this,x,y);const q=toS(x,y);return ef.call(this,q[0],q[1])}}catch(e){}
 try{if(W0.VisualViewport){const P=VisualViewport.prototype,dw=gd(P,"width"),dh=gd(P,"height");if(dw&&dw.get)Object.defineProperty(P,"width",{configurable:true,get(){return Z.sync()?Z.W:dw.get.call(this)}});if(dh&&dh.get)Object.defineProperty(P,"height",{configurable:true,get(){return Z.sync()?Z.H:dh.get.call(this)}})}}catch(e){}
 try{const st=document.createElement("style");st.textContent="html.yzoom{background:#000!important;overflow:hidden!important}html.yhold body{opacity:0!important}html.yzoom body{position:fixed!important;left:0!important;top:0!important;right:auto!important;bottom:auto!important;width:var(--yzw)!important;height:var(--yzh)!important;min-height:0!important;max-width:none!important;margin:0!important;overflow:hidden!important;transform-origin:0 0!important;transform:var(--yzt)!important}";(document.head||de).appendChild(st)}catch(e){}
 addEventListener("resize",apply);addEventListener("orientationchange",()=>{ins=null;setTimeout(apply,50);setTimeout(apply,400)});addEventListener("DOMContentLoaded",()=>{if(!ins||!ins.t)ins=null;apply();settle()});addEventListener("load",()=>{if(Z.on)fixAll()});addEventListener("pageshow",()=>{apply();settle()});apply();if(Z.on){de.classList.add("yhold");settle();setTimeout(()=>de.classList.remove("yhold"),1500)}
 return Z})();
function zoomFit(){try{YGZ.sync()}catch(e){}}
(function(){try{const st=document.createElement("style");st.id="fitModal";st.textContent=".modal,#shopIn,#tut,#morning,#svBox,#a2g,#acm,#mdm,#psm,#unlm,#resP,#ask,#endb,#ov{overflow-y:hidden!important;overflow-x:hidden!important;overscroll-behavior:none;touch-action:none}.modal>.box{box-sizing:border-box;max-width:100%}\n.fitS{overflow-y:auto!important;-webkit-overflow-scrolling:touch;touch-action:pan-y!important}\n.modal.on,#shopIn,#a2g,#mdm,#psm,#unlm,#ask,#endb{align-items:safe center!important;justify-content:safe center!important}\n.modal>.box,.modal>.bk,#shopIn>.bx,#tut>.bx,#mdm>.bx,#psm>.bx,#unlm>.bx,#ask>.bx,#endb>.bx,#a2g>.card{flex-shrink:0;margin-block:auto}\n@media (max-height:720px){.modal>.box,.modal>.bk,#shopIn>.bx,#tut>.bx,#mdm>.bx,#psm>.bx,#unlm>.bx,#ask>.bx,#endb>.bx,#a2g>.card,#resP>*,#acm>*{zoom:.9}}\n@media (max-height:610px){.modal>.box,.modal>.bk,#shopIn>.bx,#tut>.bx,#mdm>.bx,#psm>.bx,#unlm>.bx,#ask>.bx,#endb>.bx,#a2g>.card,#resP>*,#acm>*{zoom:.8}}";(document.head||document.documentElement).appendChild(st);const SEL=".modal,#shopIn,#tut,#morning,#svBox,#a2g,#acm,#mdm,#psm,#unlm,#resP,#ask,#endb,#ov";setInterval(()=>{try{document.querySelectorAll(SEL).forEach(e=>{const cs=getComputedStyle(e),vis=cs.display!=="none"&&cs.visibility!=="hidden"&&e.clientHeight>0;let bx=null,mh=0;for(const c of e.children){if(c.offsetHeight>mh){mh=c.offsetHeight;bx=c}}if(!vis){if(e._fz&&bx)bx.style.zoom="";e._fz=0;e.classList.remove("fitS");return}/* 실제 그려진 카드 높이로 판단(scrollHeight는 zoom 때문에 부풀려져 멀쩡한 카드도 스크롤되던 문제) */const mr=e.getBoundingClientRect(),k=e.clientHeight?mr.height/e.clientHeight:1,pd=(parseFloat(cs.paddingTop)||0)+(parseFloat(cs.paddingBottom)||0);let need=0;for(const ch of e.children){const r=ch.getBoundingClientRect();if(r.height>need)need=r.height}need+=pd*k;const over=need-mr.height;if(over>2&&bx){const cur=parseFloat(getComputedStyle(bx).zoom)||1;if(cur>.7){const nz=Math.max(.7,cur*(mr.height-pd*k-12*k)/(need-pd*k));bx.style.zoom=nz.toFixed(3);e._fz=1;return}}const fs=over>2;if(!fs&&e.scrollTop)e.scrollTop=0;e.classList.toggle("fitS",fs)})}catch(_){}},250);document.addEventListener("touchmove",ev=>{try{const t=ev.target;if(!t||!t.closest)return;const box=t.closest(SEL+",.bx");if(!box||t.closest("input,textarea,select"))return;let n=t;while(n){const cs=getComputedStyle(n);if((/(auto|scroll)/.test(cs.overflowY)&&n.scrollHeight>n.clientHeight+2)||(/(auto|scroll)/.test(cs.overflowX)&&n.scrollWidth>n.clientWidth+2))return;if(n===box)break;n=n.parentElement}if(ev.cancelable)ev.preventDefault()}catch(_){}},{passive:false})}catch(e){}})();
// 연근이 키우기 공통: 저장, 성장·해금 규칙, 캐릭터 레이어, 효과음
(function(){

(function(){try{const st=document.createElement("style");st.textContent="html:not(.duo) #top{right:14px!important}html:not(.duo) #grow{right:14px!important}html:not(.duo) #quit{margin-right:0!important}html.duo #quit{margin-right:56px!important}html.duo #top{right:72px!important;gap:3px!important}html.duo #top .chip{padding-left:6px!important;padding-right:6px!important}html.duo #top h1 #topLogo{height:26px!important}html.duo #grow{right:72px!important}html.duo #coachSk,html.duo #skip,html.duo #combo,html.duo #q{right:72px!important}html.duo #cond{right:80px!important}"+(/\/lp(\.html)?$/.test(location.pathname)?"html.duo #cnt{right:72px!important}":"");(document.head||document.documentElement).appendChild(st);const fx=()=>{try{const w=innerWidth,h=innerHeight;let sw=0;try{sw=Math.min(screen.width,screen.height)}catch(e){}let sh=0;try{sh=Math.max(screen.width,screen.height)}catch(e){}document.documentElement.classList.toggle("duo",(w>=376&&w<=380)||(sw>=376&&sw<=380&&w<560)||(sw>=455&&sw<=468&&sh>=660&&sh<=700&&w<h))/* 듀오 바깥 화면: 사파리 378, 홈 앱 461(화면 꽉 채우고 버튼만 왼쪽) */}catch(e){}};fx();addEventListener("resize",fx);addEventListener("orientationchange",()=>setTimeout(fx,350))}catch(e){}})();
(function(){try{document.addEventListener("scroll",e=>{const t=e.target;if(t&&t.nodeType===1&&t.scrollLeft&&t.matches&&t.matches(".modal,#shopIn,#tut,#morning,#svBox,#a2g,#acm,#mdm,#psm,#unlm,#resP,#ask,#endb,#ov,#wake"))t.scrollLeft=0},true)}catch(e){}})();
const VER="v1.0.2";
const SLOTS=[["head","머리"],["face","얼굴"],["neck","목장식"],["clothes","상의"],["legs","하의"],["hand","손"]];
const NAMES={dexcap:"도감 박사 학사모",silkhat:"금빛 리본 실크햇",gpants:"금줄 무대 바지",starband:"별 머리띠",goldtie:"금빛 넥타이",navyjacket:"밤하늘 재킷",navypants:"밤하늘 바지",starwand:"별 요술봉",flowercrown:"벚꽃 화관",pinkvest:"벚꽃 니트 조끼",creamshorts:"크림 반바지",lightstick:"분홍 응원봉",wguitar:"화이트 골드 기타",laptop:"연잎 노트북",bucket:"벙거지 모자",catphone:"고양이 헤드폰",cap:"분홍 야구모자",blacksg:"까만 선글라스",heartsg:"하트 선글라스",raincoat:"노란 우비",goldjacket:"반짝 금빛 재킷",micstand:"스탠드 마이크",keytar:"키타",straw:"밀짚모자",pick:"피크 목걸이",overall:"멜빵바지",chojang:"초장이",beanie:"털모자",glasses:"동그란 안경",pianoscarf:"건반 목도리",knitvest:"니트 조끼",chunjang:"춘장이",noteclip:"음표 핀",headset:"헤드셋 마이크",medal:"음표 목걸이",cape:"망토",crown:"왕관",sunglasses:"선글라스",bowtie:"나비넥타이",sequin:"스팽글 조끼",mic:"마이크",
 acoustic:"지민이",headphone:"헤드폰",beret:"베레모",scarf:"목도리",ukulele:"우쿨렐레",jazzmaster:"재즈마스터",notebook:"작곡 노트",lp:"LP판",apron:"앞치마",hoodie:"후드티",bouquet:"꽃다발",suit:"정장 재킷",tie:"넥타이",leather:"가죽 재킷",starglasses:"별 선글라스",
 pcord:"코듀로이 바지",pjeans:"찢어진 청바지",psuit:"정장 바지",psequin:"스팽글 바지"};
const SLOT={dexcap:"head",silkhat:"head",gpants:"legs",starband:"head",goldtie:"neck",navyjacket:"clothes",navypants:"legs",starwand:"hand",flowercrown:"head",pinkvest:"clothes",creamshorts:"legs",lightstick:"hand",wguitar:"hand",laptop:"hand",bucket:"head",catphone:"head",cap:"head",blacksg:"face",heartsg:"face",raincoat:"clothes",goldjacket:"clothes",micstand:"hand",keytar:"hand",straw:"head",beanie:"head",noteclip:"head",crown:"head",headphone:"head",beret:"head",
 glasses:"face",headset:"face",sunglasses:"face",starglasses:"face",
 pick:"neck",pianoscarf:"neck",medal:"neck",bowtie:"neck",scarf:"neck",tie:"neck",
 chojang:"hand",chunjang:"hand",mic:"hand",acoustic:"hand",ukulele:"hand",jazzmaster:"hand",notebook:"hand",lp:"hand",bouquet:"hand",
 overall:"legs",knitvest:"clothes",cape:"clothes",sequin:"clothes",apron:"clothes",hoodie:"clothes",suit:"clothes",leather:"clothes",
 pcord:"legs",pjeans:"legs",psuit:"legs",psequin:"legs"};
// 공연장 순서와 기타: 버스킹(지민이) → 소규모(초장이) → 락페(춘장이) → 콘서트홀(춘장이) → 돔
const VSET={busk:["straw","pick","overall","acoustic"],
 small:["beanie","glasses","pianoscarf","knitvest","pcord","chojang"],
 fest:["headphone","starglasses","scarf","leather","pjeans","chunjang"],
 hall:["noteclip","tie","suit","psuit","chunjang"],
 dome:["crown","sunglasses","bowtie","sequin","psequin","mic"]};
const VG={busk:"acoustic",small:"chojang",fest:"chunjang",hall:"chunjang",dome:"mic"};
// 처음 두 단계는 한두 판이면 자라서 금방 첫 공연(튜토리얼). 성장: 모은 물방울(누적)이 at 에 닿으면 한 단계 자람 → 그 단계의 공연장 + 소품 세트가 함께 열림
// st: 보이는 모습 — 3단계만 씀: 0 씨앗 → 2 아기연근 → 3 연근이
const LEVELS=[
 {n:"씨앗",st:0,at:0,icon:"🌰"},
 {n:"아기연근이",st:2,at:180,icon:"👶",gift:["hoodie"]},
 {n:"버스킹",st:3,at:520,icon:"🎸",venue:"busk",gift:["notebook","beret"]},
 {n:"소규모 공연장",st:3,at:1250,icon:"🏠",venue:"small"},
 {n:"락 페스티벌",st:3,at:2300,icon:"⚡",venue:"fest",gift:["cape"]},
 {n:"콘서트홀",st:3,at:3800,icon:"🎻",venue:"hall",gift:["medal"]},
 {n:"돔 공연장",st:3,at:5800,icon:"👑",venue:"dome",gift:["bouquet"]}];
const LAST=LEVELS.length-1;
const VENUES=LEVELS.map((L,i)=>L.venue?{id:L.venue,name:L.n==="버스킹"?"버스킹":L.n,lv:i,items:VSET[L.venue],guitar:VG[L.venue]}:null).filter(Boolean);
const ITEMS=[];LEVELS.forEach((L,i)=>{(L.venue?VSET[L.venue]:[]).concat(L.gift||[]).forEach(id=>{if(!ITEMS.some(x=>x.id===id))ITEMS.push({id,lv:i,venue:L.venue&&VSET[L.venue].includes(id)?L.venue:null,name:NAMES[id],slot:SLOT[id]})})});
// 연근이 일기장: a = 처음 일기(연근이가 공연한 것처럼), b = 돔 이후 다시 펼치면 글씨가 바뀐 일기(사실은 관객이었던 연근이, 대놓고 말하지 않음)
// 엔딩 뒤 앙코르 투어: 하루에 한 곳씩 열리고, 물방울을 모아 공연하면 투어 일기가 써짐
const TOUR=[
 {c:"바닷가 마을",b:"tb_0",r:{t:"바닷가 마을 가는 길",l:["창밖으로 바다가 보이기 시작하자 창문을 열었다.","짠 바람이 머리카락을 자꾸 헝클어뜨렸다.","오늘은 파도 소리랑 같이 하는 무대다."]},v:"busk",t:"해 질 녘, 파도 소리 위로 첫 곡이 시작됐다.\n모래 위에 앉은 사람들이 조용히 따라 흥얼거렸다.\n나도 그 틈에 앉아 바람처럼 박수를 보냈다.",x:{both:"오늘은 나도 YJ 옆에서 바람에 목소리를 실었다.",yg:"오늘은 YJ가 모래 위에 앉아 내 노래를 들어 주었다."}},
 {c:"동네 도서관",b:"tb_9",r:{t:"동네 도서관 가는 길",l:["도서관 앞 계단에 낙엽이 소복이 쌓여 있었다.","조용히 해야 하는 곳에서 소리를 내는 날이라니.","오늘만큼은 속삭이듯이, 그래도 또렷하게."]},v:"small",t:"열람실 한쪽에 작은 무대가 마련돼 있었다.\n책장 넘기는 소리가 박자처럼 들렸다.\n맨 뒷자리에서 숨죽여 듣다가 책갈피를 하나 꽂았다.",x:{both:"속삭이듯 화음을 넣자 YJ가 눈을 찡긋했다.",yg:"떨려서 작게 불렀는데, 맨 앞줄의 YJ가 고개를 끄덕여 줬다."}},
 {c:"골목 책방",b:"tb_1",r:{t:"골목 책방 가는 길",l:["좁은 골목을 몇 번이나 돌고 나서야 간판이 보였다.","유리문 너머로 의자 몇 개가 가지런히 놓여 있었다.","조용한 곳이니까 오늘은 목소리도 살살."]},v:"small",t:"책장 사이에 의자 몇 개가 놓여 있었다.\n책 냄새 사이로 기타 소리가 천천히 번졌다.\n작은 공간이라 YJ의 숨소리까지 노래 같았다.",x:{both:"의자 하나를 사이에 두고 YJ와 나란히 노래했다.",yg:"책장에 기대 선 YJ가 끝까지 내 노래를 들어 줬다."}},
 {c:"여름 캠핑장",b:"tb_2",r:{t:"여름 캠핑장 가는 길",l:["트렁크에 짐을 가득 싣고 산길을 올랐다.","해가 지면 모닥불부터 피워야지.","풀벌레 소리가 벌써 리허설을 하는 것 같았다."]},v:"fest",t:"모닥불 옆에서 다 같이 후렴을 따라 불렀다.\n불꽃이 튈 때마다 웃음소리도 같이 튀었다.\n별이 늘어날 때마다 나도 목청껏 따라 불렀다.",x:{both:"모닥불 건너편이 아니라 YJ 바로 옆에서 노래했다.",yg:"모닥불 너머에서 YJ가 내 노래에 박수를 쳐 줬다."}},
 {c:"비 오는 오후",b:"tb_3",r:{t:"비 오는 오후",l:["아침부터 창문에 빗방울이 맺혔다.","우산을 쓰고 걸으니 발걸음이 저절로 느려졌다.","이런 날엔 조용한 노래가 더 잘 들린다."]},v:"small",t:"창밖에 비가 와서 조용한 노래들이 이어졌다.\n우산을 접고 들어온 사람들이 하나둘 자리를 채웠다.\n창가 자리에서 빗소리랑 YJ 목소리를 같이 들었다.",x:{both:"빗소리에 맞춰 YJ와 둘이서 천천히 노래했다.",yg:"창가에 앉은 YJ가 빗소리처럼 조용히 박자를 맞춰 줬다."}},
 {c:"별빛 언덕",b:"tb_4",r:{t:"별빛 언덕 가는 길",l:["해 질 녘에 언덕길을 천천히 올랐다.","정상에 닿자 하늘이 통째로 무대 같았다.","별이 다 뜨기 전에 준비를 마쳐야지."]},v:"busk",t:"언덕 위에선 하늘이 무대 조명 같았다.\n바람이 멈춘 순간, 노래만 또렷하게 남았다.\n노래가 끝나고도 한참 별과 YJ를 번갈아 올려다봤다.",x:{both:"별 아래에서 YJ와 같은 노래를 불렀다. 꿈인 줄 알았다.",yg:"별빛 아래 앉은 YJ가 내 노래를 들으며 웃었다."}},
 {c:"대학 축제",b:"tb_5",r:{t:"대학 축제 가는 길",l:["정문부터 노점 냄새와 음악 소리가 가득했다.","운동장 쪽에서 리허설 소리가 쿵쿵 울렸다.","처음 보는 얼굴들 앞이라 손끝이 간질거렸다."]},v:"fest",t:"처음 보는 사람들이 무대를 향해 손을 흔들었다.\n앙코르 소리가 운동장 끝까지 울렸다.\n나도 목이 쉬도록 앙코르를 외쳤다.",x:{both:"앙코르는 YJ와 내가 같이 불렀다.",yg:"앙코르를 외치는 사람들 사이에 YJ도 있었다."}},
 {c:"오래된 극장",b:"tb_6",r:{t:"오래된 극장 가는 길",l:["시내 한복판에 낡은 간판이 반짝였다.","삐걱이는 문을 밀자 오래된 나무 냄새가 났다.","이 무대에 섰던 사람들을 잠깐 떠올렸다."]},v:"hall",t:"붉은 의자가 가득한 낡은 극장이었다.\n삐걱이는 무대 바닥마저 박자를 맞추는 것 같았다.\n붉은 의자에 파묻혀, 오래된 무대가 품어 주는 노래를 들었다.",x:{both:"낡은 무대 위에 YJ와 나란히 서서 인사했다.",yg:"맨 앞줄의 YJ가 일어나서 박수를 쳐 줬다."}},
 {c:"섬마을 선착장",b:"tb_7",r:{t:"섬마을 가는 길",l:["배를 타고 한참을 흔들리며 건넜다.","선착장에 내리자 갈매기가 먼저 반겨 줬다.","배 시간 전까지, 짧지만 꽉 찬 무대가 될 거다."]},v:"busk",t:"배를 기다리던 사람들이 하나둘 모였다.\n뱃고동 소리가 마지막 후렴을 대신 불러 줬다.\n떠나는 배 위에서도 나는 손을 흔들었다.",x:{both:"떠나는 배를 향해 YJ와 같이 손을 흔들었다.",yg:"배에 오른 YJ가 멀어질 때까지 손을 흔들어 줬다."}},
 {c:"처음 그 거리",b:"tb_8",r:{t:"처음 그 거리로",l:["익숙한 정류장에서 내리자 마음이 이상하게 떨렸다.","처음 그날 서 있던 자리가 그대로였다.","그때보다 조금은 단단해졌을까."]},v:"busk",t:"모든 게 시작된 그 거리로 다시 돌아왔다.\n그날처럼 사람들이 하나둘 걸음을 멈췄다.\n그날 멈춰 섰던 나는, 오늘도 같은 자리에 서 있었다.",x:{both:"그날은 관객이었던 내가, 오늘은 YJ 옆에 서 있었다.",yg:"그날 YJ가 노래하던 자리에 오늘은 내가 서고, YJ가 멈춰 섰다."}},
 {c:"다시, 돔",b:"tb_10",r:{t:"다시, 돔으로",l:["투어 동안 걸어온 길이 하나씩 떠올랐다.","저 멀리 둥근 지붕 위로 불빛이 다시 피어올랐다.","마지막 밤이니까, 아끼지 말고 다 쏟아내자."]},v:"dome",t:"투어의 마지막 밤, 다시 돔에 불이 켜졌다.\n투어 내내 모은 불빛이 객석을 가득 채웠다.\n오늘만큼은 마지막 곡이 오지 않기를 바랐다.",x:{both:"이번엔 무대 위에서, YJ와 같이 그 불빛을 바라봤다.",yg:"객석 한가운데서 YJ가 불빛 하나를 흔들어 줬다."}}];
function tourText(T,c){const L=T.t.split("\n");if(c&&c!=="yj"&&T.x&&T.x[c])L[L.length-1]=T.x[c];return L.join("\n")}
function tourFee(i){return 150+i*25}
function tourOpen(s){if(s.dev||s.tourAll)return TOUR.length;if(!s.ending)return 0;const t=s.tour||{};if(!t.s)return 1;const d0=new Date(t.s+"T00:00:00"),d1=new Date(today2()+"T00:00:00");return Math.min(TOUR.length,Math.max(1,Math.round((d1-d0)/864e5)+1))}
const DIARY={
 busk:{t:"버스킹",a:"노래가 퍼지자 사람들이 하나둘 멈춰 섰다.\n기타 케이스 위로 작은 박수가 쌓여 갔다.\n다음에도 이 거리에서 또 만날 수 있을까.",
  b:"노래가 퍼지자 사람들이 하나둘 멈춰 섰다.\n기타 케이스 위로 작은 박수가 쌓여 갔다.\n나는 그 박수 소리가 좋아서 한참을 서 있었다."},
 small:{t:"소규모 공연장",a:"무대와 맨 앞줄이 이렇게 가까운 줄 몰랐다.\n작은 방이 노래 하나로 꽉 찼다.\n노래하다 눈이 마주친 것 같았다.",
  b:"무대와 맨 앞줄이 이렇게 가까운 줄 몰랐다.\n작은 방이 노래 하나로 꽉 찼다.\n맨 앞줄에서 올려다본 얼굴이 아직도 생생하다."},
 fest:{t:"락 페스티벌",a:"음악이 터지자 땅이 흔들렸다!\n후렴이 오자 모두가 한목소리가 됐다.\n목이 다 쉬었는데 하나도 안 아깝다.",
  b:"음악이 터지자 땅이 흔들렸다!\n후렴이 오자 모두가 한목소리가 됐다.\n떼창 속에서 나도 목이 터져라 따라 불렀다."},
 hall:{t:"콘서트홀",a:"객석 불이 꺼지자 무대만 환하게 빛났다.\n첫 음이 울리자 홀 전체가 숨을 죽였다.\n여기까지 오다니, 가슴이 벅찼다.",
  b:"객석 불이 꺼지자 무대만 환하게 빛났다.\n첫 음이 울리자 홀 전체가 숨을 죽였다.\n버스킹 때부터 지켜본 무대라 내 일처럼 벅찼다."},
 dome:{t:"돔 공연장",a:"불빛이 바다처럼 반짝였다.\n마지막 곡이 끝나도 그 빛은 오래 꺼지지 않았다.\n작은 거리에서 여기까지, 꼭 하루 같았다.\n오늘을 평생 기억할 거야.",
  b:"불빛이 바다처럼 반짝였다.\n마지막 곡이 끝나도 그 빛은 오래 꺼지지 않았다.\n작은 거리에서 여기까지, 꼭 하루 같았다.\n나 또한 그 길 위에서\n같이 공연하는 마음으로 응원했었다."}};
function dset(el,s,k,noHl){if(k==null)k=s.length;const E=x=>x.replace(/&/g,"&amp;").replace(/</g,"&lt;"),i=s.lastIndexOf("\n"),F=s.split("\n");let pos=0;el.innerHTML=F.map((t,j)=>{const st=pos;pos+=t.length+1;const n=Math.max(0,Math.min(t.length,k-st)),a=E(t.slice(0,n)),rest=t.slice(n),hl=!noHl&&i>=0&&k>i&&j===F.length-1;return '<span class="ln">'+(hl?'<span class="hl">'+a+"</span>":a)+(rest?'<span style="visibility:hidden">'+E(rest)+"</span>":"")+"</span>"}).join("")}
function dday(s,k){const v=(s.sd||{})[k];const d=v?new Date(v+"T12:00:00"):new Date();return d.getFullYear()+"년 "+(d.getMonth()+1)+"월 "+d.getDate()+"일 "+"일월화수목금토"[d.getDay()]+"요일"}
function today2(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
const BGS=[
 {id:"pond",name:"연못 무대",req:null},
 {id:"busk",name:"버스킹",venue:"busk"},{id:"small",name:"소규모 공연장",venue:"small"},{id:"fest",name:"락 페스티벌",venue:"fest"},
 {id:"hall",name:"콘서트홀",venue:"hall"},{id:"dome",name:"돔 공연장",venue:"dome"},
 {id:"studio",name:"작업실",req:{lv:1}},{id:"dexroom",name:"도감의 방",req:{dex:1}}];TOUR.forEach((T,i)=>BGS.push({id:T.b,name:T.c,tour:i}));
const BDAY=null; // YJ 생일 "MM-DD" 로 넣으면 그날 열림 (확인된 날짜만)
const STAGES=[{n:"씨앗"},{n:"싹틈"},{n:"아기연근이"},{n:"연근이"},{n:"연잎 난 연근"},{n:"연꽃 핀 연근"}];
const KEY="ygState";
const EMPTY={head:"",face:"",neck:"",hand:"",clothes:"",legs:""};
const DEF={eco:1,lv:0,st:{},total:0,best:0,plays:0,pets:0,got:[],wear:EMPTY,bg:"pond",dev:false,shown:[],mute:false,sfx:true,view:null,lastNew:[],gain:0,album:[],hint:"",twist:0,dnew:0};
try{if(!/show\.html/.test(location.pathname)){const ev=sessionStorage.getItem("ygEV");if(ev!=null){localStorage.setItem("ygState",ev);sessionStorage.removeItem("ygEV")}}}catch(_){}function load(){let s={},raw=null;try{raw=localStorage.getItem(KEY);s=JSON.parse(raw||"{}")}catch(e){}try{if(s.tour&&!s.tour.v2){const sh=i=>i>=1?i+1:i;s.tour.done=(s.tour.done||[]).map(sh);["w","dt"].forEach(k=>{if(s.tour[k]){const o={};Object.keys(s.tour[k]).forEach(i=>o[sh(+i)]=s.tour[k][i]);s.tour[k]=o}});if(s.tourGo!=null)s.tourGo=sh(s.tourGo);s.tour.v2=1}}catch(e){}
 try{if(raw==null&&window.__cloud){const c=JSON.parse(window.__cloud);if(c&&(c.total||c.lv)){s=c;localStorage.setItem(KEY,JSON.stringify(c))}}}catch(e){}const o=Object.assign({},DEF,s);o.wear=Object.assign({},EMPTY,s.wear||{});o.album=s.album||[];
 o.st=Object.assign({ph:-1,gold:0,pour:0,rain:0,block:0,abd:0,mag:0,heal:0,days:[],f:{}},s.st||{});
 if(o.lv>LEVELS.length-1)o.lv=LEVELS.length-1;if(o.total<LEVELS[o.lv].at)o.total=LEVELS[o.lv].at; // 예전 저장 이어받기
 if(!s.eco){o.total=LEVELS[o.lv].at;o.spent=0;delete o.endBase;o.eco=1}
 if(o.wear.clothes==="apron")o.wear.clothes="";
 if(o.wear.clothes==="overall"){o.wear.clothes="";o.wear.legs="overall"}
 if(o.wear.hand==="lp")o.wear.hand="";
 return o}
let _cT=0;function save(s){try{if(s&&s.inf&&LEVELS[s.lv]&&(s.total||0)<LEVELS[s.lv].at)s.total=LEVELS[s.lv].at}catch(e){}try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}
 try{if(window.webkit&&webkit.messageHandlers&&webkit.messageHandlers.cloudSave){clearTimeout(_cT);_cT=setTimeout(()=>{const c=Object.assign({},s);delete c.album;c._t=Date.now();webkit.messageHandlers.cloudSave.postMessage(JSON.stringify(c))},1500)}}catch(e){}}
function reqOk(r,s){if(!r)return true;if(r.dex)return !!s.dexDone;if(r.lv!=null)return s.lv>=r.lv;if(r.months)return r.months.includes(new Date().getMonth()+1);
 if(r.bday){if(!BDAY)return false;const d=new Date(),m=String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");return m===BDAY}return false}
function reqText(r){if(!r)return "처음부터";if(r.lv!=null)return LEVELS[r.lv].n+" 때 열려요";if(r.months)return "겨울(12~2월)에 열려요";if(r.bday)return "생일에 열려요";return ""}
function today(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function next(s){return LEVELS[s.lv+1]||null}
// 공연장은 하나씩: 지금 열린 공연장의 첫 공연을 봐야 다음 공연장이 열림
function waitShow(s){if(s.dev)return null;const c=LEVELS[s.lv],n=next(s);return n&&n.venue&&c&&c.venue&&!(s.shown||[]).includes(c.venue)?c:null}
function canGrow(s){const n=next(s);return !!n&&s.total>=n.at&&!waitShow(s)}
function nxLb(s){const n=next(s);if(!n)return "";return n.st>stageIdx(s)?"🌱 "+((STAGES[n.st]||{}).n||n.n):n.icon+" "+n.n}
function toNext(s){const n=next(s);return n?Math.max(0,n.at-s.total):0}
function prog(s){const n=next(s);if(!n)return 1;const a=LEVELS[s.lv].at;return Math.max(0,Math.min(1,(s.total-a)/(n.at-a)))}
// 물 주기 결과 반영
function addWater(s,n){s.total+=n;s.gain=(s.gain||0)+n;const d=today();if(!s.st.days.includes(d))s.st.days.push(d);return canGrow(s)}
// 한 단계 자람 → 받은 것 반환
function grow(s){if(!canGrow(s))return null;s.lv++;const L=LEVELS[s.lv];
 const got=(L.venue?VSET[L.venue]:[]).concat(L.gift||[]).filter(id=>!s.got.includes(id));got.forEach(id=>s.got.push(id));s.lastNew=(s.lastNew||[]).concat(got);return {lv:s.lv,got,venue:L.venue}}
function sync(s){const add=[];ITEMS.forEach(it=>{if(it.lv<=s.lv&&!s.got.includes(it.id)){s.got.push(it.id);add.push(it.id)}});return add}
function venueOpen(v,s){return (s.dev&&s.dvVenue!==false)||LEVELS.findIndex(L=>L.venue===v)<=s.lv}
const SHOP=[["cap",300],["blacksg",300],["bucket",400],["heartsg",500],["raincoat",600],["catphone",800],["laptop",700],["micstand",900],["goldjacket",1200],["silkhat",1000],["gpants",800],["starband",900],["goldtie",600],["navyjacket",1200],["navypants",800],["starwand",1000],["flowercrown",900],["pinkvest",1000],["creamshorts",700],["lightstick",900],["keytar",1500],["wguitar",2000]].map(([id,p])=>({id,price:p,slot:SLOT[id],name:NAMES[id]}));
function water(s){if(s.inf)return 99999;return Math.max(0,(s.total||0)-LEVELS[s.lv].at)}
function wallet(s){return water(s)}
// 첫 공연 입장료(처음 한 번만): 물방울은 쓰면 사라져요
const VFEE={busk:0,small:0,fest:0,hall:0,dome:0}; // 공연은 언제나 무료
function payShow(s,v){if(s.dev||(s.shown||[]).includes(v)||(s.paid||[]).includes(v))return true;const f=VFEE[v]||0;if(water(s)<f)return false;s.total-=f;s.paid=(s.paid||[]).concat(v);return true}
const CSETS=[{id:"curtain",name:"금빛 커튼콜 세트",d:"엔딩 무대의 마지막 인사를 위한 옷",items:["silkhat","heartsg","goldjacket","gpants","micstand"]},
 {id:"starry",name:"별빛 세트",d:"밤하늘 아래 앙코르 무대",items:["starband","goldtie","navyjacket","navypants","starwand"]},
 {id:"blossom",name:"벚꽃 세트",d:"봄바람 부는 날의 작은 공연",items:["flowercrown","pinkvest","creamshorts","lightstick"]}];

function ccSet(id){return CSETS.find(x=>x.id===id)||CSETS[0]}
function ccPrice(s,id){const C=ccSet(id),own=s?owned(s):[];const miss=C.items.filter(i=>!own.includes(i));const full=miss.reduce((a,i)=>a+SHOP.find(x=>x.id===i).price,0);return {miss,full,set:Math.round(full*.9/10)*10}}
function ccWear(id){const w=Object.assign({},EMPTY);ccSet(id).items.forEach(i=>w[SLOT[i]]=i);return w}
const REWARDS=["dexcap"];function owned(s){return s.dev?ITEMS.map(i=>i.id).concat(SHOP.map(i=>i.id),REWARDS):s.got}
function bgOpen(b,s){if(s.dev||s.allOpen)return true;if(b.tour!=null)return ((s.tour||{}).done||[]).includes(b.tour);if(b.venue)return LEVELS.findIndex(L=>L.venue===b.venue)<=s.lv&&((s.shown||[]).includes(b.venue)||s.bg===b.id);return reqOk(b.req,s)}
function VNm(n){return /공연장$/.test(n)?n:n+" 공연장"}
function ro(w){const c=w.charCodeAt(w.length-1)-44032;if(c<0||c>11171)return w+"(으)로";const j=c%28;return w+(j===0||j===8?"로":"으로")}
function stageIdx(s){return LEVELS[s.lv].st}
function setWear(v){const w=Object.assign({},EMPTY);VSET[v].forEach(id=>w[SLOT[id]]=id);return w}
// 캐릭터 레이어 (아래 → 위). 특수 표시: SF 잠든 얼굴, MOUTH 입, SQ 눈 감기

const LOOPS={bgm_title:[19.5,45.44],bgm_home:[12.636,68.442],bgm:[11.07,59.07],boss:[8.642,42.93]};
function seamless(ac,b,k){if(b._sl)return b._sl;const P=LOOPS[k],sr=b.sampleRate,F=Math.round(1.2*sr);let a=Math.round(P[0]*sr),e=Math.round(P[1]*sr);if(e>b.length||a<F){const LP=loopPts(b,k==="bgm"?120:k==="boss"?140:86);a=Math.max(F,Math.round(LP[0]*sr));e=Math.round(LP[1]*sr)}
 const o=ac.createBuffer(b.numberOfChannels,e,sr);for(let ch=0;ch<b.numberOfChannels;ch++){const d=b.getChannelData(ch),w=o.getChannelData(ch);w.set(d.subarray(0,e-F));for(let j=0;j<F;j++){const t=j/F;w[e-F+j]=d[e-F+j]*Math.cos(t*Math.PI/2)+d[a-F+j]*Math.sin(t*Math.PI/2)}}o._ls=a/sr;o._le=e/sr;b._sl=o;return o}
function loopSrc(ac,b,k){const s=ac.createBufferSource();s.buffer=seamless(ac,b,k);s.loop=true;s.loopStart=s.buffer._ls;s.loopEnd=s.buffer._le;return s}
function loopPts(b,bpm){const BAR=240/bpm,d=b.getChannelData(0),sr=b.sampleRate,lim=Math.min(d.length,sr*.3|0);let i=0;while(i<lim&&Math.abs(d[i])<2e-4)i++;const off=i<lim?i/sr:0,n=Math.floor((b.duration-off)/BAR+.02);return n>0?[off,Math.min(b.duration,off+n*BAR)]:[0,b.duration]}
const HOODIE_ADULT=true; // 연근이용 후드티 그림이 오면 true
const HSH=["acoustic","bouquet","chojang","chunjang","lp","mic","notebook"];
function layers(st,w){if(st<3)return [["stage_seed_open","stage_sprout_st","stage_baby_hoodie"][st]];
 if(w&&w.clothes==="hoodie"&&!HOODIE_ADULT)w=Object.assign({},w,{clothes:""});
 const HD=(!w.clothes&&w.legs!=="overall")||w.clothes==="hoodie";const L=[];const leaf=st===4&&!w.hand&&!HD,flower=st===5&&!w.head,sp=st===4?"sprout_leaf":"sprout";
 const CUT=!!w.legs;if(w.clothes==="cape")L.push("cape_b");L.push((HD?(CUT?"body_hoodie_cut":"body_hoodie"):leaf?"body_leaf":(CUT?"body_cut":"body"))+(w.head==="bucket"?"_bk":""));if(w.legs)L.push(w.legs+(w.clothes==="raincoat"?"_rc":HD?"_hd":""));if(HD&&w.legs&&w.legs!=="overall")L.push("hoodie_hem");if(w.clothes&&w.clothes!=="hoodie")L.push(w.clothes);if(w.neck)L.push(w.neck);const HT=["beret","straw","beanie","bucket","silkhat","starband","flowercrown","dexcap"].includes(w.head);L.push(w.head==="bucket"?"hood_bucket":HT?"hood_full":"hood");
if(!HT)L.push(sp);L.push("SF","MOUTH","SQ");if(w.face)L.push(w.face);if(w.head)L.push(w.head);if(w.head==="straw")L.push("sprout_straw");if(flower)L.push("flower");if(w.hand)L.push(HD&&HSH.includes(w.hand)?w.hand+"_h":w.hand);if(leaf)L.push("leafobj","fist");return L}
// 효과음
try{if(navigator.audioSession)navigator.audioSession.type="ambient"}catch(e){}
// 모든 오디오 컨텍스트에 마스터 볼륨을 붙여서, 멈춤·화면 이동 때 소리를 부드럽게 줄임 (뚝 끊기는 '틱' 소리 방지)
(function(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC||AC.__w)return;const W=function(o){const c=o?new AC(o):new AC();try{const m=c.createGain();m.connect(c.destination);Object.defineProperty(c,"destination",{value:m,configurable:true});c.__m=m;W.all.push(c)}catch(e){}return c};W.prototype=AC.prototype;W.all=[];W.__w=1;window.AudioContext=W;window.webkitAudioContext=W})();
function ramp(c,to,sec){const m=c&&c.__m;if(!m)return;try{const t=c.currentTime,g=m.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(to,t+sec)}catch(e){}}
function resumeSoft(c){if(!c)return;if(!c._sc){c._sc=1;try{c.addEventListener("statechange",()=>{if(c.state==="running"&&c.__want!==0&&c.__m&&c.__m.gain.value<.01){c._rs=0;rampIn(c)}})}catch(e){}}setTimeout(()=>{try{if(c.state==="running"&&c.__want!==0&&c.__m&&c.__m.gain.value<.01&&!document.hidden){c._rs=0;rampIn(c)}}catch(e){}},1200);const fresh=!c._rs||Date.now()-c._rs>1500;if(fresh){c._rs=Date.now();try{if(c.__m){c.__m.gain.cancelScheduledValues(c.currentTime);c.__m.gain.setValueAtTime(0,c.currentTime)}}catch(e){}}try{const p=c.resume();const done=()=>{if(c._rs){c._rs=0;rampIn(c)}else if(c.__m&&c.__m.gain.value<.01)rampIn(c)};if(p&&p.then)p.then(done,()=>{});else done()}catch(e){}}function rampIn(c){const m=c&&c.__m;if(!m)return;try{const t=c.currentTime,g=m.gain;g.cancelScheduledValues(t);g.setValueAtTime(0,t);g.setValueAtTime(0,t+.3);g.linearRampToValueAtTime(1,t+.7)}catch(e){}}
function softAll(on){const L=(window.AudioContext&&window.AudioContext.all)||[];L.forEach(c=>{if(on){const was=c.__want;c.__want=1;if(c.state==="running"&&was!==0){ramp(c,1,.3);return}resumeSoft(c)}else{if(c.__want===0)return;c.__want=0;ramp(c,0,.04);setTimeout(()=>{if(c.__want===0)try{c.suspend()}catch(e){}},90)}})}
function fadeAll(sec){((window.AudioContext&&window.AudioContext.all)||[]).forEach(c=>ramp(c,0,sec||.3))}
addEventListener("pageshow",e=>{if(e.persisted){window._leaving=0;document.querySelectorAll("[data-lv]").forEach(x=>x.remove())}});function backGuard(fn){try{let g=0;const arm=()=>{if(g)return;g=1;try{history.pushState({yg:1},"")}catch(e){}};["pointerdown","touchstart","keydown"].forEach(e=>addEventListener(e,arm,{capture:true,passive:true,once:true}));addEventListener("popstate",()=>{if(window._leaving)return;try{history.pushState({yg:1},"")}catch(e){}try{fn()}catch(e){}})}catch(e){}}/*YGLoad*//*YGLoad: 공용 로딩 바 (show(label,delayMs)/set(0~1)/hide())*/(function(){if(window.YGLoad)return;const css='#ygLd{position:fixed;left:50%;top:47%;transform:translateX(-50%);z-index:2147483647;width:min(62vw,240px);display:flex;flex-direction:column;align-items:center;gap:9px;color:rgba(255,255,255,.9);font:700 13px system-ui,sans-serif;letter-spacing:.5px;text-shadow:0 1px 4px rgba(0,0,0,.6);pointer-events:none;opacity:0;transition:opacity .25s}#ygLd.on{opacity:1}#ygLd.lt{color:#8A6A50;text-shadow:none}#ygLd.lt i{background:rgba(138,106,80,.15);box-shadow:none}#ygLd.lt b{background:linear-gradient(90deg,#F7B8CF,#E890B0)}#ygLd i{display:block;width:100%;height:4px;border-radius:4px;background:rgba(255,255,255,.2);overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.12)}#ygLd b{display:block;height:100%;background:linear-gradient(90deg,#FFD6E8,#FFB3D1);border-radius:4px;transform-origin:0 50%;transform:scaleX(.04);transition:transform .25s ease-out}';let el=null,tm=null,p0=0,sh=0;const mk=(l,th)=>{if(!el){const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);el=document.createElement('div');el.id='ygLd';el.innerHTML='<span></span><i><b></b></i>';}el.querySelector('span').textContent=l||'준비 중…';el.classList.toggle('lt',th==='lt');if(!el.isConnected)(document.body||document.documentElement).appendChild(el);sh=Date.now();requestAnimationFrame(()=>el&&el.classList.add('on'))};window.YGLoad={show(l,d,th){clearTimeout(tm);p0=0;tm=setTimeout(()=>{mk(l,th);this.set(p0)},d==null?0:d)},set(p){p0=Math.max(p0,Math.min(1,p||0));if(el)el.querySelector('b').style.transform='scaleX('+Math.max(.04,p0).toFixed(3)+')'},hide(){clearTimeout(tm);if(el&&el.isConnected){const e=el;e.querySelector('b').style.transform='scaleX(1)';const w=Math.max(0,300-(Date.now()-sh));setTimeout(()=>{e.classList.remove('on');setTimeout(()=>{if(!e.classList.contains('on'))e.remove()},260)},w)}}};addEventListener('pageshow',e=>{if(e.persisted&&el){clearTimeout(tm);el.remove()}})})();
// 화면 이동 안내 문구 (로딩 바)
function ldLabel(u){u=String(u||"");return /home\.html/.test(u)?"연근이네 가는 중…":/game\.html/.test(u)?"연못 준비 중…":/lp\.html/.test(u)?"LP 꺼내는 중…":/show\.html.*endview/.test(u)?"엔딩 준비 중…":/show\.html/.test(u)?"무대 준비 중…":"준비 중…"}
function ldCov(T,u,on){try{let o=document.querySelector("[data-lv]");if(!o){o=document.createElement("div");o.dataset.lv=1;o.style.cssText="position:fixed;inset:0;z-index:2147483646;opacity:0;transition:opacity .18s;pointer-events:all;background:#000";(document.body||document.documentElement).appendChild(o);if(on){o.style.transition="none";o.style.opacity="1"}else requestAnimationFrame(()=>requestAnimationFrame(()=>o.style.opacity="1"))}return o}catch(e){return null}}
function ldGo(u,th){try{if(!window.YGLoad)return;const T="",L=ldLabel(u);ldCov(T,u);YGLoad.show(L,0,T);let p=.04;const sv=()=>{try{sessionStorage.setItem("ygLdIn",JSON.stringify({l:L,t:T,u:u,p:p,at:Date.now()}))}catch(e){}};const iv=setInterval(()=>{p+=((p<.3?.45:.7)-p)*.12;YGLoad.set(p);sv()},60);sv();setTimeout(()=>clearInterval(iv),20000)}catch(e){}}
// 다음 화면: 실제 불러오는 정도(문서·그림)에 맞춰 막대를 이어서 채우고 사라짐
(function(){try{const r=JSON.parse(sessionStorage.getItem("ygLdIn")||"null");sessionStorage.removeItem("ygLdIn");if(!r||Date.now()-r.at>15000||!window.YGLoad)return;const p0=Math.max(.2,Math.min(.6,r.p||0));const cv=ldCov(r.t,r.u,1);YGLoad.show(r.l,0,r.t);YGLoad.set(p0);let q=p0,end=false,gone=false;
 const frac=()=>{const ims=[...document.images].filter(i=>i.src);const n=ims.length,d=ims.filter(i=>i.complete).length;return (document.readyState==="loading"?0:.3)+.7*(n?d/n:1)};
 const done=()=>{if(gone)return;gone=true;clearInterval(iv);YGLoad.set(1);YGLoad.hide();setTimeout(()=>{if(cv){cv.style.transition="opacity .25s";cv.style.opacity="0";setTimeout(()=>cv.remove(),280)}},320)};
 const iv=setInterval(()=>{const tg=end?1:p0+(.92-p0)*frac();q+=Math.max(0,tg-q)*.25+.002;if(q>tg&&!end)q=tg;YGLoad.set(q);if(end&&q>.985)done()},50);
 const fin=()=>setTimeout(()=>{end=true},60);if(document.readyState==="complete")fin();else addEventListener("load",fin,{once:true});setTimeout(()=>{end=true},5000);setTimeout(done,7000)}catch(e){}})();
function leave(u){if(window._leaving)return;window._leaving=1;ldGo(u);fadeAll(.1);try{const o=document.createElement("div");o.dataset.lv=1;o.style.cssText="position:fixed;inset:0;z-index:2147483646;background:#000;opacity:0;transition:opacity .1s;pointer-events:all";document.body.appendChild(o);requestAnimationFrame(()=>o.style.opacity=1)}catch(e){}setTimeout(()=>{((window.AudioContext&&window.AudioContext.all)||[]).forEach(c=>{c.__want=0;try{c.suspend()}catch(e){}});location.href=u},110)}
let ac=null;function useCtx(c){if(c&&c!==ac){ac=c}}function ctx(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state!=="running"&&ac.__want!==0){resumeSoft(ac)}return ac}
(function(){let y0=0;["touchstart","pointerdown"].forEach(e=>document.addEventListener(e,ev=>{const t=ev.touches?ev.touches[0]:ev;y0=t?t.clientY:0},{capture:true,passive:true}));const un=()=>{try{if(document.hidden||y0>innerHeight-28||y0<16)return;((window.AudioContext&&window.AudioContext.all)||[]).forEach(x=>{if(x.state!=="running"&&(x.__want!==0||!window._leaving)&&!window._bgPaused){x.__want=1;resumeSoft(x)}});try{document.querySelectorAll("audio").forEach(a=>{if(a._was&&a.paused&&!window._credOn){a._was=false;const p=a.play();if(p&&p.catch)p.catch(()=>{})}})}catch(_){}try{const c0=ac;if(c0&&!c0._t0)c0._t0=Date.now();if(c0&&c0.__want!==0&&!window._leaving&&!window._bgPaused&&c0.state!=="running"&&!c0._wd&&Date.now()-c0._t0>4000&&Date.now()-(window._wdLast||0)>15000){c0._wd=1;setTimeout(()=>{c0._wd=0;try{if(ac===c0&&c0.state!=="running"&&!document.hidden&&!window._leaving){window._wdLast=Date.now();resetCtx();dispatchEvent(new Event("ygctxreset"))}}catch(_){}},1500)}}catch(_){}if(!load().sfx)return;const c=ctx();if(!c)return;if(!c.__ul){const b=c.createBuffer(1,1,22050),n=c.createBufferSource();n.buffer=b;n.connect(c.destination);n.start(0);c.__ul=1}if(c.state!=="running"&&c.__want!==0)resumeSoft(c)}catch(e){}};["touchend","pointerup","click","keydown"].forEach(e=>document.addEventListener(e,un,{capture:true,passive:true}))})();
function MV(){const s=load();return s.bv==null?1:s.bv}function SV(){const s=load();return s.sv==null?1:s.sv}let _sv=1;
function SB(){if(ac._sb)return ac._sb;try{const i=ac.createGain(),lp=ac.createBiquadFilter(),cp=ac.createDynamicsCompressor(),cv=ac.createConvolver(),w=ac.createGain(),sr=ac.sampleRate,n=Math.floor(sr*.45),ir=ac.createBuffer(2,n,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let k=0;k<n;k++)d[k]=(Math.random()*2-1)*Math.pow(1-k/n,3)*(k<sr*.004?k/(sr*.004):1)}cv.buffer=ir;lp.type="lowpass";lp.frequency.value=8500;lp.Q.value=.5;w.gain.value=.16;cp.threshold.value=-14;cp.knee.value=10;cp.ratio.value=4;cp.attack.value=.002;cp.release.value=.15;i.connect(lp);lp.connect(cp);lp.connect(cv);cv.connect(w);w.connect(cp);cp.connect(ac.destination);ac._sb=i}catch(e){ac._sb=ac.destination}return ac._sb}
function tone(f,t,d,type,v){v*=_sv;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(SB());o.start(t);o.stop(t+d+.02);return o}
let _bz=0;function buzz(k){const s=load();if(s.vib===false)return;const n=performance.now();if(n-_bz<70)return;_bz=n;k=k||"light";
 try{if(window.webkit&&webkit.messageHandlers&&webkit.messageHandlers.haptic){webkit.messageHandlers.haptic.postMessage(k);return}}catch(e){}
 try{if(navigator.vibrate)navigator.vibrate({light:12,medium:25,heavy:45,success:[20,40,30],error:[40,30,40]}[k]||12)}catch(e){}}
const BZ={stamp:"heavy",coin:"light",fanfare:"success",pop:"light",gain:"light",grow:"medium",tap:"light",open:"light",close:"light",wear:"medium",lock:"error",drop:"light",shutter:"medium",poke:"light",unlock:"success",dig:"light",ppyong:"medium"};
let _lastS=0;function sfx(kind,auto){if(document.hidden||Date.now()-(window._hidT||0)<800)return;if(auto===true&&Date.now()-_lastS<120)return;_lastS=Date.now();buzz(BZ[kind]);const s=load();if(!s.sfx)return;_sv=s.sv==null?1:s.sv;if(!ctx())return;if(ac.state!=="running"){if(!auto||auto!==2){const t0=Date.now(),c0=ac;try{const p=c0.resume();if(p&&p.then)p.then(()=>{if(Date.now()-t0<350&&!document.hidden&&c0.state==="running")sfx(kind,2)}).catch(()=>{})}catch(e){}}return}const t=ac.currentTime;
 if(kind==="tap"){const o=tone(620,t,.09,"sine",.12);o.frequency.exponentialRampToValueAtTime(940,t+.06)}
 else if(kind==="open"){tone(523,t,.12,"triangle",.09);tone(784,t+.06,.16,"triangle",.08)}
 else if(kind==="close"){tone(660,t,.1,"triangle",.08);tone(440,t+.05,.14,"triangle",.07)}
 else if(kind==="wear"){noiseF(t,.18,"bandpass",1800,.05,.8,4200);tone(880,t+.04,.18,"sine",.09);tone(1320,t+.09,.22,"sine",.055)}
 else if(kind==="lock"){tone(233,t,.09,"triangle",.12);tone(185,t+.1,.16,"triangle",.11)}
 else if(kind==="drop"){const o=tone(700,t,.11,"sine",.11);o.frequency.exponentialRampToValueAtTime(1600,t+.07);const o2=tone(1300,t+.05,.08,"sine",.035);o2.frequency.exponentialRampToValueAtTime(2200,t+.1)}
 else if(kind==="shutter"){noiseF(t,.03,"bandpass",3400,.2,1.4);tone(1500,t,.02,"sine",.04);noiseF(t+.075,.05,"bandpass",2100,.18,1.1)}
 else if(kind==="poke"){const o=tone(520,t,.14,"sine",.14);o.frequency.exponentialRampToValueAtTime(1050,t+.09);tone(1560,t+.05,.08,"triangle",.04)}
 else if(kind==="gain"){[1047,1319,1568,2093].forEach((f,i)=>tone(f,t+i*.06,.25,"sine",.07))}
 else if(kind==="grow"){const o=tone(330,t,.55,"triangle",.09);o.frequency.exponentialRampToValueAtTime(990,t+.5);[1568,2093,2637].forEach((f,i)=>tone(f,t+.45+i*.07,.3,"sine",.05))}
 else if(kind==="unlock"){[659,784,988,1319].forEach((f,i)=>tone(f,t+i*.08,.35,"triangle",.09))}
 else if(kind==="dig"){const o=tone(170,t,.16,"sine",.22);o.frequency.exponentialRampToValueAtTime(70,t+.14);puffN(t,.10,900,.18)}
 else if(kind==="stamp"){const o=tone(150,t,.22,"sine",.32);o.frequency.exponentialRampToValueAtTime(48,t+.18);puffN(t,.12,700,.5);noiseF(t,.03,"highpass",2600,.14,1)}
 else if(kind==="page"){noiseF(t,.22,"bandpass",2600,.16,1.2)}
 else if(kind==="swish"){tone(587,t,.07,"triangle",.05);tone(784,t+.055,.09,"triangle",.045)}
 else if(kind==="type"){noiseF(t,.022,"bandpass",3600+Math.random()*900,.16,2)}  else if(kind==="type2"){tone(1700+Math.random()*500,t,.035,"triangle",.06);noiseF(t,.025,"bandpass",3800,.12,1.5)}
 else if(kind==="coin"){tone(1319,t,.07,"triangle",.1);tone(1976,t+.06,.34,"triangle",.09);tone(3951,t+.06,.18,"sine",.018)}
 else if(kind==="sparkle"){[1568,2093,2637,3136,2637].forEach((f,i)=>tone(f,t+i*.05,.22,"sine",.045))}
 else if(kind==="whoosh"){noiseF(t,.45,"bandpass",500,.2,.7,3200)}
 else if(kind==="pop"){const o=tone(380,t,.1,"sine",.16);o.frequency.exponentialRampToValueAtTime(900,t+.07)}
 else if(kind==="chime"){[1319,1760,2637].forEach((f,i)=>tone(f,t+i*.11,.9,"sine",.05))}
 else if(kind==="fanfare"){[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.12,.3,"triangle",.09));[1047,1319,1568].forEach(f=>tone(f,t+.5,.9,"triangle",.05))}
 else if(kind==="step"){const o=tone(240,t,.06,"sine",.09);o.frequency.exponentialRampToValueAtTime(120,t+.05)}
 else if(kind==="ppyong"){puffN(t,.22,1400,.35);const o=tone(260,t+.02,.26,"sine",.2);o.frequency.exponentialRampToValueAtTime(1500,t+.17);const o2=tone(520,t+.02,.2,"triangle",.06);o2.frequency.exponentialRampToValueAtTime(2600,t+.16);[1568,2093,2637].forEach((f,i)=>tone(f,t+.2+i*.06,.25,"sine",.05))}}
function noiseF(t,d,type,f0,v,q,f1){try{const n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type=type;f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+d);f.Q.value=q||1;g.gain.value=v*_sv;s.buffer=b;s.connect(f);f.connect(g);g.connect(SB());s.start(t)}catch(e){}}
function puffN(t,d,cut,v){try{const n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type="lowpass";f.frequency.value=cut;g.gain.value=v*_sv;s.buffer=b;s.connect(f);f.connect(g);g.connect(SB());s.start(t)}catch(e){}}
// 효과음 규칙: 열기(창·시트를 엶)=open / 닫기·돌아가기=close / 그 밖의 고르기·확인=tap
const CLOSE_T=/^(✕|×|x|닫기|나중에|취소|안 올릴래|있을게요|일기장 덮기|좋아!?|알겠어요|확인|괜찮아요|계속하기|계속|돌아가기)$/,CLOSE_ID=/^(shX|wkX|dX|rvX|rkX|askNo|askYes|eHome|qsH|home|mh|toIntro|unlLater|pX|phX|svX|cX|iEnd|psEnd|pclose)$|X$/,OPEN_ID=/^(iCred|unlGo|dvG|exit|shopInB|rkAll)$/;
function sfxKind(b){if(b.dataset.sfx)return b.dataset.sfx;const id=b.id||"",t=(b.textContent||"").replace(/\s+/g," ").trim();
 if(CLOSE_ID.test(id)||CLOSE_T.test(t)||/홈으로$/.test(t)||b.classList.contains("no")||b.classList.contains("close"))return "close";
 if(id==="grow"||id==="drops")return "tap";if(OPEN_ID.test(id)||b.closest("#nav,#top .chip,.rb,#side")||/보기$|열기$/.test(t))return "open";return "tap"}
function bindTap(root){let sx=0,sy=0,tg=null;const R=root||document;
 R.addEventListener("pointercancel",()=>{tg=null},true);R.addEventListener("pointerdown",e=>{sx=e.clientX;sy=e.clientY;if(sy>innerHeight-28||sy<16){tg=null;return}tg=e.target.closest("button,.o,.chip,.tab,.it,.bgc,.stc,.vc,.set,.setc,.mv,.pk button,[data-sfx]")},true);
 R.addEventListener("pointerup",e=>{const b=tg;tg=null;if(!b||b.dataset.nosfx)return;if(Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10)return;const k=sfxKind(b),t0=Date.now();setTimeout(()=>{if(_lastS>t0-5||document.hidden)return;sfx(k,true)},60)},true)}
// 팝업이 뜰 때 소리가 없으면 기본 "열림" 소리
(function(){const SEL=".modal,#buyQ,#unlm,#psm,#ask,#rkR,#rkP,#resP,#jb,#exitQ,#diary,#shopIn,#endb,#svBox,#updB,#a2hs,#qs";const fire=el=>{const t0=Date.now();setTimeout(()=>{if(_lastS>t0-250||document.hidden)return;try{sfx("open",true)}catch(e){}},90)};
 const go=()=>{try{new MutationObserver(ms=>{for(const m of ms){if(m.type==="attributes"){const el=m.target;if(el.classList&&el.classList.contains("on")&&!(m.oldValue||"").split(/\s+/).includes("on")&&el.matches&&el.matches(SEL))fire(el)}else for(const n of m.addedNodes){if(n.nodeType===1&&n.matches&&n.matches("#rkR,#rkP,#resP,#svBox,#updB,#a2hs,#qs,.modal.on"))fire(n)}}}).observe(document.body,{subtree:true,attributes:true,attributeFilter:["class"],attributeOldValue:true,childList:true})}catch(e){}};
 if(document.body)go();else addEventListener("DOMContentLoaded",go)})();
// 앱을 나가면 소리 멈추고, 돌아오면 이어서

// 화면 맨 아래(홈 막대)나 맨 위를 쓸기 시작하면 앱을 떠날 수 있으니 소리를 미리 줄여 둠 (아이폰이 나갈 때 남은 소리를 '띵' 하고 내는 것 방지)
(function(){let tm=0,on=0;const dn=()=>{((window.AudioContext&&window.AudioContext.all)||[]).forEach(c=>{if(c.__want!==0&&c.__m)try{const t=c.currentTime,g=c.__m.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+.03);c.__duck=1}catch(e){}})};
 let pend=0;const up=()=>{if(window._leaving)return;if(document.hidden){pend=1;return}pend=0;((window.AudioContext&&window.AudioContext.all)||[]).forEach(c=>{if(!c.__duck)return;c.__duck=0;if(c.__want===0||!c.__m)return;try{const t=c.currentTime,g=c.__m.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(1,t+.25)}catch(e){}})};
 document.addEventListener("visibilitychange",()=>{if(!document.hidden&&pend)setTimeout(up,350)});
 addEventListener("pointerup",()=>{if(!on&&((window.AudioContext&&window.AudioContext.all)||[]).some(c=>c.__duck))setTimeout(()=>{if(!on)up()},120)},{capture:true,passive:true});
 let sy=-1,sd=0;addEventListener("touchstart",e=>{const t=e.touches&&e.touches[0];sy=-1;if(!t||e.touches.length>1)return;const H=innerHeight;if(t.clientY>H-20){sy=t.clientY;sd=-1}else if(t.clientY<12){sy=t.clientY;sd=1}},{capture:true,passive:true});
 addEventListener("touchmove",e=>{if(sy<0||on)return;const t=e.touches&&e.touches[0];if(!t)return;if((t.clientY-sy)*sd>90){on=1;dn();clearTimeout(tm);tm=setTimeout(()=>{on=0;up()},900)}},{capture:true,passive:true});
 addEventListener("touchend",()=>{sy=-1;if(on){clearTimeout(tm);tm=setTimeout(()=>{on=0;up()},450)}},{capture:true,passive:true})})();
function resetCtx(){if(!ac)return;const old=ac;ac=null;try{const L=window.AudioContext.all;const i=L.indexOf(old);if(i>=0)L.splice(i,1)}catch(e){}try{if(old.__m)old.__m.disconnect()}catch(e){}try{old.close()}catch(e){}}
let _hidAt=0;
function __bgf(h){
 if(!h&&window._bgPaused){_hidAt=0;((window.AudioContext&&window.AudioContext.all)||[]).forEach(c=>{if(c===window.__holdAC)return;c.__want=1;if(c.state==="running")ramp(c,1,.3);else resumeSoft(c)});return}if(h){_hidAt=_hidAt||Date.now()}else{const away=_hidAt?Date.now()-_hidAt:0;_hidAt=0;if(window._ctxReset&&ac&&away>300&&!window._leaving){resetCtx();try{dispatchEvent(new Event("ygctxreset"))}catch(e){}}}
 document.querySelectorAll("audio").forEach(a=>{if(h){a._was=!a.paused;a.pause()}else if(a._was&&!window._credOn){const p=a.play();if(p&&p.catch)p.catch(()=>{})}});
 softAll(!h)}
// 앱으로 돌아오면 화면 위치·크기 다시 맞춤 (아이폰에서 아래가 잘리는 것 방지)
function setIH(){try{document.documentElement.style.setProperty("--ih",innerHeight+"px")}catch(e){}}setIH();addEventListener("resize",setIH);try{visualViewport&&visualViewport.addEventListener("resize",setIH)}catch(e){}
function refitAll(){try{if(document.activeElement&&document.activeElement.blur&&document.activeElement.tagName!=="INPUT")document.activeElement.blur()}catch(e){}[60,400,1000].forEach(d=>setTimeout(()=>{try{if(window.scrollY||document.documentElement.scrollTop||document.body.scrollTop){window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0}dispatchEvent(new Event("resize"))}catch(e){}},d))}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refitAll()});addEventListener("pageshow",refitAll);addEventListener("focus",()=>{if(!document.hidden)refitAll()});
window.__bg=__bgf;document.addEventListener("visibilitychange",()=>{if(document.hidden)window._hidT=Date.now();__bgf(document.hidden)});window.addEventListener("pagehide",()=>__bgf(true));document.addEventListener("freeze",()=>__bgf(true));window.addEventListener("pageshow",()=>{if(!document.hidden)__bgf(false)});window.addEventListener("blur",()=>{if(window.navigator.standalone&&!window._leaving)__bgf(true)});window.addEventListener("focus",()=>{if(!document.hidden&&!window._leaving)__bgf(false)});
// 두 번 톡·길게 누르기에서 확대·돋보기·글자 선택이 뜨지 않게
try{const st=document.createElement("style");st.textContent=".tx .ln,.ln{display:block;text-wrap:balance}*{touch-action:manipulation;-webkit-tap-highlight-color:transparent}html,body{touch-action:manipulation;-webkit-text-size-adjust:100%;word-break:keep-all;overflow-wrap:break-word;line-break:strict}p,li,small,.nx,.tx,.tx *,h1,h2,h3,h4,#wkP,#wkT,.bx p,.box p,#rTx,.cq{text-wrap:balance}*:not(input):not(textarea):not([contenteditable]):not([data-save]){-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}img{-webkit-user-drag:none}";(document.head||document.documentElement).appendChild(st)}catch(e){}
document.addEventListener("selectstart",e=>{if(!e.target.closest||!e.target.closest("input,textarea,[contenteditable]"))e.preventDefault()});document.addEventListener("dblclick",e=>{if(!e.target.closest("input,textarea"))e.preventDefault()},{passive:false});["gesturestart","gesturechange","gestureend"].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));document.addEventListener("touchmove",e=>{if(e.touches&&e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
// 이미지 꾹 누르기(저장·복사 메뉴) 막기
document.addEventListener("contextmenu",e=>{if(!e.target.closest("[data-save]"))e.preventDefault()});


// 이모티콘 → 직접 만든 점토 아이콘 그림 (화면에 글자로 넣은 이모티콘을 자동으로 바꿔 줌)
const EMO={"📢":"megaphone","📲":"phoneadd","🎫":"ticket","💾":"save","👕":"costume","💧":"drop","🎤":"mic","🎀":"ribbon","🏞":"frame","⏻":"power","⚙":"gear","🛠":"gear","📸":"camera","📷":"camera","🖼":"album","📔":"diary","🔒":"lock","🎁":"gift","🏃":"exit","🚪":"door","🔊":"speaker","🔇":"mute","🎵":"note1","🎶":"note2","♪":"note1","♫":"note2","♬":"note2","🔔":"bell",
 "🎸":"guitar","🏠":"house","⚡":"bolt","🎻":"violin","👑":"crown","🌰":"seed","👶":"baby","🏅":"badge","🏆":"trophy",
 "🐛":"caterpillar","🐜":"ant","🪲":"ladybug","🍂":"leaf","🥀":"wilted","🪨":"rock","🔥":"fire","🌪":"tornado","👽":"alien","🛸":"ufo","🫧":"bubble","🧲":"magnet","⏳":"hourglass","🌈":"rainbow",
 "❤":"heart_red","🤍":"heart_empty","💖":"heart_pink","💗":"heart_pink","💕":"heart_pink","💓":"heart_pink","💞":"twohearts","💜":"heart_purple","⭐":"star","🌟":"star","✨":"sparkle","🎯":"mission","✍":"pencil","✅":"check","👉":"point","🌸":"lotus","🪷":"lotus","🍀":"clover","🌱":"sprout","🍃":"wind","🌿":"sprout",
 "🌙":"moon","☁":"cloud","💦":"splash","🎉":"popper","❓":"question","💭":"thought","💫":"spin","🌀":"spin","💤":"zzz","🤘":"rockhand","👏":"hands","☀":"sun","🌤":"suncloud","🌇":"sunset","⛈":"storm","🌌":"galaxy","🔆":"sun","🐣":"baby","⚠":"warn","🐝":"bee","🦇":"bat","👻":"ghost","👀":"eyes","👇":"point","💐":"bouquet","📅":"calendar","📖":"book","📤":"share","📳":"vibe","🎬":"clap","💛":"heart_yellow","💚":"heart_green","💙":"heart_blue","✕":"close","✔":"check","☀️":"sun","🌤️":"suncloud","⛈️":"storm","❄":"snow","❄️":"snow","🔁":"loop"};
const EMRE=new RegExp("("+Object.keys(EMO).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")\uFE0F?","gu");
function emoImg(ch){const v=EMO[ch.replace(/\uFE0F/g,"")];if(!v)return null;const [n,c]=v.split(":");const i=document.createElement("img");i.className="em"+(c?" "+c:"");i.alt="";i.src="i_"+n+".webp";return i}
function emojify(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:t=>{const p=t.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|TITLE|OPTION)$/.test(p.nodeName)||p.closest&&p.closest("[data-noemo]"))return NodeFilter.FILTER_REJECT;EMRE.lastIndex=0;return EMRE.test(t.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const L=[];while(w.nextNode())L.push(w.currentNode);
 L.forEach(t=>{const s=t.nodeValue,f=document.createDocumentFragment();let last=0;EMRE.lastIndex=0;let m;while((m=EMRE.exec(s))){if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));const im=emoImg(m[0]);f.appendChild(im||document.createTextNode(m[0]));last=m.index+m[0].length}
  if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));t.parentNode.replaceChild(f,t)})}
(function(){const st=document.createElement("style");st.textContent="img.em{height:1.15em;width:auto;vertical-align:-.22em;display:inline-block;pointer-events:none;-webkit-user-drag:none}img.em.off{filter:grayscale(1) opacity(.35)}";(document.head||document.documentElement).appendChild(st);
 const go=()=>{emojify(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData"){if(m.target.parentNode)emojify(m.target.parentNode)}else m.addedNodes.forEach(n=>{if(n.nodeType===3){if(n.parentNode)emojify(n.parentNode)}else if(n.nodeType===1)emojify(n)})}}).observe(document.body,{childList:true,subtree:true,characterData:true})};
 if(document.body)go();else document.addEventListener("DOMContentLoaded",go)})();

// 일기장 사진: 반전 전엔 그 공연장의 연근이, 반전 후엔 YJ
const YJPIC={busk:"yjp_acoustic",small:"yjp_chojang",fest:"yjp_chunjang",hall:"yjp_mic",dome:"yjp_bouquet"};
const YJX={yjp_acoustic:.43,yjp_chojang:.405,yjp_chunjang:.396,yjp_mic:.408,yjp_bouquet:.4};
function dphoto(v,who,IM,W,BG){const L=LEVELS.find(L=>L.venue===v);const GC={acoustic:[77.2,81.4],chojang:[79.9,80.4],chunjang:[80.5,79.5],acoustic_h:[71.2,83.7],chojang_h:[73.9,82.7],chunjang_h:[74.5,81.8]};const yg=layers(3,W||setWear(v)).filter(n=>!["SF","MOUTH","SQ"].includes(n)).map(n=>GC[n]?`<img src="${IM(n)}" style="transform-origin:${GC[n][0]}% ${GC[n][1]}%;transform:translate(${(50-GC[n][0]).toFixed(1)}%,${(71-GC[n][1]).toFixed(1)}%) rotate(50deg)">`:`<img src="${IM(n)}">`).join("");
 const B=who==="both";return `<img class="pbg" src="${IM(BG||("t_bg_"+v))}"><div class="who yg${who==="yj"?" off":""}"${B?' style="left:33%;height:80%"':""}>${yg}</div><div class="who yj${who==="yj"||B?"":" off"}"${B?' style="left:67%;height:86%"':""}><img src="${IM(YJPIC[v])}" style="transform:translateX(${((.5-(YJX[YJPIC[v]]||.5))*100).toFixed(1)}%)"></div>`}

// ── 악기 소리 (공연·보스 음악용): 8비트 느낌 대신 따뜻한 악기 톤 + 울림
const SYN=(()=>{const F=m=>440*Math.pow(2,(m-69)/12);
 function rev(c,dest,wet){const L=Math.floor(c.sampleRate*2.2),b=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const a=b.getChannelData(ch);for(let i=0;i<L;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)}const cv=c.createConvolver();cv.buffer=b;const g=c.createGain();g.gain.value=wet;cv.connect(g);g.connect(dest);return cv}
 function env(c,g,t,a,d,v,sus){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);if(sus){g.gain.setValueAtTime(v,t+Math.max(a,d-.12));g.gain.linearRampToValueAtTime(0,t+d)}else g.gain.exponentialRampToValueAtTime(.0005,t+d)}
 let SHP=null;function shaper(c){if(SHP&&SHP.context===c)return SHP;const n=1024,cu=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;cu[i]=Math.tanh(2.2*x)}SHP=c.createWaveShaper();SHP.curve=cu;return SHP}
 function osc(c,type,f,det,t,d){const o=c.createOscillator();o.type=type;o.frequency.value=f;if(det)o.detune.value=det;o.start(t);o.stop(t+d+.1);return o}
 function voice(c,dest,rv,kind,m,t,d,v,send){const f=F(m),g=c.createGain(),lp=c.createBiquadFilter();lp.type="lowpass";lp.Q.value=.7;lp.connect(g);g.connect(dest);if(rv){const s=c.createGain();s.gain.value=send==null?.35:send;g.connect(s);s.connect(rv)}
  if(kind==="pluck"){d=Math.max(d,.5);[["sawtooth",0,.6],["triangle",1200,.4]].forEach(([ty,dt,a])=>{const o=osc(c,ty,f,dt,t,d),og=c.createGain();og.gain.value=a;o.connect(og);og.connect(lp)});lp.frequency.setValueAtTime(4200,t);lp.frequency.exponentialRampToValueAtTime(520,t+.35);env(c,g,t,.004,d,v)}
  else if(kind==="ep"){d=Math.max(d,.7);[[1,1],[2,.28],[4,.08]].forEach(([h,a],i)=>{const o=osc(c,"sine",f*h,0,t,d),og=c.createGain();og.gain.setValueAtTime(a,t);if(i)og.gain.exponentialRampToValueAtTime(.001,t+.25*i+.2);o.connect(og);og.connect(lp)});lp.frequency.value=3200;env(c,g,t,.006,d,v)}
  else if(kind==="lead"){[-9,9].forEach(dt=>{const o=osc(c,"sawtooth",f,dt,t,d);o.connect(lp)});lp.frequency.value=2400;const sh=c.createWaveShaper();sh.curve=shaper(c).curve;lp.disconnect();lp.connect(sh);sh.connect(g);env(c,g,t,.01,d,v*.55,true)}
  else if(kind==="strings"){const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=5.2;lg.gain.value=7;lfo.connect(lg);lfo.start(t);lfo.stop(t+d+.2);[-11,0,11].forEach(dt=>{const o=osc(c,"sawtooth",f,dt,t,d+.15);lg.connect(o.detune);o.connect(lp)});lp.frequency.value=1700;env(c,g,t,.14,d+.15,v*.42,true)}
  else if(kind==="gtr"){const pre=c.createGain();pre.gain.value=2.6;[["sawtooth",-6],["sawtooth",6],["square",0]].forEach(([ty,dt])=>{const o=osc(c,ty,f,dt,t,d+.1),og=c.createGain();og.gain.value=ty==="square"?.35:.5;o.connect(og);og.connect(pre)});const sh=c.createWaveShaper(),n=1024,cu=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;cu[i]=Math.tanh(4.5*x)}sh.curve=cu;const pk=c.createBiquadFilter();pk.type="peaking";pk.frequency.value=900;pk.gain.value=4;pre.connect(sh);sh.connect(pk);pk.connect(lp);lp.frequency.value=2600;env(c,g,t,.004,d+.06,v*.38,true)}
  else if(kind==="jang"){d=Math.max(d,.55);const bp=c.createBiquadFilter();bp.type="bandpass";bp.frequency.value=2100;bp.Q.value=.6;[-14,14].forEach(dt=>{const o=osc(c,"sawtooth",f,dt,t,d),og=c.createGain();og.gain.value=.5;o.connect(og);og.connect(bp)});const o3=osc(c,"triangle",f*2,0,t,d),g3=c.createGain();g3.gain.value=.25;o3.connect(g3);g3.connect(bp);bp.connect(lp);lp.frequency.setValueAtTime(5200,t);lp.frequency.exponentialRampToValueAtTime(1400,t+.5);env(c,g,t,.003,d,v*1.1)}
  else if(kind==="pad"){[-7,7].forEach(dt=>{const o=osc(c,"sawtooth",f,dt,t,d+.2);o.connect(lp)});lp.frequency.value=850;env(c,g,t,.28,d+.2,v*.5,true)}
  else if(kind==="bass"){const o=osc(c,"triangle",f,0,t,d),o2=osc(c,"sine",f/2,0,t,d),g2=c.createGain();g2.gain.value=.5;o.connect(lp);o2.connect(g2);g2.connect(lp);lp.frequency.value=700;env(c,g,t,.008,d,v)}
  else {const o=osc(c,"sine",f,0,t,d),o2=osc(c,"triangle",f*2,0,t,d),g2=c.createGain();g2.gain.value=.25;o.connect(lp);o2.connect(g2);g2.connect(lp);lp.frequency.value=4000;env(c,g,t,.006,d,v)}}
 function nz(c,t,d){const b=c.createBuffer(1,Math.max(1,Math.floor(c.sampleRate*d)),c.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;s.start(t);return s}
 function kick(c,dest,t,v){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.32);o.connect(g);g.connect(dest);o.start(t);o.stop(t+.34)}
 function snare(c,dest,rv,t,v){const s=nz(c,t,.2),bp=c.createBiquadFilter(),g=c.createGain();bp.type="bandpass";bp.frequency.value=1900;bp.Q.value=.8;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);s.connect(bp);bp.connect(g);g.connect(dest);if(rv){const r=c.createGain();r.gain.value=.4;g.connect(r);r.connect(rv)}const o=c.createOscillator(),og=c.createGain();o.type="triangle";o.frequency.value=190;og.gain.setValueAtTime(v*.5,t);og.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(og);og.connect(dest);o.start(t);o.stop(t+.1)}
 function hat(c,dest,t,v,d){d=d||.05;const s=nz(c,t,d),hp=c.createBiquadFilter(),g=c.createGain();hp.type="highpass";hp.frequency.value=7500;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(hp);hp.connect(g);g.connect(dest)}
 function cym(c,dest,rv,t,v){const s=nz(c,t,1.8),hp=c.createBiquadFilter(),g=c.createGain();hp.type="highpass";hp.frequency.value=5000;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+1.8);s.connect(hp);hp.connect(g);g.connect(dest);if(rv)g.connect(rv)}
 return {F,rev,voice,kick,snare,hat,cym}})();

// 트랙패드·마우스로 끌 때 글자/그림이 선택되지 않게
try{const st=document.createElement("style");st.textContent="*{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea{-webkit-user-select:text;user-select:text}img{-webkit-user-drag:none;user-drag:none}";(document.head||document.documentElement).appendChild(st);
 document.addEventListener("selectstart",e=>{const t=e.target;if(!(t&&t.closest&&t.closest("input,textarea")))e.preventDefault()});
 document.addEventListener("dragstart",e=>e.preventDefault());}catch(e){}

// 일기 날씨: 날짜로 정해지는 그날의 날씨 (같은 날은 늘 같은 날씨)
function weather(ds){const d=ds?new Date(ds+"T12:00:00"):new Date(),m=d.getMonth()+1;let h=(d.getFullYear()*372+m*31+d.getDate())*2654435761%1000;
 const W=(m===12||m<=2)?[["맑음","i_sun"],["흐림","i_cloud"],["눈","i_snow"],["바람","i_wind"],["구름 조금","i_suncloud"]]:(m>=6&&m<=8)?[["맑음","i_sun"],["소나기","i_raindrop"],["구름 조금","i_suncloud"],["무더움","i_sun"],["비","i_raindrop"]]:[["맑음","i_sun"],["구름 조금","i_suncloud"],["비","i_raindrop"],["바람","i_wind"],["흐림","i_cloud"]];
 return W[h%W.length]}
const WXD={
sun:'<circle cx="20" cy="20" r="7.5" fill="#FFD24A" stroke="#F0A020" stroke-width="2"/><path d="M20 4.5v5M20 30.5v5M4.5 20h5M30.5 20h5M9 9l3.4 3.6M27.6 27.4l3.4 3.6M31 9l-3.4 3.6M12.4 27.4L9 31" stroke="#F0A020" stroke-width="2.4" fill="none"/>',
cloud:'<path d="M10 29c-4.5 0-6.3-6.4-1.8-8.6.2-5.6 7-7.9 10.4-4 2.3-4.6 10.1-3.4 10.6 2.3 5.6.4 5.9 9.8.2 10.3z" fill="#E9EEF5" stroke="#8A9AB0" stroke-width="2.2"/>',
snow:'<path d="M10 22c-4 0-5.4-5.6-1.6-7.6.2-4.9 6.2-6.9 9.1-3.5 2-4 8.9-3 9.3 2 4.9.4 5.2 8.6.2 9.1z" fill="#EEF3F9" stroke="#8A9AB0" stroke-width="2"/><path d="M12 27.5l0 6M9.2 30.5h5.6M20 28l0 6M17.2 31h5.6M28 27l0 6M25.2 30h5.6" stroke="#7FB6E8" stroke-width="2" fill="none"/>',
wind:'<path d="M5 14c8 0 14 .5 18-1.5 4-2 2.5-7.5-1.5-6.5M5 21.5c10 0 18-.5 24 1 4 1 3.5 7-1 6.5M6 29c6 .2 10 0 13 .5" stroke="#6FA8C8" stroke-width="2.6" fill="none"/>',
suncloud:'<circle cx="15" cy="14" r="6.5" fill="#FFD24A" stroke="#F0A020" stroke-width="2"/><path d="M15 3v3M4 14h3M7 6l2 2M23 6l-2 2" stroke="#F0A020" stroke-width="2.2" fill="none"/><path d="M14 33c-4 0-5.5-5.5-1.6-7.5.2-4.8 6-6.8 9-3.4 2-4 8.7-3 9.1 2 4.8.4 5.1 8.4.2 8.9z" fill="#F1F4F8" stroke="#8A9AB0" stroke-width="2.2"/>',
rain:'<path d="M10 21c-4 0-5.4-5.6-1.6-7.6.2-4.9 6.2-6.9 9.1-3.5 2-4 8.9-3 9.3 2 4.9.4 5.2 8.6.2 9.1z" fill="#E3E9F1" stroke="#7F8FA6" stroke-width="2"/><path d="M12 26l-2 6M20 25.5l-2 7M28 26l-2 6" stroke="#4E9AE0" stroke-width="2.4" fill="none"/>',
hot:'<circle cx="20" cy="20" r="8" fill="#FFB43A" stroke="#E8781E" stroke-width="2"/><path d="M20 4v5M20 31v5M4 20h5M31 20h5M8.5 8.5l3.5 3.5M28 28l3.5 3.5M31.5 8.5L28 12M12 28l-3.5 3.5" stroke="#E8781E" stroke-width="2.4" fill="none"/><path d="M30 30c-1.6 2-1 4 .8 4s2.3-2 .8-4l-.8-1.5z" fill="#7FC4F0"/>'};
const WXK={i_sun:"sun",i_cloud:"cloud",i_snow:"snow",i_wind:"wind",i_suncloud:"suncloud",i_raindrop:"rain"};
let WXN=0;
function wxHTML(ds){const w=weather(ds),k=w[0]==="무더움"?"hot":(WXK[w[1]]||"sun"),id="wxr"+(++WXN);return `<span class="wx" title="${w[0]}" aria-label="날씨 ${w[0]}"><svg viewBox="0 0 40 40" width="28" height="28" style="display:block;overflow:visible"><defs><filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${WXN%7}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6"/></filter></defs><g filter="url(#${id})" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-4 20 20)">${WXD[k]}</g></svg></span>`}
// 공연장 가는 길 (스토리)
const ROAD={
 busk:{t:"거리로 가는 길",l:["물이 찰랑이는 연못을 지나 큰길로 나왔다.","모퉁이 너머에서 기타 소리가 들려왔다.","왠지 오늘은 가슴이 두근거린다."]},
 small:{t:"작은 공연장 가는 길",l:["버스를 두 번 갈아타고 골목 끝에 도착했다.","지하 계단 아래로 웅웅 울리는 소리가 새어 나왔다.","작은 곳이라도 오늘은 꼭 특별할 것 같았다."]},
 fest:{t:"페스티벌 가는 길",l:["햇볕이 쏟아지는 들판에 깃발이 펄럭였다.","멀리서 쿵쿵 울리는 소리에 그제야 실감이 났다.","이렇게 큰 무대는 처음이라 손끝이 간질거렸다."]},
 hall:{t:"콘서트홀 가는 길",l:["오늘은 제일 아끼는 옷을 꺼내 입었다.","문을 열자 무대 조명이 하나씩 켜지고 있었다.","조명이 다 켜지면 어떤 기분일까, 숨을 크게 쉬었다."]},
 dome:{t:"돔 가는 길",l:["역에서부터 같은 노래를 흥얼거리는 사람들이 보였다.","저 멀리 둥근 지붕 위로 불빛이 피어올랐다.","작은 거리에서 시작한 길이 여기까지 이어졌다."]}};
// 물 주기 전체 클리어 안내
const ALLCLEAR=["아침부터 은하 너머까지, 모든 하늘을 지나왔어요.","연근이 혼자였다면 절대 못 왔을 길이에요.","이제 모든 하늘이 열렸어요.","좋아하는 하늘을 골라 언제든 다시 물을 주러 와요."];
// 크레딧 (아래에서 위로 올라가는 연출)



// 소식 (업데이트 알림) — 최신이 위
const NEWS=[
  {v:"v1.0.2",d:"12월 21일",t:"연근이들에게도 배포 시작!",b:"· 화면 최적화<br>· 처음 몇 판 물 주기 보스 쉽게<br>· 개인정보 안내에서 만든 사람에게 말 남기기"},
  {v:"v1.0.1",d:"12월 20일",t:"더 빨리 고칠 수 있게",b:"게임에서 문제가 생기면 저절로 알려 주도록 했어요. 그래서 고장 난 곳을 더 빨리 찾아 고칠 수 있어요. 세이브나 개인 정보는 보내지 않아요."},
   {v:"v1.0.0",d:"12월 20일",t:"연근이 키우기 정식 출시",b:"연근이 키우기가 정식으로 문을 열었어요! 작은 씨앗을 물방울로 키워 꿈의 무대까지 함께 가 주세요. 앞으로 새로운 소식은 여기에서 알려 드릴게요."}];
// 개발 기록 (정식 출시 전, 개발자 메뉴에서만 보여요) — 최신이 위
const DEVNEWS=[
 {v:"v1.0.3",d:"12월 21일",t:"카카오톡에서 열 때 버튼 가림 고침",b:"안드로이드 카카오톡에서 링크를 열면 아래 도구 모음이 화면 맨 아래를 덮어서 물 주기 '홈으로' 같은 버튼이 가려졌어요. 카카오톡 안에서는 아래 여백을 도구 모음만큼 더 비워 둬요."},
 {v:"v1.0.3",d:"12월 21일",t:"물 주기 스피드 모드가 배속으로",b:"엔딩을 본 뒤 물 주기 시작 화면의 스피드 모드 버튼을 누를 때마다 꺼짐 → 1.5배 → 2배로 바뀌어요. 공연의 배속처럼 한 판이 그만큼 빨리 흘러가요."},
 {v:"v1.0.3",d:"12월 21일",t:"홈 화면 앱 위쪽 검은 띠 없애기",b:"홈 화면에 추가해서 열었을 때, 듀오 바깥 화면이나 안드로이드에서 화면 위에 검은 띠가 생기던 것을 고쳤어요. 상태표시줄이 화면을 가릴 때만 그만큼 비워 둬요."},
 {v:"v1.0.3",d:"12월 21일",t:"물 주기가 더 부드러워졌어요",b:"물 주기 중 화면이 뚝뚝 끊기던 원인을 찾아 고쳤어요.<br>· 매 순간 물받이 위치를 새로 재던 걸, 한 번 재 두고 움직인 만큼만 더해서 쓰게 했어요<br>· 물방울 하나만 움직여도 화면 전체를 다시 확인하던 부분을 없앴어요<br>· 통이 출렁이거나 점수가 통통 튀는 효과를 다시 틀 때 화면 배치를 억지로 다시 계산하지 않게 했어요<br>· 떨어지는 물방울·아이템 그림 93장을 미리 풀어 둬서 처음 나올 때 멈칫하지 않아요"},
 {v:"v3.8.66",d:"12월 16일",t:"더 길어진 여정",b:"꿈의 무대까지 가는 길이 조금 더 길어졌어요. 그만큼 연근이와 함께하는 시간이 늘어나요. 일기와 안내 글도 문장이 어색하게 끊기지 않게 다듬었어요."},
 {v:"v3.8.53",d:"12월 16일",t:"새 공연곡과 음악 듣기",b:"돔 공연곡과 엔딩곡, 앙코르 투어 공연곡이 모두 새 곡으로 바뀌었어요. 첫 화면에도 잔잔한 배경음이 흘러요. 공연장 화면의 '음악 듣기'에서 한 번 마친 공연의 곡을 처음부터 끝까지 들을 수 있어요. 효과음도 더 부드럽게 다듬었어요."},
 {v:"v3.8.47",d:"12월 16일",t:"새 배경음과 공연곡",b:"홈 화면 배경음이 새 곡으로 바뀌었어요. 버스킹·소규모 공연장·락 페스티벌·콘서트홀 공연곡도 두 배 가까이 길어지고 밴드 느낌으로 새로 만들었어요. 응원봉을 누를 때 소리도 손뼉처럼 시원하게 바뀌었어요."},
 {v:"v3.8.36",d:"12월 16일",t:"공연에 함성 게이지가 생겼어요",b:"공연 중 응원봉을 맞출 때마다 화면 위 함성 칸이 하나씩 켜져요. 가득 채우면 물방울 10개, 가득 찬 채로 맞출 때마다 1개씩 더, 하나도 안 놓치면 마지막에 10개를 더 받아요."},
 {v:"v3.8.29",d:"12월 16일",t:"처음 물 주기 연습이 생겼어요",b:"처음 물 주기를 하면 연근이를 움직이고, 물방울을 받고, 장애물을 피하는 걸 직접 해 보며 배워요. 오른쪽 위 건너뛰기로 넘길 수 있어요."},
 {v:"v3.8.27",d:"12월 16일",t:"화면이 새로 단장했어요",b:"첫 화면, 버튼, 팝업, 공연 시작 카드가 새 그림으로 바뀌었어요. 배경마다 어울리는 움직임이 생겼고, 연근이가 자랄 때 받은 소품도 '추가 보상'으로 함께 보여요."},
 {v:"v3.6.87",d:"12월 16일",t:"오늘의 순위가 생겼어요",b:"순위에 '오늘' 탭이 생겼어요. 매일 0시(한국 시간)에 새로 시작해요. 이번 주·전체 순위에는 그 기록을 낸 날짜도 함께 보여요."},
 {v:"v3.6.48",d:"12월 15일",t:"순위가 생겼어요",b:"엔딩을 보면 홈 오른쪽에 순위 버튼이 생겨요. 물 주기 한 판에서 받은 물방울로 다른 사람들과 겨뤄요. 이번 주 순위는 매주 월요일 0시(한국 시간)에 새로 시작해요."},
 {v:"v3.6.41",d:"12월 15일",t:"크레딧이 새로 단장했어요",b:"그날의 무대 사진, 투어 사진, 앨범 사진과 함께 방해꾼 친구들의 커튼콜을 볼 수 있어요."},
 {v:"v3.6.54",d:"12월 15일",t:"선글라스와 안경이 새로워졌어요",b:"선글라스는 코스튬 미리보기와 같은 디자인에 반투명 렌즈로, 동그란 안경은 더 또렷한 그림으로 바뀌었어요."},
 {v:"v3.6.11",d:"12월 15일",t:"홈 화면에 추가하면 전체 화면",b:"아이폰은 사파리 공유 버튼, 안드로이드는 크롬 메뉴(⋮)에서 '홈 화면에 추가'를 누르면 주소창 없이 앱처럼 꽉 찬 화면으로 할 수 있어요. 홈 화면 앱은 브라우저와 저장이 따로일 수 있으니 세이브 코드로 옮겨 주세요."}
];
// 순위 (물 주기 한 판 최고 점수) — 웹에서만, 서버는 /api/rank
const RANK=(()=>{const ON=/^https?:$/.test(location.protocol)&&!/^(localhost|127\.)/.test(location.hostname);const API="/api/rank";
 const g=k=>{try{return localStorage.getItem(k)}catch(e){return null}},st=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
 function uid(){let u=g("ygRid");if(!u||!/^[a-z0-9]{12,40}$/.test(u)){u=(Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/g,"").slice(0,24);st("ygRid",u)}return u}
 async function call(m,body){const r=await fetch(API+(m==="GET"?"?uid="+uid():""),m==="GET"?{cache:"no-store"}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(Object.assign({uid:uid()},body))});let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw Object.assign(new Error(j.err||"net"),{code:j.err||"net"});return j}
 return {ON,uid,name:()=>g("ygRname"),no:()=>g("ygRno")==="1",setNo:v=>st("ygRno",v?"1":null),
  async setName(n){let j;try{j=await call("POST",{name:n})}catch(e){if(e.code!=="vip")throw e;const c=prompt("이 이름은 비밀 코드가 있어야 쓸 수 있어요");if(!c)throw Object.assign(new Error("vip"),{code:"vip"});j=await call("POST",{name:n,vip:c})}st("ygRname",n);st("ygRno",null);return j},
  post:(score,dur,ph)=>call("POST",{score,dur,ph}),get:()=>call("GET"),
  visit(){if(!ON)return;const d=new Date(Date.now()+9*3600e3).toISOString().slice(0,10);if(g("ygVis")===d)return;fetch("/api/visit",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({uid:uid()})}).then(r=>{if(r.ok)st("ygVis",d)}).catch(()=>{})},
  visits:()=>fetch("/api/visit",{cache:"no-store"}).then(r=>r.ok?r.json():Promise.reject(0))}})();

// 아래 빈 공간(사파리 주소창 자리) 색을 지금 배경 그림 맨 아래 색으로 맞춤
function edgeBg(im){try{const go=()=>{if(!im.naturalWidth)return;if(document.querySelector("#intro.on"))return;const c=document.createElement("canvas");c.width=16;c.height=4;const g=c.getContext("2d");const h=im.naturalHeight;g.drawImage(im,0,h*.96,im.naturalWidth,h*.04,0,0,16,4);const d=g.getImageData(0,0,16,4).data;let r=0,gg=0,b=0,n=0;for(let i=0;i<d.length;i+=4){r+=d[i];gg+=d[i+1];b+=d[i+2];n++}const col="#000";document.documentElement.style.background=col;document.body.style.background=col;let m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement("meta");m.name="theme-color";document.head.appendChild(m)}m.content=col};if(im.complete)go();else im.addEventListener("load",go,{once:true})}catch(e){}}
const CCX={boss_cloud_smile:'<i class="dp"></i><i class="dp"></i><i class="dp"></i>',i_cloud:'<i class="dp b"></i><i class="dp b"></i><i class="dp b"></i>',boss_storm_smile:'<i class="zz">⚡</i>',i_magnet:'<i class="mg"></i><i class="mg"></i>',boss_ufo:'<i class="bm"></i>',boss_fairy:'<i class="pt"></i><i class="pt"></i><i class="pt"></i>',i_drop_gold:'<i class="sp">✦</i><i class="sp">✦</i>',boss_snow:'<i class="sb"></i>',i_meteor:'<i class="tl"></i>'};
const CCXCSS=`.ccw{position:relative;width:58px;height:58px;flex:none;display:block}.ccw>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 4px 8px rgba(0,0,0,.4));animation:ccB 2s ease-in-out infinite;animation-delay:var(--d)}
.ccw>i{position:absolute;pointer-events:none;font-style:normal}
.ccx-boss_cloud_smile>img,.ccx-i_cloud>img{animation:ccSide 3s ease-in-out infinite}
.ccw .dp{left:30%;top:62%;width:5px;height:8px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#3a4660;animation:ccDrop 1s linear infinite,ccSideD 3s ease-in-out infinite}.ccw .dp.b{background:#7FC4F0}.ccw .dp:nth-child(3){left:48%;animation-delay:-.35s,0s}.ccw .dp:nth-child(4){left:64%;animation-delay:-.7s,0s}
@keyframes ccSide{0%,100%{transform:translateX(-14px)}50%{transform:translateX(14px)}}@keyframes ccSideD{0%,100%{margin-left:-14px}50%{margin-left:14px}}@keyframes ccDrop{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(34px);opacity:0}}
.ccx-boss_queen>img{animation:ccBuzz .9s linear infinite}@keyframes ccBuzz{0%{transform:translate(0,0) rotate(-4deg)}25%{transform:translate(6px,-5px) rotate(4deg)}50%{transform:translate(0,-2px) rotate(-3deg)}75%{transform:translate(-6px,-6px) rotate(4deg)}100%{transform:translate(0,0) rotate(-4deg)}}
.ccx-boss_fairy>img{animation:ccFloat 2.4s ease-in-out infinite}@keyframes ccFloat{0%,100%{transform:translateY(0) rotate(-5deg)}50%{transform:translateY(-8px) rotate(5deg)}}
.ccw .pt{left:70%;top:10%;width:7px;height:5px;border-radius:60% 10% 60% 10%;background:#FFB3CF;box-shadow:0 0 3px #fff;animation:ccPet 2.2s linear infinite}.ccw .pt+.pt{left:12%;top:20%;animation-delay:-.75s}.ccw .pt+.pt+.pt{left:45%;top:0;animation-delay:-1.5s}@keyframes ccPet{0%{transform:translate(0,0) rotate(0);opacity:0}20%{opacity:1}100%{transform:translate(-14px,40px) rotate(160deg);opacity:0}}
.ccx-boss_bat>img{animation:ccBat 1.6s ease-in-out infinite}@keyframes ccBat{0%{transform:translate(-12px,0) scaleY(1)}12%{transform:translate(-8px,-6px) scaleY(.82)}25%{transform:translate(-2px,-2px) scaleY(1)}50%{transform:translate(12px,4px) scaleY(.85)}75%{transform:translate(2px,-4px) scaleY(1)}100%{transform:translate(-12px,0) scaleY(1)}}
.ccx-boss_ghost>img{animation:ccGhost 3s ease-in-out infinite}@keyframes ccGhost{0%,100%{opacity:1;transform:translate(0,0)}40%{opacity:.15;transform:translate(8px,-6px)}60%{opacity:.15;transform:translate(-8px,-4px)}}
.ccx-boss_snow>img{animation:ccWob 1.4s ease-in-out infinite;transform-origin:50% 100%}@keyframes ccWob{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
.ccw .sb{left:70%;top:76%;width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:0 0 4px #bfe;animation:ccRoll 1.8s linear infinite}@keyframes ccRoll{0%{transform:translateX(0) rotate(0);opacity:1}100%{transform:translateX(40px) rotate(360deg);opacity:0}}
.ccx-boss_storm_smile>img{animation:ccSide 3.4s ease-in-out infinite,ccFlash 2.2s steps(1) infinite}@keyframes ccFlash{0%,86%,100%{filter:drop-shadow(0 4px 8px rgba(0,0,0,.4))}88%,94%{filter:brightness(2.2) drop-shadow(0 0 10px #ffe46a)}}
.ccw .zz{left:40%;top:60%;font-size:16px;opacity:0;animation:ccZap 2.2s steps(1) infinite}@keyframes ccZap{0%,86%,100%{opacity:0}88%,96%{opacity:1}}
.ccx-boss_whale>img{animation:ccWave 3s ease-in-out infinite}@keyframes ccWave{0%,100%{transform:translateY(2px) rotate(-6deg)}50%{transform:translateY(-6px) rotate(6deg)}}
.ccx-boss_ufo>img{animation:ccHov 2s ease-in-out infinite}@keyframes ccHov{0%,100%{transform:translate(-6px,0)}50%{transform:translate(6px,-5px)}}
.ccw .bm{left:30%;top:58%;width:40%;height:46px;background:linear-gradient(rgba(180,255,200,.55),rgba(180,255,200,0));clip-path:polygon(35% 0,65% 0,100% 100%,0 100%);animation:ccBeam 2s ease-in-out infinite}@keyframes ccBeam{0%,100%{opacity:.2}50%{opacity:.9}}
.ccx-i_rainbow>img{animation:ccHue 3s linear infinite}@keyframes ccHue{0%{filter:hue-rotate(0) drop-shadow(0 4px 8px rgba(0,0,0,.4))}100%{filter:hue-rotate(360deg) drop-shadow(0 4px 8px rgba(0,0,0,.4))}}
.ccx-i_bigleaf>img{animation:ccWob 2.4s ease-in-out infinite;transform-origin:50% 90%}
.ccx-i_sun>img{animation:ccSpin 6s linear infinite}@keyframes ccSpin{100%{transform:rotate(360deg)}}
.ccx-i_magnet>img{animation:ccPulse 1s ease-in-out infinite}@keyframes ccPulse{50%{transform:scale(1.1)}}
.ccw .mg{left:-14px;top:40%;width:8px;height:10px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#7FC4F0;animation:ccPull 1.2s ease-in infinite}.ccw .mg+.mg{top:20%;left:62px;animation-name:ccPull2;animation-delay:-.6s}@keyframes ccPull{0%{transform:translateX(-14px);opacity:0}30%{opacity:1}100%{transform:translateX(30px);opacity:0}}@keyframes ccPull2{0%{transform:translateX(14px);opacity:0}30%{opacity:1}100%{transform:translateX(-30px);opacity:0}}
.ccx-i_meteor>img{animation:ccMet 1.8s ease-in infinite}@keyframes ccMet{0%{transform:translate(-16px,-16px);opacity:0}20%{opacity:1}100%{transform:translate(16px,16px);opacity:0}}
.ccx-i_drop_gold>img{animation:ccSpinY 2s ease-in-out infinite}@keyframes ccSpinY{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.2)}}
.ccw .sp{left:4%;top:4%;font-size:12px;color:#FFE27A;animation:ccTw 1.2s ease-in-out infinite}.ccw .sp+.sp{left:78%;top:66%;animation-delay:-.6s}@keyframes ccTw{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1.2)}}
.ccx-i_drop>img{animation:ccBnc 1s cubic-bezier(.3,.7,.4,1) infinite}@keyframes ccBnc{0%,100%{transform:translateY(0) scale(1.05,.95)}45%{transform:translateY(-12px) scale(.95,1.05)}}`;
function credits(done){if(document.getElementById("credX"))return;const o=document.createElement("div");o.id="credX";const S0=load(),IMc=n=>n+".webp";
 const pol=(inner,cap,k)=>`<div class="cpo" style="--r:${(k%2?1:-1)*(2+k%3)}deg"><div class="cph">${inner}</div><b>${cap}</b></div>`;
 const grid=a=>a.length?`<div class="cgr">${a.join("")}</div>`:"";
 let k=0;const stage=VENUES.filter(v=>(S0.shown||[]).includes(v.id)).map(v=>pol(dphoto(v.id,S0.twist>=2?"both":"yg",IMc),v.name,k++));
 const tr=S0.tour||{},tp=[];(tr.done||[]).slice().sort((a,b)=>a-b).forEach(i=>{const T=TOUR[i];if(!T)return;const cv=(tr.c||{})[i],CS=Array.isArray(cv)?cv:[cv||"yj"];const c=CS[CS.length-1],w=(tr.w||{})[i]||S0.wear;tp.push(pol(dphoto(T.v,c,IMc,c==="yj"?null:Object.assign({},w||{}),T.b),"Day "+(i+1)+" · "+T.c,k++))});
 const al=(S0.album||[]).slice(-6).reverse().map(p=>pol(`<img class="pbg" src="${/^tb_\d+$/.test(p.bg||"")?IMc(p.bg+"_s"):IMc("bg_"+(p.bg||"pond"))}"><div class="who" style="height:78%">${layers(p.st,p.w||EMPTY).filter(n=>!["SF","MOUTH","SQ"].includes(n)).map(n=>`<img src="${IMc(n)}">`).join("")}</div>`,new Date(p.t).toLocaleDateString("ko-KR",{month:"long",day:"numeric"}),k++));
 const cast=(t,L)=>`<div class="cg"></div><div class="ct">${t}</div><div class="ccs">${L.map(([im,n,r],i)=>`<div class="cca"><span class="ccw ccx-${im}" style="--d:${-(i*.37)%2}s"><img src="${IMc(im)}">${CCX[im]||""}</span><div><i>${r}</i><b>${n}</b></div></div>`).join("")}</div>`;const sec=(t,a)=>a.length?`<div class="cg"></div><div class="ct">${t}</div>${grid(a)}`:"";
 const R=(a)=>a.map(([c,v])=>c==="q"?`<div class="cq"><div class="gbx"><span class="gp">+</span><span class="gt"><i class="gph">Gem에게 물어보기</i><b class="gtx"></b><u class="gcr"></u></span></div><svg class="gcu" viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.6L10 19z" fill="#fff" stroke="#222" stroke-width="1.4" stroke-linejoin="round"/></svg></div>`:`<div class="c${c}">${v||"&nbsp;"}</div>`).join("");
 const body=R([["h","연근이 키우기"],["s","작은 씨앗이 꿈의 무대에 서기까지"],["g",""],["l",""],["t","만든이"],["n","키노씽 대연정"],["g",""],["t","그린이"],["n","키노씽 대연정"],["q",""],["g",""],["l",""],["t","주인공"],["n","연근이"],["g",""],["t","특별 출연"],["n","YJ"]])
  +sec("그날의 무대",stage)+sec("앙코르 투어",tp)+sec("앨범 속 연근이",al)+cast("출연 · 방해꾼",[["boss_cloud_smile","뭉게 구름","검은 빗방울 담당"],["boss_queen","여왕벌","꿀벌 부대 총사령관"],["boss_fairy","벚꽃 요정","애벌레도 선물이라 우긴 역"],["boss_bat","노을 박쥐","세 갈래 비행 전문"],["boss_ghost","밤 유령","숨바꼭질 챔피언"],["boss_snow","눈사람 대장","눈덩이 굴리기 담당"],["boss_storm_smile","천둥 구름","번쩍 효과 담당"],["boss_whale","오로라 고래","물결 타기 담당"],["boss_ufo","우주선 대장","연근이 납치 미수"]])+cast("도와준 친구들",[["i_rainbow","무지개","나쁜 비를 물방울로 바꾼 역"],["i_bigleaf","큰 연잎","우산 대역"],["i_sun","햇살","먹구름 걷어내기 담당"],["i_magnet","자석","물방울 끌어오기 담당"],["i_meteor","유성우","밤하늘 물방울 배달"],["i_cloud","구름 물뿌리개","졸졸 따라다니며 물 주기"],["i_drop_gold","황금 물방울","한 방울에 다섯 방울"],["i_star","반짝 별","잠깐 물방울 두 배 담당"],["i_bubble","보호막 방울","대신 맞아 주는 경호원"],["i_heart_pink","하트","잃은 하트 채워 주기"],["i_hourglass","모래시계","세상을 잠깐 느리게"],["i_firedrop","폭죽 물방울","물방울 축제 개막 담당"],["i_frog","개구리 친구","방해꾼 대신 맞아 주기"]])+cast("엑스트라",[["i_drop","물방울","수천 방울의 엑스트라"]])
  +R([["g",""],["l",""],["g",""],["t","고마운 사람"],["n","끝까지 물을 준 당신"],["g",""],["g",""],["m","계속 응원할게요"]]);
 const GS=[0,2,3,4,5].map(st=>`<div class="cgs">${layers(st,EMPTY).filter(n=>!["SF","MOUTH","SQ"].includes(n)).map(n=>`<img src="${IMc(n)}">`).join("")}</div>`).join("");
 let fl="";for(let i=0;i<18;i++)fl+=`<i style="left:${(i*37)%100}%;animation-delay:${-(i*1.7)%12}s;animation-duration:${10+(i*7)%8}s;--s:${2+(i%3)}px"></i>`;
 o.innerHTML=`<div class="crs"></div><div class="cgw">${GS}</div><div class="cfl">${fl}</div><div class="crw"><div class="crt">${body}</div></div><button class="crk">건너뛰기</button>`;
 const st=document.createElement("style");st.textContent=`#credX{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(ellipse at 50% 115%,#5a3a6a,#1c1230 55%,#08060f);overflow:hidden;opacity:0;transition:opacity .8s;color:#FFE9C8;text-align:center;font-family:inherit}#credX.on{opacity:1}
#credX .crs{position:absolute;inset:0;background-image:radial-gradient(1px 1px at 20% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 70% 20%,#ffe,transparent),radial-gradient(1px 1px at 40% 70%,#fff,transparent),radial-gradient(1.5px 1.5px at 85% 60%,#fde,transparent),radial-gradient(1px 1px at 10% 85%,#fff,transparent),radial-gradient(1px 1px at 55% 45%,#fff,transparent);background-size:240px 240px;opacity:.7;animation:crTw 4s ease-in-out infinite alternate}@keyframes crTw{to{opacity:.35}}
#credX .cgw{position:absolute;left:50%;bottom:-2vh;width:min(70vw,340px);aspect-ratio:3/4;transform:translateX(-50%);pointer-events:none}
#credX .cgs{position:absolute;inset:0;opacity:0;transition:opacity 2.4s ease;filter:drop-shadow(0 0 30px rgba(255,200,150,.25))}#credX .cgs.on{opacity:.2}#credX .cgs img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
#credX .cfl i{position:absolute;bottom:-10px;width:var(--s);height:var(--s);border-radius:50%;background:#FFE3B0;box-shadow:0 0 8px #FFD58A;opacity:0;animation:crF linear infinite}@keyframes crF{0%{transform:translateY(0);opacity:0}15%{opacity:.8}85%{opacity:.6}100%{transform:translateY(-105vh);opacity:0}}
#credX .crw{position:absolute;inset:0;mask-image:linear-gradient(transparent,#000 12%,#000 88%,transparent);-webkit-mask-image:linear-gradient(transparent,#000 12%,#000 88%,transparent)}
#credX .crt{position:absolute;left:0;right:0;top:100%;padding:0 22px}
#credX .ch{font-size:32px;font-weight:900;letter-spacing:2px;color:#FFE9C8;text-shadow:0 0 22px rgba(255,200,140,.7)}#credX .cs{font-size:13px;opacity:.8;margin-top:8px}#credX .cg{height:34px}#credX .cl{width:46px;height:1px;margin:0 auto 26px;background:linear-gradient(90deg,transparent,#FFD9A8,transparent)}
#credX .ct{font-size:12px;letter-spacing:3px;color:#C9B5F0;margin-bottom:8px}#credX .cn{font-size:17px;font-weight:700;line-height:1.7;text-shadow:0 1px 6px rgba(0,0,0,.6)}
#credX .cm{font-size:24px;font-weight:900;color:#FFD9A8;margin-top:30px;text-shadow:0 0 20px rgba(255,190,120,.7)}#credX .ce{font-size:13px;opacity:.75;margin-top:10px}
#credX .cgr{display:flex;flex-wrap:wrap;justify-content:center;gap:16px 12px;max-width:360px;margin:6px auto 0}
#credX .cpo{width:44%;background:#FFFDF8;padding:6px 6px 8px;transform:rotate(var(--r));box-shadow:0 6px 16px rgba(0,0,0,.45);border-radius:3px}
#credX .cph{position:relative;width:100%;aspect-ratio:4/3;overflow:hidden;background:#222}#credX .cph .pbg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#credX .cph .who{position:absolute;left:50%;bottom:-6%;height:90%;aspect-ratio:3/4;transform:translateX(-50%)}#credX .cph .who.off{display:none}#credX .cph .who img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
#credX .cpo b{display:block;margin-top:6px;font-size:11.5px;color:#5A3E2A;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#credX .ccs{max-width:300px;margin:8px auto 0;display:flex;flex-direction:column;gap:12px}#credX .cca{display:flex;align-items:center;gap:14px;text-align:left}#credX .cca img{width:58px;height:58px;object-fit:contain;flex:none;filter:drop-shadow(0 4px 8px rgba(0,0,0,.4));animation:ccB 2s ease-in-out infinite}@keyframes ccB{50%{transform:translateY(-4px) rotate(-3deg)}}#credX .cca i{display:block;font-style:normal;font-size:11.5px;color:#C9B5F0}#credX .cca b{display:block;font-size:17px;font-weight:800;margin-top:2px;color:#FFE9C8}
#credX .cq{position:relative;width:250px;margin:14px auto 0}#credX .gbx{display:flex;align-items:center;gap:10px;background:#1f1d2b;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:11px 16px;text-align:left;font-size:14px}#credX .gp{color:#cfc8e8;font-size:18px;line-height:1}#credX .gt{position:relative;flex:1;color:#fff;white-space:nowrap}#credX .gph{font-style:normal;color:#8d88a6}#credX .gtx{font-weight:500}#credX .gcr{display:none;text-decoration:none;width:1.5px;height:16px;background:#fff;vertical-align:-3px;margin-left:1px;animation:gBl 1s steps(1) infinite}@keyframes gBl{50%{opacity:0}}#credX .cq.on .gcr{display:inline-block}#credX .cq.typing .gph{display:none}#credX .gcu{position:absolute;width:22px;height:22px;left:120%;top:120%;opacity:0;transition:left 1s cubic-bezier(.3,.7,.3,1),top 1s cubic-bezier(.3,.7,.3,1),opacity .4s}#credX .cq.go .gcu{left:34%;top:42%;opacity:1}#credX .cq.on .gcu{transform:scale(.85);transition:left 1s,top 1s,opacity .4s,transform .12s}
#credX .crk{position:absolute;right:16px;bottom:calc(env(safe-area-inset-bottom) + 16px);border:0;border-radius:999px;padding:8px 14px;background:rgba(255,255,255,.14);color:#fff;font:700 12px/1 inherit;font-family:inherit}`;
 o.appendChild(st);{const s2=document.createElement("style");s2.textContent=CCXCSS;o.appendChild(s2)}document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add("on"));try{sfx("chime")}catch(e){}
 let cm=null,cw=null;try{window._credOn=1;dispatchEvent(new Event("credon"));if(!load().mute){const c=ctx(),vT=.5*MV();const htmlA=()=>{cm=new Audio("credits_bgm.mp3");cm.loop=true;cm.volume=0;cm.play().catch(()=>{});let q=0;const fi=setInterval(()=>{q++;cm.volume=Math.min(vT,vT*q/20);if(q>=20)clearInterval(fi)},80)};
  if(c){cw={c,dead:0};fetch("credits_bgm.mp3").then(r=>r.arrayBuffer()).then(ab=>new Promise((ok,no)=>{const p=c.decodeAudioData(ab,ok,no);if(p&&p.then)p.then(ok,no)})).then(buf=>{if(cw.dead||!o.isConnected)return;try{if(c.state!=="running")c.resume()}catch(_){}const g=c.createGain(),t=c.currentTime;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.001,vT),t+1.6);g.connect(c.__m||c.destination);const sr=c.createBufferSource();sr.buffer=buf;sr.loop=true;sr.connect(g);sr.start(t+.02);cw.g=g;cw.s=sr}).catch(()=>{if(!cw.dead)htmlA()})}else htmlA()}}catch(e){}
 const t=o.querySelector(".crt"),H=innerHeight;
 const go=()=>{const T=t.offsetHeight+H*.5,dur=Math.max(20,T/48);
  t.animate([{transform:"translateY(0)"},{transform:`translateY(${-(T+H*.55)}px)`}],{duration:dur*1000,easing:"linear",fill:"forwards"});
  const G=o.querySelectorAll(".cgs");let gi=0;G[0]&&G[0].classList.add("on");const gT=setInterval(()=>{if(!o.isConnected){clearInterval(gT);return}G[gi].classList.remove("on");gi=Math.min(G.length-1,gi+1);G[gi].classList.add("on");if(gi>=G.length-1)clearInterval(gT)},dur*1000/G.length);
  const q=o.querySelector(".cq");if(q){const qi=setInterval(()=>{if(!o.isConnected){clearInterval(qi);return}const r=q.getBoundingClientRect();if(r.top<H*.62){clearInterval(qi);q.classList.add("go");setTimeout(()=>{q.classList.add("on");try{sfx("tap")}catch(e){}},1150);setTimeout(()=>{q.classList.add("typing");const T="연근이 그려줘",tx=q.querySelector(".gtx");let i=0;const ti=setInterval(()=>{if(!o.isConnected){clearInterval(ti);return}i++;tx.textContent=T.slice(0,i);try{sfx("type")}catch(e){}if(i>=T.length){clearInterval(ti);setTimeout(()=>{const c=q.querySelector(".gcu");if(c)c.style.opacity=0},900)}},170)},1900)}},120)}
  setTimeout(end,dur*1000+600)};
 let gone=0;const end=()=>{if(gone)return;gone=1;o.classList.remove("on");try{if(cw){cw.dead=1;if(cw.g){const c=cw.c,t=c.currentTime;cw.g.gain.cancelScheduledValues(t);cw.g.gain.setValueAtTime(Math.max(.0001,cw.g.gain.value),t);cw.g.gain.exponentialRampToValueAtTime(.0001,t+.7);try{cw.s.stop(t+.75)}catch(_){}}}}catch(e){}try{if(cm){const v0=cm.volume;let q=0;const fo=setInterval(()=>{q++;cm.volume=Math.max(0,v0*(1-q/10));if(q>=10){clearInterval(fo);cm.pause()}},70)}}catch(e){}setTimeout(()=>{window._credOn=0;try{dispatchEvent(new Event("credoff"))}catch(e){}},800);setTimeout(()=>{o.remove();done&&done()},800)};
 o.querySelector(".crk").onclick=e=>{e.stopPropagation();end()};
 const imgs=[...t.querySelectorAll("img")];Promise.race([Promise.all(imgs.map(im=>im.complete?1:new Promise(r=>{im.onload=im.onerror=r}))),new Promise(r=>setTimeout(r,1500))]).then(go)}
// ✨ 이펙트 묶음: 누를 때 눌림, 창 튀어나오기, 반짝 스윕, 보상 파티클, 숫자 올라가기, 떠다니는 배경 효과
const FX=(()=>{let lx=innerWidth/2,ly=innerHeight/2;
 const css=`.fxp{scale:.93!important;transition:scale .08s ease-out!important}.fxu{transition:scale .32s cubic-bezier(.3,1.8,.5,1)!important}
.uiF,#wake .box,#buyQ>div,#ask .bx,#psm>div,#unlm>div,#rkP>div,#rkR>div{border:solid transparent!important;border-width:20px 18px 28px!important;border-image:url(ui_frame.webp) 54 50 76 50 fill / 20px 18px 28px stretch!important;background:none!important;box-shadow:none!important;border-radius:0!important;filter:drop-shadow(0 8px 14px rgba(40,25,10,.3))}
#amb i.pt{width:20px!important;height:20px!important;border-radius:0!important;background:url(fx_petal.webp) center/contain no-repeat!important}#amb i.nt{width:28px!important;height:28px!important;font-size:0!important;text-shadow:none!important;background:url(fx_note.webp) center/contain no-repeat!important;filter:drop-shadow(0 0 5px rgba(255,230,170,.9))}#amb i.lf{width:24px!important;height:24px!important;border-radius:0!important;background:var(--img) center/contain no-repeat!important}#amb i.sn{width:17px!important;height:17px!important;border-radius:0!important;box-shadow:none!important;background:url(fx_snow.webp) center/contain no-repeat!important;filter:drop-shadow(0 0 3px rgba(255,255,255,.9))}#amb i.bl{width:30px!important;height:46px!important;border-radius:0!important;background:url(fx_balloon.webp) center/contain no-repeat!important}#amb i.bl::after{display:none!important}
#amb i.gl{width:30px!important;height:11px!important;font-size:0!important;text-shadow:none!important}#amb i.gl::before{content:"";position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 14'%3E%3Cpath d='M2 11 Q10 1 20 9 Q30 1 38 11' fill='none' stroke='%233F4E60' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;opacity:.85;animation:glFlap .9s ease-in-out infinite}@keyframes glFlap{50%{transform:scaleY(.45) translateY(3px)}}
#amb i.sp{width:16px!important;height:16px!important;rotate:0deg!important;border-radius:0!important;box-shadow:none!important;background:url(fx_sparkle_cream.webp) center/contain no-repeat!important;filter:drop-shadow(0 0 4px rgba(255,245,200,.95))}
#amb i.rn{width:1.5px;height:20px;border-radius:1px;background:linear-gradient(rgba(255,255,255,0),rgba(235,245,255,.95));animation-name:ambRn}
#amb i.dr{width:7px;height:9px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.9),rgba(200,225,255,.35) 60%,rgba(200,225,255,.15));box-shadow:0 1px 2px rgba(60,80,110,.25);animation:ambDr linear infinite}
@keyframes ambDr{0%{transform:translateY(0);opacity:0}10%{opacity:.9}55%{transform:translateY(18px)}60%{transform:translateY(26px)}100%{transform:translateY(160px);opacity:0}}
#amb i.du{width:3px;height:3px;background:#FFE9B0;box-shadow:0 0 5px 1px rgba(255,220,150,.8);animation:ambDu ease-in-out infinite}
@keyframes ambDu{0%,100%{transform:translate(0,0);opacity:0}25%{opacity:.9}50%{transform:translate(var(--dx),-26px);opacity:.5}75%{opacity:.9}}
#amb i.sb{top:-30%;width:70px;height:170%;border-radius:0;rotate:-28deg;background:linear-gradient(90deg,rgba(255,245,215,0),rgba(255,245,215,.55),rgba(255,245,215,0));filter:blur(3px);animation:ambSb ease-in-out infinite}
@keyframes ambSb{0%,100%{opacity:.35}50%{opacity:.95}}
#amb i.pj{top:-2%;left:50%;width:150%;height:105%;margin-left:-75%;border-radius:0;clip-path:polygon(47% 0,53% 0,100% 100%,0 100%);background:linear-gradient(rgba(255,240,205,.6),rgba(255,240,205,.08) 85%);filter:blur(4px);animation:ambPj 3.2s steps(3) infinite}
@keyframes ambPj{0%{opacity:.7}33%{opacity:.95}66%{opacity:.8}}
#amb i.gw{top:-25%;left:50%;width:120%;height:70%;margin-left:-60%;background:radial-gradient(closest-side,rgba(255,215,150,.45),rgba(255,215,150,0));animation:ambSb 5s ease-in-out infinite}
#amb i.wm{width:7px;height:7px;background:radial-gradient(circle,rgba(255,225,160,.95),rgba(255,190,110,0) 70%);top:auto;bottom:-4%;animation-name:ambR}
#amb i.sw{top:auto;bottom:-10%;width:90px;height:130%;margin-left:-45px;border-radius:0;clip-path:polygon(44% 100%,56% 100%,100% 0,0 0);background:linear-gradient(0deg,var(--c),rgba(255,255,255,0) 90%);transform-origin:50% 100%;filter:blur(3px);animation:ambSw ease-in-out infinite;opacity:.85}
@keyframes ambSw{0%,100%{transform:rotate(var(--a0))}50%{transform:rotate(var(--a1))}}
#amb i.fw{width:150px;height:150px;margin:-75px 0 0 -75px;border-radius:0;background:url(fx_firework.webp) center/contain no-repeat;filter:hue-rotate(var(--h,0deg));animation:ambFw ease-out infinite}
@keyframes ambFw{0%,62%{transform:scale(.15);opacity:0}64%{opacity:1}85%{transform:scale(1.15);opacity:.9}100%{transform:scale(1.25) translateY(10px);opacity:0}}
#amb i.fl{inset:0;width:auto;height:auto;top:0;border-radius:0;background:radial-gradient(circle at 50% 30%,rgba(255,230,250,.35),transparent 60%);animation:ambFl 6s ease-out infinite}
@keyframes ambFl{0%,88%{opacity:0}90%{opacity:1}100%{opacity:0}}
#amb i.ry{top:-38%;left:50%;width:150vw;height:150vw;margin-left:-75vw;border-radius:0;background:url(fx_rays.webp) center/contain no-repeat;mix-blend-mode:screen;animation:fxRays 30s linear infinite;opacity:.55}
@keyframes fxRays{to{rotate:360deg}}
#wake.on::before{content:"";position:absolute;left:50%;top:50%;width:170vw;height:170vw;margin:-85vw 0 0 -85vw;background:url(fx_rays.webp) center/contain no-repeat;pointer-events:none;animation:fxRays 24s linear infinite,fxRin .6s ease-out both}#wake .box{position:relative;z-index:1}
@keyframes fxRin{from{opacity:0;scale:.4}to{opacity:.9;scale:1}}
#top .chip img.em{height:22px!important}#top .chip{border-image:none!important;border:0!important;background:none!important;box-shadow:none!important;filter:drop-shadow(0 1px 2px rgba(60,40,20,.35))}#top #drops{text-shadow:0 0 3px #fff,0 0 6px #fff}
#amb i.cf{width:20px!important;height:20px!important;border-radius:0!important;background:var(--img) center/contain no-repeat!important}#amb i.bm{width:120px!important;margin-left:-60px!important;filter:none!important;opacity:.75!important;background:url(fx_spot.webp) center top/100% 100% no-repeat!important}#amb i.pj{clip-path:none!important;filter:none!important;width:110%!important;margin-left:-55%!important;background:url(fx_spot.webp) center top/100% 100% no-repeat!important}
@keyframes fxPop{0%{scale:.72;opacity:0}55%{scale:1.05;opacity:1}78%{scale:.98}100%{scale:1}}
.modal.on .box,#tut.on .bx,#shopIn.on .bx,#buyQ>div,#rkP>div,#rkR>div,#endb.on .bx,#ask.on .bx,#psm.on>div,#unlm.on>div{animation:fxPop .42s cubic-bezier(.3,1.2,.5,1) both}
@keyframes fxToast{0%{opacity:0;translate:0 -10px;scale:.9}60%{opacity:1;translate:0 2px;scale:1.03}100%{translate:0 0;scale:1}}
#msg{animation:fxToast .34s ease-out}
.homeBtn{display:block!important;width:auto!important;min-width:128px;margin:10px auto 0!important;padding:9px 22px!important;border-radius:999px!important;border:2px solid rgba(107,78,56,.16)!important;background:#F3EADF!important;color:#6B4E38!important;font-weight:800!important;font-size:15px!important;line-height:1.2!important;font-family:inherit!important;box-shadow:0 2px 6px rgba(60,40,20,.15)!important;opacity:1!important;filter:none!important;border-image:none!important;text-align:center}.homeBtn:active{transform:scale(.96)}.fxShine{position:relative;overflow:hidden}#qsB::after,#intro .ib::after,.uiM::after,.uiB::after,#unlGo::after,#rkAll::after{border-radius:999px!important}.fxPill::after{border-radius:999px!important;inset:2px 3px!important}.fxShine::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.55) 50%,transparent 60%) no-repeat;background-size:250% 100%;background-position:160% 0;animation:fxSw2 3.6s ease-in-out infinite;pointer-events:none}@keyframes fxSw2{0%,55%{background-position:160% 0}100%{background-position:-60% 0}}

#wkT,#tH,#shT,.qn,#endb h2,#ct,#tut h3{text-shadow:0 2px 0 rgba(255,255,255,.85),0 4px 10px rgba(90,60,30,.18)}
.fxpt{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483600;will-change:transform,opacity}
#amb{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1}
#amb i{position:absolute;top:-6%;border-radius:50%;opacity:0;animation:ambF linear infinite}
#amb i.pt{width:10px;height:7px;border-radius:60% 40% 60% 40%;background:radial-gradient(circle at 35% 35%,#FFE3EC,#F6A9C0)}
#amb i.mo{width:4px;height:4px;background:#FFF6D8;box-shadow:0 0 8px 3px rgba(255,240,190,.7)}
#amb i.ff{width:5px;height:5px;background:#F6FFB0;box-shadow:0 0 10px 4px rgba(220,255,120,.75);top:auto;animation:ambFF ease-in-out infinite}
@keyframes ambF{0%{transform:translate(0,0) rotate(0);opacity:0}8%{opacity:.9}85%{opacity:.85}100%{transform:translate(var(--dx),112vh) rotate(var(--rt));opacity:0}}
@keyframes ambFF{0%,100%{transform:translate(0,0);opacity:0}20%{opacity:.95}50%{transform:translate(var(--dx),-60px);opacity:.4}80%{opacity:.95}}
#amb i.nt{width:auto;height:auto;border-radius:0;background:none;color:rgba(255,248,230,.9);font-size:18px;font-style:normal;font-weight:900;text-shadow:0 0 6px rgba(255,220,150,.8);top:auto;bottom:-8%;animation-name:ambR}
#amb i.cf{width:7px;height:11px;border-radius:2px}
#amb i.rn{width:1.5px;height:26px;border-radius:2px;background:linear-gradient(rgba(220,235,255,0),rgba(220,235,255,.75));top:-10%;animation-name:ambRn;animation-timing-function:linear}
#amb i.st,#amb i.sp,#amb i.lt{width:4px;height:4px;background:#FFFBE8;box-shadow:0 0 6px 2px rgba(255,250,220,.85);animation-name:ambTw;animation-timing-function:ease-in-out;opacity:.2}
#amb i.sp{width:5px;height:5px;border-radius:1px;rotate:45deg}
#amb i.lt{width:5px;height:5px}
#amb i.bb{width:10px;height:10px;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.95),rgba(200,235,255,.35) 45%,rgba(200,235,255,.1));border:1px solid rgba(255,255,255,.5);top:auto;bottom:-8%;animation-name:ambR}
#amb i.sh{width:90px;height:2px;border-radius:2px;background:linear-gradient(90deg,rgba(255,255,255,0),#fff);top:12%;left:70%;opacity:0;animation:ambSh 7s ease-in infinite}
@keyframes ambR{0%{transform:translate(0,0);opacity:0}10%{opacity:.9}85%{opacity:.8}100%{transform:translate(var(--dx),-105vh);opacity:0}}
@keyframes ambRn{0%{transform:translate(0,0) rotate(12deg);opacity:0}10%{opacity:.8}100%{transform:translate(-30px,112vh) rotate(12deg);opacity:.6}}
@keyframes ambTw{0%,100%{opacity:.15;transform:scale(.6)}50%{opacity:1;transform:scale(1.25)}}
@keyframes ambSh{0%,82%{opacity:0;transform:translate(0,0) rotate(-28deg)}86%{opacity:1}100%{opacity:0;transform:translate(-260px,140px) rotate(-28deg)}}
#amb i.bm{top:-10%;width:70px;height:120%;margin-left:-35px;border-radius:0;background:linear-gradient(rgba(255,240,200,.28),rgba(255,240,200,0) 85%);transform-origin:50% 0;animation:ambBm ease-in-out infinite;opacity:.8;filter:blur(2px)}
#amb i.gd{width:4px;height:4px;background:#FFD86A;box-shadow:0 0 6px 2px rgba(255,210,100,.8)}
#amb i.pg{width:14px;height:18px;border-radius:2px;background:#FFF9EE;box-shadow:0 1px 3px rgba(0,0,0,.15)}
#amb i.lf{width:12px;height:8px;border-radius:0 80% 0 80%}
#amb i.em{width:4px;height:4px;background:#FFB04A;box-shadow:0 0 8px 3px rgba(255,140,40,.8);top:auto;bottom:-4%;animation-name:ambR}
#amb i.bk{width:40px;height:40px;background:radial-gradient(circle,rgba(255,225,170,.45),rgba(255,225,170,0) 70%);animation-name:ambTw;animation-duration:5s!important}
#amb i.bl{width:20px;height:24px;border-radius:50% 50% 48% 48%;background:radial-gradient(circle at 35% 30%,#fff 0 8%,var(--c) 30%);top:auto;bottom:-10%;animation-name:ambR}
#amb i.bl::after{content:"";position:absolute;left:50%;top:100%;width:1px;height:18px;background:rgba(255,255,255,.7)}
#amb i.fs{top:0;width:1.5px;height:100%;border-radius:0;background:rgba(255,245,220,.35);animation:ambFs steps(1) infinite}
#amb i.fk{inset:0;width:auto;height:auto;border-radius:0;top:0;background:rgba(255,230,180,.06);animation:ambFk 2.6s steps(2) infinite;opacity:1}
#amb i.gl{width:auto;height:auto;left:-10%;border-radius:0;background:none;color:rgba(255,255,255,.95);font-size:22px;font-style:normal;font-weight:900;text-shadow:0 1px 2px rgba(0,0,0,.2);animation-name:ambGl;animation-timing-function:linear}
#amb i.sn{width:6px;height:6px;background:#fff;box-shadow:0 0 4px rgba(255,255,255,.9)}
#amb i.rb{width:6px;height:16px;border-radius:2px;background:linear-gradient(#FFE6A0,#E9B44C)}
@keyframes ambBm{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg)}}
@keyframes ambFs{0%{opacity:0}50%{opacity:.8}}
@keyframes ambFk{0%{opacity:.2}50%{opacity:1}}
@keyframes ambGl{0%{transform:translate(0,0);opacity:0}8%{opacity:1}50%{transform:translate(60vw,var(--dy))}92%{opacity:1}100%{transform:translate(125vw,0);opacity:0}}
#start{padding:15px 48px!important;font-size:19px!important}html body #start,html body #tB,html body #shopInB,html body #unlGo,html body .uiM{border:0 solid transparent!important;background:none!important;box-shadow:none!important;border-image:url(ui_btn_mint2.webp) 86 fill / 50% 26px stretch!important;color:#2C5A44!important;text-shadow:0 1px 0 rgba(255,255,255,.6)}
html body .ccb,html body .bqY,html body #rkY,html body #rvX,html body #rkAll,html body .uiB{border:0 solid transparent!important;background:none!important;box-shadow:none!important;border-image:url(ui_btn_brown.webp) 86 fill / 50% 24px stretch!important;color:#FFEBCB!important}
.pill,.chip{border:1.5px solid rgba(255,255,255,.9)!important;background:linear-gradient(#FFFDF8,#FFF4E4)!important;box-shadow:0 2px 0 rgba(190,150,110,.28),0 4px 10px rgba(60,40,20,.16)!important;border-image:none!important}
.chip{box-shadow:none!important;filter:drop-shadow(0 2px 3px rgba(60,40,20,.2))}
#lsk>i{box-shadow:none!important;border-radius:0!important;width:calc(var(--s)*2)!important;height:calc(var(--s)*4)!important;background:var(--img) center/contain no-repeat!important;rotate:var(--rot,0deg)}#lsk>i::before{content:"";position:absolute;left:50%;top:22%;width:300%;height:150%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,var(--c) 0,transparent 60%);opacity:.55;pointer-events:none}
#amb i.lt{width:10px!important;height:20px!important;border-radius:0!important;box-shadow:none!important;background:var(--img) center/contain no-repeat!important;filter:drop-shadow(0 0 3px var(--c,#FFB3CF)) drop-shadow(0 -2px 5px var(--c,#FFB3CF))}`;
 const st=document.createElement("style");st.textContent=css;(document.head||document.documentElement).appendChild(st);
 const SEL="button,.chip,.rb,.it,.tc2,.ccc,.setc,.vc,.stc,.mv,.tab,.o,[data-sfx]";
 addEventListener("pointerdown",e=>{lx=e.clientX;ly=e.clientY;const b=e.target.closest&&e.target.closest(SEL);if(!b||b.disabled)return;b.classList.remove("fxu");b.classList.add("fxp");const up=()=>{b.classList.remove("fxp");b.classList.add("fxu");setTimeout(()=>b.classList.remove("fxu"),340);removeEventListener("pointerup",up,true);removeEventListener("pointercancel",up,true)};addEventListener("pointerup",up,true);addEventListener("pointercancel",up,true)},{capture:true,passive:true});
 const SH=["#tB","#wkS","#qsB","#start","#shopInB","#rkY","#unlGo",".ccb",".bqY"];
 const shine=()=>{try{document.querySelectorAll(SH.join(",")).forEach(b=>{if(b.tagName!=="BUTTON"&&!b.matches(".ccb,.bqY"))return;b.classList.add("fxShine");try{const cs=getComputedStyle(b);if((cs.borderImageSource&&cs.borderImageSource!=="none")||parseFloat(cs.borderTopLeftRadius)<2)b.classList.add("fxPill")}catch(_){}})}catch(e){}};new MutationObserver(()=>{clearTimeout(shine._t);shine._t=setTimeout(shine,60)}).observe(document.documentElement,{childList:true,subtree:true});
 const FXI=["fx_sparkle_gold.webp","fx_heart.webp","fx_star.webp","fx_ball_blue.webp","fx_sparkle_mint.webp","fx_ball_yellow.webp"];let fxL=0;
 function burst(x,y,o){if(!fxL){fxL=1;FXI.forEach(u=>{const m=new Image();m.src=u})}o=o||{};if(document.hidden)return;x=x==null?lx:x;y=y==null?ly:y;const n=o.n||14,C=o.c||["#FFD25E","#FF9DB8","#9FD8FF","#C9A8FF","#fff"];
  for(let i=0;i<n;i++){const p=document.createElement("i");p.className="fxpt";const s=o.big?16+Math.random()*14:11+Math.random()*10,star=Math.random()<.6,im=(o.im||FXI)[i%(o.im||FXI).length];
   p.style.cssText+=`width:${s}px;height:${s}px;background:url(${im}) center/contain no-repeat;filter:drop-shadow(0 1px 2px rgba(80,50,20,.25))`;document.body.appendChild(p);
   const a=Math.random()*Math.PI*2,r=(o.big?70:40)+Math.random()*(o.big?90:50),dx=Math.cos(a)*r,dy=Math.sin(a)*r-(o.big?30:15);
   const rt=(Math.random()-.5)*(star?220:60);p.style.marginLeft=(-s/2)+"px";p.style.marginTop=(-s/2)+"px";p.animate([{transform:`translate(${x}px,${y}px) scale(.3) rotate(0)`,opacity:1},{transform:`translate(${x+dx*.75}px,${y+dy*.75}px) scale(1.1) rotate(${rt*.5}deg)`,opacity:1,offset:.35},{transform:`translate(${x+dx}px,${y+dy+20}px) scale(1) rotate(${rt*.8}deg)`,opacity:1,offset:.65},{transform:`translate(${x+dx}px,${y+dy+45}px) scale(.5) rotate(${rt}deg)`,opacity:0}],{duration:800+Math.random()*450,easing:"cubic-bezier(.2,.7,.3,1)"}).onfinish=()=>p.remove()}}
 function countTo(el,to,pre,suf){if(!el)return;pre=pre||"";suf=suf||"";const from=el._cv==null?to:el._cv;el._cv=to;if(from===to||document.hidden){el.textContent=pre+to.toLocaleString()+suf;return}
  const t0=performance.now(),d=Math.min(900,300+Math.abs(to-from)*2);cancelAnimationFrame(el._cr);const f=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3),v=Math.round(from+(to-from)*e);el.textContent=pre+v.toLocaleString()+suf;if(k<1)el._cr=requestAnimationFrame(f)};el._cr=requestAnimationFrame(f);
  try{el.animate([{scale:1},{scale:1.15},{scale:1}],{duration:380,easing:"ease-out"})}catch(e){}}
 // 돔 배경(bg_dome 720x1280)에서 객석 자리만 골라 화면 좌표(%)로 돌려줌
const AUDZ=[[0,.27,.40,.70,3],[.73,1,.40,.70,3],[.02,.98,.82,.985,4],[.16,.84,.575,.625,1]];
function audPos(cw,ch,y0){const s=Math.max(cw/720,ch/1280),dw=720*s,dh=1280*s,ox=(cw-dw)/2,oy=(ch-dh)/2,T=AUDZ.reduce((t,z)=>t+z[4],0);for(let k=0;k<12;k++){let r=Math.random()*T,z=AUDZ[0];for(const q of AUDZ){if((r-=q[4])<0){z=q;break}}const x=ox+(z[0]+Math.random()*(z[1]-z[0]))*dw,y=oy+(z[2]+Math.random()*(z[3]-z[2]))*dh;if(x>4&&x<cw-4&&y>(y0||0)&&y<ch-6)return [x/cw*100,y/ch*100]}return [50,90]}
const CHV=["ls_cherry","ls_cherry_b","ls_cherry_c","ls_cherry_d"],CHC=["#FFB3CF","#FF8FC0","#FFC9A8","#E79BFF"];
 function ambient(host,kind){if(!host)return;let a=host.querySelector(":scope>#amb");if(!a){a=document.createElement("div");a.id="amb";const ref=host.querySelector("#tod");ref&&ref.nextSibling?host.insertBefore(a,ref.nextSibling):host.appendChild(a)}
  if(a._k===kind)return;a._k=kind;a.innerHTML="";const R=(x,y)=>x+Math.random()*(y-x),P=(p,o)=>{for(const k in o)p.style.setProperty(k,o[k])};
  const add=(cls,n,f)=>{for(let i=0;i<n;i++){const p=document.createElement("i");p.className=cls;f(p,i);a.appendChild(p)}};
  const fall=(cls,n,d0,d1)=>add(cls,n,p=>{p.style.left=R(0,100)+"%";P(p,{"--dx":R(-60,60)+"px","--rt":R(-270,270)+"deg"});p.style.animationDuration=R(d0,d1)+"s";p.style.animationDelay=-R(0,d1)+"s";p.style.scale=R(.7,1.3).toFixed(2)});
  const rise=(cls,n,d0,d1)=>add(cls,n,p=>{p.style.left=R(3,97)+"%";P(p,{"--dx":R(-40,40)+"px"});p.style.animationDuration=R(d0,d1)+"s";p.style.animationDelay=-R(0,d1)+"s";p.style.scale=R(.7,1.2).toFixed(2)});
  const tw=(cls,n,y0,y1)=>add(cls,n,p=>{p.style.left=R(2,98)+"%";p.style.top=R(y0,y1)+"%";p.style.animationDuration=R(1.6,3.6)+"s";p.style.animationDelay=-R(0,4)+"s";p.style.scale=R(.6,1.3).toFixed(2)});
  const ff=n=>add("ff",n,p=>{p.style.left=R(5,95)+"%";p.style.bottom=R(12,55)+"%";P(p,{"--dx":R(-30,30)+"px"});p.style.animationDuration=R(4,8)+"s";p.style.animationDelay=-R(0,8)+"s"});
  const side=(cls,n,d0,d1)=>add(cls,n,p=>{p.style.top=R(8,40)+"%";P(p,{"--dy":R(-30,30)+"px"});p.style.animationDuration=R(d0,d1)+"s";p.style.animationDelay=-R(0,d1)+"s";p.style.scale=R(.6,1.1).toFixed(2)});
  const M={ff:()=>ff(9),mo:()=>fall("mo",7,13,21),notes:()=>rise("nt",7,8,13),confetti:()=>add("fw",4,(p,i)=>{p.style.left=R(12,88)+"%";p.style.top=R(6,30)+"%";P(p,{"--h":[0,40,180,260][i]+"deg"});p.style.animationDuration=R(3.5,5.5)+"s";p.style.animationDelay=-R(0,5)+"s"}),lights:()=>add("lt",28,(p,i)=>{const z=i%4;let x,y;if(z===0){x=R(1,19);y=R(40,72)}else if(z===1){x=R(81,99);y=R(40,72)}else{x=R(2,98);y=R(83,97)}p.style.left=x+"%";p.style.top=y+"%";p.style.animationDuration=R(1.6,3.6)+"s";p.style.animationDelay=-R(0,4)+"s";p.style.scale=R(.6,1.3).toFixed(2)}),sparkle:()=>tw("sp",10,8,70),bubbles:()=>rise("bb",9,7,12),
   stars:()=>{tw("st",20,2,40);add("sh",1,p=>{p.style.animationDelay=-R(0,7)+"s"})},pt:()=>fall("pt",8,11,19),
   beam:()=>add("bm",3,(p,i)=>{p.style.left=(18+i*28)+"%";p.style.animationDuration=R(5,8)+"s";p.style.animationDelay=-R(0,6)+"s"}),
   gold:()=>fall("gd",12,14,22),page:()=>fall("pg",5,12,18),leaf:()=>fall("lf",8,9,15),ember:()=>rise("em",12,4,7),bokeh:()=>tw("bk",9,15,75),
   balloon:()=>rise("bl",5,12,18),film:()=>{add("fs",2,p=>{p.style.left=R(10,90)+"%";p.style.animationDuration=R(1.5,3)+"s";p.style.animationDelay=-R(0,3)+"s"});add("fk",1,()=>{})},
   gull:()=>side("gl",4,14,22),snow:()=>fall("sn",16,10,18),ribbon:()=>fall("rb",10,8,13),
   rain:()=>{fall("rn",38,.7,1.2);add("dr",9,p=>{p.style.left=R(4,96)+"%";p.style.top=R(5,60)+"%";p.style.animationDuration=R(5,9)+"s";p.style.animationDelay=-R(0,9)+"s";p.style.scale=R(.7,1.3).toFixed(2)})},
   dust:()=>add("du",22,p=>{p.style.left=R(3,97)+"%";p.style.top=R(8,85)+"%";P(p,{"--dx":R(-24,24)+"px"});p.style.animationDuration=R(6,12)+"s";p.style.animationDelay=-R(0,12)+"s"}),
   lib:()=>{add("sb",3,(p,i)=>{p.style.left=(8+i*22)+"%";p.style.animationDuration=R(5,8)+"s";p.style.animationDelay=-R(0,6)+"s"});M.dust()},
   shop:()=>{add("gw",1,()=>{});M.dust()},
   proj:()=>{add("pj",1,()=>{});add("du",16,p=>{p.style.left=R(30,70)+"%";p.style.top=R(15,80)+"%";P(p,{"--dx":R(-20,20)+"px"});p.style.animationDuration=R(5,10)+"s";p.style.animationDelay=-R(0,10)+"s"});add("fs",1,p=>{p.style.left=R(20,80)+"%";p.style.animationDuration="2.2s"})},
   street:()=>{tw("bk",10,10,70);rise("wm",9,10,17)},
   night:()=>{tw("st",24,2,42);add("sh",3,(p,i)=>{p.style.left=(40+i*20)+"%";p.style.top=(6+i*7)+"%";p.style.animationDuration=(6+i*2.5)+"s";p.style.animationDelay=-R(0,8)+"s"})},
   finale:()=>{const cw=host.clientWidth||390,ch=host.clientHeight||844;add("lt",34,p=>{const q=audPos(cw,ch);p.style.left=q[0]+"%";p.style.top=q[1]+"%";p.style.animationDuration=R(1.6,3.6)+"s";p.style.animationDelay=-R(0,4)+"s";p.style.scale=(.75+q[1]/100*.6).toFixed(2)});fall("cf",18,7,12)}};
  (M[kind]||M.pt)();a.style.clipPath="";if(kind==="rain"){const im=host.querySelector("#bgimg"),cw=host.clientWidth,ch=host.clientHeight;if(im&&im.naturalWidth){const k=Math.max(cw/im.naturalWidth,ch/im.naturalHeight),ox=(cw-im.naturalWidth*k)/2,oy=(ch-im.naturalHeight*k)/2,x0=ox+im.naturalWidth*.385*k,y1=oy+im.naturalHeight*.385*k;a.style.clipPath=`inset(0 0 ${Math.max(0,ch-y1)}px ${Math.max(0,x0)}px)`}else a.style.clipPath="inset(0 0 62% 38%)"}
  a.querySelectorAll("i.cf").forEach((p,i)=>p.style.setProperty("--img",`url(fx_cf${i%6}.webp)`));a.querySelectorAll("i.bl").forEach((p,i)=>p.style.setProperty("--c",["#FF9DB8","#9FD8FF","#FFD86A","#B9F0A0","#C9A8FF"][i%5]));a.querySelectorAll("i.lf").forEach((p,i)=>p.style.setProperty("--img",`url(fx_${i%3==2?"leaf":"maple"}.webp)`));a.querySelectorAll("i.bl").forEach((p,i)=>p.style.filter=`hue-rotate(${[0,180,60,110,250][i%5]}deg)`);
  a.querySelectorAll("i.lt").forEach((p,i)=>{p.style.setProperty("--img",`url(${CHV[i%4]}.webp)`);p.style.setProperty("--c",CHC[i%4])});
  a.querySelectorAll("i.nt").forEach((p,i)=>p.textContent="")}
 const VFXP=[];setTimeout(()=>["fx_flash.webp","fx_ring.webp","fx_trail.webp"].forEach(u=>{const m=new Image();m.src=u;VFXP.push(m)}),1500);
 function vfx(src,x,y,w,h,kf,dur,rot){if(document.hidden)return;const m=document.createElement("img");m.src=src;m.alt="";m.style.cssText=`position:fixed;left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px;pointer-events:none;z-index:2147483500;${rot?`rotate:${rot}deg;`:""}`;document.body.appendChild(m);m.animate(kf,{duration:dur,easing:"cubic-bezier(.2,.7,.3,1)",fill:"forwards"}).onfinish=()=>m.remove();return m}
 function flash(x,y,s){s=s||280;const m=vfx("fx_flash.webp",x,y,s,s,[{transform:"scale(.2)",opacity:0},{transform:"scale(.9)",opacity:1,offset:.25},{transform:"scale(1.4)",opacity:0}],800);if(m)m.style.filter="saturate(1.6) drop-shadow(0 0 12px rgba(255,170,200,.9))"}
 function ring(x,y,s){s=s||150;const m=vfx("fx_ring.webp",x,y,s,s,[{transform:"scale(.15)",opacity:1},{transform:"scale(.9)",opacity:1,offset:.5},{transform:"scale(1.3)",opacity:0}],650);if(m)m.style.filter="saturate(1.8) brightness(.9) drop-shadow(0 0 4px rgba(90,200,255,.9)) drop-shadow(0 0 10px rgba(120,230,200,.8))"}
 
 return {burst,countTo,ambient,audPos,CHV,CHC,flash,ring}})();

window.YG={ldLabel,ldGo,FX,edgeBg,NEWS,DEVNEWS,RANK,useCtx,leave,backGuard,resetCtx,sfxKind,CSETS,weather,wxHTML,ROAD,ALLCLEAR,credits,ccPrice,ccWear,softAll,fadeAll,TOUR,tourText,tourFee,tourOpen,nxLb,VNm,SYN,SHOP,wallet,water,payShow,VFEE,dset,waitShow,dphoto,YJPIC,buzz,MV,SV,dday,today2,EMO,emoImg,emojify,HOODIE_ADULT,HSH,loopPts,seamless,loopSrc,LAST,DIARY,ro,owned,VER,SLOTS,VENUES,ITEMS,LEVELS,VSET,VG,EMPTY,today,addWater,grow,canGrow,toNext,prog,next,BGS,STAGES,NAMES,SLOT,load,save,sync,venueOpen,bgOpen,reqText,reqOk,stageIdx,setWear,layers,sfx,bindTap,ctx};
})();
try{YG.goShowMsg=w=>{const n=w.n||"",p=/공연장$/.test(n)?n:n+" 무대",f=YG.VFEE[w.venue]||0;return f>0?`${p}에 가자! 공연할 물방울이 다 모였어 💧`:`${p}에 가자! 바로 공연할 수 있어 🎤`}}catch(e){}
;(function(){try{if(window.__noBounce)return;window.__noBounce=1;const can=el=>{for(let e=el;e&&e!==document.documentElement;e=e.parentElement){const cs=getComputedStyle(e);if(/(auto|scroll)/.test(cs.overflowY)&&e.scrollHeight>e.clientHeight+1)return true;if(/(auto|scroll)/.test(cs.overflowX)&&e.scrollWidth>e.clientWidth+1)return true;if(e.tagName==="INPUT"||e.tagName==="TEXTAREA")return true}return false};document.addEventListener("touchmove",e=>{try{if(e.touches&&e.touches.length>1)return;if(!can(e.target)&&e.cancelable)e.preventDefault()}catch(_){}},{passive:false})}catch(_){}})();

// 사파리 돋보기(길게 눌렀을 때 글자 확대경)·두 번 눌러 확대 막기
(function(){try{const s=document.createElement("style");s.textContent='*,*::before,*::after{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent}input,textarea,[contenteditable]{-webkit-user-select:text!important;user-select:text!important}html,body{touch-action:manipulation}';(document.head||document.documentElement).appendChild(s)}catch(e){}})();

// 카드·창을 누른 채 끌어도 화면이 스크롤처럼 따라 움직이지 않게(스크롤 칸 안은 그대로 스크롤)
(function(){try{const sc=el=>{for(let n=el;n&&n!==document.body&&n!==document.documentElement;n=n.parentElement){const cs=getComputedStyle(n);if(/(auto|scroll)/.test(cs.overflowY+cs.overflowX)&&(n.scrollHeight>n.clientHeight+1||n.scrollWidth>n.clientWidth+1))return true}return false};document.addEventListener("touchmove",e=>{try{if(e.touches&&e.touches.length>1)return;const t=e.target;if(t&&t.closest&&t.closest("input,textarea,[contenteditable]"))return;if(!sc(t)&&e.cancelable)e.preventDefault()}catch(_){}},{passive:false});const st=document.createElement("style");st.textContent="html,body{overscroll-behavior:none}.modal,.card{overscroll-behavior:contain}";(document.head||document.documentElement).appendChild(st)}catch(e){}})();
// [미리보기 전용 진단] 화면 크기 표시 — 1.0.2에는 넣지 않음
(function(){try{const d=document.createElement("div");d.style.cssText="position:fixed;right:2px;bottom:2px;z-index:2147483647;background:rgba(0,0,0,.45);color:#ff0;font:600 8px/1.2 monospace;padding:1px 4px;border-radius:4px;pointer-events:none;white-space:nowrap;opacity:.7";const u=()=>{let sw="?",sh="?";try{sw=screen.width;sh=screen.height}catch(e){}const de=document.documentElement;d.textContent="w"+innerWidth+"x"+innerHeight+" c"+de.clientWidth+"x"+de.clientHeight+" s"+sw+"x"+sh+" r"+devicePixelRatio+" "+(navigator.standalone?"앱":"웹")+" duo:"+(de.classList.contains("duo")?"O":"X")};const go=()=>{(document.body||de).appendChild(d);u();setInterval(u,1000)};document.readyState==="loading"?addEventListener("DOMContentLoaded",go):go()}catch(e){}})();
