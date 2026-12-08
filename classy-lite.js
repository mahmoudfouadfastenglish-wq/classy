/* Classy Lite: one place per feature. Code only, no student data. Loaded last. */
(function(){
try{
if(typeof TABS==='undefined'||typeof VIEWS==='undefined')return;
var E=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
/* ---- menu: 11 items, each feature once ---- */
TABS.length=0;
[['home','🏠 الرئيسية'],['cls','🏫 فصولي'],['students','👥 الطلاب'],['att','✅ قائمة الغياب'],['grades','📝 الدرجات'],['spl','🔤 Spelling'],['pts','⭐ النقاط والمهارات'],['rank','🏅 الترتيب والإحصائيات'],['cont','🏆 مسابقات'],['rep','📄 تقرير ولي الأمر'],['tools','⚙ الإعدادات']].forEach(function(x){TABS.push(x)});
try{MAINT.length=0;TABS.forEach(function(t){MAINT.push(t[0])})}catch(e){}
SUB.cls=SUB.cls||0;SUB.pts=SUB.pts||0;SUB.rk=SUB.rk||0;
var sbar=function(key,items){return '<div class="row" style="gap:8px;margin-bottom:8px">'+items.map(function(it,i){return '<button class="'+((SUB[key]||0)===i?'on':'')+'" style="flex:1;min-width:90px" onclick="SUB.'+key+'='+i+';render()">'+it+'</button>'}).join('')+'</div>'};
try{var st=document.createElement('style');st.textContent='.ccard{min-width:0;max-width:100%;box-sizing:border-box}.ccards{max-width:100%}.cst{gap:6px}.cst .stat{min-width:0;padding:6px 2px;font-size:14px}.cst .stat b{font-size:22px}';document.head.appendChild(st)}catch(e){}
/* ---- sub-tabs ---- */
var _cls=VIEWS.cls,_tt=VIEWS.tt,_seat=VIEWS.seat,_pts=VIEWS.pts,_skl=VIEWS.skl,_rank=VIEWS.rank,_stats=VIEWS.stats;
VIEWS.cls=function(){var s=SUB.cls||0;return sbar('cls',['🏫 الفصول','🗓 الجدول','🪑 المقاعد'])+(s===1?_tt():s===2?_seat():_cls())};
VIEWS.pts=function(){var s=SUB.pts||0;return sbar('pts',['⭐ النقاط','🎯 المهارات'])+(s===1?_skl():_pts())};
VIEWS.rank=function(){var s=SUB.rk||0;return sbar('rk',['🏅 الترتيب','📊 الإحصائيات'])+(s===1?(_stats?_stats():''):_rank())};
var _tools=VIEWS.tools;VIEWS.tools=function(){var r=document.body.classList.contains('rail');return '<div class="card"><h2>شكل الواجهة</h2><div class="row"><button class="'+(r?'':'sec')+'" onclick="setNav(\'r\')">القائمة: جانبية يمين</button><button class="'+(r?'sec':'')+'" onclick="setNav(\'b\')">القائمة: شريط سفلي</button></div></div>'+_tools()};
var _go=go;
go=function(t){
 if(t==='tt'){SUB.cls=1;t='cls'}else if(t==='seat'){SUB.cls=2;t='cls'}
 else if(t==='skl'){SUB.pts=1;t='pts'}
 else if(t==='stats'||t==='gstat'){SUB.rk=1;SUB.stats=(t==='gstat'?1:0);t='rank'}
 else if(t==='rank'&&arguments[1]!=='keep'){SUB.rk=0}
 else if(t==='cls'){SUB.cls=0}else if(t==='pts'){SUB.pts=0}
 return _go(t)};
/* ---- home: classes at a glance, top 5, bottom 10 (grade 5 overall) ---- */
function all5(){var o=[];(S.classes||[]).forEach(function(c){(c.students||[]).forEach(function(s){var v=null;try{v=wScore(c,s)}catch(e){}var has=false;try{has=hasG(s)||hasN(s)||hasSp(c,s)}catch(e){}if(v!==null&&has)o.push({s:s,c:c,v:Math.round(v)})})});return o}
function rows(L,col){return L.map(function(x,i){return '<div class="row" style="gap:8px;align-items:center;padding:8px 2px;border-bottom:1px solid #ffffff22"><span style="width:30px;font-weight:800;font-size:20px">'+(i+1)+'</span><span style="flex:1;font-size:20px;font-weight:700">'+E(x.s.name)+'<small class="muted" style="font-size:15px;margin-right:6px"> · '+E(x.c.name)+'</small></span><b style="font-size:22px;color:'+col+'">'+x.v+'%</b></div>'}).join('')}
VIEWS.home=function(){
 var cs=S.classes||[],n=cs.reduce(function(a,c){return a+c.students.length},0),t=today();
 var ab=0;cs.forEach(function(c){c.students.forEach(function(s){if(s.att&&s.att[t]==='a')ab++})});
 var cards='<div style="display:flex;gap:8px;flex-wrap:wrap">'+cs.map(function(c){var p=0,g=['—'];try{p=clsAvg(c);g=gChip(p)}catch(e){}
  return '<button class="sec" style="flex:1;min-width:70px;padding:10px 4px;text-align:center" onclick="cur=\''+c.id+'\';save();go(\'students\')"><div style="font-size:26px;font-weight:900">'+E(c.name)+'</div><div style="font-size:18px">'+c.students.length+' طالب</div><div style="font-size:20px;font-weight:800">'+p+'% <small>'+E(g[0])+'</small></div></button>'}).join('')+'</div>';
 var A=all5(),top=A.slice().sort(function(a,b){return b.v-a.v}).slice(0,5),low=A.slice().sort(function(a,b){return a.v-b.v}).slice(0,10);
 var html='<div class="card"><h2>🏫 فصولي <small class="muted" style="font-size:16px">'+cs.length+' فصول · '+n+' طالب</small></h2>'+cards+'<div style="margin-top:10px"><button class="sec sm" onclick="go(\'att\')">غائب اليوم: '+ab+'</button></div></div>';
 html+='<div class="card"><h2>🥇 أعلى 5 طلاب (الصف الخامس)</h2>'+(top.length?rows(top,'#4ade80'):'<p class="muted">لا توجد درجات بعد</p>')+'</div>';
 html+='<div class="card"><h2>🔔 أقل 10 يحتاجون متابعة (الصف الخامس)</h2>'+(low.length?rows(low,'#ff8a80'):'<p class="muted">لا توجد درجات بعد</p>')+'</div>';
 return (window.__syncLost?'<div class="syncwarn"><span>⚠ انتهت جلسة المزامنة على هذا الجهاز. بياناتك محفوظة هنا.</span><button class="ok" onclick="syncStart()">🔐 سجّل الدخول للمزامنة</button></div>':'')+html};
/* ---- absence list (query only; attendance is taken inside the lesson) ---- */
window.absFilter=function(v){v=(v||'').trim();document.querySelectorAll('#main .arow').forEach(function(r){r.style.display=(!v||r.dataset.n.indexOf(v)>=0)?'':'none'})};
VIEWS.att=function(){
 var c=C();if(!c)return '';var t=today();
 var cbar=(S.classes.length>1?'<div class="card" style="padding:8px"><div class="ptabs">'+S.classes.map(function(z){return '<button class="'+(z.id===cur?'on':'')+'" onclick="cur=\''+z.id+'\';render()">'+E(z.name)+' ('+z.students.length+')</button>'}).join('')+'</div></div>':'');
 var L=c.students.map(function(s){var d=Object.keys(s.att||{}).filter(function(k){return s.att[k]==='a'}).sort();var lt=Object.keys(s.att||{}).filter(function(k){return s.att[k]==='l'}).length;return{s:s,d:d,lt:lt}}).sort(function(a,b){return b.d.length-a.d.length});
 var today_=L.filter(function(x){return x.s.att&&x.s.att[t]==='a'});
 var h='<div class="card"><h2>✅ قائمة الغياب - '+E(c.name)+'</h2><p class="muted" style="margin:0 0 8px">للاستعلام فقط. تسجيل الحضور من داخل الحصة.</p>'+
 '<p style="font-size:20px;margin:0 0 8px"><b>غائب اليوم ('+today_.length+'):</b> '+(today_.length?today_.map(function(x){return E(x.s.name)}).join('، '):'لا أحد')+'</p>'+
 '<input placeholder="🔍 ابحث عن طالب" oninput="absFilter(this.value)" autocomplete="off" style="width:100%;margin-bottom:8px">'+
 L.map(function(x){var last=x.d.slice(-3).reverse().join('، ');return '<div class="arow" data-n="'+E(x.s.name)+'" style="padding:8px 2px;border-bottom:1px solid #ffffff22"><div class="row" style="gap:8px;align-items:center"><span style="flex:1;font-size:20px;font-weight:700">'+E(x.s.name)+'</span><b style="font-size:22px;color:'+(x.d.length>=3?'#ff8a80':'inherit')+'">'+x.d.length+' غياب</b>'+(x.lt?'<span class="muted">· '+x.lt+' تأخر</span>':'')+'</div>'+(last?'<div class="muted" style="font-size:15px">آخر الأيام: '+last+'</div>':'')+'</div>'}).join('')+'</div>';
 return cbar+h};
/* ---- de-duplicate after every render ---- */
var _render=render;
render=function(){_render.apply(this,arguments);try{
 var m=document.getElementById('main');if(!m)return;
 var names=(S.classes||[]).map(function(c){return String(c.name).trim()});
 var rm=function(el){var p=el.closest('.card')||el.closest('.row')||el;if(p&&p!==m&&(p.innerText||'').length<160)p.remove();else el.remove()};
 [].slice.call(m.querySelectorAll('.ptabs')).forEach(function(el){var bs=el.querySelectorAll('button');if(bs.length&&[].every.call(bs,function(b){return /cur='/.test(b.getAttribute('onclick')||'')}))rm(el)});
 [].slice.call(m.querySelectorAll('.row')).forEach(function(el){var bs=el.querySelectorAll(':scope > button');if(bs.length>1&&[].every.call(bs,function(b){return /cur='/.test(b.getAttribute('onclick')||'')}))rm(el)});
 [].slice.call(m.querySelectorAll('select')).forEach(function(sel){if(sel.options.length&&[].every.call(sel.options,function(o){return names.indexOf(o.text.trim())>=0}))rm(sel)});
 if((S.classes||[]).length>1&&['cls','students','grades','spl','pts','rank','rep','att','cont'].indexOf(tab)>=0){var d=document.createElement('div');d.className='card';d.style.padding='8px';d.innerHTML='<div class="ptabs" style="margin:0">'+S.classes.map(function(z){return '<button class="'+(z.id===cur?'on':'')+'" style="flex:1" onclick="cur=\''+z.id+'\';save();render()">'+E(z.name)+' ('+z.students.length+')</button>'}).join('')+'</div>';m.insertBefore(d,m.firstChild)}
 [].slice.call(m.querySelectorAll('.row')).forEach(function(r){if(/الفصل الحالي/.test(r.innerText)&&r.querySelector('select'))r.remove()});
 [].slice.call(m.querySelectorAll('.ccard > .row')).forEach(function(r){r.remove()});
 [].slice.call(m.querySelectorAll('button')).forEach(function(b){if(/مؤقت المهام/.test(b.innerText))b.remove()});
}catch(e){}};
try{var tk=document.getElementById('tkp');if(tk)tk.style.display='none'}catch(e){}
try{var tab0=sessionStorage.getItem('cl-tab');if(tab0==='tt'||tab0==='seat'||tab0==='skl'||tab0==='stats'||tab0==='gstat'){go(tab0)}}catch(e){}
render();
}catch(e){try{console.error('lite',e)}catch(_){}}
})();
