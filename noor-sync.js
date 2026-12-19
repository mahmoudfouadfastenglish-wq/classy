/* once-guard v1: a one-time fix must not re-run on a new device. The flag travels with the data (S.fl) and is also kept in localStorage. */
function onceDone(k){try{if(localStorage.getItem(k))return true}catch(e){}try{var e2=S&&S.fl&&S.fl['flag|'+k];return !!(e2&&e2[0])}catch(e){return false}}
function onceMark(k){try{localStorage.setItem(k,'1')}catch(e){}try{if(S&&S.fl)S.fl['flag|'+k]=[1,Date.now()]}catch(e){}}
const NSV='45';
/* Noor points auto-load for Classy. Data file noor.enc is encrypted (ECDH P-256 + AES-GCM); only the private key on the teacher's own device can read it. */
(function(){
const PUB={x:"SWOgJpri-gBDXYNdtGKZeCc7QItvyiNEFx_a-FbJOD8",y:"ab5hRgNaOFTMtdbU-nJN5ZC0uyoQCAKjxe23RDSF2mE"};
const LK='noor-key-d';
let NMAP={},MIG={};try{const z=JSON.parse(localStorage.getItem('noor-map-v1')||'null');if(z){NMAP=z.map||{};MIG=z.mig||{}}}catch(e){}

if(location.search.includes('demo=1'))return;
const b64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
function setKey(v){v=(v||'').trim();const mm=v.match(/nk=([A-Za-z0-9_-]{43})/);if(mm)v=mm[1];if(!/^[A-Za-z0-9_-]{43}$/.test(v))return false;try{localStorage.setItem(LK,v)}catch(e){return false}return true}
const m=location.hash.match(/nk=([A-Za-z0-9_-]{43})/);
if(m){setKey(m[1]);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
function banner(txt,cb){txt='[v'+NSV+'] '+txt;try{let p=document.getElementById('noorpill');if(!p){p=document.createElement('div');p.id='noorpill';p.style.cssText='position:fixed;top:2px;left:2px;z-index:99999;background:#f2c200;color:#000;font:700 11px system-ui;padding:1px 6px;border-radius:8px;pointer-events:none';document.body.appendChild(p)}p.textContent='v'+NSV+' '+(txt.length>40?txt.slice(0,40):txt)}catch(e){}if(txt.indexOf('\u2705')>=0){const x=document.getElementById('noorbn');if(x)x.remove();return}let b=document.getElementById('noorbn');if(!b){b=document.createElement('div');b.id='noorbn';b.style.cssText='position:fixed;left:8px;right:8px;bottom:78px;z-index:9999;background:#1b2a4a;color:#fff;border:2px solid #f2c200;border-radius:12px;padding:10px 14px;font-weight:700;text-align:center;direction:rtl;cursor:pointer';document.body.appendChild(b)}b.textContent=txt;b.onclick=cb||null}
async function dec(d,blob){const pk=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:blob.epk.x,y:blob.epk.y,ext:true},{name:'ECDH',namedCurve:'P-256'},false,[]);
const sk=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:PUB.x,y:PUB.y,d,ext:true},{name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);
const bits=await crypto.subtle.deriveBits({name:'ECDH',public:pk},sk,256);const ak=await crypto.subtle.importKey('raw',bits,'AES-GCM',false,['decrypt']);
const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(blob.iv)},ak,b64(blob.ct));return JSON.parse(new TextDecoder().decode(pt))}

/* sorting: chosen metric drives the order, highest first, ties by name */
try{const byName=(x,y)=>String(x.name).localeCompare(String(y.name),'ar');
try{const _lc=String.prototype.localeCompare;String.prototype.localeCompare=function(o,l,op){if(l==='ar'){return _lc.call(nm(this),nm(o),'ar',op)}return _lc.call(this,o,l,op)}}catch(e){}

try{window.noorMax=function(){let m=1;(S.classes||[]).forEach(c=>(c.students||[]).forEach(s=>{if(hasN(s)&&+s.noor>m)m=+s.noor}));return m};
window.noorPct=function(s){return Math.max(0,Math.min(100,(+s.noor||0)/noorMax()*100))};
window.ptsPct=function(c,s){const mp=Math.max(20,...c.students.map(x=>+x.pts||0));return Math.max(0,Math.min(100,(+(s&&s.pts)||0)/mp*100))};
window.wParts=function(c,s){const w=WT();const anyG=c.students.some(hasG),anyP=c.students.some(x=>(+x.pts||0)!==0),anyN=c.students.some(hasN);const P=[];
if(anyG)P.push({k:'g',w:+w.g,v:hasG(s)?Math.min(100,pctOf(c,s)):0});if(anyN)P.push({k:'n',w:+w.n,v:hasN(s)?noorPct(s):0});if(anyP)P.push({k:'p',w:+w.p,v:ptsPct(c,s)});return P};
window.wScore=function(c,s){try{const P=wParts(c,s);const d=P.reduce((a,x)=>a+x.w,0);return d>0?P.reduce((a,x)=>a+x.w*x.v,0)/d:null}catch(e){return null}};
if(window.VIEWS&&VIEWS.rank){const ov=VIEWS.rank;VIEWS.rank=function(){return String(ov.apply(this,arguments)).replace('إذا ناقص مصدر لطالب يُحسب من المصادر المتوفرة له فقط.','متوسط موزون: كل مصدر يتحول إلى نسبة من 100 (الرسمي من الدرجة الكاملة، نور من أعلى نور، نقاط Classy من أعلى طالب في الفصل)، والمصدر الناقص لطالب يُحسب صفرا.')}}}catch(e){}
try{if(typeof render==='function'){const _r=render;window.render=function(){inject();const _x=_r.apply(this,arguments);try{const m=document.getElementById('main');if(m)m.classList.toggle('nobar',!(tab==='stats'||tab==='gstat'))}catch(e){}return _x};inject()}}catch(e){}
if(typeof sortedStu==='function'){const old=sortedStu;window.sortedStu=function(c){const m=PS&&PS.sort;const a=[...c.students];
if(m==='pts')return a.sort((x,y)=>((+y.pts||0)-(+x.pts||0))||byName(x,y));
if(m==='noor')return a.sort((x,y)=>{const v=s=>hasN(s)?+s.noor:-Infinity;return (v(y)-v(x))||byName(x,y)});
if(m==='final')return a.sort((x,y)=>{const f=s=>{const w=wScore(c,s);return w===null?-Infinity:w};return (f(y)-f(x))||byName(x,y)});
return a.sort(byName)}}
if(typeof rankRows==='function'){const orr=rankRows;window.rankRows=function(c){const r=orr(c);if(r&&r.ok)r.ok.sort((a,b)=>(b.v-a.v)||byName(a.s,b.s));return r}}}catch(e){}

/* board: show Noor points on the cards in the Noor view (or when Classy points are all zero); default board view = Noor */
try{if(typeof boardHTML==='function'){const ob=boardHTML;window.boardHTML=function(ctx){let h=ob(ctx);try{const c=C();if(!c||typeof h!=='string')return h;const allZero=c.students.every(s=>!(+s.pts));const anyN=c.students.some(s=>hasN(s));const showN=anyN&&(PS.sort==='noor'||(allZero&&PS.sort!=='pts'));const by0={};c.students.forEach(s=>by0[s.id]=s);if(PS.sort==='final'){return h.replace(/(cardTap\('([^']+)'\)[\s\S]*?<span class="stp[^"]*">)([^<]*)(<\/span>)/g,(m,a,id,v,z)=>{const s=by0[id];const f=s?wScore(c,s):null;return s?a+(f===null?'—':(Math.round(f*10)/10)+'%')+z:m})}
if(!showN)return h;
const by={};c.students.forEach(s=>by[s.id]=s);let out=h.replace(/(cardTap\('([^']+)'\)[\s\S]*?<span class="stp[^"]*">)([^<]*)(<\/span>)/g,(m,a,id,v,z)=>{const s=by[id];if(!(s&&hasN(s)))return m;const rk=+s.nrank||+((String(s.note||'').match(/ترتيب نور: (\d+)/)||[])[1]||0);const dl=(typeof s.nd==='number'&&s.nd)?' <span dir="ltr" style="font-size:.7em;font-weight:800;display:inline-block;color:'+(s.nd>0?'#4ade80':'#ff8a80')+'">'+(s.nd>0?'+':'\u2212')+Math.abs(s.nd)+'</span>':'';return a+Math.round(+s.noor)+' نور'+(rk?' <span dir="ltr" style="font-size:.7em;opacity:.8;display:inline-block">#'+rk+'</span>':'')+dl+z});const nD=S.noorDelta;if(nD){const _m=String(nD.read||'').slice(5,7),_d=String(nD.read||'').slice(8,10),_t=String(nD.read||'').slice(11,16),_MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],_mi=parseInt(_m,10);const rd=_d?(parseInt(_d,10)+' '+(_MN[_mi-1]||'')+' '+_t):String(nD.read||'');out='<div style="margin:0 0 8px;padding:6px 10px;border-radius:10px;background:#16233d;border:1px solid #2a3b5e;font-size:14px;font-weight:700;color:#dbe6f7;direction:rtl">من آخر تحديث ('+rd+'): زاد '+nD.up+' · قلّ '+nD.dn+' · الصافي '+(nD.net>0?'+':'')+nD.net+' نقطة</div>'+out}return out}catch(e){return h}}}
if(typeof PS==='object'&&PS&&!PS.sort&&!PS.noorDef){PS.noorDef=1;PS.sort='noor'}}catch(e){}
function hs(s){let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h.toString(36)}
const AD='٠١٢٣٤٥٦٧٨٩';
function nm(x){return String(x==null?'':x).replace(/[٠-٩]/g,d=>AD.indexOf(d)).replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0600-\u06FFa-zA-Z0-9 ]/g,' ').replace(/\s+/g,' ').trim().replace(/(^| )عبد /g,'$1عبد').toLowerCase()}
function tk(x){return nm(x).split(' ').filter(Boolean).map(t=>t.length>4&&t.startsWith('ال')?t.slice(2):t)}
function sameStu(a,b){const A=tk(a),B=tk(b);if(!A.length||!B.length)return false;if(A.join(' ')===B.join(' '))return true;const sh=A.length<=B.length?A:B,lg=A.length<=B.length?B:A;if(sh.length>=2&&sh.every(t=>lg.includes(t))&&sh[0]===lg[0])return true;if(A.length>=2&&B.length>=2&&A[0]===B[0]&&A[A.length-1]===B[B.length-1])return true;return false}
function secOf(c){const t=nm((c.name||'')+' '+(c.grade||'')+' '+(c.section||''));let m=t.match(/(\d+)\D+(\d+)/);return m?m[1]+'.'+m[2]:null}
function findStu(c,name,used){const f=c.students.filter(x=>!used.has(x)&&sameStu(x.name,name));if(f.length===1)return f[0];const ex=f.filter(x=>tk(x.name).join(' ')===tk(name).join(' '));if(ex.length>1){const sc=x=>Object.values(x.g||{}).filter(v=>v!==''&&v!=null).length*10+Object.keys(x.att||{}).length+Math.abs(+x.pts||0)/1000;return ex.slice().sort((a,b)=>sc(b)-sc(a))[0]}return ex.length===1?ex[0]:null}
function persist(){try{localStorage.setItem('noor-map-v1',JSON.stringify({map:NMAP,mig:MIG}))}catch(e){}}
function inject(){try{(S.classes||[]).forEach(c=>(c.students||[]).forEach(s=>{if(NMAP[s.id]!==undefined&&(s.noor===undefined||s.noor===''||s.noor===null))s.noor=NMAP[s.id]}))}catch(e){}}

let DUPR=[];
function dedupe(c,used){const keep=[...used];const left=c.students.filter(s=>!used.has(s)&&!/منتصر/.test(nm(s.name)));if(!left.length)return;
left.forEach(U=>{const sc=M=>{const A=tk(U.name),B=tk(M.name);return A.filter(x=>B.includes(x)).length/Math.max(A.length,B.length)};
const cand=keep.filter(M=>sameStu(U.name,M.name)).map(M=>({M,v:sc(M)})).sort((a,b)=>b.v-a.v);
if(!cand.length){DUPR.push(c.name+': لم يُدمج (لا يوجد شبيه): '+U.name);return}
if(cand.length>1&&cand[0].v===cand[1].v){DUPR.push(c.name+': لم يُدمج (أكثر من شبيه): '+U.name);return}
const M=cand[0].M;
try{const bk=JSON.parse(localStorage.getItem('noor-dup-backup')||'[]');bk.push({cls:c.name,removed:U,into:M.id});localStorage.setItem('noor-dup-backup',JSON.stringify(bk))}catch(e){}
let up=+U.pts||0;const npM=+M.noor||0;if(typeof U.nb==='number')up=Math.max(0,up-U.nb);else if(!MIG[U.id]&&npM>=300&&up>=npM-1&&(up-npM)<0.25*npM+150)up=Math.max(0,up-npM);M.pts=Math.round((+M.pts||0)+up);M.g=M.g||{};Object.keys(U.g||{}).forEach(k=>{const v=U.g[k];if((M.g[k]===undefined||M.g[k]===''||M.g[k]===null)&&v!==undefined&&v!==''&&v!==null)M.g[k]=v});
M.att=M.att||{};Object.keys(U.att||{}).forEach(d=>{if(M.att[d]===undefined||M.att[d]==='')M.att[d]=U.att[d]});
const un=String(U.note||'').split(' | ').filter(x=>x&&!/^ترتيب نور/.test(x.trim()));if(un.length){const mn=String(M.note||'');const add=un.filter(x=>!mn.includes(x));if(add.length)M.note=(mn?mn+' | ':'')+add.join(' | ')}
try{(S.plog||[]).forEach(e=>{for(const q in e){if(e[q]===U.id)e[q]=M.id}})}catch(e){}
c.students=c.students.filter(s=>s!==U);delete NMAP[U.id];
DUPR.push(c.name+': دُمج "'+U.name+'" في "'+M.name+'" (نقاط '+up+')')});
try{localStorage.setItem('noor-dup-report',JSON.stringify({t:Date.now(),r:DUPR}))}catch(e){}}
function cleanup(){let ch=0;try{(S.classes||[]).forEach(c=>{if(String(c.id).startsWith('noor-5-'))return;
const bk=(o)=>{try{const b=JSON.parse(localStorage.getItem('noor-dup-backup')||'[]');b.push(o);localStorage.setItem('noor-dup-backup',JSON.stringify(b))}catch(e){}};
const ph=c.students.filter(s=>/^طالب\s*[إاأ]ضافي/.test(String(s.name||'').trim()));
ph.forEach(s=>{const empty=!Object.values(s.g||{}).some(v=>v!==''&&v!=null)&&!Object.keys(s.att||{}).length&&!String(s.note||'').trim();
if(empty){bk({cls:c.name,removed:s,why:'placeholder'});c.students=c.students.filter(x=>x!==s);delete NMAP[s.id];DUPR.push(c.name+': حُذف الطالب الوهمي "'+s.name+'"');ch++}
else DUPR.push(c.name+': لم يُحذف (به بيانات): '+s.name)});
const sc=x=>Object.values(x.g||{}).filter(v=>v!==''&&v!=null).length*10+Object.keys(x.att||{}).length+(hasN(x)?5:0)+Math.abs(+x.pts||0)/1000;
const grp={};c.students.forEach(s=>{if(/منتصر/.test(nm(s.name)))return;const k=tk(s.name).join(' ');(grp[k]=grp[k]||[]).push(s)});
const losers=new Set();Object.values(grp).forEach(a=>{if(a.length>1){a.sort((x,y)=>sc(y)-sc(x));a.slice(1).forEach(x=>losers.add(x))}});
if(losers.size){const used=new Set(c.students.filter(s=>!losers.has(s)));const n0=c.students.length;dedupe(c,used);ch+=n0-c.students.length}
})}catch(e){DUPR.push('خطأ تنظيف: '+(e&&e.message||e))}
if(ch){try{localStorage.setItem('noor-dup-report',JSON.stringify({t:Date.now(),r:DUPR}))}catch(e){}persist();save();render()}return ch}
let NB={};try{NB=JSON.parse(localStorage.getItem('noor-bonus-v1')||'{}')||{}}catch(e){}
const bonusOf=id=>Object.values(NB[id]||{}).reduce((a,b)=>a+(+b||0),0);
window.__nb={has:(id,k)=>!!(NB[id]&&NB[id][k]),add(id,k,v){NB[id]=NB[id]||{};if(NB[id][k])return false;NB[id][k]=v;try{localStorage.setItem('noor-bonus-v1',JSON.stringify(NB))}catch(e){}return true},del(id,k){if(!(NB[id]&&NB[id][k]))return false;delete NB[id][k];try{localStorage.setItem('noor-bonus-v1',JSON.stringify(NB))}catch(e){}return true}};
/* v20: the +30 reward lives only in the noor-bonus-v1 ledger and the points log; it never touches official Noor values or rankings. One-time fix: remove any bonus previously merged into s.noor/NMAP and force a re-read of the official file. */
try{if(!localStorage.getItem('nb-fix-v1')){localStorage.setItem('nb-fix-v1','1');(S.classes||[]).forEach(c=>(c.students||[]).forEach(s=>{const b=bonusOf(s.id);if(b>0&&+s.noor>0){s.noor=Math.max(0,(+s.noor||0)-b);NMAP[s.id]=s.noor}}));persist();S.noorT='';try{save()}catch(e){}}}catch(e){}
function apply(D){S.classes=S.classes||[];const real=()=>S.classes.filter(c=>!String(c.id).startsWith('noor-5-'));let matched=0,added=0,total=0,upd=0;const rep=[];
D.classes.forEach(cl=>{const sec=cl.name;total+=cl.students.length;let tgt=real().find(c=>secOf(c)===sec);
if(!tgt){let best=null,bn=0;real().forEach(c=>{const used=new Set();let n=0;cl.students.forEach(st=>{const s=findStu(c,st.name,used);if(s){used.add(s);n++}});if(n>bn){bn=n;best=c}});if(best&&bn>=Math.max(3,Math.floor(cl.students.length*0.4)))tgt=best}
let created=false;if(!tgt){tgt=S.classes.find(c=>c.id===cl.id);if(!tgt){tgt={id:cl.id,grade:cl.grade,name:cl.name,cols:[],notes:'',teams:[],quiz:[],o:S.classes.length+1,students:[],subject:'English'};S.classes.push(tgt)}created=true}
else{S.classes=S.classes.filter(c=>!(String(c.id).startsWith('noor-5-')&&c.id===cl.id&&c!==tgt))}
const used=new Set();let m=0,ad=0;
cl.students.forEach(st=>{if(/منتصر/.test(String(st.name||'')))return;let s=findStu(tgt,st.name,used);const np=Math.round(st.pts);
if(s){used.add(s);m++;if(!MIG[s.id]){if(typeof s.nb==='number'){s.pts=Math.max(0,Math.round((+s.pts||0)-s.nb))}else if(np>=300&&(+s.pts||0)>=np-1&&(+s.pts-np)<0.25*np+150){s.pts=Math.max(0,Math.round(+s.pts-np))}MIG[s.id]=1}delete s.nb;s.noor=np;NMAP[s.id]=np;if(st.rank)s.nrank=st.rank}
else{s={id:st.id,name:st.name,av:AV[parseInt(hs(st.name),36)%AV.length],pts:0,g:{},att:{},note:'',o:tgt.students.length+1,phone:'',noor:np,nrank:st.rank};NMAP[s.id]=np;MIG[s.id]=1;tgt.students.push(s);used.add(s);ad++}
{const base=String(s.note||'').split(' | ').filter(x=>x&&!/^ترتيب نور/.test(x.trim())).join(' | ');s.note=(base?base+' | ':'')+'ترتيب نور: '+st.rank+' من 82'};upd++});
try{dedupe(tgt,used)}catch(e){DUPR.push('خطأ دمج: '+(e&&e.message||e))}
matched+=m;added+=ad;rep.push(sec+'→'+tgt.name+' ('+m+'/'+cl.students.length+(ad?' +'+ad+' جدد':'')+')')});
try{const mx=Math.max(0,...D.classes.flatMap(c=>c.students.map(x=>Math.round(x.pts))));const nmA=Math.ceil(mx/1000)*1000||100;S.wt=Object.assign({},S.wt||{});if(!(+S.wt.nm>100)||S.wtNmAuto===S.wt.nm){S.wt.nm=nmA;S.wtNmAuto=nmA}}catch(e){}if(S.wtSet!=='80-10-10'){S.wt.g=80;S.wt.p=10;S.wt.n=10;S.wtSet='80-10-10'}try{cleanup()}catch(e){}persist();/* v45: points movement since the previous refresh (local only; never changes official values) */try{const SNK='noor-snap-v1';const sn=JSON.parse(localStorage.getItem(SNK)||'null');const cur={read:D.read,pts:{}};let up=0,dn=0,net=0,any=false;(S.classes||[]).forEach(c=>(c.students||[]).forEach(s=>{if(!hasN(s))return;const v=Math.round(+s.noor);cur.pts[s.id]=v;if(sn&&sn.read&&sn.read!==D.read&&sn.pts&&sn.pts[s.id]!==undefined){const d=v-sn.pts[s.id];s.nd=d;any=true;if(d>0)up++;else if(d<0)dn++;net+=d}}));if(any)S.noorDelta={read:sn.read,up:up,dn:dn,net:net};try{localStorage.setItem(SNK,JSON.stringify(cur))}catch(e){}}catch(e){}S.noorT=D.read;S.noorV=13;S.noorRep='رسمي: '+S.classes.reduce((a,c)=>a+c.students.filter(hasG).length,0)+' طالب · مطابقة '+matched+' من '+total+(added?' (+'+added+' جدد)':'');if(!cur||!S.classes.find(c=>c.id===cur))cur=S.classes[0].id;save();render();return{added,upd,matched,total,rep:S.noorRep}}
async function askKey(){let v='';try{v=await navigator.clipboard.readText()}catch(e){}if(!setKey(v)){v=prompt('الصق مفتاح نور أو الرابط كاملا');if(!v||!setKey(v)){if(v)alert('مفتاح غير صحيح');return}}run()}
let busy=false,RT=0;const RD=[3000,8000,20000,45000,90000,180000];
function retry(e){const d=RD[Math.min(RT,RD.length-1)];RT++;const cached=S.noorT&&Object.keys(NMAP).length>0;if(cached){banner('✅ نقاط نور '+S.noorT+' (محفوظة على الجهاز)'+(RT>3?' · إعادة المحاولة تلقائيا':''),()=>{busy=false;RT=0;run()})}else banner('⏳ جاري تحميل نقاط نور… (محاولة '+RT+')',()=>{busy=false;RT=0;run()});setTimeout(()=>{busy=false;run()},d)}
async function run(){if(busy)return;busy=true;try{try{cleanup()}catch(e){}const d=localStorage.getItem(LK);if(!d){banner('🔑 مفتاح نور غير موجود على هذا الجهاز: اضغط هنا للصق المفتاح',askKey);return}
const r=await fetch('noor.enc?v='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('http '+r.status);RT=0;
const blob=await r.json();if(S.noorT&&S.noorT>=blob.t&&S.noorV===13&&Object.keys(NMAP).length>0){banner('✅ نقاط نور '+S.noorT+' — '+(S.noorRep||''),()=>{busy=false;S.noorT='';run()});return}
let D;try{D=await dec(d,blob)}catch(e){banner('المفتاح غير صحيح لهذا الملف: اضغط للصق مفتاح جديد',()=>{try{localStorage.removeItem(LK)}catch(e){}busy=false;run()});return}
const x=apply(D);banner('✅ نقاط نور '+D.read+': تمت مطابقة '+x.matched+' من '+x.total+(x.added?' (+'+x.added+' جدد)':''),()=>{busy=false;S.noorT='';run()})}catch(e){retry(e)}finally{busy=false}}
const go=()=>{setTimeout(run,300);setTimeout(run,5000);setTimeout(run,15000)};if(document.readyState==='complete')go();else addEventListener('load',go);document.addEventListener('visibilitychange',()=>{if(!document.hidden)run()});

/* v22 one-time: Writing 2 redo raises for class 5.3, keep the higher mark. User instruction 2026-12-06. Only the W2 column in 5.3 is touched; ambiguous or missing names are skipped and recorded. */
try{if(!onceDone('w2-fix-2026-12')){
const R=[['إبراهيم راشد الناصري',1],['الحسن علي المقرشي',3],['المعتز حميد المقرشي',2],['الوليد هلال الحاتمي',5],['راشد أمجد الحاتمي',1],['سعيد حميد المقرشي',2],['سليمان سعيد المقرشي',1],['علي محسن المعمري',5],['فارس ناصر المعمري',1],['فراس أحمد الحاتمي',5]];
const rep={t:Date.now(),applied:[],kept:[],missing:[],col:null,cls:null,err:null};
const cls=(S.classes||[]).find(c=>!String(c.id).startsWith('noor-5-')&&secOf(c)==='5.3');
if(!cls)rep.err='no class 5.3';
else{rep.cls=cls.name;
 const cols=cls.cols||[];
 const col=cols.find(k=>/^\s*w\s*2\s*$/i.test(String(k.name)))||cols.find(k=>/writing/i.test(String(k.name))&&/2/.test(String(k.name)));
 if(!col)rep.err='no Writing 2 column';
 else{rep.col=String(col.name)+'/'+col.max;
  const pick=(c,name)=>{const f=c.students.filter(x=>sameStu(x.name,name));if(f.length===1)return f[0];const ex=f.filter(x=>tk(x.name).join(' ')===tk(name).join(' '));return ex.length===1?ex[0]:null};
  R.forEach(pair=>{const nm0=pair[0],v=pair[1];const s=pick(cls,nm0);
   if(!s){rep.missing.push(nm0);return}
   s.g=s.g||{};const old=parseFloat(s.g[col.id]);
   if(!isNaN(old)&&old>=v){rep.kept.push([nm0,old]);return}
   s.g[col.id]=v;rep.applied.push([nm0,isNaN(old)?null:old,v])});
  try{onceMark('w2-fix-2026-12')}catch(e){}
  try{save()}catch(e){}
  try{banner('✅ Writing 2 (5.3): تم تحديث '+rep.applied.length+' درجة'+(rep.kept.length?' · '+rep.kept.length+' محفوظة أعلى':'')+(rep.missing.length?' · '+rep.missing.length+' غير واضح/موجود':''),()=>{})}catch(e){}
 }}
try{localStorage.setItem('w2-fix-report',JSON.stringify(rep))}catch(e){}
}}catch(e){}
/* v36 one-time: make sure every grade column used by the December fixes exists (create only when missing). User instruction 2026-12-06. */
try{if(!onceDone('cols-ensure-2026-12-06b')){
const NEED=[['5.1','W2',5,/^\s*w\s*2\s*$|writing[^0-9]*2/i],['5.1','Interaction',10,/inter/i],
['5.2','Grm/Voc',5,/voc|gram/i],['5.2','Presentation',5,/pres/i],
['5.3','Reading',10,/read/i],['5.3','Grm/Voc',5,/voc|gram/i],['5.3','ST1',10,/^\s*st\s*1\s*$/i],['5.3','ST2',10,/^\s*st\s*2\s*$/i],['5.3','Presentation',5,/pres/i],['5.3','Interaction',10,/inter/i],['5.3','W1',5,/^\s*w\s*1\s*$|writing[^0-9]*1/i],['5.3','W2',5,/^\s*w\s*2\s*$|writing[^0-9]*2/i]];
const rep={t:Date.now(),created:[],found:[],err:null};
NEED.forEach((n,i)=>{
 const cls=(S.classes||[]).find(c=>!String(c.id).startsWith('noor-5-')&&(secOf(c)===n[0]||(n[0]==='5.2'&&/خامس/.test(String(c.name||''))&&String(c.name).includes('2'))));
 if(!cls){rep.err='no class '+n[0];return}
 cls.cols=cls.cols||[];
 let col=cls.cols.find(k=>n[3].test(String(k.name)));
 if(!col){col={id:'pp36'+i,name:n[1],max:n[2]};cls.cols.push(col);rep.created.push(n[0]+' '+n[1])}
 else rep.found.push(n[0]+' '+String(col.name));
});
try{onceMark('cols-ensure-2026-12-06b')}catch(e){}
try{save()}catch(e){}
try{localStorage.setItem('cols-ensure-report',JSON.stringify(rep))}catch(e){}
}}catch(e){}

/* v33 one-time: Writing 2 redo raises for class 5.1, keep the higher mark. User instruction 2026-12-06. Only the W2 column in 5.1 is touched; ambiguous or missing names are skipped and recorded. */
try{if(!onceDone('w2-fix-2026-12-51')){
const R=[['أحمد حمد النيري',2],['أنس حمود المعمري',1],['حمد هزاع المعمري',5],['هزاع سعيد الحاتمي',4]];
const rep={t:Date.now(),applied:[],kept:[],missing:[],col:null,cls:null,err:null};
const cls=(S.classes||[]).find(c=>!String(c.id).startsWith('noor-5-')&&secOf(c)==='5.1');
if(!cls)rep.err='no class 5.1';
else{rep.cls=cls.name;
 const cols=cls.cols||[];
 const col=cols.find(k=>/^\s*w\s*2\s*$/i.test(String(k.name)))||cols.find(k=>/writing/i.test(String(k.name))&&/2/.test(String(k.name)));
 if(!col)rep.err='no Writing 2 column';
 else{rep.col=String(col.name)+'/'+col.max;
  const pick=(c,name)=>{const f=c.students.filter(x=>sameStu(x.name,name));if(f.length===1)return f[0];const ex=f.filter(x=>tk(x.name).join(' ')===tk(name).join(' '));return ex.length===1?ex[0]:null};
  R.forEach(pair=>{const nm0=pair[0],v=pair[1];const s=pick(cls,nm0);
   if(!s){rep.missing.push(nm0);return}
   s.g=s.g||{};const old=parseFloat(s.g[col.id]);
   if(!isNaN(old)&&old>=v){rep.kept.push([nm0,old]);return}
   s.g[col.id]=v;rep.applied.push([nm0,isNaN(old)?null:old,v])});
  try{onceMark('w2-fix-2026-12-51')}catch(e){}
  try{save()}catch(e){}
  try{banner('✅ Writing 2 (5.1): تم تحديث '+rep.applied.length+' درجة'+(rep.kept.length?' · '+rep.kept.length+' محفوظة أعلى':'')+(rep.missing.length?' · '+rep.missing.length+' غير واضح/موجود':''),()=>{})}catch(e){}
 }}
try{localStorage.setItem('w2-fix-51-report',JSON.stringify(rep))}catch(e){}
}}catch(e){}


/* v34 one-time: Grammar/Vocabulary redo raise for class 5.2 (roster #21), keep the higher mark. User instruction 2026-12-06. Only the Grm/Voc column in 5.2 is touched. */
try{if(!onceDone('gv-fix-2026-12-52')){
const R=[['علي جمعه مصبح خليفه الحاتمي',5]];
const rep={t:Date.now(),applied:[],kept:[],missing:[],col:null,cls:null,err:null};
const cls=(S.classes||[]).find(c=>{if(String(c.id).startsWith('noor-5-'))return false;if(secOf(c)==='5.2')return true;return /خامس/.test(String(c.name||''))&&String(c.name).includes('2')});
if(!cls)rep.err='no class 5.2';
else{rep.cls=cls.name;
 const cols=cls.cols||[];
 const col=cols.find(k=>/voc/i.test(String(k.name)))||cols.find(k=>/gram/i.test(String(k.name)));
 if(!col)rep.err='no Grm/Voc column';
 else{rep.col=String(col.name)+'/'+col.max;
  const pick=(c,name)=>{const f=c.students.filter(x=>sameStu(x.name,name));if(f.length===1)return f[0];const ex=f.filter(x=>tk(x.name).join(' ')===tk(name).join(' '));return ex.length===1?ex[0]:null};
  R.forEach(pair=>{const nm0=pair[0],v=pair[1];const s=pick(cls,nm0);
   if(!s){rep.missing.push(nm0);return}
   s.g=s.g||{};const old=parseFloat(s.g[col.id]);
   if(!isNaN(old)&&old>=v){rep.kept.push([nm0,old]);return}
   s.g[col.id]=v;rep.applied.push([nm0,isNaN(old)?null:old,v])});
  try{onceMark('gv-fix-2026-12-52')}catch(e){}
  try{save()}catch(e){}
  try{banner('✅ Grm/Voc (5.2): تم تحديث '+rep.applied.length+' درجة'+(rep.kept.length?' · '+rep.kept.length+' محفوظة أعلى':'')+(rep.missing.length?' · '+rep.missing.length+' غير واضح/موجود':''),()=>{})}catch(e){}
 }}
try{localStorage.setItem('gv-fix-52-report',JSON.stringify(rep))}catch(e){}
}}catch(e){}


/* v35 one-time: Reading redo raise for class 5.3 (roster #22), keep the higher mark. User instruction 2026-12-06. Only the Reading column in 5.3 is touched. */
try{if(!onceDone('rd-fix-2026-12-53')){
const R=[['فراس أحمد عبدالله راشد الحاتمي',9]];
const rep={t:Date.now(),applied:[],kept:[],missing:[],col:null,cls:null,err:null};
const cls=(S.classes||[]).find(c=>!String(c.id).startsWith('noor-5-')&&secOf(c)==='5.3');
if(!cls)rep.err='no class 5.3';
else{rep.cls=cls.name;
 const cols=cls.cols||[];
 const col=cols.find(k=>/read/i.test(String(k.name)));
 if(!col)rep.err='no Reading column';
 else{rep.col=String(col.name)+'/'+col.max;
  const pick=(c,name)=>{const f=c.students.filter(x=>sameStu(x.name,name));if(f.length===1)return f[0];const ex=f.filter(x=>tk(x.name).join(' ')===tk(name).join(' '));return ex.length===1?ex[0]:null};
  R.forEach(pair=>{const nm0=pair[0],v=pair[1];const s=pick(cls,nm0);
   if(!s){rep.missing.push(nm0);return}
   s.g=s.g||{};const old=parseFloat(s.g[col.id]);
   if(!isNaN(old)&&old>=v){rep.kept.push([nm0,old]);return}
   s.g[col.id]=v;rep.applied.push([nm0,isNaN(old)?null:old,v])});
  try{onceMark('rd-fix-2026-12-53')}catch(e){}
  try{save()}catch(e){}
  try{banner('✅ Reading (5.3): تم تحديث '+rep.applied.length+' درجة'+(rep.kept.length?' · '+rep.kept.length+' محفوظة أعلى':'')+(rep.missing.length?' · '+rep.missing.length+' غير واضح/موجود':''),()=>{})}catch(e){}
 }}
try{localStorage.setItem('rd-fix-53-report',JSON.stringify(rep))}catch(e){}
}}catch(e){}


/* v36 one-time: paper-gradebook alignment (5.1 Interaction, 5.2 Presentation, 5.3 Grm/Voc). User instruction 2026-12-06. Higher marks are kept (retake rule); only the listed cells are touched. */
try{if(!onceDone('paper-fix-2026-12-06')){
const R=[['5.1',['إسماعيل ياسر المقرشي'],/inter/i,8],
['5.2',['المؤيد راشد الحاتمي'],/pres/i,4],
['5.3',['الحسن علي المقرشي'],/voc|gram/i,5],
['5.3',['حسام سليم المقرشي'],/voc|gram/i,5],
['5.3',['خالد الوليد المقرشي'],/voc|gram/i,3],
['5.3',['راشد ناصر اليعربي'],/voc|gram/i,4]];
const rep={t:Date.now(),applied:[],kept:[],missing:[],err:null};
R.forEach(r=>{
 const cls=(S.classes||[]).find(c=>!String(c.id).startsWith('noor-5-')&&(secOf(c)===r[0]||(r[0]==='5.2'&&/خامس/.test(String(c.name||''))&&String(c.name).includes('2'))));
 if(!cls){rep.missing.push('class '+r[0]);return}
 const col=(cls.cols||[]).find(k=>r[2].test(String(k.name)));
 if(!col){rep.missing.push(r[0]+' missing col');return}
 let s=null;
 for(const nm0 of r[1]){const f=cls.students.filter(x=>sameStu(x.name,nm0));if(f.length===1){s=f[0];break}const ex=f.filter(x=>tk(x.name).join(' ')===tk(nm0).join(' '));if(ex.length===1){s=ex[0];break}}
 if(!s){rep.missing.push(r[1][0]);return}
 s.g=s.g||{};const old=parseFloat(s.g[col.id]);
 if(!isNaN(old)&&old>=r[3]){rep.kept.push([r[1][0],old]);return}
 s.g[col.id]=r[3];rep.applied.push([r[1][0],isNaN(old)?null:old,r[3],String(col.name)])});
try{onceMark('paper-fix-2026-12-06')}catch(e){}
try{save()}catch(e){}
try{banner('✅ السجل الورقي: تم تحديث '+rep.applied.length+' درجات'+(rep.kept.length?' · '+rep.kept.length+' محفوظة أعلى':''),()=>{})}catch(e){}
try{localStorage.setItem('paper-fix-report',JSON.stringify(rep))}catch(e){}
}}catch(e){}

/* v37 one-time: paper-gradebook correction, 5.3 Reading for Al-Hasan (paper is the basis; this is a deliberate lowering 10->9). User instruction 2026-12-06. Only that cell is touched. */
try{if(!onceDone('paper-fix2-2026-12-06')){
const R=[['5.3',['الحسن علي المقرشي'],/read/i,9]];
const rep={t:Date.now(),applied:[],missing:[],err:null};
R.forEach(r=>{
 const cls=(S.classes||[]).find(c=>!String(c.id).startsWith('noor-5-')&&secOf(c)===r[0]);
 if(!cls){rep.missing.push('class '+r[0]);return}
 const col=(cls.cols||[]).find(k=>r[2].test(String(k.name)));
 if(!col){rep.missing.push(r[0]+' missing col');return}
 let s=null;
 for(const nm0 of r[1]){const f=cls.students.filter(x=>sameStu(x.name,nm0));if(f.length===1){s=f[0];break}const ex=f.filter(x=>tk(x.name).join(' ')===tk(nm0).join(' '));if(ex.length===1){s=ex[0];break}}
 if(!s){rep.missing.push(r[1][0]);return}
 s.g=s.g||{};const old=parseFloat(s.g[col.id]);
 if(!isNaN(old)&&old===r[3]){rep.applied.push([r[1][0],old,r[3],String(col.name)]);return}
 s.g[col.id]=r[3];rep.applied.push([r[1][0],isNaN(old)?null:old,r[3],String(col.name)])});
try{onceMark('paper-fix2-2026-12-06')}catch(e){}
try{save()}catch(e){}
try{banner('✅ السجل الورقي: تم تصحيح درجة Reading (خامس 3)',()=>{})}catch(e){}
try{localStorage.setItem('paper-fix2-report',JSON.stringify(rep))}catch(e){}
}}catch(e){}

/* v38 one-time: add Al-Muntasir to class 5.3 at position 8 with his paper grades, and set the authoritative 5.3 roster order (28 students). User instruction 2026-12-06. */
try{if(!onceDone('munt-add-2026-12-06')){
const ORDER=['إبراهيم راشد الناصري','أسامة أحمد الحاتمي','أمجد هلال الحاتمي','أواب خليفة الحاتمي','الحسن علي المقرشي','المأمون فهد المقرشي','المعتز حميد المقرشي','المنتصر خالد الحاتمي','المهند راشد الحاتمي','الوليد هلال الحاتمي','حسام سليم المقرشي','خالد الوليد المقرشي','ذياب عبد الله الحاتمي','راشد أمجد الحاتمي','راشد ناصر اليعربي','سعيد حميد المقرشي','سليمان سعيد المقرشي','عدنان محمد الحاتمي','علي محسن المعمري','عمر محمد السمري','فارس ناصر المعمري','فراس أحمد الحاتمي','ماجد يوسف الناصري','محمد أحمد المعمري','محمد سالم المعمري','محمد مشعل الحاتمي','همام سالم الحاتمي','وائل أيوب المعمري'];
const rep={t:Date.now(),added:false,reordered:0,missed:[],grades:[],colSkip:[],err:null};
const cls=(S.classes||[]).find(c=>!String(c.id).startsWith('noor-5-')&&secOf(c)==='5.3');
if(!cls)rep.err='no class 5.3';
else{
 const pick=(name)=>{const f=cls.students.filter(x=>sameStu(x.name,name));if(f.length===1)return f[0];const ex=f.filter(x=>tk(x.name).join(' ')===tk(name).join(' '));return ex.length===1?ex[0]:null};
 ORDER.forEach((nm0,i)=>{
  let s=pick(nm0);
  if(!s&&/منتصر/.test(nm0)){s={id:'m53-add-1',name:'المنتصر خالد الحاتمي',av:AV[parseInt(hs('المنتصر خالد الحاتمي'),36)%AV.length],pts:0,g:{},att:{},note:'',o:8,phone:''};cls.students.push(s);rep.added=true}
  if(!s){rep.missed.push(nm0);return}
  if(s.o!==i+1){s.o=i+1;rep.reordered++}
 });
 const m=cls.students.find(x=>/منتصر/.test(String(x.name||'')));
 if(m){
  const SET=[[/^\s*st\s*1\s*$/i,9],[/^\s*st\s*2\s*$/i,7],[/pres/i,0],[/inter/i,10],[/^\s*w\s*1\s*$|writing[^0-9]*1/i,5],[/^\s*w\s*2\s*$|writing[^0-9]*2/i,5],[/voc|gram/i,5],[/read/i,10],[/^\s*sp\s*1\s*$/i,5],[/^\s*sp\s*2\s*$/i,4],[/^\s*sp\s*3\s*$/i,0],[/^\s*sp\s*4\s*$/i,0],[/^\s*sp\s*5\s*$/i,0],[/^\s*sp\s*6\s*$/i,0],[/^\s*d\s*\.?\s*t\s*$/i,15]];
  m.g=m.g||{};
  SET.forEach(pr=>{const col=(cls.cols||[]).find(k=>pr[0].test(String(k.name)));
   if(!col){rep.colSkip.push(String(pr[0]));return}
   const old=parseFloat(m.g[col.id]);
   if(!isNaN(old)&&old===pr[1])return;
   m.g[col.id]=pr[1];rep.grades.push([String(col.name),isNaN(old)?null:old,pr[1]])});
 }
 try{onceMark('munt-add-2026-12-06')}catch(e){}
 try{save()}catch(e){}
 try{banner('✅ خامس 3: أُضيف المنتصر (رقم 8) مع درجاته، ورُتّب الفصل حسب القائمة الرسمية',()=>{})}catch(e){}
}
try{localStorage.setItem('munt-add-report',JSON.stringify(rep))}catch(e){}
}}catch(e){}

})();

/* v38: Al-Muntasir stays in the 5.3 roster for grades and attendance, but out of every generated report, points ranking and parent-message list (standing user rule, 2026-12-06). */
try{
const exM=n=>/منتصر/.test(String(n||'').replace(/[ً-ْـ]/g,''));
const fCls=c=>c?Object.assign({},c,{students:(c.students||[]).filter(s=>!exM(s.name))}):c;
const withFlt=fn=>function(){const c=C();if(!c)return fn.apply(this,arguments);const o=c.students;c.students=o.filter(s=>!exM(s.name));try{return fn.apply(this,arguments)}finally{c.students=o}};
if(typeof rankHTML==='function'){const _f=rankHTML;window.rankHTML=function(c,p,n){return _f(fCls(c),p,n)}}
if(typeof rankRows==='function'){const _f=rankRows;window.rankRows=function(c){return _f(fCls(c))}}
if(typeof repBody==='function'){const _f=repBody;window.repBody=function(c){return _f((typeof RS!=='undefined'&&RS.t==='stu')?c:fCls(c))}}
if(typeof repData==='function'){const _f=repData;window.repData=function(c){return _f((typeof RS!=='undefined'&&RS.t==='stu')?c:fCls(c))}}
if(typeof monthRows==='function'){const _f=monthRows;window.monthRows=function(c,k){return _f(fCls(c),k)}}
if(typeof bulkRep==='function'){const _f=bulkRep;window.bulkRep=withFlt(_f)}
if(typeof csvOut==='function'){const _f=csvOut;window.csvOut=withFlt(_f)}
if(typeof ovHTML==='function'){const _f=ovHTML;window.ovHTML=withFlt(_f)}
if(typeof VIEWS!=='undefined'&&VIEWS&&typeof VIEWS.msg==='function'){const _f=VIEWS.msg;VIEWS.msg=withFlt(_f)}
}catch(e){}
/* v39: dark print for the manual appreciation certificate and the Student-of-the-Month print (standing no-white rule, 2026-12-06). */
try{
if(typeof certOpen==='function'){window.certOpen=function(){const c=C(),s=c.students.find(x=>x.id===RS.sid);if(!s)return;prnOpen(`<div style="border:10px double #b8860b;border-radius:18px;padding:40px 24px;text-align:center;min-height:520px;background:#0d1b2e;color:#e8eefc;print-color-adjust:exact;-webkit-print-color-adjust:exact"><div style="font-size:54px">🏅</div><h1 style="color:#ffd43b;font-size:44px;margin:6px 0">شهادة تقدير</h1><p style="font-size:22px">تُمنح هذه الشهادة للطالب/ة</p><h2 style="font-size:46px;margin:10px 0;color:#ffffff">${esc(s.name)}</h2><p style="font-size:22px">من الصف ${esc(c.name)}</p><p style="font-size:24px;line-height:2">تقديرًا لجهده وتميزه ومشاركته الإيجابية في الحصة<br>نتمنى له دوام التوفيق والنجاح</p><div style="display:flex;justify-content:space-around;margin-top:50px;font-size:20px"><div>المعلم<br><b>${esc(S.teacher||'')}</b></div><div>التاريخ<br><b>${dateAr()}</b></div></div><p style="margin-top:30px;color:#ffd43b;font-weight:700">Classy · Where lessons come alive</p></div>`)}}
if(typeof certHTML==='function'){const _ch=certHTML;window.certHTML=function(D,s,light){let h=_ch(D,s,light);if(light){h=h.split('background:#fff!important;color:#14202e!important').join('background:#0e1b36!important;color:#ffffff!important;print-color-adjust:exact;-webkit-print-color-adjust:exact').split('#8a6508').join('#ffd43b').split('color:#14202e').join('color:#e8eef9')}return h}}
}catch(e){}

try{const updPill=v=>{try{const p=document.getElementById('noorpill');if(p){p.textContent='v'+NSV+' \u2192 v'+v+' \u00b7 \u0627\u0636\u063a\u0637 \u0644\u0644\u062a\u062d\u062f\u064a\u062b';p.style.pointerEvents='auto';p.style.cursor='pointer';p.style.font='700 13px system-ui';p.onclick=()=>{(window.caches?caches.keys().then(k=>Promise.all(k.map(n=>caches.delete(n)))):Promise.resolve()).then(()=>location.reload())}}}catch(e){}};
const doUpd=v=>{try{if(sessionStorage.getItem('noor-upd-try')===v){updPill(v);return}sessionStorage.setItem('noor-upd-try',v)}catch(e){}(window.caches?caches.keys().then(k=>Promise.all(k.map(n=>caches.delete(n)))):Promise.resolve()).then(()=>location.reload())};
const chk=init=>fetch('noor-sync.js?'+Date.now(),{cache:'no-store'}).then(r=>r.text()).then(x=>{const m=x.match(/const NSV='(\w+)'/);if(m&&m[1]!==NSV){if(init)doUpd(m[1]);else updPill(m[1])}}).catch(()=>{});
setTimeout(()=>chk(true),4000);setInterval(()=>chk(false),60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk(false)})}catch(e){}
/* v13: ranking opens on 5/1 with a class dropdown; Student of the Month lives in the class menu with names hidden until revealed */
try{
const _go=window.go;
if(typeof _go==='function'&&!window.__goR){window.__goR=1;window.go=function(t){try{if((t==='rank'||t==='students')&&tab!==t){const cs=S.classes||[];const f=cs.find(c=>/(^|\D)5\D+1(\D|$)/.test(String(c.name||'')))||cs[0];if(f)cur=f.id}}catch(e){}return _go.apply(this,arguments)}}
const _rk=VIEWS.rank;
VIEWS.rank=function(){let h=_rk();try{const b=botmCard();if(b&&h.startsWith(b))h=h.slice(b.length)}catch(e){}
const cs=S.classes||[];const sel=`<div class="card" style="padding:8px 12px"><div class="row" style="align-items:center;gap:8px"><b>🏫 الصف:</b><select aria-label="اختيار الصف" style="flex:1" onchange="cur=this.value;render()">${cs.map(c=>`<option value="${c.id}" ${c.id===cur?'selected':''}>${esc(c.name)}</option>`).join('')}</select></div></div>`;
return sel+h};
const _bh=window.boardHTML;
window.boardHTML=function(ctx){let h=_bh.apply(this,arguments);try{if(typeof h!=='string'||ctx==='les')return h;
const i=h.indexOf('aria-label="ترتيب الطلاب"');if(i<0)return h;const s0=h.lastIndexOf('<select',i),s1=h.indexOf('</select>',i)+9;
const cur0=(PS.sort==='name'||!PS.sort)?'':PS.sort;
const opts=[['','🔤 أبجدي'],['noor','🌐 نور'],['pts','⭐ نقاط Classy'],['final','🏆 النهائي']];
const sel=`<select onchange="PS.sort=this.value;renderBoard()" aria-label="ترتيب الطلاب">${opts.map(([v,l])=>`<option value="${v}" ${cur0===v?'selected':''}>${l}</option>`).join('')}</select>`;
const cs=S.classes||[];
const bm=`<span class="row" style="gap:4px;align-items:center;flex-wrap:nowrap"><select id="bmcls" aria-label="طالب الشهر: اختيار الصف">${cs.map(c=>`<option value="${c.id}" ${c.id===cur?'selected':''}>${esc(c.name)}</option>`).join('')}</select><button class="sec" onclick="botmPeek(document.getElementById('bmcls').value)">🏆 طالب الشهر</button></span>`;
return h.slice(0,s0)+sel+bm+h.slice(s1)}catch(e){return h}};
window.botmPeek=function(cid,show){try{const k=(typeof MSEL!=='undefined'&&MSEL)||curMK();const R=monthWinners(k);const x=R.per.find(p=>p.c.id===cid);let o=document.getElementById('bmpeek');if(o)o.remove();o=document.createElement('div');o.id='bmpeek';o.style.cssText='position:fixed;inset:0;z-index:9998;background:rgba(5,11,22,.92);display:flex;align-items:center;justify-content:center;padding:16px';
let body;if(!x||!x.w.length)body='<p>لا توجد بيانات كافية لهذا الشهر بعد</p>';
else if(!show)body=`<div style="font-size:48px">🤫</div><p style="font-size:1.1em">طالب الشهر لفصل <b>${esc(x.c.name)}</b>: مفاجأة</p><button class="ok" onclick="botmShow('${cid}')">👁 إظهار الاسم</button>`;
else body=`<div style="font-size:40px">🎉</div><p style="font-size:1.2em"><b style="color:#ffd43b">${x.w.map(r=>esc(r.s.name)).join(' ، ')}</b></p><p class="muted">${esc(x.c.name)} · ${mLabel(k)} · ${f1(x.w[0].sc)}</p><div class="row" style="justify-content:center">${x.w.map(r=>`<button class="sec sm" onclick="botmImg('${r.c.id}','${r.s.id}')">📸 بطاقة</button>`).join('')}<button class="ok sm" onclick="botmCelebrate('${x.c.id}','${x.w.map(r=>r.s.id).join(',')}')">🎉 احتفال</button></div>`;
o.innerHTML=`<div class="card" style="max-width:360px;width:100%;text-align:center">${body}<div style="margin-top:10px"><button class="bad" onclick="document.getElementById('bmpeek').remove()">✕ إغلاق</button></div></div>`;document.body.appendChild(o)}catch(e){toast('تعذر العرض')}};
}catch(e){}

/* v13: Student of the Month reveal show: 30 s, 10..1 countdown with WebAudio drumroll, then name + confetti + fanfare */
try{window.botmShow=function(cid){try{
const k=(typeof MSEL!=='undefined'&&MSEL)||curMK();const R=monthWinners(k);const x=R.per.find(p=>p.c.id===cid);if(!x||!x.w.length){return botmPeek(cid,1)}
['bmpeek','bmshow'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});
if(!document.getElementById('bmcss')){const st=document.createElement('style');st.id='bmcss';st.textContent='@keyframes bmpop{0%{transform:scale(.3);opacity:0}25%{transform:scale(1.25);opacity:1}100%{transform:scale(1)}}@keyframes bmflash{0%{background:#5a3b00}100%{background:#050b16}}@keyframes bmname{0%{transform:scale(.2) rotate(-8deg);opacity:0}60%{transform:scale(1.2) rotate(2deg);opacity:1}100%{transform:scale(1) rotate(0)}}#bmshow button{font-size:clamp(17px,4.8vw,21px);padding:12px 18px}#bmshow #bmrw .card{padding:12px 14px}#bmshow #bmwrap>*{flex-shrink:0}@media (max-width:420px){#bmshow button{font-size:clamp(16px,4.6vw,19px);padding:10px 15px}#bmshow #bmrw .card{padding:9px 11px}#bmshow #bmrw{gap:8px !important}}';document.head.appendChild(st)}
const ov=document.createElement('div');ov.id='bmshow';ov.style.cssText='position:fixed;inset:0;z-index:10000;background:#050b16;color:#ffd43b;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px;overflow:hidden';
ov.innerHTML='<canvas id="bmcv" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1"></canvas><div id="bmwrap" style="position:relative;z-index:2;width:100%"><div id="bmt" style="font-size:clamp(20px,5.8vw,25px);margin-bottom:8px">🏆 طالب الشهر · '+esc(x.c.name)+'</div><div id="bmn" style="font-size:min(46vw,220px);font-weight:900;line-height:1;color:#ffd43b;text-shadow:0 0 30px #ff9500">10</div><div id="bmsub" style="font-size:18px;color:#fff;margin-top:12px;min-height:50px">استعد... 🤫</div><div id="bmbt" style="margin-top:14px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap"></div></div><div style="position:absolute;bottom:18px;left:0;right:0;z-index:3;display:flex;gap:10px;justify-content:center"><button id="bmskip" class="sec">⏭ تخطي</button><button id="bmstop" class="bad">✕ إيقاف</button></div>';
document.body.appendChild(ov);
const TM=[];let ctx=null,raf=0,alive=true,done=false;
const names=x.w.map(r=>r.s.name).join(' ، ');
function stopAll(){alive=false;TM.forEach(clearTimeout);cancelAnimationFrame(raf);try{ctx&&ctx.close()}catch(e){}}
function close(){stopAll();ov.remove()}
const cv=ov.querySelector('#bmcv'),g2=cv.getContext('2d');const P=[];let spawnUntil=0;
function sizeC(){cv.width=innerWidth;cv.height=innerHeight}sizeC();
function loop(){if(!alive)return;g2.clearRect(0,0,cv.width,cv.height);const now=performance.now();if(now<spawnUntil){for(let i=0;i<10;i++)P.push({x:Math.random()*cv.width,y:-10,vx:(Math.random()-.5)*5,vy:2+Math.random()*5,r:4+Math.random()*7,c:'hsl('+(Math.random()*360|0)+',95%,60%)',a:Math.random()*6,va:(Math.random()-.5)*.4})}
for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.a+=p.va;if(p.y>cv.height+20){P.splice(i,1);continue}g2.save();g2.translate(p.x,p.y);g2.rotate(p.a);g2.fillStyle=p.c;g2.fillRect(-p.r,-p.r/2,p.r*2,p.r);g2.restore()}
raf=requestAnimationFrame(loop)}
function rewards(ov,x,k){const key=x.c.id+'|'+k;S.botmNoor=S.botmNoor||{};const ids=x.w.map(r=>r.s.id);let fresh=false;
if(!S.botmNoor[key]){const ts=Date.now();S.plog=S.plog||[];ids.forEach(id=>{if(window.__nb.add(id,key,30)){fresh=true;S.plog.push({id:uid(),sid:id,cid:x.c.id,crit:'مكافأة طالب الشهر: +30 نقطة نور (في Classy فقط)',v:0,i:'🏆',ts:ts,b:1,nb:30})}});S.botmNoor[key]=ids;S.botmAw=S.botmAw||{};if(!S.botmAw[key])S.botmAw[key]=ids;save();render()}
const st=document.createElement('div');st.id='bmrw';st.style.cssText='margin:8px auto 0;display:flex;flex-direction:column;gap:10px;align-items:stretch;width:92%;max-width:640px;text-align:center';
const nm0=x.w[0].s;const idl=ids.join(',');
function draw(){const given=!!S.botmNoor[key];st.innerHTML=`<div style="font-size:clamp(20px,5.8vw,25px);font-weight:800">🎁 مكافآت طالب الشهر</div>
<div class="card" style="border:2px solid #ffd43b;margin:0"><div style="font-size:clamp(20px,5.8vw,25px)">⭐ +30 نقطة نور</div><div class="muted" style="margin:4px 0;font-size:clamp(14px,4vw,17px)">${given?(fresh?'أُضيفت الآن':'تمت إضافتها سابقا (لا تتكرر)'):'تم التراجع عنها'} · في Classy فقط، لا تُرسل إلى منصة نور</div>${given?'<button class="warn sm" id="bmundo">↩ تراجع</button>':'<button class="ok sm" id="bmredo">إضافة +30 مرة أخرى</button>'}</div>
<div class="card" style="border:2px solid #ffd43b;margin:0"><div style="font-size:clamp(20px,5.8vw,25px)">🎟 كوبون «أنا مجيد»</div><div class="row" style="justify-content:center;margin-top:6px"><button id="bmcp">🖼 عرض / حفظ / مشاركة</button></div></div>
<div class="card" style="border:2px solid #ffd43b;margin:0"><div style="font-size:clamp(20px,5.8vw,25px)">📜 شهادة تقدير</div><div class="row" style="justify-content:center;margin-top:6px"><button id="bmce">👁 عرض</button><button class="sec" id="bmcp2">🖨 PDF / طباعة</button></div></div>`;
const q=i=>st.querySelector(i);
if(q('#bmundo'))q('#bmundo').onclick=()=>{S.plog=S.plog||[];ids.forEach(id=>{if(window.__nb.del(id,key))S.plog.push({id:uid(),sid:id,cid:x.c.id,crit:'تراجع: مكافأة طالب الشهر (-30 نور)',v:0,i:'↩',ts:Date.now(),b:1})});delete S.botmNoor[key];if(S.botmAw)delete S.botmAw[key];fresh=false;save();render();draw()};
if(q('#bmredo'))q('#bmredo').onclick=()=>{rewards2()};
q('#bmcp').onclick=()=>botmCoupon(x.c.id,ids,k);
q('#bmce').onclick=()=>{ov.style.zIndex=9000;celStyle();celClose();const o=document.createElement('div');o.id='celov';document.body.appendChild(o);botmCert(x.c.id,idl)};
q('#bmcp2').onclick=()=>{const D=certData(x.c.id,ids[0]);if(D)prnOpen(certHTML(D,nm0,true))}}
function rewards2(){const ts=Date.now();S.plog=S.plog||[];ids.forEach(id=>{if(window.__nb.add(id,key,30)){fresh=true;S.plog.push({id:uid(),sid:id,cid:x.c.id,crit:'مكافأة طالب الشهر: +30 نقطة نور (في Classy فقط)',v:0,i:'🏆',ts:ts,b:1,nb:30})}});S.botmNoor[key]=ids;S.botmAw=S.botmAw||{};S.botmAw[key]=ids;save();render();draw()}
draw();ov.querySelector('#bmbt').after(st)}
function showName(sound){done=true;const n=ov.querySelector('#bmn');n.style.cssText='font-size:'+(names.length>24?'clamp(30px,9vw,44px)':'clamp(36px,11vw,54px)')+';font-weight:900;line-height:1.2;color:#ffd43b;text-shadow:0 0 30px #ff9500;animation:bmname .7s ease-out;max-width:92vw;margin:0 auto;padding:0 6px;box-sizing:border-box;overflow-wrap:break-word';n.textContent=names;ov.querySelector('#bmt').textContent='🎉 طالب الشهر · '+x.c.name+' 🎉';ov.querySelector('#bmsub').textContent=mLabel(k)+' · '+f1(x.w[0].sc);ov.querySelector('#bmt').style.fontSize='clamp(21px,5.8vw,26px)';ov.querySelector('#bmsub').style.fontSize='clamp(18px,5vw,22px)';ov.querySelector('#bmsub').style.minHeight='0';ov.querySelector('#bmsub').style.marginTop='6px';ov.querySelector('#bmbt').style.marginTop='6px';
ov.querySelector('#bmbt').innerHTML=x.w.map(r=>'<button class="sec" onclick="botmImg(\''+r.c.id+'\',\''+r.s.id+'\')">📸 بطاقة</button>').join('');
ov.querySelector('#bmskip').style.display='none';ov.querySelector('#bmstop').textContent='✕ إغلاق';const bb=ov.querySelector('#bmstop').parentElement;bb.style.position='static';bb.style.marginTop='0';bb.style.paddingBottom='0';const wr=ov.querySelector('#bmwrap');if(wr){wr.appendChild(bb);wr.style.cssText='position:relative;z-index:2;width:100%;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;min-height:calc(100vh - 26px);min-height:calc(100dvh - 26px)'}ov.scrollTop=0;ov.style.justifyContent='flex-start';ov.style.overflowY='auto';ov.style.padding='20px 8px 4px';try{rewards(ov,x,k)}catch(e){}
if(sound){spawnUntil=performance.now()+5000;try{navigator.vibrate&&navigator.vibrate([200,80,200,80,400])}catch(e){}}else{spawnUntil=performance.now()+1500}}
ov.querySelector('#bmstop').onclick=close;
ov.querySelector('#bmskip').onclick=()=>{stopAll();alive=true;showName(false);raf=requestAnimationFrame(loop)};
raf=requestAnimationFrame(loop);
try{const AC=window.AudioContext||window.webkitAudioContext;ctx=new AC();ctx.resume&&ctx.resume();
const t0=ctx.currentTime+0.15,mst=ctx.createGain();mst.gain.value=.9;mst.connect(ctx.destination);
const tone=(f,t,d,ty,gn,fe)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(fe)o.frequency.exponentialRampToValueAtTime(fe,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(gn,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(mst);o.start(t);o.stop(t+d+0.05)};
const nb=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
const noise=(t,d,gn,hz,ty)=>{const s=ctx.createBufferSource();s.buffer=nb;const f=ctx.createBiquadFilter();f.type=ty||'bandpass';f.frequency.value=hz;const g=ctx.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(gn,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+d);s.connect(f);f.connect(g);g.connect(mst);s.start(t);s.stop(t+d+0.05)};
for(let i=0;i<10;i++){const T=t0+i*2.5;
 tone(400+i*45,T,.14,'square',.16);
 tone(70,T,.2,'sine',.9,35);tone(70,T+.3,.18,'sine',.7,35);
 const step=Math.max(.045,.2-i*.016);for(let u=T+.45;u<T+2.45;u+=step)noise(u,.07,.07+i*.012,1800+i*150);
 if(i>=7){tone(900+i*60,T+.5,.1,'square',.12);tone(900+i*60,T+1.2,.1,'square',.12)}}
const rs=ctx.createOscillator(),rg=ctx.createGain();rs.type='sawtooth';rs.frequency.setValueAtTime(90,t0+10);rs.frequency.exponentialRampToValueAtTime(1400,t0+25);rg.gain.setValueAtTime(0.0001,t0+10);rg.gain.exponentialRampToValueAtTime(.16,t0+24.8);rg.gain.linearRampToValueAtTime(0.0001,t0+25);rs.connect(rg);rg.connect(mst);rs.start(t0+10);rs.stop(t0+25.1);
const R0=t0+25;noise(R0,2.8,.8,3000,'highpass');tone(110,R0,.8,'sine',1,40);
[[523,0],[659,.14],[784,.28],[1047,.42]].forEach(([f,d])=>{tone(f,R0+d,.4,'sawtooth',.28);tone(f*2,R0+d,.3,'square',.08)});
[523,659,784,1047].forEach(f=>tone(f,R0+.7,2.2,'sawtooth',.2));
for(let j=0;j<18;j++)tone(1500+Math.random()*2500,R0+.8+j*.22,.25,'sine',.1)
}catch(e){}
for(let i=0;i<10;i++)TM.push(setTimeout(()=>{if(!alive||done)return;const n=ov.querySelector('#bmn');n.textContent=10-i;n.style.animation='none';void n.offsetWidth;n.style.animation='bmpop .5s ease-out';n.style.color=i>=7?'#ff5a4d':'#ffd43b';ov.style.animation='none';void ov.offsetWidth;ov.style.animation='bmflash .6s ease-out';ov.querySelector('#bmsub').textContent=i<4?'استعد... 🤫':i<7?'الإثارة تزيد... 🔥':'لحظات ويظهر الاسم! 😱';try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}},150+i*2500));
TM.push(setTimeout(()=>{if(alive&&!done)showName(true)},150+25000));
}catch(e){toast('تعذر العرض')}}}catch(e){}

/* v13: Students page has one tab per class (default first class = 5.1) */
try{const _st=VIEWS.students;VIEWS.students=function(){const cs=S.classes||[];let bar='';
if(cs.length>1){const lab=(c,i)=>cs.length===3?'5.'+(i+1):c.name;bar=`<div class="card" style="padding:8px"><div class="ptabs" style="display:flex;gap:5px;flex-wrap:wrap">${cs.map((c,i)=>`<button class="${c.id===cur?'on':''}" style="flex:1;min-width:90px" onclick="cur='${c.id}';render()">${esc(lab(c,i))} (${c.students.length})</button>`).join('')}</div></div>`}
return bar+_st()}}catch(e){}

/* v14: class tabs on every class-dependent page */
try{const cbar=()=>{const cs=S.classes||[];if(cs.length<2)return '';const lab=(c,i)=>cs.length===3?'5.'+(i+1):c.name;return `<div class="card" style="padding:8px"><div class="ptabs" style="display:flex;gap:5px;flex-wrap:wrap">${cs.map((c,i)=>`<button class="${c.id===cur?'on':''}" style="flex:1;min-width:90px" onclick="cur='${c.id}';render()">${esc(lab(c,i))} (${c.students.length})</button>`).join('')}</div></div>`};
['snotes','att','grades','gstat','pts','skl','rep'].forEach(k=>{const f=VIEWS[k];if(typeof f==='function')VIEWS[k]=function(){const h=f.apply(this,arguments);return h?cbar()+h:h}})}catch(e){}

window.botmCoupon=function(cid,ids,k){try{const c=S.classes.find(z=>z.id===cid);const s=c.students.find(z=>z.id===ids[0]);const names=ids.map(i=>(c.students.find(z=>z.id===i)||{}).name).filter(Boolean).join(' ، ');
const cv=document.createElement('canvas');cv.width=1080;cv.height=720;const g=cv.getContext('2d');g.direction='rtl';g.textAlign='center';
g.fillStyle='#050b16';g.fillRect(0,0,1080,720);g.strokeStyle='#ffd43b';g.lineWidth=10;g.strokeRect(24,24,1032,672);g.setLineDash([16,12]);g.lineWidth=3;g.strokeRect(50,50,980,620);g.setLineDash([]);
g.fillStyle='#ffd43b';g.font='bold 80px Tahoma,Arial';g.fillText('🎟 كوبون',540,150);g.font='bold 120px Tahoma,Arial';g.fillText('«أنا مجيد»',540,290);
g.fillStyle='#ffffff';g.font='bold 54px Tahoma,Arial';g.fillText(names,540,400);g.font='34px Tahoma,Arial';g.fillStyle='#ffe58a';g.fillText('طالب الشهر · فصل '+c.name+' · '+mLabel(k),540,470);
g.fillStyle='#ffffff';g.font='30px Tahoma,Arial';g.fillText('صالح لمرة واحدة · يُسلَّم للمعلم',540,540);
g.strokeStyle='#ffd43b';g.lineWidth=2;g.beginPath();g.moveTo(340,640);g.lineTo(740,640);g.stroke();g.fillStyle='#ffd43b';g.font='bold 32px Arial';g.fillText('Mr.Mahmoud Fouad',540,675);
const url=cv.toDataURL('image/png');const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:10001;background:#050b16;overflow:auto;padding:12px;text-align:center';
o.innerHTML=`<div class="row" style="justify-content:center"><button class="bad" id="cpx">✕ إغلاق</button><a class="btn" download="anamajeed-${k}.png" href="${url}" style="background:#1b7a4a;color:#fff;padding:10px 16px;border-radius:10px;text-decoration:none">⬇ حفظ الصورة</a><button id="cpsh">📤 مشاركة</button><button class="sec" id="cppr">🖨 PDF / طباعة</button></div><img src="${url}" style="max-width:100%;margin-top:10px;border-radius:10px">`;document.body.appendChild(o);
o.querySelector('#cpx').onclick=()=>o.remove();
o.querySelector('#cppr').onclick=()=>{o.remove();prnOpen('<div style="text-align:center"><img src="'+url+'" style="max-width:100%"></div>')};
o.querySelector('#cpsh').onclick=async()=>{try{const b=await (await fetch(url)).blob();const f=new File([b],'ana-majeed.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'كوبون أنا مجيد'});else toast('احفظ الصورة ثم شاركها')}catch(e){}}}catch(e){toast('تعذر إنشاء الكوبون')}};

try{const st=document.createElement('style');st.textContent='#celov{display:flex!important;flex-direction:column;overflow-y:auto}#celov .cert,#celov .certl{margin:auto!important;width:100%;max-width:640px}#celov .cert .nm,#celov .certl .nm{font-size:min(11vw,50px)!important;line-height:1.2!important;font-weight:900!important}';document.head.appendChild(st)}catch(e){}

/* v16: the Points leaderboard moves to its own sidebar item "الإحصائيات" */
try{
const MARK='<div class="card" style="margin-top:12px"><h2>🏆 الترتيب</h2>';
const _b2=window.boardHTML;
window.boardHTML=function(ctx){let h=_b2.apply(this,arguments);try{if(ctx!=='les'&&typeof h==='string'){const i=h.indexOf(MARK);if(i>=0)h=h.slice(0,i)}}catch(e){}return h};
if(!TABS.some(t=>t[0]==='stats')){const i=TABS.findIndex(t=>t[0]==='gstat');TABS.splice(i<0?TABS.length:i,0,['stats','📊 الإحصائيات'])}
try{IC.stats=IC.rank}catch(e){}
VIEWS.stats=function(){const c=C();if(!c)return '';const cs=S.classes||[];
const bar=cs.length>1?`<div class="card" style="padding:8px"><div class="ptabs" style="display:flex;gap:5px;flex-wrap:wrap">${cs.map((z,i)=>`<button class="${z.id===cur?'on':''}" style="flex:1;min-width:90px" onclick="cur='${z.id}';render()">${esc(cs.length===3?'5.'+(i+1):z.name)} (${z.students.length})</button>`).join('')}</div></div>`:'';
return bar+`<div class="card"><h2>🏆 الترتيب</h2><div class="ptabs">${[['day','اليوم'],['week','الأسبوع'],['month','الشهر'],['term','الفصل']].map(([k,l])=>`<button class="${PS.per===k?'on':''}" onclick="PS.per='${k}';render()">${l}</button>`).join('')}</div>${rankHTML(c,PS.per,40)}</div>`};
setTimeout(()=>{try{render()}catch(e){}},50)
}catch(e){}

/* v17: grades table: vertical column headers, compact cells, fixed # and name columns */
try{const st=document.createElement('style');st.textContent='.gt{width:auto!important}.gt th,.gt td{padding:4px 2px!important;text-align:center}.gt th .vh{writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;display:inline-block;max-height:150px;font-size:13px;padding:2px 0}.gt th small{display:block;font-size:11px;line-height:1.2;white-space:nowrap}.gt td input{width:40px!important;min-width:0!important;padding:5px 2px!important;text-align:center}.gt th:nth-child(1),.gt td:nth-child(1){position:sticky;right:0;z-index:2;background:#22324f;min-width:26px}.gt td:nth-child(1){background:#16233f}.gt th:nth-child(2),.gt td:nth-child(2){position:sticky;right:26px;z-index:2;background:#22324f;min-width:135px;font-size:14px;text-align:right;white-space:normal;border-left:2px solid #35507c}.gt td:nth-child(2){background:#16233f}.gt th{vertical-align:bottom}';document.head.appendChild(st);
const _g=VIEWS.grades;VIEWS.grades=function(){let h=_g.apply(this,arguments);if(typeof h!=='string')return h;
const a=h.indexOf('<div class="scroll"><table>');if(a<0)return h;let b=h.indexOf('</table>',a);let seg=h.slice(a,b);
seg=seg.replace('<div class="scroll"><table>','<div class="scroll"><table class="gt">');
let n=0;seg=seg.replace(/<th>([\s\S]*?)<\/th>/g,(m,c)=>{n++;if(n<=2)return m;const j=c.indexOf('<br>');if(j<0)return m;const nm0=c.slice(0,j);let rest=c.slice(j).replace(/ \(وزن /,'</small><small>وزن ').replace(/\)<\/small>/,'</small>');return '<th><span class="vh">'+nm0+'</span>'+rest+'</th>'});
return h.slice(0,a)+seg+h.slice(b)}}catch(e){}

/* v18: bar charts only in the statistics menus; ranking/home show plain compact lists */
try{const st=document.createElement('style');st.textContent='#main.nobar .rk .b,#main.nobar .rkf .b{display:none!important}#main.nobar .rk{display:flex;align-items:center;gap:8px;padding:7px 2px;border-bottom:1px solid #2a3a5a}#main.nobar .rk .n{flex:1;min-width:0;font-size:15px;width:auto!important}#main.nobar .rk .v{font-weight:800;color:#ffd43b;min-width:56px;text-align:left;width:auto!important;font-size:15px}#main.nobar .rkf .top{display:flex;justify-content:space-between}';document.head.appendChild(st);
try{render()}catch(e){}}catch(e){}

/* v25: daily automatic backup to Google Drive (Apps Script web app on the Fast English account), plus a status card in the data view */
const BKURL='https://script.google.com/macros/s/AKfycbzqY9BHCL4dNnf9AqHlwOfQn6NFYvFxqcWlyJEdRfIpieRogwT-47kmuwkYg9086y3dHA/exec';
function bkDate(){const d=new Date();const p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())}
function bkAt(){try{return +(localStorage.getItem('classy-bk-at')||0)}catch(e){return 0}}
function bkPayload(){return {app:'classy',date:bkDate(),v:NSV,data:Object.assign({},S,{classes:(S.classes||[]).filter(c=>!c.demo)})}}
function bkHasData(){try{return (S.classes||[]).filter(function(c){return c&&!c.demo&&((c.students||[]).length>0)}).length>0}catch(e){return false}}
function bkHostOK(){try{var h=String(location.hostname||''),p=String(location.pathname||'');if(location.protocol==='file:')return false;if(/\/cloud(\/|$)/.test(p))return false;return /(^|\.)classy-374\.pages\.dev$/.test(h)||/(^|\.)mahmoudfouadfastenglish-wq\.github\.io$/.test(h)}catch(e){return false}}
function bkRealData(){try{if(!S||!S.teacher||!String(S.teacher).trim())return false;var r=(S.classes||[]).filter(function(c){return c&&!c.demo&&(c.students||[]).length>0});if(!r.length)return false;var n=r.reduce(function(a,c){return a+(c.students||[]).length},0);return n>=10}catch(e){return false}}
function bkSizeOf(){try{var o=JSON.parse(localStorage.getItem('classy-bk-size')||'{}');return o.date===bkDate()?(+o.size||0):0}catch(e){return 0}}
function bkSizeSet(n){try{localStorage.setItem('classy-bk-size',JSON.stringify({date:bkDate(),size:n}))}catch(e){}}
function bkWhy(){if(!bkHostOK())return 'host';if(!bkRealData())return 'data';return ''}
window.bkSend=function(manual){try{if(typeof DEMO!=='undefined'&&DEMO)return Promise.resolve();var _w=bkWhy();if(_w){if(manual)try{toast(_w==='host'?'النسخ التلقائي يعمل من موقع Classy الرسمي فقط':'لا توجد بيانات حقيقية لنسخها بعد')}catch(e){}return Promise.resolve()}if(!bkHasData()){try{if(manual)toast('لا توجد بيانات لنسخها بعد')}catch(e){}return Promise.resolve()}var _b=JSON.stringify(bkPayload()),_prev=bkSizeOf();if(_prev&&_b.length<_prev*0.9){if(manual)try{toast('النسخة الحالية أصغر من نسخة اليوم المحفوظة، لم تُرسل')}catch(e){}return Promise.resolve()}return fetch(BKURL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:_b}).then(()=>{bkSizeSet(_b.length);try{localStorage.setItem('classy-bk-done',bkDate())}catch(e){}try{localStorage.setItem('classy-bk-at',String(Date.now()))}catch(e){}try{toast('☁️ نُسخت بيانات اليوم في Google Drive ✓')}catch(e){}try{render()}catch(e){}}).catch(()=>{if(manual)try{toast('تعذر الاتصال، حاول مرة أخرى لاحقا')}catch(e){}})}catch(e){if(manual)try{toast('تعذر إنشاء النسخة')}catch(_){ }return Promise.resolve()}};
function bkCard(){let done='';try{done=localStorage.getItem('classy-bk-done')||''}catch(e){}const ok=done===bkDate()&&!bkWhy();return `<div class="card" style="border:3px solid #0b7285"><h2>☁️ النسخ الاحتياطي اليومي (Google Drive)</h2><p class="muted">تُنسخ بياناتك تلقائيا مرة كل يوم في Google Drive دون أي خطوة منك، وتُحفظ آخر 14 نسخة يومية. للاسترجاع: نزّل ملف اليوم من Drive ثم اختره من «استرجاع نسخة» أو «دمج نسخة من جهاز آخر» بالأسفل.</p><p><b>${ok?'✓ نُسخت بيانات اليوم ('+done+')':(bkWhy()==='host'?'النسخ التلقائي يعمل من موقع Classy الرسمي فقط':(bkWhy()==='data'?'لا توجد بيانات حقيقية لنسخها بعد':'لم تُنسخ بيانات اليوم بعد'))}</b></p><div class="row"><button class="ok" onclick="bkSend(true)">☁️ نسخ الآن</button></div></div>`}
try{const _sc=window.syncCard;window.syncCard=function(){const h=_sc?_sc.apply(this,arguments):'';return h+bkCard()};setTimeout(()=>{try{render()}catch(e){}},80)}catch(e){}
try{window.bkMaybe=function(gap){try{if(typeof DEMO!=='undefined'&&DEMO)return;if(!bkHasData())return;if(Date.now()-bkAt()<(gap||900000))return;bkSend(false)}catch(e){}};
const bkAuto=()=>{try{if(typeof DEMO!=='undefined'&&DEMO)return;if(localStorage.getItem('classy-bk-done')===bkDate()&&Date.now()-bkAt()<1800000)return;bkMaybe(900000)}catch(e){}};
setTimeout(bkAuto,20000);
document.addEventListener('visibilitychange',()=>{if(document.hidden){try{bkMaybe(300000)}catch(e){}}else bkAuto()});
try{const _sv=window.save;if(typeof _sv==='function'){window.save=function(){const r=_sv.apply(this,arguments);try{setTimeout(function(){try{bkMaybe(900000)}catch(e){}},4000)}catch(e){}return r}}}catch(e){}
}catch(e){}

/* v26: one-tap parent report for WhatsApp - share the report card image via the share sheet; image gains rank, attendance %, date */
try{
window.drawRep=function(){const c=C();const cv=$('#cv');if(!cv||!c||!c.students.length)return;const sel=$('#rs');const s=(sel&&c.students.find(x=>x.id===sel.value))||c.students.find(x=>x.id===(typeof RS!=='undefined'?RS.sid:null))||c.students[0];
 const W=900,rows=c.cols.length,H=390+rows*56+(s.note?90:0);cv.width=W;cv.height=H;const x=cv.getContext('2d');x.direction='rtl';x.textAlign='right';
 x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#1d4e89';x.fillRect(0,0,W,90);x.fillStyle='#fff';x.font='bold 34px Tahoma,Arial';x.fillText('تقرير ولي الأمر',W-30,56);
 x.textAlign='left';x.font='bold 22px Tahoma,Arial';x.fillText('Classy',34,40);x.font='16px Tahoma,Arial';x.fillText('Mr.Mahmoud Fouad',34,64);x.textAlign='right';x.fillStyle='#14202e';x.font='bold 30px Tahoma,Arial';x.fillText(s.name,W-30,140);x.font='24px Tahoma,Arial';x.fillStyle='#4a5868';x.fillText('الفصل: '+c.name+'   التاريخ: '+today(),W-30,178);
 const st=attStats(s);const ov=wScore(c,s);x.fillText(`النسبة العامة: ${ov===null?'—':Math.round(ov)+'%'}   (رسمي ${hasG(s)?pctOf(c,s)+'%':'—'} · نور ${hasN(s)?Math.round(noorPct(s))+'%':'—'})   النقاط: ${s.pts}`,W-30,212);
 let rk='—';try{rk=rankOf(c,s)+' من '+c.students.length}catch(e){}
 x.fillText(`الترتيب: ${rk}   الحضور: ${attPct(s)}%   (حاضر ${st.p} · غياب ${st.a} · تأخر ${st.l} · بعذر ${st.e})`,W-30,248);
 let y=262;x.fillStyle='#e9eef5';x.fillRect(30,y,W-60,48);x.fillStyle='#14202e';x.font='bold 24px Tahoma,Arial';x.fillText('البند',W-50,y+33);x.textAlign='left';x.fillText('الدرجة',60,y+33);x.textAlign='right';y+=48;
 c.cols.forEach(k=>{x.strokeStyle='#c9c2b3';x.strokeRect(30,y,W-60,56);x.font='24px Tahoma,Arial';x.fillText(k.name,W-50,y+37);x.textAlign='left';x.fillText((s.g[k.id]===''||s.g[k.id]==null?'—':s.g[k.id])+' / '+k.max,60,y+37);x.textAlign='right';y+=56});
 x.fillStyle='#1d4e89';x.font='bold 28px Tahoma,Arial';x.fillText('المجموع',W-50,y+44);x.textAlign='left';x.fillText(total(c,s)+' / '+maxT(c),60,y+44);x.textAlign='right';y+=70;
 if(s.note){x.fillStyle='#14202e';x.font='22px Tahoma,Arial';x.fillText('ملاحظة: '+s.note.slice(0,70),W-30,y+20)}};
window.parShare=async function(){try{drawRep();const cv=$('#cv');if(!cv)return;const u=cv.toDataURL('image/png');const b=await (await fetch(u)).blob();const f=new File([b],'report.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'تقرير ولي الأمر'})}else{const a=document.createElement('a');a.href=u;a.download='report.png';a.click();toast('حُفظت الصورة، أرفقها في واتساب')}}catch(e){toast('تعذر إنشاء الصورة')}};
const _repStu=window.repStu;window.repStu=function(){let h=_repStu.apply(this,arguments);try{h=h.replace('<button onclick="drawRep();dlRep()">','<button class="ok" style="font-size:1.15em;font-weight:800" onclick="parShare()">📤 مشاركة التقرير لولي الأمر</button><button onclick="drawRep();dlRep()">')}catch(e){}return h};
setTimeout(()=>{try{if(typeof tab!=='undefined'&&tab==='rep')render()}catch(e){}},90)
}catch(e){}

/* v27: needs-attention early-warning strip on the home screen (3+ consecutive absences, grades under 50%, negative or sliding points) */
try{
window.attnList=function(){const out=[];(S.classes||[]).filter(c=>!c.demo).forEach(c=>{(c.students||[]).forEach(s=>{try{if(/منتصر/.test(String(s.name||'').replace(/[ً-ْـ]/g,'')))return;const r=[];const days=Object.keys(s.att||{}).sort();let run=0;for(let i=days.length-1;i>=0;i--){if(s.att[days[i]]==='a')run++;else break}
if(run>=3)r.push('غياب '+run+' أيام متتالية');
const mt=maxT(c);if(mt&&c.cols.some(k=>s.g[k.id]!==undefined&&s.g[k.id]!==''&&s.g[k.id]!==null)&&pctOf(c,s)<50)r.push('درجات أقل من 50%');
if((+s.pts||0)<0)r.push('نقاط سالبة');else{try{const t=trendOf(s);if(t.k==='d')r.push('تراجع النقاط هذا الأسبوع')}catch(e){}}
if(r.length)out.push({cid:c.id,cn:c.name,n:s.name,w:r.join(' · ')})}catch(e){}})});return out};
window.attnGo=function(cid){try{cur=cid;S.cur=cid;RS.t='fol';go('rep')}catch(e){}};
window.attnStrip=function(){try{const L=attnList();if(!L.length)return '';const show=L.slice(0,4);return `<div class="card" style="border:3px solid #d97706"><h2>⚠ يحتاجون انتباه (${L.length})</h2>${show.map(o=>`<div style="padding:6px 2px;border-bottom:1px solid #2a3a5a;cursor:pointer" onclick="attnGo('${o.cid}')"><b>${esc(o.n)}</b> <span class="muted">(${esc(o.cn)})</span><br><span style="color:#fbbf24">${esc(o.w)}</span></div>`).join('')}${L.length>4?`<div class="muted" style="padding-top:6px">+ ${L.length-4} آخرون</div>`:''}<div class="row" style="margin-top:8px"><button class="sec" onclick="attnGo('${L[0].cid}')">عرض تقرير المتابعة</button></div></div>`}catch(e){return ''}};
const _home=VIEWS.home;VIEWS.home=function(){return attnStrip()+_home.apply(this,arguments)};
setTimeout(()=>{try{if(typeof tab!=='undefined'&&tab==='home')render()}catch(e){}},95)
}catch(e){}

/* v28: simplified one-screen lesson mode - big attendance toggle + quick +/- points per student, autosaved */
try{
window.les2Row=function(c,s,d){const v=s.att[d]||'n';const L={p:'حاضر',a:'غائب',l:'متأخر',e:'بعذر',n:'—'};const CL={p:'#1b7a43',a:'#b3261e',l:'#b45309',e:'#1d4e89',n:'#475569'};
return `<div id="l2r_${s.id}" style="padding:8px 4px;border-bottom:1px solid #2a3a5a"><div style="font-size:19px;font-weight:800;margin-bottom:6px">${esc(s.name)}</div><div style="display:flex;align-items:center;gap:8px"><button onclick="cycL2('${s.id}')" style="flex:1;background:${CL[v]};color:#fff;border:0;font-size:17px;font-weight:800;padding:13px 8px;border-radius:12px;min-width:92px">${L[v]}</button><button onclick="ptsL2('${s.id}',-1)" style="background:#b3261e;color:#fff;border:0;font-size:26px;font-weight:900;padding:8px 16px;border-radius:12px">−</button><span style="min-width:44px;text-align:center;font-size:20px;font-weight:900;color:#ffd43b">${s.pts}</span><button onclick="ptsL2('${s.id}',1)" style="background:#1b7a43;color:#fff;border:0;font-size:26px;font-weight:900;padding:8px 16px;border-radius:12px">+</button></div></div>`};
window.cycL2=function(id){const c=C(),d=today(),s=c.students.find(x=>x.id===id);if(!s)return;const O=['n','p','a','l','e'];s.att[d]=O[(O.indexOf(s.att[d]||'n')+1)%5];save();les2Paint(c,d)};
window.ptsL2=function(id,n){addP(id,n);const c=C(),d=today();const s=c.students.find(x=>x.id===id);const el=document.getElementById('l2r_'+id);if(el&&s)el.outerHTML=les2Row(c,s,d)};
window.les2Paint=function(c,d){az(c).forEach(s=>{const el=document.getElementById('l2r_'+s.id);if(el)el.outerHTML=les2Row(c,s,d)});les2Cnt(c,d)};
window.les2Cnt=function(c,d){let p=0,a=0,l=0;c.students.forEach(s=>{const v=s.att[d];if(v==='p')p++;else if(v==='a')a++;else if(v==='l')l++});const e=document.getElementById('l2cnt');if(e)e.textContent='حاضر '+p+' · متأخر '+l+' · غائب '+a+' · من '+c.students.length};
window.allPresent2=function(){const c=C(),d=today();c.students.forEach(s=>s.att[d]='p');save();les2Paint(c,d)};
window.lesson2=function(){const c=C();if(!c)return;const d=today();try{const old=document.getElementById('les');if(old)old.remove()}catch(e){}
const o=document.createElement('div');o.className='lesson';o.id='les';
o.innerHTML=`<div class="lhead"><div><div class="lh-n">⚡ ${esc(c.name)}</div><div class="muted">${dateAr()} · الغياب والنقاط في شاشة واحدة</div></div><div class="lh-b"><button class="ok" onclick="allPresent2()">✓ الكل حاضر</button><button class="bad" onclick="closeLesson()">✕ إنهاء</button></div></div><div id="l2cnt" class="muted" style="padding:8px 2px;font-size:17px;font-weight:800"></div><div style="padding-bottom:40px">${az(c).map(s=>les2Row(c,s,d)).join('')}</div>`;
document.body.appendChild(o);les2Cnt(c,d)};
const _lsn=window.lesson;window.lesson=function(){_lsn.apply(this,arguments);try{const b=document.querySelector('#les .lh-b');if(b&&!document.getElementById('l2btn')){const nb=document.createElement('button');nb.id='l2btn';nb.className='ok';nb.textContent='⚡ الشاشة المبسطة';nb.onclick=()=>lesson2();b.prepend(nb)}}catch(e){}};
}catch(e){}

/* v29: Student of the Week - top-3 weekly ribbon in the statistics page + printable mini certificate */
try{
const wkEx=n=>/منتصر/.test(String(n||'').replace(/[ً-ْـ]/g,''));
window.wkTop=function(c){const since=Date.now()-7*864e5;const pts={};(S.plog||[]).forEach(e=>{if(e.cid===c.id&&!e.z&&e.ts>=since)pts[e.sid]=(pts[e.sid]||0)+(+e.v||0)});return c.students.filter(s=>!wkEx(s.name)&&(+pts[s.id]||0)>0).map(s=>({s,p:pts[s.id]})).sort((a,b)=>b.p-a.p).slice(0,3)};
window.wkStrip=function(){try{const c=C();if(!c)return '';const t=wkTop(c);if(!t.length)return '';const M=['🥇','🥈','🥉'];return `<div class="card" style="border:3px solid #f2c200"><h2>🌟 نجوم الأسبوع (آخر 7 أيام)</h2>${t.map((o,i)=>`<div style="display:flex;align-items:center;gap:10px;padding:8px 2px;border-bottom:1px solid #2a3a5a"><span style="font-size:26px">${M[i]}</span><b style="flex:1;font-size:18px">${esc(o.s.name)}</b><span style="color:#ffd43b;font-weight:900;font-size:18px">${o.p} نقطة</span><button class="sec sm" onclick="wkCert(${i})">🏅 شهادة</button></div>`).join('')}</div>`}catch(e){return ''}};
window.wkCert=function(i){try{const c=C();const t=wkTop(c);if(!t.length)return;const o=t[i||0]||t[0];const s=o.s;
const cv=document.createElement('canvas');cv.width=1080;cv.height=760;const g=cv.getContext('2d');g.direction='rtl';g.textAlign='center';
g.fillStyle='#0d1b2e';g.fillRect(0,0,1080,760);g.strokeStyle='#ffd43b';g.lineWidth=10;g.strokeRect(24,24,1032,712);g.lineWidth=3;g.strokeRect(44,44,992,672);
g.fillStyle='#ffd43b';g.font='bold 64px Tahoma,Arial';g.fillText('🌟 نجم الأسبوع 🌟',540,150);
g.fillStyle='#9fb4d8';g.font='30px Tahoma,Arial';g.fillText('يُمنح لتميزه ونقاطه خلال آخر 7 أيام',540,205);
g.fillStyle='#ffffff';g.font='bold 58px Tahoma,Arial';g.fillText(s.name,540,320);
g.fillStyle='#ffe58a';g.font='34px Tahoma,Arial';g.fillText('فصل '+c.name+' · '+o.p+' نقطة هذا الأسبوع',540,385);
g.fillStyle='#9fb4d8';g.font='28px Tahoma,Arial';g.fillText(dateAr(),540,450);
g.strokeStyle='#ffd43b';g.lineWidth=2;g.beginPath();g.moveTo(340,600);g.lineTo(740,600);g.stroke();g.fillStyle='#ffd43b';g.font='bold 32px Arial';g.fillText('Mr.Mahmoud Fouad',540,645);
const url=cv.toDataURL('image/png');const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:10001;background:#050b16;overflow:auto;padding:12px;text-align:center';
ov.innerHTML=`<div class="row" style="justify-content:center"><button class="bad" id="wcx">✕ إغلاق</button><a class="btn" download="نجم-الأسبوع.png" href="${url}" style="background:#1b7a4a;color:#fff;padding:10px 16px;border-radius:10px;text-decoration:none">⬇ حفظ الصورة</a><button id="wcsh">📤 مشاركة</button><button class="sec" id="wcpr">🖨 PDF / طباعة</button></div><img src="${url}" style="max-width:100%;margin-top:10px;border-radius:10px">`;document.body.appendChild(ov);
ov.querySelector('#wcx').onclick=()=>ov.remove();
ov.querySelector('#wcpr').onclick=()=>{ov.remove();prnOpen('<div style="text-align:center"><img src="'+url+'" style="max-width:100%"></div>')};
ov.querySelector('#wcsh').onclick=async()=>{try{const b=await (await fetch(url)).blob();const f=new File([b],'نجم-الأسبوع.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'نجم الأسبوع'});else toast('احفظ الصورة ثم شاركها')}catch(e){}}}catch(e){toast('تعذر إنشاء الشهادة')}};
try{const st=document.createElement('style');st.textContent='html,body{background:#0f1b2d!important}html{scrollbar-color:#22324f #0f1b2d}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-track{background:#0f1b2d}::-webkit-scrollbar-thumb{background:#22324f;border-radius:6px}';document.head.appendChild(st)}catch(e){}
const _st=VIEWS.stats;VIEWS.stats=function(){return wkStrip()+_st.apply(this,arguments)};
setTimeout(()=>{try{if(typeof tab!=='undefined'&&tab==='stats')render()}catch(e){}},96)
}catch(e){}

/* v30: monthly Noor-ready summary - one page per class with the 80/10/10 breakdown, laid out for fast Noor entry */
try{
window.noorSum=function(){try{const c=C();if(!c)return;const ex=n=>/منتصر/.test(String(n||'').replace(/[ً-ْـ]/g,''));
const rows=c.students.filter(s=>!ex(s.name)).map(s=>{const off=hasG(s)?pctOf(c,s):null;const nr=hasN(s)?Math.round(noorPct(s)):null;const cp=Math.round(ptsPct(c,s));const fin=wScore(c,s);return {n:s.name,off,nr,cp,fin:fin===null?null:Math.round(fin)}}).sort((a,b)=>(b.fin===null?-1:b.fin)-(a.fin===null?-1:a.fin));
const mLab=dateAr();
const o=document.createElement('div');o.className='lesson';o.id='les';
o.innerHTML=`<div class="lhead"><div><div class="lh-n">📋 ملخص نور الشهري - ${esc(c.name)}</div><div class="muted">${mLab} · الرسمي 80 + نور 10 + Classy 10 · للمراجعة والطباعة داخل Classy فقط - ليس لإدخال الدرجات في نور</div></div><div class="lh-b"><button class="sec" id="nsp">🖨 طباعة / PDF</button><button class="bad" onclick="closeLesson()">✕ إغلاق</button></div></div><div><table style="width:100%;font-size:15px;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:24px"><col><col style="width:56px"><col style="width:48px"><col style="width:52px"><col style="width:58px"></colgroup><tr><th style="padding:4px 1px">#</th><th style="text-align:right;padding:4px 2px">الطالب</th><th style="padding:4px 1px">الرسمي<br>80</th><th style="padding:4px 1px">نور<br>10</th><th style="padding:4px 1px">Classy<br>10</th><th style="padding:4px 1px">النهائي<br>100</th></tr>${rows.map((r,i)=>`<tr><td style="padding:5px 1px;text-align:center">${i+1}</td><td style="font-size:15px;font-weight:700;text-align:right;padding:5px 2px;word-wrap:break-word">${esc(r.n)}</td><td style="text-align:center;padding:5px 1px">${r.off===null?'—':r.off+'%'}</td><td style="text-align:center;padding:5px 1px">${r.nr===null?'—':r.nr+'%'}</td><td style="text-align:center;padding:5px 1px">${r.cp}%</td><td style="text-align:center;padding:5px 1px;font-weight:900;color:#ffd43b;font-size:17px">${r.fin===null?'—':r.fin}</td></tr>`).join('')}</table></div>`;
document.body.appendChild(o);
o.querySelector('#nsp').onclick=()=>{prnOpen(`<div style="background:#0f1b2d;color:#fff;padding:18px;border-radius:10px"><h2 style="text-align:center;color:#ffd43b">ملخص نور الشهري - ${esc(c.name)} - ${mLab}</h2><div style="text-align:center;color:#9fb4d8;font-size:14px;margin-bottom:8px">للمراجعة والطباعة داخل Classy فقط - ليس لإدخال الدرجات في نور</div><table cellspacing="0" cellpadding="7" style="width:100%;border-collapse:collapse;text-align:center;background:#0f1b2d;color:#fff"><tr style="color:#ffd43b;border-bottom:2px solid #ffd43b"><th>#</th><th style="text-align:right">الطالب</th><th>الرسمي (80)</th><th>نور (10)</th><th>Classy (10)</th><th>النهائي /100</th></tr>${rows.map((r,i)=>`<tr style="border-bottom:1px solid #35507c"><td>${i+1}</td><td style="text-align:right">${esc(r.n)}</td><td>${r.off===null?'—':r.off+'%'}</td><td>${r.nr===null?'—':r.nr+'%'}</td><td>${r.cp}%</td><td style="color:#ffd43b;font-weight:900">${r.fin===null?'—':r.fin}</td></tr>`).join('')}</table></div>`)};
}catch(e){toast('تعذر إنشاء الملخص')}};
const _st2=VIEWS.stats;VIEWS.stats=function(){const h=_st2.apply(this,arguments);const btn=`<div class="card" style="border:3px solid #1b7a43"><h2>📋 ملخص نور الشهري</h2><p class="muted">جدول واحد لكل طالب: الرسمي (80) ونور (10) ونقاط Classy (10) والنهائي من 100، مرتب من الأعلى. للمراجعة والطباعة داخل Classy فقط - ليس لإدخال الدرجات في نور.</p><button class="ok" style="font-size:1.1em" onclick="noorSum()">📋 فتح ملخص نور الشهري</button></div>`;return h+btn};
setTimeout(()=>{try{if(typeof tab!=='undefined'&&tab==='stats')render()}catch(e){}},97)
}catch(e){}

/* v31: no white backgrounds in print/PDF output - dark sheets with exact color printing */
try{const st=document.createElement('style');st.textContent='.prn,.prn .sheet{background:#0f1b2d!important;color:#fff}.prn img{background:#0d1b2e}.prn,.prn *{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}@media print{html,body{background:#0f1b2d!important}.prn .sheet{background:#0f1b2d!important;color:#fff}}';document.head.appendChild(st)}catch(e){}
