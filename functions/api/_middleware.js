// gift 주소(미리보기 환경)는 GIFT_DB를 우선 사용
export async function onRequest(ctx){const e=ctx.env;try{const h=new URL(ctx.request.url).hostname;if(e&&e.GIFT_DB&&(h.startsWith("gift.")||!e.DB))e.DB=e.GIFT_DB}catch(_){}return ctx.next()}
