/* Classy Dev layer — lesson log (دفتر الحصص), quick student card, in-lesson reliability.
   Code only, no student data. Loaded last so it can wrap the app's functions. */
(function(){
try{
if(typeof VIEWS==='undefined'||typeof TABS==='undefined'||typeof S==='undefined')return;
var E=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var dstr=function(ts){var x=new Date(ts);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
var hhmm=function(ts){try{return new Date(ts).toLocaleTimeString('ar',{hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
var val=function(id){var e=document.getElementById(id);return e?String(e.value||''):''};
var box=function(n,l,col){return '<div style="flex:0 1 auto;min-width:72px;background:#16243b;border:1px solid #2b3d5c;border-radius:12px;padding:8px 6px;text-align:center"><b style="display:block;font-size:23px;line-height:1.2'+(col?';color:'+col:'')+'">'+n+'</b><span class="muted" style="font-size:14px">'+l+'</span></div>'};

/* ---------- 1) lesson logs travel with the rest of the data ---------- */
try{ARR.lg='logs'}catch(e){}
try{var _flat=flat;flat=function(x){var f=_flat(x);(x.logs||[]).forEach(function(l){if(l&&l.id)f['lg|'+l.id]=JSON.stringify(l)});return f}}catch(e){}
if(!Array.isArray(S.logs))S.logs=[];

/* ---------- 2) today's picture ---------- */
function dayLog(c){var d=today();return (S.plog||[]).filter(function(e){return e.cid===c.id&&dstr(e.ts)===d})}
function dayPts(c){var by={};dayLog(c).forEach(function(e){var o=by[e.sid]=by[e.sid]||{v:0,n:0};o.v+=(+e.v||0);o.n++});
 var L=Object.keys(by).map(function(id){var s=(c.students||[]).find(function(x){return x.id===id});return{id:id,name:s?s.name:'—',v:by[id].v,n:by[id].n}});
 L.sort(function(a,b){return b.v-a.v});return L}
function attToday(c){var d=today(),o={p:[],a:[],l:[],e:[],n:[]};c.students.forEach(function(s){var v=s.att&&s.att[d];(o[v]||o.n).push(s.name)});return o}
function tasksToday(){try{return (typeof TQ!=='undefined'&&TQ&&TQ.log)?TQ.log.slice(0,6):[]}catch(e){return[]}}
function summaryText(c){
 var at=attToday(c),P=dayPts(c),d=today();
 var tot=P.reduce(function(a,x){return a+x.v},0);
 var s='ملخص حصة '+c.name+' — '+dateAr()+(S.teacher?' — '+S.teacher:'')+'\n';
 s+='الحضور: '+at.p.length+' حاضر · '+at.a.length+' غائب · '+at.l.length+' متأخر · '+at.e.length+' بعذر\n';
 if(at.a.length)s+='الغائبون: '+at.a.join('، ')+'\n';
 if(P.length){s+='النقاط اليوم: '+(tot>0?'+':'')+tot+' ('+P.length+' طالب)\n';P.slice(0,6).forEach(function(x){s+='- '+x.name+': '+(x.v>0?'+':'')+x.v+'\n'})}
 var T=tasksToday();if(T.length)s+='المهام: '+T.join(' · ')+'\n';
 var n=val('dev_note').trim();if(n)s+='ملاحظة: '+n+'\n';
 return s.replace(/\n$/,'')}

/* ---------- 3) lesson summary overlay ---------- */
function devSummary(){
 var c=C();if(!c)return toast('اختر فصلا أولا');
 var at=attToday(c),P=dayPts(c),T=tasksToday();
 var tot=P.reduce(function(a,x){return a+x.v},0);
 var saved=(S.logs||[]).find(function(x){return x.cid===c.id&&x.d===today()});

 var h='<div class="card"><div class="muted" style="font-size:20px">'+E(c.name)+' · '+E(dateAr())+' · '+c.students.length+' طالب</div>'+
  '<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">'+box(at.p.length,'حاضر','#4ade80')+box(at.a.length,'غائب','#ff8a80')+box(at.l.length,'متأخر','#ffd43b')+box(at.e.length,'بعذر','#7cc4ff')+'</div>'+
  (at.a.length?'<p style="color:#ff8a80;margin:6px 0"><b>الغائبون:</b> '+E(at.a.join('، '))+'</p>':'<p style="color:#4ade80;margin:6px 0"><b>لا غياب اليوم</b></p>')+
  (at.l.length?'<p class="muted" style="margin:0 0 6px"><b>المتأخرون:</b> '+E(at.l.join('، '))+'</p>':'')+'</div>';
 h+='<div class="card"><h2>⭐ نقاط اليوم '+(P.length?'<small class="muted">('+(tot>0?'+':'')+tot+' لـ '+P.length+' طالب)</small>':'')+'</h2>'+
  (P.length?P.slice(0,8).map(function(x){return '<div class="row" style="justify-content:space-between;border-bottom:1px solid #ffffff22;padding:6px 2px"><span style="font-size:19px">'+E(x.name)+'</span><b style="font-size:20px;color:'+(x.v>=0?'#4ade80':'#ff8a80')+'">'+(x.v>0?'+':'')+x.v+'</b></div>'}).join(''):'<div class="muted">لم تُسجل نقاط اليوم بعد.</div>')+'</div>';
 if(T.length)h+='<div class="card"><h2>⏱ مهام الحصة</h2><p style="margin:0">'+T.map(E).join(' · ')+'</p></div>';
 h+='<div class="card"><h2>📝 ملاحظة الحصة (اختياري)</h2><textarea id="dev_note" style="width:100%;min-height:70px" placeholder="مثال: شرحنا الوحدة 4 درس 2، ونفذنا نشاط عمل ثنائي">'+(saved&&saved.note?E(saved.note):'')+'</textarea>'+
  '<div class="row" style="margin-top:8px"><button class="ok" onclick="devSaveLog()">💾 حفظ في سجل الحصص</button><button class="sec" onclick="devOpenLogs()">📋 فتح السجل</button><button class="sec" onclick="devCopySum()">📋 نسخ</button><button class="sec" onclick="devWASum()">💬 واتساب</button><button class="bad" onclick="closeTool()">إغلاق</button></div>'+
  (saved?'<p class="muted" style="margin:8px 0 0">هذه الحصة محفوظة بالفعل في السجل. الحفظ مرة أخرى يحدّثها.</p>':'')+'</div>';
 toolShell('📋 ملخص الحصة — '+c.name,h)}

function devCopySum(){var c=C(),t=summaryText(c);if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast('تم النسخ')},function(){toast('تعذر النسخ')});
 else{var x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();document.execCommand('copy');x.remove();toast('تم النسخ')}}
function devWASum(){var c=C();window.open('https://wa.me/?text='+encodeURIComponent(summaryText(c)),'_blank')}

function devSaveLog(){devUpsert(val('dev_note').trim(),true);closeTool()}
function devUpsert(note,say){
 var c=C();if(!c)return false;
 var at=attToday(c),P=dayPts(c),d=today();
 var rec={id:nid('lg'),cid:c.id,d:d,ts:Date.now(),note:note||'',
  p:at.p.length,a:at.a.length,l:at.l.length,e:at.e.length,abs:at.a.slice(0,40),
  pts:P.reduce(function(x,y){return x+y.v},0),top:P.slice(0,6).map(function(x){return{n:x.name,v:x.v}}),tasks:tasksToday()};
 S.logs=S.logs||[];
 var i=-1;S.logs.forEach(function(x,k){if(x.cid===c.id&&x.d===d)i=k});
 if(i>=0){rec.id=S.logs[i].id;if(!note&&S.logs[i].note)rec.note=S.logs[i].note;S.logs[i]=rec}else S.logs.push(rec);
 save();if(say)toast('تم حفظ سجل الحصة');return true}
function devAutoLog(){try{var c=C();if(!c)return;var d=today();
 var anyAtt=c.students.some(function(s){return s.att&&s.att[d]}),P=dayPts(c);
 if(!anyAtt&&!P.length)return;if(devUpsert('',false))toast('حُفظت الحصة في سجل الحصص')}catch(e){}}

/* ---------- 4) lesson log screen ---------- */
VIEWS.logs=function(){
 var c=C();if(!c)return '<div class="card empty">اختر فصلا أولا</div>';
 var L=(S.logs||[]).filter(function(x){return x.cid===c.id}).sort(function(a,b){return b.ts-a.ts});
 var head='<div class="card"><h2>📋 سجل الحصص — '+E(c.name)+'</h2><p class="muted" style="margin:0 0 8px">كل حصة تحفظها تبقى هنا: الحضور والنقاط والمهام وملاحظتك. للحفظ: افتح الحصة ثم «ملخص الحصة».'+(L.length?' عدد الحصص المحفوظة: '+L.length:'')+'</p><div class="row"><button class="ok" onclick="devSummary()">📋 ملخص حصة اليوم</button>'+(L.length?'<button class="sec" onclick="devCopyAll()">📋 نسخ السجل</button><button class="sec" onclick="devCsvAll()">⬇ CSV</button><button class="sec" onclick="devPrintAll()">🖨 طباعة / PDF</button>':'')+'</div></div>';
 if(!L.length)return head+'<div class="card empty">لا حصص محفوظة بعد لهذا الفصل.</div>';
 return head+L.map(function(x){
  var d=new Date(x.ts).toLocaleDateString('ar',{weekday:'long',day:'numeric',month:'long'});
  return '<div class="card"><div class="row" style="justify-content:space-between;align-items:baseline"><b style="font-size:20px">'+E(x.d)+'</b><span class="muted">'+E(d)+'</span></div>'+
  '<div class="row" style="gap:8px;flex-wrap:wrap;margin:8px 0">'+box(x.p||0,'حاضر','#4ade80')+box(x.a||0,'غائب','#ff8a80')+box(x.l||0,'متأخر','#ffd43b')+box(((x.pts||0)>0?'+':'')+(x.pts||0),'نقاط')+'</div>'+
  (x.abs&&x.abs.length?'<p style="color:#ff8a80;margin:0 0 6px"><b>غياب:</b> '+E(x.abs.join('، '))+'</p>':'')+
  (x.top&&x.top.length?'<p style="margin:0 0 6px"><b>أعلى النقاط:</b> '+x.top.map(function(t){return E(t.n)+' '+(t.v>0?'+':'')+t.v}).join(' · ')+'</p>':'')+
  (x.tasks&&x.tasks.length?'<p class="muted" style="margin:0 0 6px"><b>المهام:</b> '+x.tasks.map(E).join(' · ')+'</p>':'')+
  (x.note?'<p style="white-space:pre-wrap;margin:0 0 6px"><b>ملاحظة:</b> '+E(x.note)+'</p>':'')+
  '<div class="row"><button class="sec sm" onclick="devCopyOne(\''+x.id+'\')">📋 نسخ</button><button class="bad sm" onclick="devDelLog(\''+x.id+'\')">🗑 حذف</button></div></div>'}).join('')};

function logTxt(x){var c=C();var s='حصة '+c.name+' — '+x.d+'\n';
 s+='الحضور: '+(x.p||0)+' حاضر · '+(x.a||0)+' غائب · '+(x.l||0)+' متأخر\n';
 if(x.abs&&x.abs.length)s+='الغائبون: '+x.abs.join('، ')+'\n';
 if(x.top&&x.top.length)s+='النقاط: '+(x.pts>0?'+':'')+x.pts+'\n'+x.top.map(function(t){return '- '+t.n+': '+(t.v>0?'+':'')+t.v}).join('\n')+'\n';
 if(x.tasks&&x.tasks.length)s+='المهام: '+x.tasks.join(' · ')+'\n';
 if(x.note)s+='ملاحظة: '+x.note+'\n';return s.replace(/\n$/,'')}
function devCopyOne(id){var x=(S.logs||[]).find(function(y){return y.id===id});if(!x)return;var t=logTxt(x);
 if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast('تم النسخ')},function(){toast('تعذر النسخ')});else toast('تعذر النسخ')}
function devDelLog(id){if(!confirm('حذف هذه الحصة من السجل؟'))return;S.logs=(S.logs||[]).filter(function(y){return y.id!==id});save();render();toast('تم الحذف')}
function devCopyAll(){var c=C(),L=(S.logs||[]).filter(function(x){return x.cid===c.id}).sort(function(a,b){return b.ts-a.ts});var t='سجل حصص '+c.name+'\n\n'+L.map(logTxt).join('\n\n');
 if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast('تم النسخ')},function(){toast('تعذر النسخ')})}
function devCsvAll(){var c=C(),L=(S.logs||[]).filter(function(x){return x.cid===c.id}).sort(function(a,b){return a.d.localeCompare(b.d)});
 var q=function(v){return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'};
 var rows=[['التاريخ','حاضر','غائب','متأخر','بعذر','النقاط','الغائبون','المهام','ملاحظة']].concat(L.map(function(x){return [x.d,x.p||0,x.a||0,x.l||0,x.e||0,x.pts||0,(x.abs||[]).join('، '),(x.tasks||[]).join(' · '),x.note||'']}));
 dl('classy-log-'+c.name+'.csv','\ufeff'+rows.map(function(r){return r.map(q).join(',')}).join('\n'),'text/csv')}
function devPrintAll(){var c=C(),L=(S.logs||[]).filter(function(x){return x.cid===c.id}).sort(function(a,b){return a.d.localeCompare(b.d)});if(!L.length)return toast('لا حصص محفوظة');
 var rows=L.map(function(x){return '<tr><td>'+E(x.d)+'</td><td>'+(x.p||0)+'</td><td>'+(x.a||0)+'</td><td>'+(x.l||0)+'</td><td>'+((x.pts||0)>0?'+':'')+(x.pts||0)+'</td><td>'+E((x.abs||[]).join('، '))+'</td><td>'+E((x.tasks||[]).join(' · '))+'</td><td>'+E(x.note||'')+'</td></tr>'}).join('');
 prnOpen('<div style="text-align:center;margin-bottom:10px"><h2 style="margin:0">سجل الحصص — '+E(c.name)+'</h2><div>'+(S.teacher?E(S.teacher)+' · ':'')+E(dateAr())+'</div></div><table class="tb" style="width:100%;border-collapse:collapse"><tr><th>التاريخ</th><th>حاضر</th><th>غائب</th><th>متأخر</th><th>النقاط</th><th>الغائبون</th><th>المهام</th><th>ملاحظة</th></tr>'+rows+'</table>')}
window.devSummary=devSummary;window.devSaveLog=devSaveLog;window.devCopySum=devCopySum;window.devWASum=devWASum;
function devOpenLogs(){closeTool();go('logs')}
window.devOpenLogs=devOpenLogs;window.devCopyOne=devCopyOne;window.devDelLog=devDelLog;window.devCopyAll=devCopyAll;window.devCsvAll=devCsvAll;window.devPrintAll=devPrintAll;

/* ---------- 5) quick student card (inside the lesson) ---------- */
function devCard(id){
 var c=C();if(!c)return;var s=(c.students||[]).find(function(x){return x.id===id});if(!s)return;
 var a=attStats(s),tt=a.p+a.a+a.l+a.e,ov=wScore(c,s),p=pctOf(c,s),t=trendOf(s);
 var today_=0,last=(S.plog||[]).filter(function(e){return e.sid===id&&!e.z}).sort(function(x,y){return y.ts-x.ts}).slice(0,6);
 last.forEach(function(e){if(dstr(e.ts)===today())today_+=(+e.v||0)});

 var h='<div class="card"><div class="rhead"><span class="rav">'+E(lvAv(c,s))+'</span><div style="flex:1"><h2 style="margin:0">'+E(s.name)+'</h2><div class="muted">'+E(c.name)+' · '+E(dateAr())+'</div></div>'+
  (t.k!=='n'?'<span class="chip">'+t.i+' '+E(t.t)+'</span>':'')+'</div>'+
  '<div class="row" style="gap:8px;flex-wrap:wrap">'+box(ov===null?'—':Math.round(ov)+'%','النسبة العامة')+box(hasG(s)?p+'%':'—','الرسمي')+box(hasN(s)?Math.round(noorPct(s))+'%':'—','نور')+
  box('#'+rankOf(c,s),'من '+c.students.length)+box(s.pts,'نقاط Classy')+box((today_>0?'+':'')+today_,'نقاط اليوم','#4ade80')+
  box((tt?Math.round((a.p+a.l)/tt*100):0)+'%','الحضور')+box(a.a,'غياب',a.a?'#ff8a80':'')+'</div></div>';
 h+='<div class="card"><h2>⭐ آخر النقاط</h2>'+(last.length?last.map(function(e){return '<div class="row" style="justify-content:space-between;border-bottom:1px solid #ffffff22;padding:6px 2px"><span>'+E((e.i?e.i+' ':'')+e.crit)+'</span><span class="muted" style="font-size:15px">'+E(dstr(e.ts))+' '+E(hhmm(e.ts))+'</span><b style="color:'+(e.v>=0?'#4ade80':'#ff8a80')+'">'+(e.v>0?'+':'')+e.v+'</b></div>'}).join(''):'<div class="muted">لا سجل نقاط بعد.</div>')+'</div>';
 if(s.note)h+='<div class="card"><h2>📝 الملاحظات</h2><p style="white-space:pre-wrap;margin:0">'+E(s.note)+'</p></div>';
 h+='<div class="card"><div class="row"><button class="ok" onclick="devP(\''+id+'\',1)">+1</button><button class="ok" onclick="devP(\''+id+'\',3)">+3</button><button class="bad" onclick="devP(\''+id+'\',-1)">−1</button>'+
  '<button class="sec" onclick="devNote(\''+id+'\')">📝 ملاحظة</button><button class="sec" onclick="devFull(\''+id+'\')">📄 التقرير الكامل</button>'+
  '<button class="sec" onclick="devWAStu(\''+id+'\')">💬 واتساب</button><button class="sec" onclick="closeTool()">رجوع</button></div></div>';
 toolShell('بطاقة الطالب — '+s.name,h)}
function devP(id,n){addP(id,n);var c=C(),s=c.students.find(function(x){return x.id===id});devCard(id);toast((n>0?'+':'')+n+' — '+s.name)}
function devNote(id){var c=C(),s=c.students.find(function(x){return x.id===id});var t=prompt('ملاحظة عن '+s.name);if(!t||!t.trim())return;
 s.note=(s.note?s.note+'\n':'')+t.trim();save();devCard(id);toast('تمت إضافة الملاحظة')}
function devFull(id){closeTool();try{RS.t='stu';RS.sid=id;go('rep')}catch(e){}}
function devWAStu(id){var c=C(),s=c.students.find(function(x){return x.id===id});var ph=String(s.phone||'').replace(/\D/g,'');
 window.open('https://wa.me/'+ph+'?text='+encodeURIComponent(repText(c,s)),'_blank')}
window.devCard=devCard;window.devP=devP;window.devNote=devNote;window.devFull=devFull;window.devWAStu=devWAStu;

/* ---------- 6) tap the student's avatar inside the lesson to open their card ---------- */
function devDecorate(){try{
 [].slice.call(document.querySelectorAll('.pbhost[data-ctx="les"] .stc')).forEach(function(el){
  if(el.getAttribute('data-devcard'))return;
  var m=/cardTap\('([^']+)'\)/.exec(el.getAttribute('onclick')||'');if(!m)return;
  var av=el.querySelector('.sta');if(!av)return;
  el.setAttribute('data-devcard','1');
  av.setAttribute('title','بطاقة الطالب');av.setAttribute('style','cursor:pointer');
  av.addEventListener('click',function(ev){ev.stopPropagation();ev.preventDefault();devCard(m[1])},true)})}catch(e){}}
var _rb=renderBoard;renderBoard=function(){_rb.apply(this,arguments);devDecorate()};

/* ---------- 7) lesson survives an accidental reload, and no reload mid-lesson ---------- */
var _lsn=lesson;lesson=function(){var r=_lsn.apply(this,arguments);try{
 var c=C();if(c){try{sessionStorage.setItem('cl-les',JSON.stringify({cid:c.id,ts:Date.now()}))}catch(e){}
  try{if(typeof VER!=='undefined')sessionStorage.setItem('cl-rl',VER)}catch(e){}}
 var bar=document.querySelector('#les .lh-b');
 if(bar&&!bar.querySelector('.devsum')){var b=document.createElement('button');b.className='sec devsum';b.type='button';b.textContent='📋 ملخص الحصة';b.onclick=devSummary;bar.insertBefore(b,bar.lastElementChild)}
 devDecorate()}catch(e){}return r};
var _cl=closeLesson;closeLesson=function(){try{devAutoLog()}catch(e){}try{sessionStorage.removeItem('cl-les');sessionStorage.removeItem('cl-rl')}catch(e){}return _cl.apply(this,arguments)};
setTimeout(function(){try{
 var raw=sessionStorage.getItem('cl-les');if(!raw)return;var o=JSON.parse(raw);
 if(!o||!o.cid||Date.now()-(o.ts||0)>3*3600*1000){sessionStorage.removeItem('cl-les');return}
 if(document.getElementById('les'))return;
 if(!(S.classes||[]).some(function(c){return c.id===o.cid})){sessionStorage.removeItem('cl-les');return}
 cur=o.cid;try{save()}catch(e){}lesson();toast('تم استرجاع الحصة بعد إعادة التحميل')}catch(e){}},1500);

/* ---------- 8) what's new ---------- */
function devNews(){return '<div class="card" style="border:3px solid #0d9488"><h2>🆕 جديد في Classy</h2>'+
 '<p style="margin:0 0 6px"><b>📋 سجل الحصص:</b> كل حصة تُغلق تُحفظ تلقائيا في السجل (الحضور والغياب والنقاط والمهام). ومن داخل الحصة اضغط «ملخص الحصة» لترى الملخص وتضيف ملاحظتك. كل الحصص في تبويب «سجل الحصص»، ويمكن نسخها أو طباعتها أو تصديرها CSV.</p>'+
 '<p style="margin:0 0 6px"><b>👤 بطاقة الطالب:</b> في الحصة اضغط على صورة الطالب لترى نسبته وحضوره وآخر نقاطه وملاحظاته، وتضيف نقاطا أو ملاحظة أو ترسل تقريره لولي الأمر بدون الخروج من الحصة. (الضغط على بقية البطاقة يمنح النقاط كما هو).</p>'+
 '<p style="margin:0 0 6px"><b>🔁 الحصة لا تُقطع:</b> لو انقطع الاتصال أو أُعيد تحميل الصفحة في منتصف الحصة، ترجع الحصة تلقائيا. والتحديث التلقائي للتطبيق يؤجل نفسه حتى تخرج من الحصة.</p></div>'}
var _vt=VIEWS.tools;VIEWS.tools=function(){return _vt.apply(this,arguments)+devNews()};

/* ---------- 9) nav tab ---------- */
try{TABS.push(['logs','📋 سجل الحصص'])}catch(e){}
}catch(e){try{console.warn('classy-dev',e)}catch(_){}}
})();
