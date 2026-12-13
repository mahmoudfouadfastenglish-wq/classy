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

/* first paint */
try{render()}catch(e){}
}catch(e){try{console.error('classy-ui',e)}catch(_){}}
})();
