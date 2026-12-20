/* Classy cloud store v1 — Firestore is the durable copy of the teacher's data.
   The state is split into small documents (one per class, per class-month of attendance,
   per month of the points log, plus one meta document) so no document ever approaches
   Firestore's 1 MiB limit. localStorage stays the working copy, so the app keeps working
   with no internet and catches up when it returns. Code only, no student data. */
(function(){
try{
if(typeof FBCFG==='undefined'||!FBCFG)return;
var TEST=location.pathname.indexOf('/cloud/')===0;                 /* staging build writes to its own subcollection */
var ROOT='classy', SUB=TEST?'t':'s';
var cloudReady=false, cloudUnsub=null, cloudTimer=null, cloudLast={}, cloudStat='', cloudDocs=0;

function status(m){cloudStat=m;try{syncStatus(m)}catch(e){}}
function nbytes(s){try{return new TextEncoder().encode(s).length}catch(e){return s.length}}
function saveLocal(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

function bucket(k,v){
  var a=String(k).split('|');
  if(a[0]==='c')return 'cls|'+a[1];
  if(a[0]==='s'){
    if(a[3]==='att'&&a[4])return 'att|'+a[1]+'|'+String(a[4]).slice(0,7);
    return 'cls|'+a[1];
  }
  if(a[0]==='pl'){
    var t=(v&&v[1])||Date.now(),d=new Date(t);
    return 'plog|'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
  }
  return 'meta';
}
function shardize(fl){var out={};for(var k in fl){var b=bucket(k,fl[k]);(out[b]=out[b]||{})[k]=fl[k]}return out}

async function push(){
  if(!FB||!FB.auth.currentUser||DEMO||!cloudReady)return {wrote:0};
  var fl=realFl(),sh=shardize(fl),db=FB.db,fs=FB.fs,uid=FB.auth.currentUser.uid,n=0,big=[];
  for(var b in sh){
    var str=JSON.stringify(sh[b]);
    if(cloudLast[b]===str)continue;
    if(nbytes(str)>900000){big.push(b+' ('+Math.round(nbytes(str)/1024)+'k)');continue}
    try{
      await fs.setDoc(fs.doc(db,ROOT,uid,SUB,b),{d:str,t:Date.now(),by:DEV});
      cloudLast[b]=str;n++;
    }catch(e){
      status(e&&e.code==='permission-denied'?'هذا الحساب غير مسموح له بالسحابة':'تعذر الحفظ في السحابة: '+((e&&(e.code||e.message))||''));
      return {wrote:n,error:e&&e.code};
    }
  }
  if(n)status('محفوظ في السحابة '+new Date().toLocaleTimeString('ar'));
  else if(big.length)status('جزء كبير جدا: '+big.join(', '));
