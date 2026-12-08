/* Classy patch links: ?p=<base64url JSON> applies exact mark changes on this device only, with confirmation and undo. Code only, no student data. */
(function(){
try{
var q=new URLSearchParams(location.search).get('p');if(!q)return;
var P;try{P=JSON.parse(decodeURIComponent(escape(atob(q.replace(/-/g,'+').replace(/_/g,'/')))))}catch(e){return}
if(!P||!P.id||!Array.isArray(P.ch))return;
var norm=function(t){return String(t==null?'':t).replace(/[._\-:()\[\]]/g,' ').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647').replace(/\//g,'.').replace(/\s+/g,' ').trim().toLowerCase()};
var one=function(arr,get,key){if(Array.isArray(key)){for(var i=0;i<key.length;i++){var r=one(arr,get,key[i]);if(r)return r}return null}var n=norm(key);var ex=arr.filter(function(x){return norm(get(x))===n});if(ex.length===1)return ex[0];if(ex.length>1)return null;var pa=arr.filter(function(x){return norm(get(x)).indexOf(n)>=0});return pa.length===1?pa[0]:null};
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
  var k=one(c.cols,function(x){return x.name},ch.k);if(!k){err='العمود غير واضح: '+[].concat(ch.k).join('/')+' | أعمدة الصف: '+c.cols.map(function(x){return x.name+(x.sp?' (Spelling)':'')+' /'+x.max}).join(' ، ');return}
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
