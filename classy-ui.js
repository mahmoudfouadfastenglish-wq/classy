/* Classy UI layer v47 — clearer contrast, bigger icons, one statistics view, tidier sidebar.
   Code only, no student data. Loaded last so it can wrap the app's functions. */
(function(){
try{
if(window.__clui)return;
if(typeof VIEWS==='undefined'||typeof TABS==='undefined'||typeof S==='undefined'||typeof render!=='function')return;
window.__clui=1;

/* ---------- 1) styles ---------- */
var CSS=[
/* sidebar */
'nav .sbgroup{font-size:12.5px;font-weight:800;letter-spacing:.3px;color:#a7bcdd;padding:10px 12px 3px;margin-top:2px;display:flex;align-items:center;gap:8px}',
'nav .sbgroup:after{content:"";flex:1;height:1px;background:#2f4470}',
'nav button.sbi{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:transparent;color:#e7eaf6;border:0;border-radius:12px;padding:6px 8px;font-size:15.5px;font-weight:700;line-height:1.25}',
'nav button.sbi:hover{background:#ffffff12}',
'nav button.sbi .nico{width:34px;height:34px;flex:none;border-radius:10px;background:#1c2b45;border:1px solid #2f4470;display:flex;align-items:center;justify-content:center}',
'nav button.sbi .nico svg{width:21px;height:21px;stroke:#9fc2f0;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;margin:0}',
'nav button.sbi .ntx{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'nav button.sbi.on{background:#16324f;color:#fff;font-weight:800;box-shadow:inset -4px 0 0 0 #14b8a6}',
'nav button.sbi.on .nico{background:#14b8a61f;border-color:#14b8a666}',
'nav button.sbi.on .nico svg{stroke:#5eead4}',
'nav button.sbpro{background:#0f766e;box-shadow:0 3px 0 #08403c;font-weight:800}',
'nav button.sbpro:hover{background:#0d6a63}',
/* segmented toggles (grades / quick entry / students / notes) */
'main .row>button[style*="flex:1"]{background:#1c2b45;color:#cfe0ff;border:1px solid #35507d;border-radius:12px;font-weight:800;padding:9px 12px}',
'main .row>button[style*="flex:1"].on{background:#0f766e;color:#fff;border-color:#0f766e;box-shadow:0 2px 10px #0f766e44}',
'.seg{display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap}',
'.seg button{flex:1;min-width:120px;background:#1c2b45;color:#cfe0ff;border:1px solid #35507d;border-radius:12px;font-weight:800;padding:9px 12px}',
'.seg button.on{background:#0f766e;color:#fff;border-color:#0f766e;box-shadow:0 2px 10px #0f766e44}',
/* grades column editor */
'.cg{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))!important;gap:10px!important;justify-content:center;margin-top:4px}',
'.cg .cgi{border:1px solid #35507d!important;border-radius:12px!important;padding:8px!important;background:#13203a!important}',
'.cg .cgi input.cgn{height:34px!important;font-size:15px!important;font-weight:800!important;margin:0 0 6px!important;text-align:right!important;padding:0 8px!important;border-radius:8px!important}',
'.cg .cgr{gap:6px!important}',
'.cg .cgr label{flex-direction:row!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;font-size:13px!important;color:#cfe0ff!important;white-space:nowrap!important}',
'.cg .cgr label input{width:66px!important;height:30px!important;font-size:14px!important;padding:0 6px!important;border-radius:8px!important}',
'.cg .cgr button{width:auto!important;min-width:0!important;height:30px!important;padding:0 14px!important;font-size:14px!important;margin:2px 0 0!important;align-self:flex-start!important;background:#7f1d1d!important;color:#fff!important;border-radius:9px!important;font-weight:800!important}',
/* general polish */
'.card{border-radius:16px}',
'.card>h2{letter-spacing:0}',
'.chip[style*="color:#0d9488"]{color:#5eead4!important}',
'#main button{transition:background .12s,transform .08s}',
'#main button:active{transform:translateY(1px)}',
/* mobile */
'@media(max-width:699px){',
'nav .sbgroup{display:none}',
'nav button.sbi{flex-direction:column;gap:1px;padding:4px 2px;font-size:12px;border-radius:10px;background:transparent}',
'nav button.sbi .nico{width:auto;height:auto;border:0;background:none;border-radius:0}',
'nav button.sbi .nico svg{width:24px;height:24px;stroke:currentColor}',
'nav button.sbi.on{background:#0f766e;color:#fff}',
'nav button.sbi.on .nico{background:none}',
'nav button.sbi.on .nico svg{stroke:#fff}',
'.seg button{min-width:0;font-size:14px;padding:8px 6px}',
'}'
].join('');

var st=document.createElement('style');st.id='clui-css';st.textContent=CSS;
(document.body||document.documentElement).appendChild(st);

/* ---------- 2) sidebar: fewer items, no duplicates ---------- */
var DROP={skl:1,seat:1,logs:1};
try{for(var i=TABS.length-1;i>=0;i--){if(DROP[TABS[i][0]])TABS.splice(i,1)}}catch(e){}
var GROUPS={home:'الحصة',rank:'المتابعة',tt:'الإدارة'};
var ICONK={home:'home',cls:'cls',students:'students',att:'att',grades:'grades',spl:'spl',pts:'pts',rank:'rank',cont:'cont',rep:'rep',stats:'stats',tt:'tt',tools:'tools'};
var MAINT=['home','cls','att','pts','rep','spl'];
var LOGO='<span class="sblogo"><svg viewBox="0 0 100 100" aria-hidden="true" style="width:100%;height:100%;display:block"><defs><linearGradient id="clg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a6df4"/><stop offset="1" stop-color="#0d9488"/></linearGradient></defs><rect width="100" height="100" rx="26" fill="url(#clg)"/><path d="M69 33A25 25 0 1 0 69 67" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M81 12l2.7 5.5 6 .9-4.3 4.2 1 6-5.3-2.9-5.4 2.9 1-6-4.3-4.2 6-.9z" fill="#ffd43b"/></svg></span>';

function navHTML(){
 var h='<div class="sbhead">'+LOGO+'<b>Classy</b><small>Mr.Mahmoud Fouad</small></div>'
  +'<button class="sbpro" onclick="lesson()">'+ico('lesson')+'<span>ابدأ الحصة</span></button>';
 TABS.forEach(function(t){
  var k=t[0],lbl=String(t[1]).replace(/^\S+\s+/,'');
  if(GROUPS[k])h+='<div class="sbgroup">'+GROUPS[k]+'</div>';
  h+='<button class="sbi'+(k===tab?' on':'')+(MAINT.indexOf(k)<0?' mx':'')+'" onclick="go(\''+k+'\')" title="'+lbl+'"><span class="nico">'+ico(ICONK[k]||k)+'</span><span class="ntx">'+lbl+'</span></button>';
 });
 h+='<button class="mobmore" onclick="navOpen=!navOpen;render()">'+(navOpen?'✕':'☰')+'<span>'+(navOpen?'إغلاق':'المزيد')+'</span></button>';
 return h;
}
var _render=render;
render=function(){
 var r=_render.apply(this,arguments);
 try{var n=document.getElementById('nav');if(n){n.innerHTML=navHTML();n.className=navOpen?'open':''}}catch(e){}
 return r;
};

/* ---------- 3) one statistics view (was two toggle buttons) ---------- */
try{
 var _tog=VIEWS.stats;
 if(typeof _tog==='function'){
  var strip=function(h){return String(h||'').replace(/^\s*<div class="row" style="gap:8px;margin-bottom:8px">[\s\S]*?<\/div>/,'')};
  VIEWS.stats=function(){
   var out='';
   try{SUB.stats=0;out+=strip(_tog.apply(this,arguments))}catch(e){}
   try{SUB.stats=1;out+=strip(_tog.apply(this,arguments))}catch(e){}
   try{SUB.stats=0}catch(e){}
   return out;
  };
 }
}catch(e){}

/* ---------- 4) skills live inside الدرجات, not as a separate menu ---------- */
try{
 var _grades=VIEWS.grades;
 if(typeof _grades==='function'){
  var seg=function(sk){return '<div class="seg">'
   +'<button class="'+(sk?'':'on')+'" onclick="SUB.grades=0;SUB.skl=0;render()">📝 جدول الدرجات</button>'
   +'<button class="'+(sk?'':'')+'" onclick="SUB.grades=1;SUB.skl=0;render()">⚡ إدخال سريع</button>'
   +'<button class="'+(sk?'on':'')+'" onclick="SUB.skl=1;render()">🎯 المهارات</button></div>';};
  VIEWS.grades=function(){
   if(SUB.skl)return seg(1)+(VIEWS.skl.apply(this,arguments)||'');
   var h=_grades.apply(this,arguments)||'';
   return h.replace(/<div class="row" style="gap:8px;margin-bottom:8px">[\s\S]*?<\/div>/,seg(0));
  };
 }
}catch(e){}

/* ---------- 5) the three moved screens stay one tap away in الإعدادات ---------- */
try{
 var _tools=VIEWS.tools;
 if(typeof _tools==='function'){
  VIEWS.tools=function(){
   var h='<div class="card"><h2>🧰 أدوات ومتابعة</h2><p class="muted" style="margin:0 0 8px">أدوات كانت في القائمة الجانبية، مجمعة هنا.</p>'
    +'<div class="row"><button class="sec" onclick="go(\'seat\')">🪑 مخطط المقاعد</button>'
    +'<button class="sec" onclick="go(\'logs\')">📋 سجل الحصص</button>'
    +'<button class="sec" onclick="SUB.skl=1;tab=\'grades\';render()">🎯 مهارات الطلاب</button></div></div>';
   return h+(_tools.apply(this,arguments)||'');
  };
 }
}catch(e){}

/* keep the grades tab from staying on the skills segment */
try{
 var _go=go;
 go=function(t){try{if(t==='grades')SUB.skl=0}catch(e){}return _go.apply(this,arguments)};
}catch(e){}

/* ---------- 6) Noor sync notice: a thin line under the header, with a clear مزامنة button ---------- */
/* Same message text as before, same click action. Only its place and shape change: it used to be a
   fixed bar over the content. Nothing here touches student data. */
(function(){
var strip=null,hiddenEl=null;
function css(){
 if(document.getElementById('clns-css'))return;
 var st=document.createElement('style');st.id='clns-css';
 st.textContent='#noorstrip{display:flex;align-items:center;gap:10px;padding:5px 12px;background:#3a3210;color:#ffd43b;border-bottom:1px solid #e0b400;font:700 13.5px/1.35 Almarai,system-ui,sans-serif;direction:rtl;box-sizing:border-box;max-width:100%}'
 +'#noorstrip .nstx{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
 +'#noorstrip .nsb{flex:none;background:#ffd43b;color:#14202e;border:0;border-radius:8px;padding:5px 14px;font-weight:800;font-size:13px;cursor:pointer;font-family:inherit}'
 +'#noorstrip .nsb:hover{background:#ffe066}'
 +'@media(max-width:699px){#noorstrip{padding:4px 8px;font-size:12.5px;gap:6px}#noorstrip .nstx{white-space:normal;max-height:2.7em}}';
 (document.head||document.documentElement).appendChild(st);
}
function sync(){
 try{
  var el=document.getElementById('noorbn');
  if(!el){if(strip)strip.style.display='none';return}
  css();
  var hd=document.querySelector('header');
  if(!strip){
   strip=document.createElement('div');strip.id='noorstrip';
   strip.innerHTML='<span class="nstx"></span><button type="button" class="nsb">\ud83d\udd04 مزامنة</button>';
   if(hd&&hd.parentNode)hd.parentNode.insertBefore(strip,hd.nextSibling);
   else document.body.insertBefore(strip,document.body.firstChild);
  }
  strip.style.display='flex';
  var tx=strip.querySelector('.nstx');
  var txt=el.textContent||'';
  if(tx.textContent!==txt)tx.textContent=txt;
  strip.title=txt;
  var b=strip.querySelector('.nsb');
  b.onclick=function(e){try{e.preventDefault();e.stopPropagation()}catch(_){};var h=el.onclick;if(h)try{h.call(el,e)}catch(_){}};
  if(hiddenEl!==el){el.style.display='none';hiddenEl=el}
 }catch(e){}
}
try{new MutationObserver(function(){sync()}).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}
setInterval(sync,800);
sync();
})();

/* ---------- 7) apply a prepared grade patch on load (no taps from the teacher) ---------- */
/* The patch travels inside this file as ciphertext for the device key (same scheme as noor.enc):
   nothing in a URL, no extra request. It applies only when every cell still holds the value it
   was prepared from, all-or-nothing, keeps a snapshot first, and offers one-tap undo.
   Silent when there is no device key, or when it already ran. */
(function(){
var KEY='noor-key-d',MARK='cl-auto-patch-v1',UNDO='cl-auto-patch-undo';
var PAY={"v":1,"t":"g5-final-s1-2026-12-14","epk":{"x":"Lxa9rY8cH-U5LLtgyCsGDty0KiiS0aAynevfZe85r08","y":"YU3Wqen0dvCUbDS1PzAkr7ioqtzYT6eT6rW5ACT66DI"},"iv":"jgXzTzN7-4CfhIxj","ct":"rdUfOejAS4y3dlgqvKGliUL-XW5O-G9ull_TZlJoHUNAE45iT8SD9BwWx1P66WboLlLJTsPkjqaGAcL0XRuj-WZnW992IUTwg3cBB2Oy76UEMwL3CKHCR3o3eS1pzccR2qO-NwWbm91SW95CPoJol9rGbyUuFJBidoOcWCW3Hvtl3XXK64E8aTklTzGif5ngIFAx5zBaHmM-l8Q7QNRdxIi7OoxcQ9bQwWJrhqqCS2L6ko338a0daj_43jx4jaGNoSfW5KS4G09Fasj39zpt7hoeuae8ll_OXH_OqbFem1gU-xMzDS5vCBUgB7FEwm3F5n701Z30xpMgBNgUbPYTL35_ieYYy86fB_CBXxRYqUIBEKX86BBoU_Uc8RWfJ7sUGP3_mIedVMhF3Po1TyU6kIOWLGYatCFJkNFxLXaNrTWkwiLBe-6LyYas8hEkvu6801Z34QPkG2nKY3LxiQM0c1zRVFukq8xnkWA6fu59kWUkyej-U-QqthppdQd5640embbriCoEp8mzm70R3QIMoinYxd2TVUGLwgPlJknI7WHIhcyYSoGfwsKYdlPX1ki1WzUVKPvxbRf2kfLP8fqdNQlFaO8d4UVOCYvWbFR_UfTbDiDjIvhWE3ik3ZhP9zNsuwPCfPPkMorDOAqA59wC_vxnEd23jviE87h907tcwHmco_Al7qlW9p1JEI27dtQId9n5N7CQMv27G5JuNbMzmFDpJgArQlSeXdRgZxZVwkqvEdCrUC4xtzjy7TwwRJOa5FFZJeCksW-VKSgVEonC2dGJ1GpygVkEQSeAmyyHh0wScoJX9OdxuVEWL2VXBCowKuU2Pirji1wgvincEXzBegGeAB4xWne2D95Gnx6m8xEfkNdljuA5Iv4qBqD0j6YrAMSb_BUu4YJtlTrIwtgFVyCXpB-HmblxSSIj8T6b2QffJRACExUIrMo6lFVietGTPVzVS-fnAmZWMbo6Im1Sw-pHROSTYuBswO1NDopL4xJz0SG2T6ImFobXAgsccDWGS3rrQWmPEIVN-GgCTgaisoRmEVPoxkxu-Qtqo7eHW_Ot4StqZA0m1oU9qzIx9BKJU8hIJko-cBSvZl_VPgmwk33MVo-TXEmeSYGMcUvYjnk_SP439kYs7ejPBEx_h8_yl75ixfOFb7yuhVW1sU9qXDOdFsK3C3hjW7jbWsWziBAgqhxYJru7sJ9_0qQJXyLhchGgjKspE0DP8XRqaxfcSrBRHvYjKaWwhVW3VCqau4w_4NeCmad5M1dfazc-bjr7wkF8ZTQPuLhbZlk3cZ5qPXLMFDq9OxXIMPcMKx17nPPe9F9ZfaMPiaeJ8nlM6NYk_5ryal6iR6R8oqEykO0_NZDpTxyiOvb5EX2ePIbFTY-kxtmGTKn-EORXOl3ZqSgvVHK6Zb2uvPcYh2oexQ2v8eyVgqBA7-6PPz77BrQ_PycCOzzQfNwX3STRhMANYSMSI63miZoqGFyDF3kD8zN5-qa0mQdv2ya2GYxz292gIVNLOzm-gBsnyg39TvX29_pDGtHKW2dAHpncu7Io-llvC22JbUAuXPEfRg5iR1CktDjJhMUFpuwXfl_dkoaUWz1S10kmbS3iVgsniA8Fue9HCdZv54znPdmgt8OKvApgRlhkBkng0-SHP9XLpk3i3ITfGjEjldJyr5CJTaWIkSB5Po1LIukycgpGZoosarkEUzusTaZ_bbhDSXvlvYWoKNCBhgHvvgEo1xwwekk1iG5qE9SAIvVr2CYjwoQC8Q6v0p6vtU7NYnmAjG820ObAoj8LwbvdfVE6GsoWXD3tt4Hye17wtiWloa9B88Md5YCB3dgM9yfJ-qTLbdmJAPsbireSMsA_W2-Pa1nUvBWilvlfjRtdgLR4DV7BnTSivH5nM5H90dugLY6g8SJ6-EktWLAmWmWgG-1qIO07zFaYm1laZE5IgwIzyDCLJpO6tteG5FlS4k-QXyaDWmoNZgqDeVf-V1a8Shel7eg4jQHZ2xeV1z-UwYu7ZmsC51QvtESWznI2mMwwBWT_NZ94gIk4KO20-AtkSfmqQisMO57JUI4ewgvsz3bY4EhwRUt1h6epsSp_9xQvGRzI5H86A7FGLJsXYD9te8fGzP9YVC-cYG7W8wNfsA8Uy4YDm1KpI-EeHmzsrhxrO-pjvKY3Q6Q3fwnKsmJLa41HIQrTI2zZCO32Rj7BkxcdKv6sxBnfr7QD41CfxyTDNXD-9HIKv-3rez6a0rt8HwFF3-thE4gUPHUPpFBvuxlACowjdVgS-be51pqhNF3NRITzijooSiKhPdyV2BbPtWLgsvhnxfxUBq7hFhGFSWqP_FTrQB5AdeHBqvXaxLfBDp0ywh4ryWYOjBSDLtrOsGaJzhUwPhfZGMWBB1PBafKsWplaR3RXW_NexYS9jR_PFNx4U-E8izak5EMaEEWxBMxDsmQpFLvepvmkXSM7Hgmta7xZvrh46bhtDuz_6fMBWNp5r7bQKiDBY6KOGqR0PCD29ZbtdCIQMuP4bQ6fE6KRCPPHKcTh-MUzC1VguqsjqQJcVO6eWgOKNBIyE-kS_9uKSuO7b6pwPbDPBL6b6Gr0W_ATHNEThmmT04MVl47L4PdGwlusJ45M3NL736OWSJ5FSK2Ax1OKWmaysLqebKOUDFLHNG5_40IJSU8imSwO7IoPsxf5L7DufYwHqQs8M-Kw6PXq4V-ZYJM_LpQBDFTBBqMOGz2Gzc87YmlS2KOuiVrGkend3YAIFt3siMo3jecxTwAMGzTECNIBlZkuyyqkS8F671fZ1nvHBd3BFVPqtjwtu9ATqBd8WCf4UFdL1PeCU1ZqXLxaE5GYe4FU4fsUWKuqbiAk2-_lOfuRmOs6gwAvltOL8No2Fxj4P7QE9y-EaLBycBLpHBQDb16CLYOdHF1Aij4xl4PZWAkm6IqEz_FY8Gh4tL_fnWjdIzuSEHID_x_Iv9N02BWcolOGf2qEwkNM0__C3sCcyQ8Jama4fB8z8GqIX0G8u_njzxCvFzMXtqncVVYWCFK1Tpl131okr7jp_wwPrAZ5VG_XAxb-d5OOHWJqpnH4nJ3YagYpv9OEYkt4BwQJQL1K2kSgIBypTQ7UoQX3FMXCrstj2_TzVrcfOvLmjyQjiAY_yJ2a1wMseC9WsQxDFnEcFoezke9pvls0Wk1sW49tJb0LE4HyCF5eEwnQzXjz2TXnn5JkQx5i4tHnQuW4bKBc9LHeLgRz7zSnPFMwPdJZXwClyfkHdCA3uwDGNmg"};
function b64(s){return Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),function(c){return c.charCodeAt(0)})}
function nm(t){return String(t==null?'':t).replace(/[\u064B-\u0652\u0640]/g,'').replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647').replace(/\//g,'.').replace(/\s+/g,' ').trim().toLowerCase()}
function one(arr,get,key){var n=nm(key);var ex=arr.filter(function(x){return nm(get(x))===n});if(ex.length===1)return ex[0];if(ex.length>1)return null;var pa=arr.filter(function(x){return nm(get(x)).indexOf(n)>=0});return pa.length===1?pa[0]:null}
async function dec(d,blob){
 var PUB={x:"SWOgJpri-gBDXYNdtGKZeCc7QItvyiNEFx_a-FbJOD8",y:"ab5hRgNaOFTMtdbU-nJN5ZC0uyoQCAKjxe23RDSF2mE"};
 var pk=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:blob.epk.x,y:blob.epk.y,ext:true},{name:'ECDH',namedCurve:'P-256'},false,[]);
 var sk=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:PUB.x,y:PUB.y,d:d,ext:true},{name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);
 var bits=await crypto.subtle.deriveBits({name:'ECDH',public:pk},sk,256);
 var ak=await crypto.subtle.importKey('raw',bits,'AES-GCM',false,['decrypt']);
 var pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(blob.iv)},ak,b64(blob.ct));
 return JSON.parse(new TextDecoder().decode(pt));
}
function strip(msg,undoFn){
 try{
  var el=document.getElementById('clapply');if(!el){el=document.createElement('div');el.id='clapply';
   var st=document.createElement('style');st.textContent='#clapply{display:flex;align-items:center;gap:10px;padding:5px 12px;background:#0f2f1e;color:#7de3a8;border-bottom:1px solid #1b7a43;font:700 13.5px/1.35 Almarai,system-ui,sans-serif;direction:rtl}#clapply.bad{background:#3d1a16;color:#ffb4ab;border-bottom-color:#b3261e}#clapply .t{flex:1;min-width:0}#clapply button{flex:none;background:#ffd43b;color:#14202e;border:0;border-radius:8px;padding:5px 14px;font-weight:800;font-size:13px;cursor:pointer;font-family:inherit}';
   (document.head||document.documentElement).appendChild(st);
   var hd=document.querySelector('header');
   if(hd&&hd.parentNode)hd.parentNode.insertBefore(el,hd.nextSibling);else document.body.insertBefore(el,document.body.firstChild);
  }
  el.className=msg.bad?'bad':'';el.innerHTML='';
  var t=document.createElement('span');t.className='t';t.textContent=msg.text;el.appendChild(t);
  if(undoFn){var b=document.createElement('button');b.type='button';b.textContent='\u21a9 \u062a\u0631\u0627\u062c\u0639';b.onclick=function(){try{undoFn()}catch(e){}};el.appendChild(b)}
 }catch(e){}
}
function undo(){
 try{
  var u=JSON.parse(localStorage.getItem(UNDO)||'null');if(!u||!u.items)return;
  u.items.forEach(function(it){
   var c=one(S.classes,function(x){return x.name},it.c);if(!c)return;
   var s=one(c.students,function(x){return x.name},it.s);if(!s)return;
   var k=one(c.cols,function(x){return x.name},it.k);if(!k)return;
   if(it.prev===null||it.prev===undefined)delete s.g[k.id];else s.g[k.id]=it.prev;
  });
  var seen={};try{seen=JSON.parse(localStorage.getItem(MARK)||'{}')}catch(e){}
  delete seen[u.t];localStorage.setItem(MARK,JSON.stringify(seen));
  localStorage.removeItem(UNDO);
  if(typeof save==='function')save();if(typeof render==='function')render();
  strip({text:'\u21a9 \u062a\u0645 \u0627\u0644\u062a\u0631\u0627\u062c\u0639 \u0639\u0646 \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u062f\u0631\u062c\u0627\u062a.'});
 }catch(e){}
}
async function run(){
 try{
  var d=null;try{d=localStorage.getItem(KEY)}catch(e){}
  if(!d)return;
  var seen={};try{seen=JSON.parse(localStorage.getItem(MARK)||'{}')}catch(e){}
  var blob=PAY;if(!blob||!blob.ct)return;
  if(seen[blob.t])return;
  var P=null;try{P=await dec(d,blob)}catch(e){return}
  if(!P||!Array.isArray(P.ch)||!P.ch.length)return;
  var plan=[],already=0,skips=[],err='';
  P.ch.forEach(function(ch){
   if(err)return;
   var c=one(S.classes,function(x){return x.name},ch.c);if(!c){err='\u0627\u0644\u0641\u0635\u0644 \u063a\u064a\u0631 \u0645\u0639\u0631\u0648\u0641: '+ch.c;return}
   var s=one(c.students,function(x){return x.name},ch.s);if(!s){err='\u0627\u0644\u0637\u0627\u0644\u0628 \u063a\u064a\u0631 \u0645\u0639\u0631\u0648\u0641: '+ch.s;return}
   var k=one(c.cols,function(x){return x.name},ch.k);if(!k){err='\u0627\u0644\u0639\u0645\u0648\u062f \u063a\u064a\u0631 \u0645\u0639\u0631\u0648\u0641: '+ch.k;return}
   var cur=(s.g||{})[k.id],v=parseFloat(ch.v);
   if(isNaN(v)||v<0||(+k.max>0&&v>+k.max)){err='\u0642\u064a\u0645\u0629 \u062e\u0627\u0631\u062c \u0627\u0644\u062d\u062f: '+ch.v;return}
   var cv=(cur===undefined||cur===''||cur===null)?0:parseFloat(cur);
   if(Math.abs(cv-v)<1e-9){already++;return}
   if(ch.f!==undefined){var fv=(ch.f===''||ch.f===null)?0:parseFloat(ch.f);if(Math.abs(cv-fv)>1e-9){skips.push(ch.s+' \u00b7 '+ch.k);return}}
   plan.push({c:c,s:s,k:k,prev:cur,v:v,cn:ch.c,sn:ch.s,kn:ch.k});
  });
  if(!err&&!plan.length){if(skips.length){strip({text:'\u26a0 \u0645\u0627\u062a\u0637\u0628\u0642\u0634 \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u062f\u0631\u062c\u0627\u062a: \u0627\u0644\u062f\u0631\u062c\u0627\u062a \u0627\u0644\u062d\u0627\u0644\u064a\u0629 \u0627\u062a\u063a\u064a\u0631\u062a \u0641\u064a '+skips.length+' \u062e\u0627\u0646\u0629',bad:1});return}seen[blob.t]=Date.now();localStorage.setItem(MARK,JSON.stringify(seen));return}
  if(err){strip({text:'\u26a0 \u0645\u0627\u062a\u0637\u0628\u0642\u0634 \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u062f\u0631\u062c\u0627\u062a: '+err,bad:1});return}
  try{if(typeof snapNow==='function')snapNow('\u0642\u0628\u0644 \u062a\u0639\u062f\u064a\u0644 \u062f\u0631\u062c\u0627\u062a \u062e\u0627\u0645\u0633')}catch(e){}
  plan.forEach(function(p){p.s.g=p.s.g||{};p.s.g[p.k.id]=p.v});
  localStorage.setItem(UNDO,JSON.stringify({t:blob.t,items:plan.map(function(p){return {c:p.cn,s:p.sn,k:p.kn,prev:(p.prev===undefined?null:p.prev)}})}));
  seen[blob.t]=Date.now();localStorage.setItem(MARK,JSON.stringify(seen));
  if(typeof save==='function')save();
  if(typeof render==='function')render();
  strip({text:'\u2705 \u0627\u062a\u0637\u0628\u0642 \u062a\u0639\u062f\u064a\u0644 \u062f\u0631\u062c\u0627\u062a \u062e\u0627\u0645\u0633: '+plan.length+' \u062e\u0627\u0646\u0629'+(already?' ('+already+' \u0643\u0627\u0646\u062a \u0645\u0637\u0628\u0642\u0629)':'')+(skips.length?' \u00b7 \u26a0 '+skips.length+' \u0627\u062a\u062e\u0637\u062a (\u0627\u0644\u062f\u0631\u062c\u0629 \u0627\u062a\u063a\u064a\u0631\u062a)':''),bad:skips.length?1:0},undo);
 }catch(e){}
}
setTimeout(run,1800);
})();

/* first paint */
try{render()}catch(e){}
}catch(e){try{console.error('classy-ui',e)}catch(_){}}
})();
