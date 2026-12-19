
const TABS=[['home','🏠 الرئيسية'],['cls','🏫 فصولي'],['students','👥 الطلاب'],['snotes','🗒 ملاحظات الطلاب'],['att','✅ الغياب'],['grades','📝 الدرجات'],['gstat','📈 إحصائيات الدرجات'],['pts','⭐ النقاط'],['skl','🎯 المهارات'],['rank','🏅 الترتيب'],['cont','🏆 مسابقات'],['rep','📄 تقرير ولي الأمر'],['tt','🗓 الجدول'],['tools','🧰 الإعدادات']];
const KEY='teacher-book-v1';
const DEMO=location.search.includes('demo=1');
function migratePlog(o){if(o.imp&&o.imp.pointsLog){const have=new Set((o.plog||[]).map(e=>e.id));o.plog=(o.plog||[]).concat(o.imp.pointsLog.filter(e=>!have.has(e.id)));delete o.imp.pointsLog}if(o.imp&&o.imp.criteria&&!o.crit)o.crit=o.imp.criteria}
let S=load(), tab='home', cur=S.cur;migratePlog(S);
function blank(){return{v:1,cur:null,classes:[],tt:{},gen:''}}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.classes)return s}catch(e){}return blank()}

const ARR={pp:'prep',ex:'exam',qb:'qb',mt:'mt',ms:'ms',sk:'sk',sr:'skr'};
function flat(S){const f={};if(S.teacher)f.teacher=S.teacher;if(S.crit)f.crit=JSON.stringify(S.crit);(S.plog||[]).forEach(e=>{f['pl|'+e.id]=JSON.stringify(e)});if(S.imp)f.imp=JSON.stringify(S.imp);[['prep','pp'],['exam','ex'],['qb','qb'],['mt','mt'],['ms','ms'],['sk','sk'],['skr','sr']].forEach(([n,p])=>{(S[n]||[]).forEach(h=>{f[p+'|'+h.id]=JSON.stringify(h)})});if(S.ptc)f.ptc=JSON.stringify(S.ptc);Object.entries(S.tt||{}).forEach(([k,v])=>f['tt|'+k]=v);S.classes.forEach((c,ci)=>{if(!c.o)c.o=ci+1;const p='c|'+c.id+'|';f[p+'name']=c.name;f[p+'o']=c.o;f[p+'cols']=JSON.stringify(c.cols);f[p+'notes']=c.notes||'';f[p+'teams']=JSON.stringify(c.teams||[]);f[p+'quiz']=JSON.stringify(c.quiz||[]);if(c.subject||c.grade)f[p+'meta']=JSON.stringify({s:c.subject||'',g:c.grade||0});c.students.forEach((s,i)=>{if(!s.o)s.o=i+1;const q='s|'+c.id+'|'+s.id+'|';f[q+'name']=s.name;f[q+'av']=s.av;f[q+'pts']=s.pts;f[q+'note']=s.note||'';f[q+'team']=s.team||'';f[q+'o']=s.o;Object.entries(s.g||{}).forEach(([k,v])=>f[q+'g|'+k]=v);Object.entries(s.att||{}).forEach(([k,v])=>f[q+'att|'+k]=v)})});return f}
function stamp(S){const f=flat(S),now=Date.now();S.fl=S.fl||{};for(const k in f){const e=S.fl[k];if(!e||JSON.stringify(e[0])!==JSON.stringify(f[k]))S.fl[k]=[f[k],now]}for(const k in S.fl)if(!(k in f)&&S.fl[k][0]!==null&&k.indexOf('flag|')!==0)S.fl[k]=[null,now]}
function build(fl,base){const o={v:1,cur:base.cur,teacher:base.teacher,classes:[],tt:{},fl};const L=k=>fl[k]&&fl[k][0]!==null?fl[k][0]:null;const cm={},sm={};
 for(const k in fl){const v=L(k);if(v===null)continue;const a=k.split('|');if(k==='teacher'){if(v)o.teacher=v}else if(k==='imp'){try{o.imp=JSON.parse(v)}catch(e){}}else if(k==='crit'){try{o.crit=JSON.parse(v)}catch(e){}}else if(k==='ptc'){try{o.ptc=JSON.parse(v)}catch(e){}}else if(ARR[a[0]]){try{(o[ARR[a[0]]]=o[ARR[a[0]]]||[]).push(JSON.parse(v))}catch(e){}}else if(a[0]==='pl'){try{(o.plog=o.plog||[]).push(JSON.parse(v))}catch(e){}}else if(a[0]==='tt')o.tt[a[1]]=v;else if(a[0]==='c'&&a[2]==='name'){cm[a[1]]={id:a[1],name:v,students:[],cols:[],notes:'',teams:[],quiz:[],o:L('c|'+a[1]+'|o')||0};if(String(a[1]).startsWith('demo-'))cm[a[1]].demo=true}else if(a[0]==='s'&&a[3]==='name'){sm[a[1]+'|'+a[2]]={id:a[2],name:v,av:'🙂',pts:0,g:{},att:{},note:'',team:null,o:0,c:a[1]}}}
 for(const k in fl){const v=L(k);if(v===null)continue;const a=k.split('|');if(a[0]==='c'&&cm[a[1]]){const c=cm[a[1]];if(a[2]==='cols'||a[2]==='teams'||a[2]==='quiz')c[a[2]]=JSON.parse(v);else if(a[2]==='notes')c.notes=v;else if(a[2]==='meta'){try{const m=JSON.parse(v);c.subject=m.s;c.grade=m.g}catch(e){}}}else if(a[0]==='s'&&sm[a[1]+'|'+a[2]]){const s=sm[a[1]+'|'+a[2]];if(['av','pts','note','o'].includes(a[3]))s[a[3]]=v;else if(a[3]==='team')s.team=v||null;else if(a[3]==='g')s.g[a[4]]=v;else if(a[3]==='att')s.att[a[4]]=v}}
 for(const k in sm){const s=sm[k];if(cm[s.c]){const c=s.c;delete s.c;cm[c].students.push(s)}}
 o.classes=Object.values(cm).sort((x,y)=>x.o-y.o);o.classes.forEach(c=>c.students.sort((x,y)=>x.o-y.o));migratePlog(o);return o}
function mergeData(local,remote){stamp(local);if(!remote.fl)remote.fl=(()=>{const f=flat(remote),r={};for(const k in f)r[k]=[f[k],0];return r})();
 const m={};for(const k of new Set([...Object.keys(local.fl),...Object.keys(remote.fl)])){const a=local.fl[k],b=remote.fl[k];m[k]=!a?b:!b?a:(b[1]>a[1]?b:a)}return build(m,local)}
function mergeIn(el){const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d.classes)throw 0;const keep=cur;S=mergeData(S,d);cur=S.classes.find(c=>c.id===keep)?keep:S.classes[0]?.id;save();render();toast('تم دمج النسخة بدون حذف بياناتك')}catch(e){toast('ملف غير صالح')}};r.readAsText(f)}
async function shareBackup(){const fn='classy-'+today()+'.json';const file=new File([JSON.stringify(S)],fn,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'نسخة Classy'})}catch(e){}}else backup()}

const SNAPKEY='classy-snaps-v1',SNAPMax=8;
function snaps(){try{const a=JSON.parse(localStorage.getItem(SNAPKEY)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}}
function snapNow(reason){try{const d=JSON.stringify(S);if(d.length>900000&&reason!=='قبل الحذف'&&reason!=='قبل الاسترجاع')return;const a=snaps();a.push({t:Date.now(),r:reason||'تلقائي',c:(S.classes||[]).length,s:(S.classes||[]).reduce((x,c)=>x+((c.students||[]).length),0),d:d});while(a.length>SNAPMax)a.shift();try{localStorage.setItem(SNAPKEY,JSON.stringify(a))}catch(e){while(a.length>2){a.shift();try{localStorage.setItem(SNAPKEY,JSON.stringify(a));break}catch(e2){}}}}catch(e){}}
function snapAuto(){try{const last=+(localStorage.getItem('classy-snap-t')||0);if(Date.now()-last<600000)return;localStorage.setItem('classy-snap-t',String(Date.now()));snapNow('تلقائي')}catch(e){}}
function snapFmt(t){try{const d=new Date(t),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())}catch(e){return''}}
function snapRestore(i){try{const a=snaps();const x=a[i];if(!x)return;if(!confirm('استرجاع نسخة '+snapFmt(x.t)+'؟\nفصول: '+x.c+' · طلاب: '+x.s+'\n\nسيتم استبدال البيانات الحالية. هنحفظ نسخة من الوضع الحالي الأول عشان تقدر ترجع.'))return;snapNow('قبل الاسترجاع');const d=JSON.parse(x.d);if(!d||!d.classes)throw 0;S=d;cur=S.cur;ensureCls();save();render();toast('تم استرجاع نسخة '+snapFmt(x.t))}catch(e){toast('تعذر الاسترجاع')}}
function snapCard(){const a=snaps();const rows=a.map((x,i)=>'<div class="row" style="justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.08);padding:6px 0"><span>'+esc(snapFmt(x.t))+' <span class="muted">'+esc(x.r||'')+' · '+x.c+' فصل · '+x.s+' طالب</span></span><button class="sec sm" onclick="snapRestore('+i+')">استرجاع</button></div>').reverse().join('');
return '<div class="card" style="border:3px solid #0b7285"><h2>♻️ استرجاع نسخة احتياطية</h2><p class="muted">نسخة تلقائية كل ١٠ دقايق، ونسخة قبل أي حذف فصل. آخر '+a.length+' من '+SNAPMax+'.</p>'+(rows||'<p class="muted">مفيش نسخ محفوظة لسه.</p>')+'<div class="row" style="margin-top:10px"><button class="ok" onclick="snapNow(\'يدوي\');render();toast(\'اتحفظت نسخة\')">💾 احفظ نسخة الآن</button></div></div>'}

function save(){if(DEMO)return;S.cur=cur;stamp(S);try{snapAuto()}catch(e){}try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('تعذر الحفظ: المساحة ممتلئة')}schedulePush()}
let Q='';const hit=s=>!Q||s.name.includes(Q);
function toggleXL(){const v=!document.body.classList.contains('xl');document.body.classList.toggle('xl',v);try{localStorage.setItem('tb-xl',v?'1':'')}catch(e){}}
try{if(localStorage.getItem('tb-xl'))document.body.classList.add('xl')}catch(e){}
try{if(localStorage.getItem('cl-nav')!=='b')document.body.classList.add('rail')}catch(e){}
function setNav(v){try{localStorage.setItem('cl-nav',v)}catch(e){}document.body.classList.toggle('rail',v!=='b');render()}
const srch=()=>`<input placeholder="🔍 بحث عن طالب" value="${esc(Q)}" oninput="Q=this.value;const p=this.selectionStart;render();const e=document.querySelector('#main input[placeholder^=\'🔍\']');if(e){e.focus();e.setSelectionRange(p,p)}" style="width:100%;margin-bottom:8px">`;
const uid=()=>Math.random().toString(36).slice(2,9);
const $=s=>document.querySelector(s);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}
function sanitize(){try{(S.classes||[]).forEach(c=>{if(!Array.isArray(c.students))c.students=[];if(c.students.some(x=>!x||typeof x!=='object'))c.students=c.students.filter(x=>x&&typeof x==='object');if(!Array.isArray(c.cols))c.cols=[];c.students.forEach(s=>{if(!s||typeof s!=='object')return;if(!s.g||typeof s.g!=='object')s.g={};if(!s.att||typeof s.att!=='object')s.att={};const n=Number(s.pts);if(!isFinite(n))s.pts=0;else if(typeof s.pts!=='number')s.pts=n;if(typeof s.name!=='string')s.name=String(s.name==null?'':s.name);if(s.id==null)s.id=uid()})});if(!Array.isArray(S.plog))S.plog=S.plog?[].concat(S.plog):[]}catch(e){}}
const C=()=>{sanitize();return S.classes.find(c=>c.id===cur)};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const AV=['🦁','🐯','🐼','🦊','🐸','🦉','🐬','🦄','🐢','🐧','🦅','🐙'];
function mkStudent(name){return{id:uid(),name:name.trim(),av:AV[Math.floor(Math.random()*AV.length)],pts:0,g:{},att:{},note:''}}
function ensureCls(){if(!cur||!C())cur=S.classes[0]?.id||null}
function addClass(){const n=prompt('اسم الفصل (مثال: 5/1)');if(!n)return;const nk=x=>String(x).trim().replace(/\s+/g,' ').toLowerCase();const ex=S.classes.find(x=>nk(x.name)===nk(n));if(ex){cur=ex.id;save();render();toast('يوجد فصل بنفس الاسم، تم فتحه بدل إنشاء نسخة مكررة');return}const c={id:uid(),name:n.trim(),students:[],cols:[{id:uid(),name:'تقييم الحصة',max:10},{id:uid(),name:'مشاركة',max:5},{id:uid(),name:'سلوك',max:5}],notes:''};S.classes.push(c);cur=c.id;save();render()}

function dupGroups(){const m={};S.classes.forEach(c=>{const k=String(c.name).trim().replace(/\s+/g,' ').toLowerCase();(m[k]=m[k]||[]).push(c)});return Object.values(m).filter(a=>a.length>1)}
function mergeInto(fromId,toId){const f=S.classes.find(x=>x.id===fromId),t=S.classes.find(x=>x.id===toId);if(!f||!t||f===t)return;const nf=f.students.length;if(!confirm(nf?`نقل ${nf} طالب من الفصل المكرر إلى الفصل الآخر مع درجاتهم وغيابهم ونقاطهم (الطالب بنفس الاسم تُضاف نقاطه ودرجاته الناقصة إلى الموجود)، ثم حذف المكرر؟ (يفضل حفظ نسخة احتياطية أولا)`:'حذف الفصل المكرر الفارغ؟'))return;const cm={};f.cols.forEach(k=>{let d=t.cols.find(x=>x.name===k.name);if(!d){d={id:uid(),name:k.name,max:k.max};if(k.w!==undefined)d.w=k.w;t.cols.push(d)}cm[k.id]=d.id});let mg=0;f.students.forEach(st=>{const g={};Object.keys(st.g||{}).forEach(i=>{if(cm[i])g[cm[i]]=st.g[i]});const ex=t.students.find(x=>x.name.trim()===st.name.trim());if(ex){mg++;ex.pts=(+ex.pts||0)+(+st.pts||0);ex.g=ex.g||{};Object.keys(g).forEach(k=>{if(ex.g[k]===undefined||ex.g[k]===''||ex.g[k]===null)ex.g[k]=g[k]});ex.att=ex.att||{};Object.keys(st.att||{}).forEach(d=>{if(!ex.att[d]||ex.att[d]==='n')ex.att[d]=st.att[d]});if(!ex.note&&st.note)ex.note=st.note;else if(st.note&&ex.note!==st.note)ex.note+='\n'+st.note;(S.plog||[]).forEach(e=>{if(e.sid===st.id)e.sid=ex.id});return}st.g=g;st.team=null;t.students.push(st)});(S.plog||[]).forEach(e=>{if(e.cid===f.id)e.cid=t.id});S.classes=S.classes.filter(x=>x!==f);cur=t.id;save();render();toast('تم الدمج'+(mg?' ('+mg+' طالب بنفس الاسم دُمجت نقاطهم ودرجاتهم)':''))}
function delClass(){const c=C();if(!c)return;try{snapNow('قبل الحذف')}catch(e){}const n=c.students.length;if(!confirm('الفصل المحدد: "'+c.name+'"\nعدد الطلاب فيه: '+n+'\n\nسيتم تنزيل نسخة احتياطية الآن ثم يُطلب منك تأكيد الحذف النهائي.'))return;try{backup()}catch(e){}setTimeout(()=>{if(confirm('تأكيد نهائي: حذف الفصل "'+c.name+'" ('+n+' طالب) وكل بياناته؟ لا يمكن التراجع، وستجد النسخة الاحتياطية في تنزيلاتك.')){S.classes=S.classes.filter(x=>x!==c);ensureCls();save();render();toast('تم حذف الفصل')}},400)}
function render(){
 ensureCls();
 
 $('#cls').innerHTML=S.classes.length?S.classes.map(c=>`<option value="${c.id}" ${c.id===cur?'selected':''}>${esc(c.name)}</option>`).join(''):'<option>لا فصول</option>';
 $('#nav').innerHTML=`<div class="sbhead"><span class="sblogo"><svg viewBox="0 0 100 100" aria-hidden="true" style="width:100%;height:100%;display:block"><defs><linearGradient id="clg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a6df4"/><stop offset="1" stop-color="#0d9488"/></linearGradient></defs><rect width="100" height="100" rx="26" fill="url(#clg)"/><path d="M69 33A25 25 0 1 0 69 67" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M81 12l2.7 5.5 6 .9-4.3 4.2 1 6-5.3-2.9-5.4 2.9 1-6-4.3-4.2 6-.9z" fill="#ffd43b"/></svg></span><b>Classy</b><small>Mr.Mahmoud Fouad</small></div><button class="sbpro" onclick="lesson()">${ico('lesson')}ابدأ الحصة</button>`+TABS.map(([k,l])=>`<button class="${k===tab?'on':''}${k==='home'?' sbh':''}${MAINT.includes(k)?'':' mx'}" onclick="go('${k}')">${ico(k)}${l.replace(/^\S+\s/,'')}</button>`).join('')+`<button class="mobmore" onclick="navOpen=!navOpen;render()">${navOpen?'✕':'☰'}<span>${navOpen?'إغلاق':'المزيد'}</span></button>`;$('#nav').className=navOpen?'open':'';
 const v=VIEWS[tab];setTimeout(()=>{if(tab==='rep')drawRep()},0);$('#main').innerHTML=(!C()&&tab!=='data'&&tab!=='help')?`<div class="card empty"><p class="big">أهلا بك 👋</p><p>ابدأ بإنشاء أول فصل. كل البيانات تحفظ على جهازك فقط.</p><button onclick="addClass()">+ إنشاء فصل</button> <button class="sec" onclick="loadDemo()">🧪 تجربة ببيانات وهمية</button></div>`:(backupBanner()+demoBanner()+v());
}
let navOpen=false;const MAINT=['home','cls','att','pts','rep','spl'];
function go(t){navOpen=false;tab=t;try{sessionStorage.setItem('cl-tab',t)}catch(e){}render();scrollTo(0,0)}
$('#cls').onchange=e=>{cur=e.target.value;save();render()};
const wt=k=>(k.w!==undefined&&k.w!==null&&k.w!==''&&!isNaN(+k.w))?+k.w:(+k.max||0);
const r2=x=>Math.round(x*100)/100;
const total=(c,s)=>r2(((c&&c.cols)||[]).reduce((a,k)=>a+((+k.max>0&&!k.sp)?(Math.min(parseFloat(((s&&s.g)||{})[k.id])||0,+k.max)/k.max)*wt(k):0),0));
const maxT=c=>r2(((c&&c.cols)||[]).reduce((a,k)=>a+((+k.max>0&&!k.sp)?wt(k):0),0));
function attStats(s){const v=Object.values(s.att);return{p:v.filter(x=>x==='p').length,a:v.filter(x=>x==='a').length,l:v.filter(x=>x==='l').length,e:v.filter(x=>x==='e').length}}
function teams(c){c.teams=c.teams||[];c.quiz=c.quiz||[];return c.teams}
const TC=['#c0392b','#1d4e89','#1b7a43','#8e44ad','#d35400','#00838f'];
function addTeamN(){const c=C(),n=parseInt(prompt('كم عدد الفرق؟ (2-6)','4'));if(!(n>=2&&n<=6))return;teams(c);c.teams=[];for(let i=0;i<n;i++)c.teams.push({id:uid(),name:'الفريق '+(i+1),color:TC[i],pts:0});const d=today();const pool=c.students.filter(s=>s.att[d]!=='a');c.students.forEach(s=>s.team=null);for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}pool.forEach((s,i)=>s.team=c.teams[i%n].id);save();render()}

function lvScore(c,s){const v=wScore(c,s);return v===null?0:v}
function addTeamBal(){const c=C(),n=parseInt(prompt('كم عدد الفرق المتوازنة؟ (2-6)','4'));if(!(n>=2&&n<=6))return;teams(c);c.teams=[];for(let i=0;i<n;i++)c.teams.push({id:uid(),name:'الفريق '+(i+1),color:TC[i],pts:0});const d=today();c.students.forEach(s=>s.team=null);const pool=c.students.filter(s=>s.att[d]!=='a').map(s=>[s,lvScore(c,s)+Math.random()*0.01]).sort((a,b)=>b[1]-a[1]);pool.forEach(([s],i)=>{const r=Math.floor(i/n);const k=r%2?n-1-(i%n):i%n;s.team=c.teams[k].id});save();render();toast('تم توزيع الفرق بتوازن المستوى')}
function tmName(id,v){C().teams.find(x=>x.id===id).name=v;save()}
function tmPts(id,n){const k=C().teams.find(x=>x.id===id);k.pts=Math.max(0,k.pts+n);save();render()}
function tmClear(){if(confirm('حذف الفرق ونقاطها؟')){const c=C();c.teams=[];c.students.forEach(s=>s.team=null);save();render()}}
function tmZero(){C().teams.forEach(k=>k.pts=0);save();render()}
function quizAdd(){const c=C();teams(c);$('#qz').value.split('\n').forEach(l=>{const [q,a]=l.split('|');if(q&&q.trim())c.quiz.push({q:q.trim(),a:(a||'').trim()})});save();render()}
function quizClear(){if(confirm('مسح كل الأسئلة؟')){C().quiz=[];save();render()}}
let qi=-1,qShow=false,qUsed=[];
function quizNext(){const c=C();if(!c.quiz.length)return toast('أضف أسئلة أولا');let p=c.quiz.map((_,i)=>i).filter(i=>!qUsed.includes(i));if(!p.length){qUsed=[];p=c.quiz.map((_,i)=>i)}qi=p[Math.floor(Math.random()*p.length)];qUsed.push(qi);qShow=false;render()}
function quizReveal(){qShow=true;render()}
const HELP=[['البداية','أنشئ فصلا من زر "+ فصل" ثم أضف الطلاب من تبويب الطلاب (الصق الأسماء، اسم في كل سطر).'],['الدرجات','عدّل أعمدة الدرجات واكتب الحد الأعلى لكل عمود، ثم أدخل الدرجات. المجموع يحسب تلقائيا.'],['الغياب','اختر التاريخ واضغط على حالة الطالب لتغييرها: حاضر، غائب، متأخر، بعذر.'],['ابدأ الحصة','من الرئيسية اضغط "ابدأ الحصة": مؤقت، اختيار طالب عشوائي (يتجاوز الغائبين)، غياب سريع، ونقاط.'],['المسابقات','قسّم الفصل إلى فرق عشوائيا، وامنح نقاطا للفرق، وجرّب أسئلة المسابقة بصيغة: سؤال | إجابة.'],['التقارير','اختر طالبا واحفظ تقريره كصورة، أو اطبع تقارير كل الطلاب دفعة واحدة.'],['النسخ الاحتياطي','احفظ نسخة احتياطية كل أسبوع وأرسلها لنفسك. هذا هو الضمان الوحيد لبياناتك لأنها محفوظة على جهازك فقط.'],['تثبيت التطبيق','من المتصفح اختر "إضافة إلى الشاشة الرئيسية" أو اضغط زر التثبيت في الأعلى.']];
const IC={
cls:'<rect x="6" y="8" width="16" height="14" rx="3"/><rect x="26" y="8" width="16" height="14" rx="3"/><rect x="6" y="26" width="16" height="14" rx="3"/><rect x="26" y="26" width="16" height="14" rx="3"/>',
lesson:'<rect x="5" y="7" width="38" height="26" rx="4"/><path d="M20 14l11 6-11 6z"/><path d="M16 40h16M24 33v7"/>',
att:'<rect x="9" y="8" width="30" height="34" rx="4"/><path d="M18 8V5h12v3M16 25l6 6 11-12"/>',
pts:'<path d="M24 5l5.6 11.6 12.7 1.7-9.3 8.8 2.4 12.6L24 33.6 12.6 39.7 15 27.1 5.7 18.3l12.7-1.7z"/>',
cont:'<path d="M14 6h20v12a10 10 0 0 1-20 0zM14 11H7c0 7 3 10 8 11M34 11h7c0 7-3 10-8 11M24 28v8M16 42h16M18 36h12"/>',
rank:'<path d="M8 41V25h9v16M19.5 41V13h9v28M31 41V21h9v20"/>',
timer:'<circle cx="24" cy="27" r="15"/><path d="M24 27V17M19 6h10M36 12l3-3"/>',
pick:'<rect x="7" y="7" width="34" height="34" rx="7"/><circle cx="16" cy="16" r="2"/><circle cx="32" cy="16" r="2"/><circle cx="24" cy="24" r="2"/><circle cx="16" cy="32" r="2"/><circle cx="32" cy="32" r="2"/>',
grades:'<path d="M9 38l3-10L32 8l8 8-20 20zM28 12l8 8"/><path d="M6 43h36"/>',
rep:'<path d="M12 5h17l9 9v29H12z"/><path d="M29 5v9h9M18 24h14M18 31h14M18 38h8"/>',
students:'<circle cx="17" cy="16" r="6"/><circle cx="34" cy="18" r="5"/><path d="M5 40c0-8 5-13 12-13s12 5 12 13M30 29c6 0 11 4 12 11"/>',
tt:'<rect x="6" y="9" width="36" height="33" rx="4"/><path d="M6 20h36M15 5v8M33 5v8M15 28h6M27 28h6M15 35h6"/>',
snotes:'<path d="M9 6h24l8 8v28H9z"/><path d="M16 20h18M16 28h18M16 36h10"/>',notes:'<path d="M9 6h24l8 8v28H9z"/><path d="M16 20h18M16 28h18M16 36h10"/>',
sync:'<path d="M40 22a16 16 0 0 0-29-7M8 26a16 16 0 0 0 29 7M10 6v9h9M38 42v-9h-9"/>',
help:'<circle cx="24" cy="24" r="18"/><path d="M18 19a6 6 0 1 1 9 5c-2 1-3 2-3 5M24 35v1"/>',
msg:'<path d="M6 10h36v24H20l-9 8v-8H6z"/><path d="M14 19h20M14 26h12"/>',grp:'<circle cx="16" cy="16" r="6"/><circle cx="33" cy="18" r="5"/><path d="M5 38c0-8 22-8 22 0M27 36c2-6 16-6 16 0"/>',path:'<path d="M8 40c8-4 4-12 14-14s6-12 18-16"/><circle cx="8" cy="40" r="3"/><circle cx="40" cy="10" r="3"/>',skl:'<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="2"/>',prep:'<rect x="9" y="8" width="30" height="34" rx="4"/><path d="M17 8V5h14v3M16 20h16M16 28h16M16 35h8"/>',
exam:'<rect x="6" y="9" width="36" height="33" rx="4"/><path d="M6 19h36M15 5v8M33 5v8M17 31l5 5 9-10"/>',
qb:'<rect x="5" y="7" width="38" height="28" rx="6"/><path d="M14 35v7l9-7M20 18a4 4 0 1 1 6 3.5c-1.5 1-2 1.7-2 3M24 28v.5"/>',
home:'<path d="M6 23L24 7l18 16M11 20v21h10V30h6v11h10V20"/>',
tools:'<path d="M31 7a11 11 0 0 0-10 15L9 34a5 5 0 0 0 7 7l12-12a11 11 0 0 0 15-10l-7 7-5-2-2-5z"/>',
data:'<path d="M24 6v24M14 21l10 10 10-10M8 40h32"/>'};
const ico=k=>`<svg viewBox="0 0 48 48" aria-hidden="true">${IC[k]||''}</svg>`;
const AVC=['#c0392b','#1d4e89','#1b7a43','#8e44ad','#a04000','#0b6b75','#8a6800','#ad1457'];
const avt=s=>`<span class="avt" style="background:${AVC[[...s.name].reduce((a,c)=>a+c.charCodeAt(0),0)%8]}">${esc([...s.name.trim()][0]||'?')}</span>`;
function hstats(c){const n=c.students.length,t=today();const ab=c.students.filter(s=>s.att[t]==='a').length,pr=c.students.filter(s=>s.att[t]==='p'||s.att[t]==='l').length;const avg=clsAvg(c);const top=[...c.students].sort((a,b)=>b.pts-a.pts)[0];return{n,ab,pr,avg,top}}
function chipsRow(c){const h=hstats(c);return `<div class="chips">${S.teacher?`<span class="chip">${esc(S.teacher)}</span>`:''}<span class="chip">فصل ${esc(c.name)}</span><span class="chip">${h.n} طالب</span><span class="chip" style="color:#4ade80">حاضر اليوم ${h.pr}</span><span class="chip" style="color:#ff8a80">غائب ${h.ab}</span><span class="chip">متوسط ${h.avg}%</span></div>`}
const tail=c=>'';
function hsPick(cur){return `<div class="card"><h2>شكل الواجهة</h2><div class="row">${[1,2,3,4,5].map(i=>`<button class="${i===cur?'':'sec'}" onclick="setHS(${i})">${['ملوّن فاتح','ألوان صلبة','حصة اليوم','بينتو','ليلي'][i-1]}</button>`).join('')}</div><div class="row" style="margin-top:10px"><button class="${document.body.classList.contains('rail')?'':'sec'}" onclick="setNav('r')">القائمة: جانبية يمين</button><button class="${document.body.classList.contains('rail')?'sec':''}" onclick="setNav('b')">القائمة: شريط سفلي</button></div></div>`}
function setHS(i){window.HS=0;S.hs=i;save();render()}
const TILES=[['rep','تقرير ولي الأمر','طالب أو فصل: صورة أو واتساب بضغطة','#2e7d32','#dff3e3','rep',"go('rep')"],
['lesson','ابدأ الحصة','مؤقت وغياب ونقاط وقرعة','#0f766e','#0f766e','lesson',"lesson()",1],
['att','الغياب','حاضر / غائب','#1d4e89','#e3edf9','att',"go('att')"],
['pts','النقاط','أضف نقاط للطلاب','#d98e00','#fff1cf','pts',"go('pts')"],
['rank','الترتيب','نهائي وحسب كل مصدر','#8a6508','#fdf3d0','cont',"go('rank')"],
['cont','المسابقات','فرق وأسئلة','#c2185b','#fde4ee','cont',"go('cont')"],
['timer','المؤقت','عد تنازلي كبير','#00838f','#d9f2f4','timer',"openTimer()"],
['pick','القرعة','اختيار طالب عشوائي','#7b3fb0','#efe3fa','pick',"openPick()"],
['grades','الدرجات','إدخال وتعديل','#d35400','#fde9db','grades',"go('grades')"],
['students','الطلاب','إضافة وتعديل','#3949ab','#e4e7f8','students',"go('students')"],
['skl','المهارات','تقييم 1-4','#a21caf','#f6dcf8','skl',"go('skl')"],
['tt','الجدول','الأسبوع','#6d4c41','#efe5e1','tt',"go('tt')"],
['snotes','ملاحظات الطلاب','ملاحظة لكل طالب','#455a64','#e2e9ec','snotes',"go('snotes')"],
['tools','الإعدادات','نسخ ومزامنة ومساعدة','#455a64','#e2e9ec','tools',"go('tools')"]];
const EXTRA=[['notes','ملاحظات الطلاب','','#455a64','#e2e9ec','snotes',"go('snotes')"],['sync','مزامنة','','#1d4e89','#e3edf9','tools',"go('data')"],['help','المساعدة','','#0e7490','#d8f1f7','tools',"go('help')"]].map(x=>[x[0],x[1],x[2],x[3],x[4],x[5],x[6]]).map(x=>[x[0],x[1],x[2],x[3],x[4],x[5],x[6]]);
const clsRowHome=()=>S.classes.length?`<div class="row" style="justify-content:space-between;margin:6px 4px"><h2 style="font-size:20px;margin:0">🏫 فصولي</h2><button class="sec sm" onclick="addClass()">+ فصل</button></div>${clsCardsHTML(1)}<div style="height:8px"></div>`:'';
const HOMES={
1:c=>chipsRow(c)+clsRowHome()+tilesHTML()+tail(c),
2:c=>chipsRow(c)+clsRowHome()+tilesHTML().replace('class="tiles"','class="tiles t2"')+tail(c),
3:c=>{const h=hstats(c);const T=Object.fromEntries(TILES.concat(EXTRA).map(x=>[x[0],x]));const circ=k=>{const x=T[k];return `<button class="circ" onclick="${x[6]}" style="--c:${x[3]}"><span class="ic">${ico(x[5])}</span><span class="l">${x[1]}</span></button>`};
 const row=k=>{const x=T[k];return `<button class="lr" onclick="${x[6]}" style="--c:${x[3]}"><span class="ic">${ico(x[5])}</span>${x[1]}<span class="ch">‹</span></button>`};
 return `<div class="card" style="background:linear-gradient(135deg,#0e5f6d,#0d9488 60%,#2a9df4);color:#fff;border:0"><div style="opacity:.95;font-weight:700">حصة اليوم</div><div style="font-size:36px;font-weight:900">فصل ${esc(c.name)}</div><button style="background:#0b4f5a;color:#fff;font-size:26px;width:100%;padding:14px;border-radius:16px" onclick="lesson()">▶ ابدأ الحصة</button></div>
 ${clsRowHome()}<h2 style="font-size:20px;margin:6px 4px">اختصارات سريعة</h2><div class="circs">${['att','pts','timer','pick','cont','grades'].map(circ).join('')}</div>
 <h2 style="font-size:20px;margin:6px 4px">المزيد</h2><div class="card" style="padding:0;overflow:hidden">${['rep','students','tt','notes','sync','help'].map(row).join('')}</div>`+tail(c)},
4:c=>{const h=hstats(c);const T=Object.fromEntries(TILES.concat(EXTRA).map(x=>[x[0],x]));const st=k=>`style="--c:${T[k][3]};--t:${T[k][4]}"`;const mini=k=>`<button style="--c:${T[k][3]}" onclick="${T[k][6]}"><span class="ic" style="background:${T[k][3]}">${ico(T[k][5])}</span>${T[k][1]}</button>`;
 const pc=h.n?Math.round(h.pr/h.n*100):0;
 return chipsRow(c)+clsRowHome()+`<div class="bento">
 <button class="bx" ${st('att')} onclick="go('att')"><span>الغياب</span><span class="num">${h.pr}/${h.n}</span><small>حاضر اليوم</small><div class="prog"><i style="width:${pc}%"></i></div></button>
 <button class="bx" ${st('pts')} onclick="go('pts')"><span>النقاط</span>${h.top&&h.top.pts?`<span style="display:flex;align-items:center;gap:8px">${avt(h.top)}<span class="num" style="font-size:34px">${h.top.pts}</span></span><small>الأول: ${esc(h.top.name)}</small>`:'<small>ابدأ بإعطاء النقاط</small>'}</button>
 <button class="bx" ${st('timer')} onclick="openTimer()"><span style="display:flex;align-items:center;gap:8px"><span class="ic" style="width:48px;height:48px;background:#00838f">${ico('timer')}</span>المؤقت</span><small>عد تنازلي كبير</small></button>
 <button class="bx" ${st('pick')} onclick="openPick()"><span style="display:flex;align-items:center;gap:8px"><span class="ic" style="width:48px;height:48px;background:#7b3fb0">${ico('pick')}</span>القرعة</span><small>اختيار عشوائي</small></button>
 <button class="bx sp2" ${st('cont')} onclick="go('cont')"><span style="display:flex;align-items:center;gap:8px"><span class="ic" style="width:48px;height:48px;background:#c2185b">${ico('cont')}</span>المسابقات</span>${(c.teams||[]).length?`<span class="row">${c.teams.map(k=>`<span class="chip" style="border-color:${k.color}">${esc(k.name)} <b style="color:${lite(k.color)}">${k.pts}</b></span>`).join('')}</span>`:'<small>قسّم الفصل إلى فرق وابدأ</small>'}</button>
 <button class="bx" ${st('grades')} onclick="go('grades')"><span>الدرجات</span><span class="num">${h.avg}%</span><small>متوسط الفصل</small></button></div>
 <div style="height:12px"></div><div class="mini">${['rep','students','tt','notes','sync'].map(mini).join('')}</div>`+tail(c)},
5:c=>`<div class="night">${chipsRow(c)}${clsRowHome()}${tilesHTML()}</div>`+tail(c)
};
const tilesHTML=()=>''&&'<div class="tiles">'+TILES.filter(x=>x[0]!=='lesson').map(([k,l,sm,c,tn,ic,fn,h])=>`<button class="tile${h?' hero':''}" style="--c:${c};--t:${tn}" onclick="${fn}"><span class="ic">${ico(ic)}</span><span>${l}<br><small>${sm}</small></span></button>`).join('')+'</div>';
const VIEWS={help(){return '<div class="card"><h2>❓ دليل الاستخدام</h2>'+HELP.map(([a,b])=>`<p><b>${a}:</b> ${b}</p>`).join('')+'</div>'},
home(){let hs=window.HS||S.hs||2;if(!HOMES[hs])hs=2;return HOMES[hs](C())},
home_old(){const c=C(),n=c.students.length;const t=today();
 const ab=c.students.filter(s=>s.att[t]==='a').length;const pr=c.students.filter(s=>s.att[t]==='p').length;
 const avg=clsAvg(c);
 const top=[...c.students].sort((a,b)=>b.pts-a.pts).slice(0,3).filter(s=>s.pts>0);
 return `<div class="chips">${S.teacher?`<span class="chip">${esc(S.teacher)}</span>`:''}<span class="chip">فصل ${esc(c.name)}</span><span class="chip">${n} طالب</span><span class="chip" style="color:#4ade80">حاضر اليوم ${pr}</span><span class="chip" style="color:#ff8a80">غائب ${ab}</span><span class="chip">متوسط ${avg}%</span></div>
 ${tilesHTML()}
 <div style="height:14px"></div>${alerts(c)}${top.length?`<div class="card"><h2>الأعلى نقاطا</h2>${top.map((s,i)=>`<div class="big row">${['🥇','🥈','🥉'][i]} ${avt(s)} ${esc(s.name)} — ${s.pts}</div>`).join('')}</div>`:''}${charts(c)}
 <div class="card"><button class="bad sm" onclick="delClass()">حذف هذا الفصل</button></div>`},
students(){const c=C();return `<div class="card"><h2>إضافة طلاب</h2><p class="muted">اكتب أو الصق الأسماء، اسم في كل سطر.</p><textarea id="names" rows="5" style="width:100%" placeholder="أحمد علي&#10;سارة محمد"></textarea><div class="row" style="margin-top:8px"><button onclick="addNames()">إضافة</button></div></div>
 <div class="card"><h2>قائمة الطلاب (${c.students.length})</h2>${srch()}${c.students.length?az(c).map((s,i)=>hit(s)?`<div class="row"><span style="width:34px">${i+1}</span><input value="${esc(s.name)}" onchange="renameS('${s.id}',this.value)" style="flex:1;min-width:160px"><button class="bad sm" onclick="delS('${s.id}')">حذف</button></div>`:'').join(''):'<div class="empty">لا يوجد طلاب بعد</div>'}</div>`},
grades(){const c=C();
 return `<style>.cg{display:grid;gap:2px;width:100%;box-sizing:border-box;direction:rtl}.cgi{border:1px solid var(--line);border-radius:6px;padding:2px 1px;min-width:0;box-sizing:border-box}.cgi input{width:100%!important;min-width:0;box-sizing:border-box;padding:0!important;height:24px!important;min-height:0!important;font-size:12px!important;margin:0!important;border-radius:4px;text-align:center;-moz-appearance:textfield;border-width:1px!important}.cgi input::-webkit-outer-spin-button,.cgi input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}.cgn{margin-bottom:2px!important;font-size:10px!important;padding:0!important;height:22px!important}.cgr{display:flex;flex-direction:column;gap:1px}.cgr label{display:flex;flex-direction:column;align-items:stretch;font-size:9px;min-width:0;gap:0;white-space:nowrap;color:#dbe7ff;text-align:center;line-height:1.1}.cgr button{padding:0!important;width:100%!important;min-width:0!important;height:16px!important;min-height:0!important;font-size:11px;line-height:1;margin-top:1px}.card{overflow-x:hidden}</style><div class="card"><h2>أعمدة الدرجات</h2><div class="cg" style="grid-template-columns:repeat(${Math.max(4,Math.ceil(c.cols.length/2))},minmax(0,1fr))">${c.cols.map(k=>`<div class="cgi"><input class="cgn" value="${esc(k.name)}" onchange="colEdit('${k.id}','name',this.value)"><div class="cgr"><label>من<input type="number" value="${k.max}" onchange="colEdit('${k.id}','max',this.value)"></label><label>وزن<input type="number" value="${k.w??''}" placeholder="${k.max}" onchange="colEdit('${k.id}','w',this.value)"></label><button class="bad sm" onclick="colDel('${k.id}')">×</button></div></div>`).join('')}</div><button class="sec" onclick="colAdd()" style="margin-top:8px">+ عمود</button></div>
 <div class="card"><h2>الدرجات</h2>${(()=>{expSet({title:'الدرجات - '+c.name,head:['#','الطالب',...c.cols.map(k=>k.name+'/'+k.max),'المجموع/'+maxT(c)],rows:az(c).map((s,i)=>[i+1,s.name,...c.cols.map(k=>s.g[k.id]===undefined||s.g[k.id]===''?'—':s.g[k.id]),total(c,s)]),sum:'',date:dateAr()});return expBar()})()}${srch()}${c.students.length?`<div class="scroll"><table><tr><th>#</th><th>الطالب</th>${c.cols.map(k=>`<th>${esc(k.name)}<br><small>/${k.max}${wt(k)!==+k.max?' (وزن '+wt(k)+')':''}</small></th>`).join('')}<th>المجموع<br><small>/${maxT(c)}</small></th></tr>
 ${az(c).map((s,i)=>!hit(s)?'':`<tr><td>${i+1}</td><td class="nm">${esc(s.name)}</td>${c.cols.map(k=>`<td><input class="g" type="number" inputmode="decimal" min="0" max="${k.max}" value="${s.g[k.id]??''}" onchange="setG('${s.id}','${k.id}',this)"></td>`).join('')}<td><b id="t_${s.id}">${total(c,s)}</b></td></tr>`).join('')}</table></div>`:'<div class="empty">أضف طلابا أولا</div>'}</div>`},
att(){const c=C();const d=window.attDate||today();const L={p:'حاضر',a:'غائب',l:'متأخر',e:'بعذر',n:'—'};
 expSet({title:'الغياب والحضور - '+c.name+' - '+d,head:['#','الطالب','الحالة','غياب','تأخر'],rows:az(c).map((s,i)=>{const v=s.att[d]||'n',st=attStats(s);return [i+1,s.name,L[v],st.a,st.l]}),sum:'',date:dateAr()});
 return `<div class="card"><h2>الغياب والحضور</h2>${expBar()}<div class="row"><label>التاريخ <input type="date" id="ad" value="${d}" onchange="attDate=this.value;render()"></label><button class="ok sm" onclick="allP()">الكل حاضر</button></div>
 ${srch()}${c.students.length?`<div class="scroll"><table><tr><th>#</th><th>الطالب</th><th>الحالة (اضغط للتغيير)</th><th>غياب</th><th>تأخر</th></tr>${az(c).map((s,i)=>{if(!hit(s))return '';const v=s.att[d]||'n',st=attStats(s);return `<tr><td>${i+1}</td><td class="nm">${esc(s.name)}</td><td><button class="att ${v}" onclick="cyc('${s.id}')">${L[v]}</button></td><td>${st.a}</td><td>${st.l}</td></tr>`}).join('')}</table></div>`:'<div class="empty">أضف طلابا أولا</div>'}</div>`},
pts(){const c=C();return `<div class="card"><h2>نقاط الطلاب</h2><div class="row"><button class="warn sm" onclick="resetPts()">تصفير النقاط</button><button class="sec sm" onclick="undoReset()">استرجاع آخر تصفير</button></div>
 <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">${c.students.map(s=>ptCard(s)).join('')||'<div class="empty">أضف طلابا أولا</div>'}</div></div>`},
cont(){const c=C();teams(c);const mx=Math.max(1,...c.teams.map(k=>k.pts));
 let h=`<div class="card"><h2>🏆 مسابقة الفرق</h2><div class="row"><button class="ok" onclick="addTeamN()">تقسيم الطلاب إلى فرق عشوائيا</button><button class="ok" style="background:#0f766e" onclick="addTeamBal()">⚖ فرق متوازنة حسب المستوى</button>${c.teams.length?'<button class="sec" onclick="tmZero()">تصفير نقاط الفرق</button><button class="bad sm" onclick="tmClear()">حذف الفرق</button>':''}</div><p class="muted">التقسيم يستثني الغائبين اليوم تلقائيا.</p>`;
 h+=c.teams.map(k=>{const m=c.students.filter(s=>s.team===k.id);return `<div class="card" style="border:3px solid ${k.color}"><div class="row"><input value="${esc(k.name)}" onchange="tmName('${k.id}',this.value)" style="font-weight:700;width:150px"><button class="bad sm" onclick="tmPts('${k.id}',-1)">−1</button><span class="big" style="min-width:50px;text-align:center;color:${lite(k.color)};font-weight:800">${k.pts}</span><button class="ok sm" onclick="tmPts('${k.id}',1)">+1</button><button class="ok sm" onclick="tmPts('${k.id}',5)">+5</button></div><div class="bw"><div class="bar" style="width:${k.pts/mx*80}%;background:${k.color}"></div></div><div class="muted">${m.map(s=>esc(s.name)).join('، ')||'لا أعضاء'}</div></div>`}).join('')+'</div>';
 const q=c.quiz[qi];
 h+=`<div class="card"><h2>❓ وضع المسابقة (أسئلة)</h2>${c.quiz.length?`<p class="muted">${c.quiz.length} سؤال</p><div class="row"><button class="warn" onclick="quizNext()">سؤال عشوائي ◀</button>${q?'<button class="sec" onclick="quizReveal()">إظهار الإجابة</button>':''}</div>${q?`<div class="pick" style="font-size:34px">${esc(q.q)}</div>${qShow?`<div class="pick" style="background:#d5efdf;border-color:#1b7a43;font-size:34px">${esc(q.a)||'—'}</div>`:''}<p class="muted">امنح النقاط للفريق الفائز من الأعلى.</p>`:''}`:'<p class="muted">لا توجد أسئلة بعد.</p>'}
 <textarea id="qz" rows="4" style="width:100%" placeholder="سؤال | إجابة (سطر لكل سؤال)&#10;What is the plural of child? | children"></textarea><div class="row" style="margin-top:8px"><button onclick="quizAdd()">إضافة الأسئلة</button>${c.quiz.length?'<button class="bad sm" onclick="quizClear()">مسح الأسئلة</button>':''}</div></div>`;
 return h},
rep(){const c=C();return `<div class="card"><h2>تقرير طالب</h2><div class="row"><select id="rs" onchange="drawRep()">${c.students.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select><button onclick="dlRep()">⬇ حفظ كصورة</button><button class="sec" onclick="window.print()">طباعة</button></div><div class="row"><button class="ok" onclick="bulkRep()">🖨 تقارير كل الطلاب (للطباعة، صفحة لكل طالب)</button></div><canvas id="cv" style="max-width:100%;border:1px solid var(--line);border-radius:10px"></canvas></div>
 <div class="card"><h2>كشف الفصل</h2><div class="row"><button onclick="csvOut()">⬇ تصدير الدرجات (Excel/CSV)</button></div></div>`},
tt(){const D=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];const P=8;let h='<div class="card"><h2>الجدول الأسبوعي</h2><div class="scroll"><table class="tt"><tr><th></th>'+D.map(d=>`<th>${d}</th>`).join('')+'</tr>';
 for(let p=1;p<=P;p++){h+=`<tr><th>حصة ${p}</th>`+D.map((d,i)=>`<td><input value="${esc(S.tt[i+'_'+p]||'')}" placeholder="—" onchange="S.tt['${i}_${p}']=this.value;save()"></td>`).join('')+'</tr>'}return h+'</table></div></div>'},
notes(){const c=C();return `<div class="card"><h2>ملاحظات الفصل</h2><textarea rows="4" style="width:100%" onchange="C().notes=this.value;save()">${esc(c.notes)}</textarea></div>`},
snotes(){const c=C();const L=az(c);const n=L.filter(s=>s.note&&String(s.note).trim()).length;return `<div class="card"><h2>🗒 ملاحظات الطلاب</h2><p class="muted">فصل ${esc(c.name)}: ${n} من ${L.length} طالب لديهم ملاحظة. تحفظ تلقائيا عند الخروج من الخانة، وتظهر في تقرير ولي الأمر.</p></div>`+(L.map(s=>`<div class="card"><b>${esc(s.name)}</b><textarea rows="2" style="width:100%;margin-top:6px" onchange="setNote('${s.id}',this.value)">${esc(s.note)}</textarea></div>`).join('')||'<div class="card empty">أضف طلابا أولا</div>')},
data(){return `${syncCard()}${impCard()}<div class="card" style="border:3px solid #1b7a43"><h2>💾 حفظ بياناتك واسترجاعها</h2><p><b>آخر نسخة احتياطية: ${S.lastBackup?S.lastBackup:'لم تحفظ بعد'}</b></p><p class="muted">بياناتك محفوظة على هذا الجهاز فقط. اضغط "حفظ نسخة" ليتنزل ملف باسمك، ثم أرسله لنفسك (واتساب أو بريد) أو احفظه في مكان آمن. لفتح بياناتك على جهاز جديد أو بعد مسح المتصفح: افتح هذا الرابط واضغط "استرجاع نسخة" واختر الملف. ملف النسخة يحتوي أسماء طلابك: لا ترسله لأحد غير نفسك. البيانات التجريبية لا تدخل في النسخة.</p><div class="row"><button class="ok" style="font-size:1.1em" onclick="backup()">⬇ حفظ نسخة احتياطية</button><label class="sec" style="padding:9px 16px;border-radius:10px;background:#e4dfd2;font-weight:600;cursor:pointer">⬆ استرجاع نسخة<input type="file" accept=".json" hidden onchange="restore(this)"></label><label class="sec" style="padding:9px 16px;border-radius:10px;background:#fff7d6;border:2px solid #e0b400;font-weight:600;cursor:pointer">📥 استيراد من التطبيق القديم<input type="file" accept=".json" hidden onchange="importUfuq(this)"></label></div></div><div class="card"><h2>🔒 الخصوصية وعزل البيانات</h2><p>كل معلم يفتح الرابط على جهازه ويدخل بياناته بنفسه. بيانات الطلاب تحفظ داخل متصفح هذا الجهاز فقط، ولا ترسل لأي خادم ولا يراها أحد، ولا تتداخل مع بيانات معلم آخر. لا يوجد تسجيل دخول ولا حسابات. المسؤول عن الحفاظ على البيانات هو نسخة احتياطية تحفظها أنت. مسح بيانات المتصفح يحذف البيانات، فاحتفظ بنسخة. لنقل بياناتك لجهاز آخر استخدم النسخة الاحتياطية.</p><p class="muted">المعلم: <b>${esc(S.teacher||'—')}</b> <button class="sec sm" onclick="setTeacher()">تغيير الاسم</button></p></div><div class="card"><h2>🧪 بيانات تجريبية للعرض</h2><p>تضيف 3 فصول وهمية لمعلمين وهميين (أسماء خيالية) مع درجات وغياب ونقاط، لتجربة المنصة. لا علاقة لها بأي طالب حقيقي، وتبقى على جهازك فقط. بياناتك الحقيقية لا تتأثر.</p><button onclick="loadDemo()">🧪 إضافة البيانات التجريبية</button> <button class="sec" onclick="removeDemo()">🗑 حذف البيانات التجريبية</button></div>
 
 <div class="card"><h2>🔄 مزامنة الهاتف والكمبيوتر (بدون حساب)</h2><p class="muted">أدخل بياناتك على أي جهاز، ثم أرسل نسخة منه لجهازك الآخر (واتساب لنفسك مثلا) واختر "دمج". الدمج يأخذ الأحدث لكل خانة (درجة، غياب يوم، نقاط طالب...) ولا يحذف ما أدخلته على الجهاز الآخر.</p><div class="row"><button onclick="shareBackup()">📤 إرسال نسخة لجهازي الآخر</button><label style="padding:9px 16px;border-radius:10px;background:#e4dfd2;font-weight:600;cursor:pointer">🔄 دمج نسخة من جهاز آخر<input type="file" accept=".json" hidden onchange="mergeIn(this)"></label></div></div>
 <div class="card"><h2>استيراد من Excel</h2><p class="muted">اختر ملف Excel (xlsx) أو CSV. العمود الأول: اسم الطالب، وباقي الأعمدة درجات (الصف الأول عناوين الأعمدة). يضاف للفصل الحالي.</p><div class="row"><button class="sec" onclick="tmpl()">⬇ قالب فارغ</button><input type="file" accept=".csv,.txt,.xlsx" ${C()?'':'disabled'} onchange="fileIn(this)"></div></div>`}
};
function alerts(c){const out=[];az(c).forEach(s=>{const days=Object.keys(s.att).sort();let run=0;for(let i=days.length-1;i>=0;i--){if(s.att[days[i]]==='a')run++;else break}const a=attStats(s).a;
 if(run>=3)out.push(`${esc(s.name)}: غائب ${run} أيام متتالية`);else if(a>=5)out.push(`${esc(s.name)}: إجمالي الغياب ${a} أيام`);
 const mt=maxT(c);if(mt&&c.cols.some(k=>s.g[k.id]!==undefined&&s.g[k.id]!=='')&&pctOf(c,s)<50)out.push(`${esc(s.name)}: درجاته أقل من 50%`)});
 return out.length?`<div class="card"><h2>⚠ تنبيهات (${out.length})</h2>${out.map(x=>`<div class="alert">${x}</div>`).join('')}</div>`:''}
function charts(c){if(!c.students.length)return '';const mt=maxT(c);if(!mt)return '';
 const b=[0,0,0,0,0];c.students.forEach(s=>{const p=total(c,s)/mt*100;b[p>=excThr()?0:p>=80?1:p>=65?2:p>=50?3:4]++});const L=['90%+','80-89%','65-79%','50-64%','أقل من 50%'],mx=Math.max(...b,1);
 const av=c.cols.map(k=>{const v=c.students.map(s=>parseFloat(s.g[k.id])).filter(x=>!isNaN(x));return[k.name,v.length&&k.max?v.reduce((a,x)=>a+x,0)/v.length/k.max*100:0]});
 return `<div class="card"><h2>📊 توزيع الدرجات</h2>${b.map((n,i)=>`<div class="bw"><span class="l">${L[i]}</span><div class="bar" style="width:${n/mx*60}%"></div><b>${n}</b></div>`).join('')}</div><div class="card"><h2>📈 متوسط كل عمود</h2>${av.map(([n,p])=>`<div class="bw"><span class="l">${esc(n)}</span><div class="bar" style="width:${p*0.6}%;background:#1b7a43"></div><b>${Math.round(p)}%</b></div>`).join('')}</div>`}
function ptCard(s){return `<div class="pt">${avt(s)}<span class="n">${esc(s.name)}</span><button class="bad sm" onclick="addP('${s.id}',-1)">−</button><span class="s" id="p_${s.id}">${s.pts}</span><button class="ok sm" onclick="addP('${s.id}',1)">+</button></div>`}
function addNames(){const c=C();const l=$('#names').value.split('\n').map(x=>x.trim()).filter(Boolean);l.forEach(n=>c.students.push(mkStudent(n)));save();toast('أضيف '+l.length+' طالب');render()}
function renameS(id,v){C().students.find(s=>s.id===id).name=v.trim();save()}
function delS(id){const c=C(),s=c.students.find(x=>x.id===id);if(confirm('حذف '+s.name+'؟')){c.students=c.students.filter(x=>x!==s);save();render()}}
function colEdit(id,f,v){const k=C().cols.find(x=>x.id===id);if(f==='w'){if(v===''||isNaN(+v))delete k.w;else k.w=+v}else k[f]=f==='max'?(+v||0):v;save();render()}
function colAdd(){C().cols.push({id:uid(),name:'عمود جديد',max:10});save();render()}
function colDel(id){if(confirm('حذف العمود وكل درجاته؟')){C().cols=C().cols.filter(k=>k.id!==id);save();render()}}
function setG(sid,kid,el){const c=C(),s=c.students.find(x=>x.id===sid),k=c.cols.find(x=>x.id===kid);let v=el.value;if(v!==''){v=parseFloat(v);if(v>k.max){toast('الدرجة أكبر من '+k.max);el.value='';v=''}}s.g[kid]=v;save();$('#t_'+sid).textContent=total(c,s)}
const ORDER=['p','a','l','e'];
function cyc(id){const d=window.attDate||today(),s=C().students.find(x=>x.id===id);const i=ORDER.indexOf(s.att[d]);s.att[d]=ORDER[(i+1)%4];save();render()}
function allP(){const d=window.attDate||today();C().students.forEach(s=>s.att[d]='p');save();render()}
function addP(id,n){const s=C().students.find(x=>x.id===id);s.pts=Math.max(0,s.pts+n);save();const e=document.getElementById('p_'+id);if(e)e.textContent=s.pts;const l=document.getElementById('lp_'+id);if(l)l.textContent=s.pts}
let lastReset=null;
function resetPts(){if(!confirm('تصفير نقاط الفصل الحالي؟ يمكن استرجاعه مرة واحدة.'))return;const c=C();lastReset={id:c.id,v:c.students.map(s=>[s.id,s.pts])};c.students.forEach(s=>s.pts=0);S.lastReset=lastReset;save();render()}
function undoReset(){const r=S.lastReset;if(!r||r.id!==cur)return toast('لا يوجد تصفير للاسترجاع');const c=C();r.v.forEach(([id,p])=>{const s=c.students.find(x=>x.id===id);if(s)s.pts=p});S.lastReset=null;save();render()}
function setNote(id,v){C().students.find(s=>s.id===id).note=v;save()}
/* report */
function drawRep(){const c=C();const cv=$('#cv');if(!cv||!c.students.length)return;const sel=$('#rs');const s=c.students.find(x=>x.id===sel.value)||c.students[0];
 const W=900,rows=c.cols.length,H=330+rows*56+(s.note?90:0);cv.width=W;cv.height=H;const x=cv.getContext('2d');x.direction='rtl';x.textAlign='right';
 x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#1d4e89';x.fillRect(0,0,W,90);x.fillStyle='#fff';x.font='bold 34px Tahoma,Arial';x.fillText('تقرير الطالب',W-30,56);
 x.textAlign='left';x.font='bold 22px Tahoma,Arial';x.fillText('Classy',34,40);x.font='16px Tahoma,Arial';x.fillText('Mr.Mahmoud Fouad',34,64);x.textAlign='right';x.fillStyle='#14202e';x.font='bold 30px Tahoma,Arial';x.fillText(s.name,W-30,140);x.font='24px Tahoma,Arial';x.fillStyle='#4a5868';x.fillText('الفصل: '+c.name,W-30,178);
 const st=attStats(s);const ov=wScore(c,s);x.fillText(`النسبة العامة: ${ov===null?'—':Math.round(ov)+'%'}   (رسمي ${hasG(s)?pctOf(c,s)+'%':'—'} · نور ${hasN(s)?Math.round(noorPct(s))+'%':'—'})   النقاط: ${s.pts}`,W-30,206);x.fillText(`الحضور: ${st.p}   الغياب: ${st.a}   التأخر: ${st.l}   بعذر: ${st.e}`,W-30,232);
 let y=240;x.fillStyle='#e9eef5';x.fillRect(30,y,W-60,48);x.fillStyle='#14202e';x.font='bold 24px Tahoma,Arial';x.fillText('البند',W-50,y+33);x.textAlign='left';x.fillText('الدرجة',60,y+33);x.textAlign='right';y+=48;
 c.cols.forEach(k=>{x.strokeStyle='#c9c2b3';x.strokeRect(30,y,W-60,56);x.font='24px Tahoma,Arial';x.fillText(k.name,W-50,y+37);x.textAlign='left';x.fillText((s.g[k.id]===''||s.g[k.id]==null?'—':s.g[k.id])+' / '+k.max,60,y+37);x.textAlign='right';y+=56});
 x.fillStyle='#1d4e89';x.font='bold 28px Tahoma,Arial';x.fillText('المجموع',W-50,y+44);x.textAlign='left';x.fillText(total(c,s)+' / '+maxT(c),60,y+44);x.textAlign='right';y+=70;
 if(s.note){x.fillStyle='#14202e';x.font='22px Tahoma,Arial';x.fillText('ملاحظة: '+s.note.slice(0,70),W-30,y+20)}}
function repURL(s){const sel=$('#rs');if(!sel){go('rep')}const old=sel.value;sel.value=s.id;drawRep();const u=$('#cv').toDataURL('image/png');sel.value=old;return u}
function bulkRep(){const c=C();if(!c.students.length)return;const urls=c.students.map(repURL);drawRep();const o=document.createElement('div');o.className='prn';o.id='bulk';o.innerHTML='<div class="noprint row"><button class="bad" onclick="$(\'#bulk\').remove()">✕ إغلاق</button><button onclick="document.querySelectorAll(\'.lesson:not(#bulk)\').forEach(x=>x.style.display=\'none\');window.print()">طباعة / حفظ PDF</button></div>'+urls.map(u=>`<div class="pg"><img src="${u}"></div>`).join('');o.style.display='block';document.body.appendChild(o)}
function dlRep(){const a=document.createElement('a');a.href=$('#cv').toDataURL('image/png');a.download='report.png';a.click()}
/* data */
function dl(name,txt,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=name;a.click()}
function backup(){S.lastBackup=today();save();const o=Object.assign({},S,{classes:S.classes.filter(c=>!c.demo)});dl('classy-backup-'+(S.teacher||'').replace(/\s+/g,'-')+'-'+today()+'.json',JSON.stringify(o),'application/json');toast('تم حفظ النسخة. أرسلها لنفسك على واتساب أو احفظها في مكان آمن');render()}
function backupDue(){const real=S.classes.some(c=>!c.demo&&c.students.length);if(!real)return false;if(!S.lastBackup)return true;return (Date.now()-new Date(S.lastBackup).getTime())/864e5>=7}
function backupBanner(){return backupDue()?'<div class="card" style="background:#ffe9e9;border:2px solid #c0392b"><b>⚠ لم تحفظ نسخة احتياطية'+(S.lastBackup?' منذ أكثر من أسبوع (آخر نسخة '+S.lastBackup+')':' بعد')+'.</b> بياناتك على هذا الجهاز فقط، وإذا مُسح المتصفح أو ضاع الجوال تضيع البيانات. <button class="ok sm" onclick="backup()">⬇ احفظ نسخة الآن</button></div>':''}


function ufuqConvert(d){
 if(!d||!Array.isArray(d.classes)||!Array.isArray(d.students))throw new Error('bad');
 const hash=id=>{let h=0;for(const ch of String(id))h=(h*31+ch.charCodeAt(0))>>>0;return h};
 const pts={};let lost=0;const sids=new Set(d.students.map(x=>x.id));
 (d.pointsLog||[]).forEach(l=>{if(sids.has(l.sid))pts[l.sid]=(pts[l.sid]||0)+(+l.v||0);else lost++});
 const rank={a:4,l:3,e:2,p:1};let attRaw=0,attCells=0;const attCls={};
 const classes=d.classes.map((c,ci)=>{
  const cols=(c.gradeItems||[]).map(k=>({id:k.id,name:k.name,max:k.max,w:k.weight}));
  const sts=d.students.filter(x=>x.classId===c.id).map((x,i)=>{const g={};const gr=(c.grades||{})[x.id]||{};for(const k in gr)if(gr[k]!==null&&gr[k]!==''&&!isNaN(+gr[k]))g[k]=+gr[k];
   return{id:x.id,name:x.name,av:AV[hash(x.id)%AV.length],pts:pts[x.id]||0,g,att:{},note:x.note||'',o:i+1,phone:x.phone||''}});
  const sm={};sts.forEach(s=>sm[s.id]=s);
  const ad=(d.attendance||{})[c.id]||{};
  for(const key in ad){const day=key.split('#')[0];for(const sid in ad[key]){const v=ad[key][sid];attRaw++;const s=sm[sid];if(!s||!rank[v])continue;const old=s.att[day];if(!old)attCells++;if(!old||rank[v]>rank[old])s.att[day]=v}}
  const quiz=(d.questions||[]).filter(q=>q.cid===c.id).map(q=>({q:q.text,a:(q.options||[])[q.correct]||''}));
  return{id:c.id,grade:c.grade,name:c.name||(c.grade+'.'+c.section),cols,notes:'',teams:[],quiz,o:ci+1,students:sts,subject:c.subject||''}});
 const cname={};classes.forEach(c=>cname[c.id]=c.name);
 const tt={};let ttn=0;Object.entries(d.timetable||{}).forEach(([day,pp])=>Object.entries(pp).forEach(([p,cid])=>{if(cname[cid]){tt[day+'_'+p]=cname[cid];ttn++}}));
 const imp={src:'ufuq',teacherInfo:d.teacher||{},settings:d.settings||{},criteria:d.criteria||[],pointsLog:d.pointsLog||[],notes:d.notes||[],events:d.events||[],templates:d.templates||[],questions:d.questions||[],picker:d.picker||{},attFull:d.attendance||{},timetable:d.timetable||{},preps:d.preps||[],homeworks:d.homeworks||[],exams:d.exams||[]};
 const rep={classes:classes.length,students:classes.map(c=>c.name+':'+c.students.length),studentsTotal:classes.reduce((a,c)=>a+c.students.length,0),pointsLog:(imp.pointsLog||[]).length,pointsOrphans:lost,ptsSum:classes.reduce((a,c)=>a+c.students.reduce((x,s)=>x+s.pts,0),0),attRaw,attCells,gradeCells:classes.reduce((a,c)=>a+c.students.reduce((x,s)=>x+Object.keys(s.g).length,0),0),cols:classes.reduce((a,c)=>a+c.cols.length,0),notes:imp.notes.length,events:imp.events.length,templates:imp.templates.length,questions:imp.questions.length,tt:ttn,criteria:imp.criteria.length};
 return{classes,tt,imp,teacher:(d.teacher&&d.teacher.name)||'',rep};
                                                                          }
