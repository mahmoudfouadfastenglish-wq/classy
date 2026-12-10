/* Classy patch links: ?p=<base64url JSON> applies exact mark changes on this device only, with confirmation and undo. Code only, no student data. */
(function(){
try{
var q=new URLSearchParams(location.search).get('p');if(!q)return;
var P;try{P=JSON.parse(decodeURIComponent(escape(atob(q.replace(/-/g,'+').replace(/_/g,'/')))))}catch(e){return}
if(!P||!P.id||!Array.isArray(P.ch))return;
var norm=function(t){return String(t==null?'':t).replace(/[\u064B-\u0652\u0640]/g,'').replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647').replace(/\//g,'.').replace(/\s+/g,' ').trim().toLowerCase()};
var one=function(arr,get,key){var n=norm(key);var ex=arr.filter(function(x){return norm(get(x))===n});if(ex.length===1)return ex[0];if(ex.length>1)return null;var pa=arr.filter(function(x){return norm(get(x)).indexOf(n)>=0});return pa.length===1?pa[0]:null};
var bar=function(html,undo){var o=document.getElementById('clpatch');if(o)o.remove();var d=document.createElement('div');d.id='clpatch';d.setAttribute('style','position:fixed;left:10px;right:10px;bottom:84px;z-index:9999;background:#0d3b2e;color:#fff;border:3px solid #2fbf71;border-radius:16px;padding:14px;font:700 20px/1.6 system-ui;text-align:center;box-shadow:0 8px 24px #0008');d.innerHTML=html+'<div style="margin-top:8px"><button id="clpx" style="font-size:20px;padding:8px 18px;border-radius:12px;border:0;background:#1d4e89;color:#fff;margin:0 4px">إغلاق</button>'+(undo?'<button id="clpu" style="font-size:20px;padding:8px 18px;border-radius:12px;border:0;background:#c0392b;color:#fff;margin:0 4px">↩ تراجع</button>':'')+'</div>';document.body.appendChild(d);document.getElementById('clpx').onclick=function(){d.remove()};if(undo)document.getElementById('clpu').onclick=undo};
var esc=function(t){return String(t).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})};
var run=function(){
 if(typeof S==='undefined'||!S.classes||typeof save!=='function'||typeof render!=='function')return false;
 try{history.replaceState(null,'',location.pathname+(location.search.indexOf('demo=1')>=0?'?demo=1':''))}catch(e){}
 var done={};try{done=JSON.parse(localStorage.getItem('cl-patches')||'{}')}catch(e){}
 if(done[P.id]){bar('ℹ️ هذا التعديل تم تطبيقه من قبل. لم يتغير شيء.');return true}
 var plan=[],err='';
 P.ch.forEach(function(ch){if(err)return;
  var c=one(S.classes,function(x){return x.name},ch.c);if(!c){err='الصف غير واضح: '+ch.c;return}
  var s=one(c.students,function(x){return x.name},ch.s);if(!s){err='الطالب غير واضح: '+ch.s;return}
  var k=one(c.cols,function(x){return x.name},ch.k);if(!k){err='العمود غير واضح: '+ch.k;return}
  var cur=(s.g||{})[k.id],v=parseFloat(ch.v);
  if(isNaN(v)||v<0||(+k.max>0&&v>+k.max)){err='القيمة خارج الحد: '+ch.v+' / '+k.max;return}
  if(ch.f!==undefined&&cur!==undefined&&cur!==''&&parseFloat(cur)!==parseFloat(ch.f)){err='الدرجة الحالية ('+cur+') غير المتوقعة ('+ch.f+'). لم أغير شيئا.';return}
  plan.push({s:s,k:k,c:c,prev:cur,v:v})});
 if(err){bar('⚠️ لم يتم التعديل: '+esc(err));return true}
 plan.forEach(function(p){p.s.g=p.s.g||{};p.s.g[p.k.id]=p.v});
 done[P.id]=Date.now();try{localStorage.setItem('cl-patches',JSON.stringify(done))}catch(e){}
 try{save()}catch(e){}try{render()}catch(e){}
 bar('✅ تم التعديل<br>'+plan.map(function(p){return esc(p.s.name)+' · '+esc(p.c.name)+' · '+esc(p.k.name)+': '+(p.prev===undefined||p.prev===''?'—':esc(p.prev))+' ← <b>'+p.v+'</b>'}).join('<br>'),function(){
  plan.forEach(function(p){if(p.prev===undefined)delete p.s.g[p.k.id];else p.s.g[p.k.id]=p.prev});
  delete done[P.id];try{localStorage.setItem('cl-patches',JSON.stringify(done))}catch(e){}
  try{save()}catch(e){}try{render()}catch(e){}bar('↩ تم التراجع عن التعديل.')});
 return true};
var n=0,t=setInterval(function(){n++;if(run()||n>40)clearInterval(t)},500);
}catch(e){}
})();
/* Home: top 5 and lowest 5 across all Grade 5 classes together (score = app's weighted final, wScore). Code only. */
(function(){
try{
if(typeof VIEWS==='undefined'||!VIEWS.home||VIEWS.home.__g5)return;
var _h=VIEWS.home;
var g5=function(){
 var A=[];(S.classes||[]).forEach(function(c){(c.students||[]).forEach(function(s){var v=null,has=false;try{v=wScore(c,s)}catch(e){}try{has=hasG(s)||hasN(s)||hasSp(c,s)}catch(e){}if(v!==null&&v!==undefined&&has)A.push({s:s,c:c,v:Math.round(v)})})});
 var nm=(S.classes||[]).map(function(c){return c.name}).join(' - ');
 var row=function(x,i,col){return '<div class="rk"><span class="n">'+(i+1)+'. '+esc(x.s.name)+' <small class="muted">· '+esc(x.c.name)+'</small></span><span class="b"><i style="width:'+x.v+'%;background:'+col+'"></i></span><span class="v">'+x.v+'%</span></div>'};
 var top=A.slice().sort(function(a,b){return b.v-a.v}).slice(0,5),low=A.slice().sort(function(a,b){return a.v-b.v}).slice(0,5);
 var e='<div class="empty">لا توجد درجات بعد</div>';
 return '<div class="card"><h2>🥇 أعلى 5 طلاب - الصف الخامس <small class="muted">('+esc(nm)+')</small></h2>'+(top.map(function(x,i){return row(x,i,'#4ade80')}).join('')||e)+'<h2 style="margin-top:14px">🔔 أقل 5 طلاب - الصف الخامس</h2>'+(low.map(function(x,i){return row(x,i,'#ff8a80')}).join('')||e)+'</div>'};
VIEWS.home=function(){var h=_h();try{var re=/<div class="card"><h2>🥇 أعلى 5 طلاب - [\s\S]*?<\/div>(?=<div class="card"><h2>⚠ يحتاجون)/;var g=g5();h=re.test(h)?h.replace(re,function(){return g}):h+g}catch(e){}return h};
VIEWS.home.__g5=1;
}catch(e){}
})();

/* nav: in the phone bottom bar keep every menu visible in one scrollable row, and keep the active item in view */
(function(){try{
var css='nav.nball:not(.open){flex-wrap:nowrap!important;overflow-x:auto!important;justify-content:flex-start!important;-webkit-overflow-scrolling:touch;scrollbar-width:none;box-shadow:inset 18px 0 14px -12px #000c}nav.nball::-webkit-scrollbar{display:none}nav.nball>button{flex:0 0 auto!important;padding:6px 10px!important}nav.nball>button.mx{display:flex!important}';
var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
function fx(){var nav=document.getElementById('nav');if(!nav)return;
var fd=(getComputedStyle(nav).flexDirection||'row');
if(fd==='column'){nav.classList.remove('nball');return}
nav.classList.add('nball');
var a=nav.querySelector('button.on');
if(a&&a.scrollIntoView){try{a.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}}}
fx();setInterval(fx,1500);addEventListener('resize',fx);
document.addEventListener('click',function(e){var t=e.target;if(t&&t.closest&&t.closest('#nav button'))setTimeout(fx,60)},true);
var n=document.getElementById('nav');if(n&&window.MutationObserver)new MutationObserver(fx).observe(n,{childList:true});
}catch(e){}})();
