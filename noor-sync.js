/* Noor points auto-load for Classy. Data file noor.enc is encrypted (ECDH P-256 + AES-GCM); only the private key on the teacher's own device can read it. */
(function(){
const PUB={x:"SWOgJpri-gBDXYNdtGKZeCc7QItvyiNEFx_a-FbJOD8",y:"ab5hRgNaOFTMtdbU-nJN5ZC0uyoQCAKjxe23RDSF2mE"};
const LK='noor-key-d';
if(location.search.includes('demo=1'))return;
const b64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
function setKey(v){v=(v||'').trim();const mm=v.match(/nk=([A-Za-z0-9_-]{43})/);if(mm)v=mm[1];if(!/^[A-Za-z0-9_-]{43}$/.test(v))return false;try{localStorage.setItem(LK,v)}catch(e){return false}return true}
const m=location.hash.match(/nk=([A-Za-z0-9_-]{43})/);
if(m){setKey(m[1]);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
function banner(txt,cb){let b=document.getElementById('noorbn');if(!b){b=document.createElement('div');b.id='noorbn';b.style.cssText='position:fixed;left:8px;right:8px;bottom:78px;z-index:9999;background:#1b2a4a;color:#fff;border:2px solid #f2c200;border-radius:12px;padding:10px 14px;font-weight:700;text-align:center;direction:rtl;cursor:pointer';document.body.appendChild(b)}b.textContent=txt;b.onclick=cb||null}
async function dec(d,blob){const pk=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:blob.epk.x,y:blob.epk.y,ext:true},{name:'ECDH',namedCurve:'P-256'},false,[]);
const sk=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:PUB.x,y:PUB.y,d,ext:true},{name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);
const bits=await crypto.subtle.deriveBits({name:'ECDH',public:pk},sk,256);const ak=await crypto.subtle.importKey('raw',bits,'AES-GCM',false,['decrypt']);
const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(blob.iv)},ak,b64(blob.ct));return JSON.parse(new TextDecoder().decode(pt))}
function hs(s){let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h.toString(36)}
function apply(D){let added=0,upd=0;D.classes.forEach((cl,ci)=>{let c=S.classes.find(x=>x.id===cl.id);if(!c){c={id:cl.id,grade:cl.grade,name:cl.name,cols:[],notes:'',teams:[],quiz:[],o:S.classes.length+1,students:[],subject:'English'};S.classes.push(c)}
cl.students.forEach(st=>{let s=c.students.find(x=>x.id===st.id||x.name.trim()===st.name);if(!s){s={id:st.id,name:st.name,av:AV[parseInt(hs(st.name),36)%AV.length],pts:0,g:{},att:{},note:'',o:c.students.length+1,phone:''};c.students.push(s);added++;s.nb=0}
else if(typeof s.nb!=='number'){s.nb=(+s.pts||0)}
const np=Math.round(st.pts);s.pts=Math.round((+s.pts||0)-s.nb+np);s.nb=np;s.note='ترتيب نور: '+st.rank+' من 82 (آخر تحديث '+D.read+')';upd++})});
S.noorT=D.read;if(!cur||!S.classes.find(c=>c.id===cur))cur=S.classes[0].id;save();render();return{added,upd}}
async function askKey(){let v='';try{v=await navigator.clipboard.readText()}catch(e){}if(!setKey(v)){v=prompt('الصق مفتاح نور أو الرابط كاملا');if(!v||!setKey(v)){if(v)alert('مفتاح غير صحيح');return}}run()}
let busy=false;
async function run(){if(busy)return;busy=true;try{const d=localStorage.getItem(LK);if(!d){banner('🔑 مفتاح نور غير موجود على هذا الجهاز: اضغط هنا للصق المفتاح',askKey);return}
const r=await fetch('noor.enc?v='+Date.now(),{cache:'no-store'});if(!r.ok){banner('تعذر تحميل ملف نور ('+r.status+'): اضغط للمحاولة',()=>{busy=false;run()});return}
const blob=await r.json();if(S.noorT&&S.noorT>=blob.t&&S.classes.some(c=>c.id==='noor-5-1')){banner('✅ نقاط نور محدثة: '+S.noorT,()=>{busy=false;S.noorT='';run()});return}
let D;try{D=await dec(d,blob)}catch(e){banner('المفتاح غير صحيح لهذا الملف: اضغط للصق مفتاح جديد',()=>{try{localStorage.removeItem(LK)}catch(e){}busy=false;run()});return}
const x=apply(D);banner('✅ تم تحميل نقاط نور: '+x.upd+' طالب ('+D.read+')',()=>{busy=false;S.noorT='';run()})}catch(e){banner('تعذر تحميل نقاط نور: '+(e&&e.message||e)+' (اضغط للمحاولة)',()=>{busy=false;run()})}finally{busy=false}}
const go=()=>{setTimeout(run,300);setTimeout(run,5000);setTimeout(run,15000)};if(document.readyState==='complete')go();else addEventListener('load',go);document.addEventListener('visibilitychange',()=>{if(!document.hidden)run()});
})();
