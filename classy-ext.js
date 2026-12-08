/* Classy patches: pending mark/name patches from patches.json (or a ?p= link) are applied on this device only.
   Safety: exact match, expected old value, never twice, green bar with undo. Code only, no student names in the repo (students are matched by hash). */
(function(){
var DEMO=location.search.indexOf('demo=1')>=0;
var norm=function(t){return String(t==null?'':t).replace(/[._\-:()\[\]\/]/g,' ').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647').replace(/\s+/g,' ').trim().toLowerCase()};
var esc=function(t){return String(t).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})};
var one=function(arr,get,key){if(Array.isArray(key)){for(var i=0;i<key.length;i++){var r=one(arr,get,key[i]);if(r)return r}return null}var n=norm(key);var ex=arr.filter(function(x){return norm(get(x))===n});if(ex.length===1)return ex[0];if(ex.length>1)return null;var pa=arr.filter(function(x){return norm(get(x)).indexOf(n)>=0});return pa.length===1?pa[0]:null};
var sha=function(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return('0'+x.toString(16)).slice(-2)}).join('')})};
var RN=[['Short Test 1',/^(st|short test|short|quiz) ?1$/],['Short Test 2',/^(st|short test|short|quiz) ?2$/],['Presentation',/^(pres|presen|present|presentation)$/],['Interaction',/^(inter|int|interact|interaction)$/],['Reading',/^(read|reading|rdg)$/],['Writing 1',/^(w|wr|writ|writing) ?1$/],['Writing 2',/^(w|wr|writ|writing) ?2$/],['GRM/VCB',/^((grm|gram|grammar|gra)( (vcb|voc|vocab|vocabulary))?|(vcb|voc|vocab|vocabulary)|gv|g v)$/],['Semester Test',/^((sem|semester|final)( (test|exam))?|exam)$/]];
var getDone=function(){try{return JSON.parse(localStorage.getItem('cl-patches')||'{}')}catch(e){return {}}};
var setDone=function(d){try{localStorage.setItem('cl-patches',JSON.stringify(d))}catch(e){}};
var bar=function(html,undo){var o=document.getElementById('clpatch');if(o)o.remove();var d=document.createElement('div');d.id='clpatch';d.setAttribute('style','position:fixed;left:10px;right:10px;bottom:84px;z-index:9999;max-height:60vh;overflow:auto;background:#0d3b2e;color:#fff;border:3px solid #2fbf71;border-radius:16px;padding:14px;font:700 20px/1.6 system-ui;text-align:center;box-shadow:0 8px 24px #0008');d.innerHTML=html+'<div style="margin-top:8px"><button id="clpx" style="font-size:20px;padding:8px 18px;border-radius:12px;border:0;background:#1d4e89;color:#fff;margin:0 4px">إغلاق</button>'+(undo?'<button id="clpu" style="font-size:20px;padding:8px 18px;border-radius:12px;border:0;background:#c0392b;color:#fff;margin:0 4px">↩ تراجع</button>':'')+'</div>';document.body.appendChild(d);document.getElementById('clpx').onclick=function(){d.remove()};if(undo)document.getElementById('clpu').onclick=undo};
/* returns Promise<{ok,html,undo}> ; applies nothing unless every change in the patch is exact */
var apply=function(P){
 if(P.rn){var cls=S.classes.filter(function(c){return norm(c.name).indexOf(norm(P.rn))===0});
  if(!cls.length)return Promise.resolve({ok:false,html:'لا توجد صفوف تبدأ بـ '+esc(P.rn)});
  var chg=[],keep=[];
  cls.forEach(function(c){var used={};c.cols.forEach(function(k){used[norm(k.name)]=1});
   c.cols.forEach(function(k){if(k.sp)return;var n=norm(k.name),hit=null;RN.forEach(function(r){if(!hit&&r[1].test(n))hit=r[0]});
    if(!hit){keep.push(c.name+': '+k.name);return}
    if(k.name===hit)return;
    if(used[norm(hit)]&&norm(k.name)!==norm(hit)){keep.push(c.name+': '+k.name+' (الاسم '+hit+' موجود)');return}
    used[norm(hit)]=1;chg.push({k:k,c:c,o:k.name,n:hit});k.name=hit})});
  return Promise.resolve({ok:true,html:(chg.length?'تغيير أسماء الأعمدة ('+chg.length+')<br>'+chg.map(function(p){return esc(p.c.name)+': '+esc(p.o)+' ← <b>'+esc(p.n)+'</b>'}).join('<br>'):'لا يوجد عمود يحتاج تغيير')+(keep.length?'<br><small style="font-weight:400">بدون تغيير: '+keep.map(esc).join(' ، ')+'</small>':''),undo:function(){chg.forEach(function(p){p.k.name=p.o})}})}
 if(P.addsp){var A=P.addsp,cls2=S.classes.filter(function(c){return norm(c.name).indexOf(norm(A.match||''))===0});
  if(!cls2.length)return Promise.resolve({ok:false,html:'لا توجد صفوف تبدأ بـ '+esc(A.match)});
  var added=[],skipped=[],byCls={};
  cls2.forEach(function(c){
   var tpl=null;for(var i=c.cols.length-1;i>=0;i--){if(c.cols[i].sp){tpl=c.cols[i];break}}
   for(var n=A.from;n<=A.to;n++){
    var nm='Sp'+n,rx=new RegExp('^sp ?'+n+'$');
    var ex=c.cols.filter(function(k){return rx.test(norm(k.name))});
    if(ex.length){skipped.push(c.name+': '+ex[0].name);continue}
    var k={id:'k'+Math.random().toString(36).slice(2,10),name:nm,max:tpl?(+tpl.max||10):10,sp:1};
    if(tpl&&tpl.w!==undefined&&tpl.w!==null&&tpl.w!=='')k.w=tpl.w;
    c.cols.push(k);added.push({c:c,k:k});(byCls[c.name]=byCls[c.name]||[]).push(nm)}});
  var h=added.length?'أعمدة Spelling جديدة ('+added.length+')<br>'+Object.keys(byCls).map(function(n){return esc(n)+': '+byCls[n].join(' ، ')}).join('<br>'):'لا يوجد ما يضاف';
  if(skipped.length)h+='<br><small style="font-weight:400">موجودة مسبقا: '+skipped.map(esc).join(' ، ')+'</small>';
  var undo=function(){added.forEach(function(p){p.c.cols=p.c.cols.filter(function(x){return x!==p.k});p.c.students.forEach(function(st){if(st.g)delete st.g[p.k.id]})})};
  return Promise.resolve({ok:true,html:h,undo:added.length?undo:null})}
 if(P.order){var O=P.order,cls3=S.classes.filter(function(c){return norm(c.name).indexOf(norm(O.match||''))===0});
  if(!cls3.length)return Promise.resolve({ok:false,html:'لا توجد صفوف تبدأ بـ '+esc(O.match)});
  var moved=[],ords=[];
  cls3.forEach(function(c){
   var orig=c.cols.slice();
   var posOf=function(k){var n=norm(k.name);for(var i=0;i<O.list.length;i++){if(norm(O.list[i])===n)return i}return -1};
   var inList=orig.filter(function(k){return !k.sp&&posOf(k)>=0}).sort(function(a,b){var d=posOf(a)-posOf(b);return d?d:orig.indexOf(a)-orig.indexOf(b)});
   var rest=orig.filter(function(k){return !k.sp&&posOf(k)<0});
   var sps=orig.filter(function(k){return k.sp});
   var fin=inList.concat(rest).concat(sps);
   if(fin.some(function(k,i){return k!==orig[i]}))moved.push({c:c,orig:orig});
   c.cols=fin;
   ords.push(esc(c.name)+': '+fin.map(function(k){return esc(k.name)}).join(' · '))});
  var h3=(moved.length?'ترتيب الأعمدة مثل نور ('+moved.length+' صف)<br>':'الترتيب مطابق بالفعل<br>')+ords.join('<br>');
  var undo3=function(){moved.forEach(function(p){p.c.cols=p.orig})};
  return Promise.resolve({ok:true,html:h3,undo:moved.length?undo3:null})}
 if(P.fill){var F=P.fill,fc=one(S.classes,function(x){return x.name},F.c);
  if(!fc)return Promise.resolve({ok:false,html:'الصف غير واضح: '+esc(F.c)});
  var kcols=[],kerr=null;
  for(var ci=0;ci<F.cols.length;ci++){var kk=one(fc.cols,function(x){return x.name},F.cols[ci]);if(!kk){kerr='العمود غير واضح: '+F.cols[ci]+' | أعمدة '+fc.name+': '+fc.cols.map(function(x){return x.name}).join(' ، ');break}kcols.push(kk)}
  if(kerr)return Promise.resolve({ok:false,html:esc(kerr)});
  var sets=[],warns=[],nms=[];
  return Promise.all(F.rows.map(function(rw,ri){
   var find2=rw.sh?Promise.all(fc.students.map(function(x){return sha('classy|'+norm(x.name)).then(function(h){return{x:x,h:h}})})).then(function(a){var m=a.filter(function(y){return rw.sh.indexOf(y.h)>=0});return m.length===1?m[0].x:null}):Promise.resolve(one(fc.students,function(x){return x.name},rw.s));
   return find2.then(function(st){
    if(!st){warns.push('طالب غير واضح (سطر '+(ri+1)+')');return}
    nms.push(st.name);
    kcols.forEach(function(k,i2){var v=rw.v[i2];if(v===undefined||v===null||v==='')return;
     v=parseFloat(v);if(isNaN(v)||v<0||(+k.max>0&&v>+k.max)){warns.push(st.name+' · '+k.name+': قيمة خارج الحد '+rw.v[i2]);return}
     var cur=(st.g||{})[k.id];
     if(cur!==undefined&&cur!==''&&cur!==null){if(parseFloat(cur)===v)return;warns.push(st.name+' · '+k.name+': فيه '+cur+' بالفعل (لم يتغير)');return}
     sets.push({st:st,k:k,v:v})})})})).then(function(){
   sets.forEach(function(p){p.st.g=p.st.g||{};p.st.g[p.k.id]=p.v});
   var byS={};sets.forEach(function(p){(byS[p.st.name]=byS[p.st.name]||[]).push(p.k.name+'='+p.v)});
   var h4='رصد Spelling '+esc(fc.name)+': اتسجلت '+sets.length+' درجة لـ '+Object.keys(byS).length+' طالب'+(warns.length?'<br><small style="font-weight:400">تنبيهات: '+warns.map(esc).join(' ، ')+'</small>':'');
   var undo4=function(){sets.forEach(function(p){delete p.st.g[p.k.id]})};
   return{ok:true,html:h4,undo:sets.length?undo4:null}})}
 var plan=[],err='';
 return Promise.all((P.ch||[]).map(function(ch){
  var c=one(S.classes,function(x){return x.name},ch.c);if(!c){err=err||'الصف غير واضح: '+ch.c;return}
  var find=ch.sh?Promise.all(c.students.map(function(x){return sha('classy|'+norm(x.name)).then(function(h){return{x:x,h:h}})})).then(function(a){var m=a.filter(function(y){return ch.sh.indexOf(y.h)>=0});return m.length===1?m[0].x:null}):Promise.resolve(one(c.students,function(x){return x.name},ch.s));
  return find.then(function(s){if(!s){err=err||'الطالب غير واضح في '+c.name+' | طلاب الصف: '+c.students.map(function(x){return x.name}).join(' ، ');return}
   var k=one(c.cols,function(x){return x.name},ch.k);if(!k){err=err||'العمود غير واضح: '+[].concat(ch.k).join('/')+' | أعمدة الصف '+c.name+': '+c.cols.map(function(x){return x.name+(x.sp?' (Spelling)':'')+' /'+x.max}).join(' ، ');return}
   var cur=(s.g||{})[k.id],v=parseFloat(ch.v);
   if(isNaN(v)||v<0||(+k.max>0&&v>+k.max)){err=err||'القيمة خارج الحد: '+ch.v+' / '+k.max;return}
   if(cur!==undefined&&cur!==''&&parseFloat(cur)===v){plan.push({s:s,k:k,c:c,prev:cur,v:v,same:1});return}
   if(ch.f!==undefined&&cur!==undefined&&cur!==''&&parseFloat(cur)!==parseFloat(ch.f)){err=err||('الدرجة الحالية ('+cur+') غير المتوقعة ('+ch.f+') لـ '+s.name+' · '+k.name+'. لم أغير شيئا.');return}
   plan.push({s:s,k:k,c:c,prev:cur,v:v})})})).then(function(){
  if(err)return{ok:false,html:esc(err)};
  plan.forEach(function(p){p.s.g=p.s.g||{};p.s.g[p.k.id]=p.v});
  return{ok:true,html:plan.map(function(p){return esc(p.s.name)+' · '+esc(p.c.name)+' · '+esc(p.k.name)+': '+(p.prev===undefined||p.prev===''?'—':esc(p.prev))+' ← <b>'+p.v+'</b>'}).join('<br>'),undo:function(){plan.forEach(function(p){if(p.prev===undefined)delete p.s.g[p.k.id];else p.s.g[p.k.id]=p.prev})}}})};
var ready=function(){return typeof S!=='undefined'&&S.classes&&typeof save==='function'&&typeof render==='function'};
var running=false;
var runList=function(list){
 if(running||!list.length)return;running=true;
 var done=getDone(),pend=list.filter(function(P){return P&&P.id&&!done[P.id]});
 if(!pend.length){running=false;return}
 var oks=[],fails=[],undos=[];
 pend.reduce(function(pr,P){return pr.then(function(){return apply(P).then(function(r){if(r.ok){oks.push(r.html);if(r.undo)undos.push({id:P.id,u:r.undo});done[P.id]=Date.now()}else fails.push(r.html)})})},Promise.resolve()).then(function(){
  setDone(done);if(oks.length){try{save()}catch(e){}try{render()}catch(e){}}
  var h=(oks.length?'✅ تحديثات اتطبقت ('+oks.length+')<br>'+oks.join('<hr style="border-color:#2fbf71">'):'')+(fails.length?(oks.length?'<hr style="border-color:#2fbf71">':'')+'⚠️ لم يتم تطبيق:<br>'+fails.join('<br>'):'');
  bar(h,undos.length?function(){undos.forEach(function(x){x.u();var d=getDone();delete d[x.id];setDone(d)});try{save()}catch(e){}try{render()}catch(e){}bar('↩ تم التراجع عن التحديثات.')}:null);running=false});
};
var check=function(){
 if(!ready())return;
 var f=DEMO?(new URLSearchParams(location.search).get('pj')||''):'patches.json';if(!f)return;
 fetch(f+'?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&Array.isArray(j.patches))runList(j.patches)}).catch(function(){})};
try{
var q=new URLSearchParams(location.search).get('p');
if(q){var P;try{P=JSON.parse(decodeURIComponent(escape(atob(q.replace(/-/g,'+').replace(/_/g,'/')))))}catch(e){}
 if(P&&P.id){var n=0,t=setInterval(function(){n++;if(ready()){clearInterval(t);try{history.replaceState(null,'',location.pathname+(DEMO?'?demo=1':''))}catch(e){}runList([P])}else if(n>40)clearInterval(t)},500)}}
var m=0,t2=setInterval(function(){m++;if(ready()){clearInterval(t2);setTimeout(check,2500)}else if(m>40)clearInterval(t2)},500);
document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(check,1500)});
}catch(e){}
})();
