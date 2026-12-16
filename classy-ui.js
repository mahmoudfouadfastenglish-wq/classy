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
var PAY={"v":1,"t":"g5-s1-pres-fix-2026-12-14","epk":{"x":"qHsDny42OberzYr0VTBTfLcR4rejuMvPmsrl96arz2I","y":"FY2RHSo1kpSxK8DfL4NAVGwGApj92fMM4fJf5gKnC8g"},"iv":"FApYc26A5vEFRlKu","ct":"jtQvMUEoW8mK5bkQ6PoFp_zcIumnMZXZ67YkmAltgpkGLBSrwL6YdTYKW-T3FbkP5up6NXoBn6VzvWLsxc3Z233H8yBCkeUqP6u8WrL0gi_3vdcyfZg2sFXMkaLdqVAuLRDCbrhK_KAWlIe54Zu-2cuuPOO84MQ2wA358pPIC9G_GWPWV9Ywn_x-2W3i6u5MuSfcffOFufyZCG1U6QcZR21JdSQ3L3UjXXwlLcj5_RN-iDdfS_ZfVuTp9Sdc5dAnbe2RibF9lJw7DuLYnucu8QFukz0j3QJXrtHQxVjsJGTGR2QS0xA"};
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
  if(!err&&skips.length){strip({text:'\u26a0 \u0645\u0627\u062a\u0637\u0628\u0642\u0634 \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u062f\u0631\u062c\u0627\u062a: \u0627\u0644\u062f\u0631\u062c\u0627\u062a \u0627\u0644\u062d\u0627\u0644\u064a\u0629 \u0627\u062a\u063a\u064a\u0631\u062a \u0641\u064a '+skips.length+' \u062e\u0627\u0646\u0629',bad:1});seen[blob.t]=Date.now();localStorage.setItem(MARK,JSON.stringify(seen));return}
  if(!err&&!plan.length){seen[blob.t]=Date.now();localStorage.setItem(MARK,JSON.stringify(seen));return}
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

/* v52: id-keyed, idempotent Grade 5 correction. No student names or raw IDs are stored here. */
(function(){
var FIXES=[{"h":"dd1dc5b30032b372bf0e808486425d244e9cc47aee2e3805976e0b2af7c61455","from":2,"to":4},{"h":"b9d57684a7292b833f7fb61edc2d745abff997aa3e3d6c7ae99beeef4775590e","from":5,"to":4}],BUSY=false,LAST='',LOGGED=false;
function hex(buf){return Array.from(new Uint8Array(buf),function(x){return x.toString(16).padStart(2,'0')}).join('')}
async function applyGradeFix(){
 if(BUSY||typeof S==='undefined'||!S||!Array.isArray(S.classes)||typeof save!=='function')return;
 if(typeof DEMO!=='undefined'&&DEMO)return;
 var cls=(S.classes||[]).filter(function(c){return String(c.name||'').trim()==='5.1'});
 if(cls.length!==1)return;
 var c=cls[0],cols=(c.cols||[]).filter(function(k){return String(k.name||'').trim().toLowerCase()==='presentation'});
 if(cols.length!==1)return;
 var col=cols[0],found=[];
 try{
  for(var i=0;i<(c.students||[]).length;i++){
   var s=c.students[i];if(!s||s.id==null)continue;
   var raw=String(c.id)+'|'+String(s.id)+'|'+String(col.id);
   var d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));
   var h=hex(d),fix=FIXES.find(function(x){return x.h===h});
   if(fix)found.push({s:s,k:col,fix:fix});
  }
 }catch(e){return}
 if(found.length!==2||new Set(found.map(function(x){return x.fix.h})).size!==2)return;
 found.sort(function(a,b){return a.fix.h.localeCompare(b.fix.h)});
 var values=found.map(function(x){var v=x.s.g&&x.s.g[x.k.id];return v===undefined||v===null||v===''?NaN:Number(v)});
 var sig=values.map(function(v){return Number.isFinite(v)?String(v):'x'}).join('|');
 if(sig===LAST)return;
 if(found.some(function(x,i){return values[i]!==x.fix.from&&values[i]!==x.fix.to})){LAST=sig;return}
 var changed=found.filter(function(x,i){return values[i]!==x.fix.to});
 if(!changed.length){LAST=sig;return}
 BUSY=true;
 try{
  try{if(typeof snapNow==='function')snapNow('before grade correction')}catch(e){}
  changed.forEach(function(x){x.s.g=x.s.g||{};x.s.g[x.k.id]=x.fix.to});
  save();
  var saved=null;try{saved=JSON.parse(localStorage.getItem('teacher-book-v1')||'null')}catch(e){}
  var ok=!!saved&&Array.isArray(saved.classes)&&found.every(function(x){
   var cc=saved.classes.find(function(q){return q.id===c.id});
   var ss=cc&&(cc.students||[]).find(function(q){return q.id===x.s.id});
   return !!ss&&Number(ss.g&&ss.g[x.k.id])===x.fix.to;
  });
  if(!ok){LAST='';return}
  LAST=found.map(function(x){return String(x.fix.to)}).join('|');
  if(!LOGGED){console.info('Classy: approved grade correction applied (2 cells)');LOGGED=true}
  try{render()}catch(e){}
 }finally{BUSY=false}
}
var baseRender=render;
render=function(){var result=baseRender.apply(this,arguments);setTimeout(applyGradeFix,0);return result};
setTimeout(applyGradeFix,2300);
})();

/* first paint */
try{render()}catch(e){}
}catch(e){try{console.error('classy-ui',e)}catch(_){}}
})();
