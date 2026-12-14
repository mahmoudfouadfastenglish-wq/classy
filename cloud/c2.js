  return {wrote:n,big:big};
}

function absorb(merged){
  if(!merged||!Object.keys(merged).length)return false;
  var keep=cur,m=mergeData(S,{v:1,fl:merged});
  S=Object.assign({},S,m);
  cur=S.classes.find(function(c){return c.id===keep})?keep:(S.classes[0]&&S.classes[0].id);
  saveLocal();
  return true;
}

async function pull(seedFromLegacy){
  if(!FB||!FB.auth.currentUser)return {ok:false,why:'no-auth'};
  var db=FB.db,fs=FB.fs,uid=FB.auth.currentUser.uid,snap,merged={},docs=0;
  try{ snap=await fs.getDocs(fs.collection(db,ROOT,uid,SUB)); }
  catch(e){ status(e&&e.code==='permission-denied'?'هذا الحساب غير مسموح له بالسحابة':'تعذر التنزيل: '+((e&&(e.code||e.message))||'')); return {ok:false,why:e&&e.code}; }
  snap.forEach(function(d){
    docs++;var x=d.data()||{};var o;try{o=JSON.parse(x.d)}catch(e){return}
    cloudLast[d.id]=x.d;
    for(var k in o){var c=merged[k],nv=o[k];if(!c||(nv&&nv[1]>c[1]))merged[k]=nv}
  });
  cloudDocs=docs;
  if(docs===0){
    /* first run on the new store: fold in the old single-document sync if it is there, then seed */
    if(seedFromLegacy!==false){
      try{
        var lg=await fs.getDoc(fs.doc(db,ROOT,uid));
        if(lg.exists()){
          var ld=lg.data()||{};
          if(ld.data){var r=JSON.parse(ld.data);if(r&&r.fl)absorb(r.fl)}
        }
      }catch(e){}
    }
    cloudReady=true;
    var w=await push();
    status('تم إنشاء نسخة السحابة ('+(w.wrote||0)+' جزء)');
    return {ok:true,docs:0,seeded:true,wrote:w.wrote};
  }
  var changed=absorb(merged);
  cloudReady=true;
  if(changed)try{render()}catch(e){}
  var w=await push();
  status('السحابة: '+docs+' جزء · محفوظ '+new Date().toLocaleTimeString('ar'));
  return {ok:true,docs:docs,keys:Object.keys(merged).length,wrote:w.wrote};
}

function attach(){
  if(cloudUnsub||!FB||!cloudReady)return;
  var u=FB.auth.currentUser;if(!u)return;
  var db=FB.db,fs=FB.fs;
  cloudUnsub=fs.onSnapshot(fs.collection(db,ROOT,u.uid,SUB),function(q){
    if(q.metadata.hasPendingWrites)return;
    var merged={},any=false;
    q.forEach(function(d){
      var x=d.data()||{};if(cloudLast[d.id]===x.d)return;
      var o;try{o=JSON.parse(x.d)}catch(e){return}
      cloudLast[d.id]=x.d;
      for(var k in o){var c=merged[k],nv=o[k];if(!c||(nv&&nv[1]>c[1]))merged[k]=nv}
