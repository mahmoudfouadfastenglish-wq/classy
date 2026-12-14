      any=true;
    });
    if(!any)return;
    if(absorb(merged)){try{render()}catch(e){}}
    status('تم التحديث من السحابة '+new Date().toLocaleTimeString('ar'));
  },function(e){
    status(e&&e.code==='permission-denied'?'هذا الحساب غير مسموح له بالسحابة':'خطأ في السحابة: '+((e&&(e.code||e.message))||''));
  });
}
function detach(){if(cloudUnsub){try{cloudUnsub()}catch(e){}cloudUnsub=null}}

/* ---- overrides of the app's sync layer (same names, so every existing call site uses these) ---- */
fbPush=async function(){return await push()};
fbAttach=function(){attach()};
fbDetach=function(){detach()};
schedulePush=function(){
  if(!syncOn()||!FB||!FB.auth.currentUser||!cloudReady)return;
  clearTimeout(cloudTimer);cloudTimer=setTimeout(function(){push()},2000);
};
window.cloudPullNow=async function(){
  if(!FB||!FB.auth.currentUser)return toast('سجّل الدخول أولا');
  var r=await pull(false);attach();try{render()}catch(e){}
  if(r&&r.ok)toast('تم التنزيل من السحابة: '+r.docs+' جزء');
};
window.cloudPushNow=async function(){var r=await push();toast(r.wrote?'تم الحفظ في السحابة ('+r.wrote+' جزء)':'كل حاجة محفوظة بالفعل');try{render()}catch(e){}};

var _oldCard=window.syncCard;
window.syncCard=function(){
  if(!FBCFG||DEMO)return '';
  var on=syncOn();
  return '<div class="card" style="border:3px solid #1d4e89"><h2>☁ قاعدة البيانات السحابية (حسابك الشخصي فقط)</h2>'
   +'<p class="muted">بياناتك محفوظة على فايرستور بحسابك، وتظهر على أي جهاز تسجّل الدخول عليه. لا أحد غيرك يقرأ أو يكتب. التطبيق يشتغل كذلك بدون إنترنت ويرفع للسحابة لما يرجع. النسخة الاحتياطية على الدرايف شغالة زي ما هي.</p>'
   +'<p><b id="syncst">'+esc(cloudStat||(on?'جاري الاتصال...':'غير متصل'))+'</b></p><div class="row">'
   +(on?'<button class="ok" onclick="cloudPushNow()">🔄 حفظ في السحابة الآن</button><button class="sec" onclick="cloudPullNow()">⬇ تنزيل من السحابة</button><button class="bad" onclick="syncStop()">⏹ إيقاف</button>'
       :'<button onclick="syncStart()">🔐 تسجيل الدخول بجوجل واستعادة بياناتك</button>')
   +'</div></div>';
};

var _oldStart=window.syncStart;
window.syncStart=async function(){try{await _oldStart()}catch(e){}await boot()};
var _oldStop=window.syncStop;
window.syncStop=async function(){try{detach();cloudReady=false}catch(e){}try{await _oldStop()}catch(e){}try{banner();render()}catch(e){}};
