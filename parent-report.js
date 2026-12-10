/* v46: one-click parent report, ready to send */
(function(){
if(window.parReportOpen)return;
const css=`#prOv{position:fixed;inset:0;z-index:9998;background:rgba(6,12,22,.88);display:flex;align-items:flex-start;justify-content:center;padding:12px;overflow:auto}
#prOv .prBox{width:min(700px,100%);background:#0f1b2d;border:1px solid #2c3d5e;border-radius:16px;padding:14px;color:#e8eef9;box-shadow:0 20px 60px rgba(0,0,0,.55);margin:8px 0 24px}
#prOv .prTop{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
#prOv .prTop h2{margin:0;font-size:19px}
#prOv .prX{background:#16233f;color:#e8eef9;border:1px solid #2c3d5e;border-radius:10px;width:38px;height:38px;font-size:18px;line-height:1}
#prOv .prSel{display:flex;gap:8px;margin-bottom:10px}
#prOv select{flex:1;min-width:0;background:#16233f;color:#e8eef9;border:1px solid #2c3d5e;border-radius:10px;padding:10px;font-size:15px;font-family:inherit}
#prOv .prCard{background:#16233f;border:1px solid #2c3d5e;border-radius:14px;padding:14px;line-height:1.8;font-size:15px}
#prOv .prNm{font-size:20px;font-weight:800;margin:0}
#prOv .prMut{color:#a9b8d4;font-size:13px}
#prOv .prGrid{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
#prOv .prSt{flex:1 1 92px;background:#0f1b2d;border:1px solid #2c3d5e;border-radius:10px;padding:8px 6px;text-align:center}
#prOv .prSt b{display:block;font-size:18px;color:#ffd43b}
#prOv .prSt span{font-size:12px;color:#a9b8d4}
#prOv .prSec{margin-top:10px}
#prOv .prSec h3{margin:0 0 4px;font-size:15px;color:#7ee2a0}
#prOv .prSec.bad h3{color:#ffb3a6}
#prOv ul{margin:0;padding-inline-start:18px}
#prOv li{margin:2px 0}
#prOv .prNote{white-space:pre-wrap;margin:8px 0 0}
#prOv .prSign{margin-top:10px;color:#a9b8d4;font-size:13px}
#prOv .prBtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
#prOv .prBtns button{flex:1 1 130px;padding:12px 10px;border-radius:11px;border:1px solid #2c3d5e;background:#16233f;color:#e8eef9;font-size:15px;font-weight:800;font-family:inherit}
#prOv .prBtns button.pri{background:#1d4e89;border-color:#1d4e89}
#prOv .prBtns button.ok{background:#1b7a43;border-color:#1b7a43}
#prOv .prImg{max-width:100%;border-radius:12px;margin-top:10px;display:none}`;
const sty=document.createElement('style');sty.textContent=css;document.head.appendChild(sty);

function perCol(c,s){const out=[];((c&&c.cols)||[]).forEach(k=>{if(!(+k.max>0)||k.sp)return;const v=(s.g||{})[k.id];if(v===''||v==null||isNaN(parseFloat(v)))return;const pct=Math.round(parseFloat(v)/k.max*100);const vals=((c.students)||[]).map(x=>{const y=(x.g||{})[k.id];return (y===''||y==null||isNaN(parseFloat(y)))?null:parseFloat(y)/k.max*100}).filter(x=>x!=null);const avg=vals.length?Math.round(vals.reduce((a,b)=>a+b,0)/vals.length):null;out.push({name:k.name,pct,avg,gap:avg==null?0:pct-avg})});return out}
function repData(c,s){
  const ov=wScore(c,s),p=pctOf(c,s),score=(ov==null?p:ov);
  const lvRaw=gChip(score)[0],lv=(lvRaw==='ضعيف'?'يحتاج متابعة':lvRaw),cols=perCol(c,s);
  const up=cols.filter(x=>x.gap>=5).sort((a,b)=>b.gap-a.gap).slice(0,3);
  const dn=cols.filter(x=>x.gap<=-8).sort((a,b)=>a.gap-b.gap).slice(0,3);
  const a=attStats(s),att=attPct(s);let tr={k:'n'};try{tr=trendOf(s)||tr}catch(e){}
  const ups=up.map(x=>`${x.name}: ${x.pct}% (متوسط الصف ${x.avg}%)`);
  if(tr.k==='u'&&tr.i)ups.push(`النقاط في تحسن ${tr.i} هذا الأسبوع`);
  const dns=dn.map(x=>`${x.name}: ${x.pct}% (متوسط الصف ${x.avg}%)`);
  if(att<85)dns.push(`الحضور ${att}% (غياب ${a.a} · تأخر ${a.l})`);
  return {name:s.name,cls:c.name,lv,score:Math.round(score),pts:(s.pts||0),rank:rankOf(c,s),n:c.students.length,att,a,ups,dns,note:(s.note||''),teacher:(S.teacher||''),date:(typeof dateAr==='function'?dateAr():new Date().toLocaleDateString('ar')),phone:String(s.phone||'').replace(/\D/g,'')};
}
function repTxt(d){
  const L=['تقرير ولي الأمر',`الطالب: ${d.name}`,`الصف: ${d.cls}`,`التاريخ: ${d.date}`,'',
  `المستوى: ${d.lv} (${d.score}%)`,`النقاط: ${d.pts} · الترتيب: ${d.rank} من ${d.n}`,
  `الحضور: ${d.att}% (حاضر ${d.a.p} · غائب ${d.a.a} · متأخر ${d.a.l} · بعذر ${d.a.e})`,'',
  'نقاط القوة والتحسن:',d.ups.length?d.ups.map(x=>'• '+x).join('\n'):'• المستوى ثابت في كل البنود','',
  'يحتاج دعما في:',d.dns.length?d.dns.map(x=>'• '+x).join('\n'):'• لا يوجد بند يحتاج دعما إضافيا هذه الفترة'];
  if(d.note){L.push('','ملاحظة المعلم: '+d.note)}
  L.push('',d.teacher||'Mr. Mahmoud Fouad');
  return L.join('\n');
}
function cardHTML(d){
  const li=(arr,fb)=>arr.length?arr.map(x=>`<li>${esc(x)}</li>`).join(''):`<li>${esc(fb)}</li>`;
  return `<div class="prCard"><p class="prNm">${esc(d.name)}</p><div class="prMut">${esc(d.cls)} · ${esc(d.date)}</div>
  <div class="prGrid"><div class="prSt"><b>${esc(d.lv)}</b><span>المستوى</span></div><div class="prSt"><b>${d.score}%</b><span>النسبة</span></div><div class="prSt"><b>${d.pts}</b><span>النقاط</span></div><div class="prSt"><b>${d.rank} من ${d.n}</b><span>الترتيب</span></div><div class="prSt"><b>${d.att}%</b><span>الحضور</span></div></div>
  <div class="prSec"><h3>✅ نقاط القوة والتحسن</h3><ul>${li(d.ups,'مستواه ثابت في كل البنود، وننتظر منه دفعة أكبر')}</ul></div>
  <div class="prSec bad"><h3>🎯 يحتاج دعما في</h3><ul>${li(d.dns,'لا يوجد بند يحتاج دعما إضافيا هذه الفترة')}</ul></div>
  ${d.note?`<p class="prNote"><b>ملاحظة المعلم:</b> ${esc(d.note)}</p>`:''}
  <div class="prSign">${esc(d.teacher||'Mr. Mahmoud Fouad')}</div></div>`;
}
function drawImg(d){
  const cv=document.getElementById('prCv');if(!cv)return null;
  const W=900,pad=36,lh=40,top=340;
  const H=top+Math.max(1,d.ups.length)*lh+Math.max(1,d.dns.length)*lh+(d.note?90:0)+130;
  cv.width=W;cv.height=H;const x=cv.getContext('2d');x.direction='rtl';x.textAlign='right';
  x.fillStyle='#0f1b2d';x.fillRect(0,0,W,H);
  x.fillStyle='#1d4e89';x.fillRect(0,0,W,92);
  x.fillStyle='#fff';x.font='bold 34px Tahoma,Arial';x.fillText('تقرير ولي الأمر',W-pad,58);
  x.textAlign='left';x.font='bold 22px Tahoma,Arial';x.fillText('Classy',pad,42);x.font='15px Tahoma,Arial';x.fillText('Mr. Mahmoud Fouad',pad,66);
  x.textAlign='right';x.fillStyle='#e8eef9';x.font='bold 30px Tahoma,Arial';x.fillText(d.name,W-pad,146);
  x.fillStyle='#a9b8d4';x.font='20px Tahoma,Arial';x.fillText(d.cls+'  ·  '+d.date,W-pad,182);
  const bx=[W-pad-560,W-pad],bw=560;
  x.fillStyle='#16233f';x.strokeStyle='#2c3d5e';x.lineWidth=2;x.beginPath();x.rect(bx[0],206,bw,84);x.fill();x.stroke();
  x.fillStyle='#ffd43b';x.font='bold 24px Tahoma,Arial';x.fillText(`المستوى: ${d.lv} (${d.score}%)`,W-pad-16,240);
  x.fillStyle='#e8eef9';x.font='20px Tahoma,Arial';x.fillText(`النقاط: ${d.pts}   ·   الترتيب: ${d.rank} من ${d.n}   ·   الحضور: ${d.att}%`,W-pad-16,272);
  let y=top;
  x.fillStyle='#7ee2a0';x.font='bold 22px Tahoma,Arial';x.fillText('نقاط القوة والتحسن',W-pad,y);y+=30;
  x.fillStyle='#e8eef9';x.font='19px Tahoma,Arial';
  (d.ups.length?d.ups:['المستوى ثابت في كل البنود']).forEach(t=>{x.fillText('• '+t,W-pad,y);y+=lh});
  y+=16;x.fillStyle='#ffb3a6';x.font='bold 22px Tahoma,Arial';x.fillText('يحتاج دعما في',W-pad,y);y+=30;
  x.fillStyle='#e8eef9';x.font='19px Tahoma,Arial';
  (d.dns.length?d.dns:['لا يوجد بند يحتاج دعما إضافيا هذه الفترة']).forEach(t=>{x.fillText('• '+t,W-pad,y);y+=lh});
  if(d.note){y+=14;x.fillStyle='#a9b8d4';x.font='18px Tahoma,Arial';x.fillText('ملاحظة: '+String(d.note).slice(0,80),W-pad,y);y+=lh}
  y+=20;x.fillStyle='#a9b8d4';x.font='16px Tahoma,Arial';x.fillText(d.teacher||'Mr. Mahmoud Fouad',W-pad,y);
  return cv;
}
let curC=null,curS=null;
function fill(){
  const c=(S.classes||[]).find(x=>x.id===curC)||(S.classes||[])[0];
  if(!c){close();toast('أضف صفا أولا');return}
  curC=c.id;
  const s=c.students.find(x=>x.id===curS)||az(c)[0];
  if(!s){document.getElementById('prBody').innerHTML='<div class="prCard">لا يوجد طلاب في هذا الصف</div>';return}
  curS=s.id;
  const box=document.getElementById('prBody');
  box.innerHTML=`<div class="prSel"><select id="prC">${(S.classes||[]).map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select><select id="prS">${az(c).map(x=>`<option value="${x.id}" ${x.id===s.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div>`+cardHTML(repData(c,s))+`<canvas id="prCv" style="display:none"></canvas><img id="prImg" class="prImg" alt=""><div class="prBtns"><button class="pri" id="prCopy">📋 نسخ النص</button><button class="ok" id="prWA">📤 واتساب</button><button id="prPic">🖼 صورة التقرير</button><button id="prCls">✕ إغلاق</button></div>`;
  document.getElementById('prC').onchange=e=>{curC=e.target.value;curS=null;fill()};
  document.getElementById('prS').onchange=e=>{curS=e.target.value;fill()};
  document.getElementById('prCls').onclick=close;
  document.getElementById('prCopy').onclick=()=>{const t=repTxt(repData(c,s));if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast('تم نسخ التقرير'),()=>toast('تعذر النسخ'));else{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast('تم نسخ التقرير')}};
  document.getElementById('prWA').onclick=()=>{const d=repData(c,s);window.open('https://wa.me/'+d.phone+'?text='+encodeURIComponent(repTxt(d)),'_blank')};
  document.getElementById('prPic').onclick=async()=>{try{const d=repData(c,s);const cv=drawImg(d);const u=cv.toDataURL('image/png');const im=document.getElementById('prImg');im.src=u;im.style.display='block';const b=await (await fetch(u)).blob();const f=new File([b],'parent-report.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'تقرير ولي الأمر'})}else{const a=document.createElement('a');a.href=u;a.download='parent-report.png';a.click();toast('حُفظت الصورة')}}catch(e){toast('تعذر إنشاء الصورة')}};
}
function open(cid,sid){
  if(!(S.classes||[]).length){toast('أضف صفا أولا');return}
  curC=cid||(typeof cur!=='undefined'?cur:null)||S.classes[0].id;
  curS=sid||(typeof RS!=='undefined'?RS.sid:null)||null;
  let ov=document.getElementById('prOv');
  if(!ov){ov=document.createElement('div');ov.id='prOv';ov.innerHTML='<div class="prBox"><div class="prTop"><h2>📄 تقرير ولي الأمر</h2><button class="prX" id="prX">✕</button></div><div id="prBody"></div></div>';document.body.appendChild(ov);ov.addEventListener('click',e=>{if(e.target===ov)close()});document.getElementById('prX').onclick=close}
  ov.style.display='flex';
  fill();
}
function close(){const ov=document.getElementById('prOv');if(ov)ov.style.display='none'}
window.parReportOpen=open;window.parReportClose=close;
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
try{const _rs=window.repStu;window.repStu=function(){let h=_rs?_rs.apply(this,arguments):'';try{const anchor='<button onclick="drawRep();dlRep()">';if(h&&h.indexOf('parReportOpen()')<0&&h.indexOf(anchor)>=0){h=h.replace(anchor,'<button style="background:#1d4e89;border-color:#1d4e89;font-weight:800" onclick="parReportOpen()">📄 تقرير ولي الأمر</button>'+anchor)}}catch(e){}return h}}catch(e){}
setTimeout(()=>{try{render()}catch(e){}},80);
})();
