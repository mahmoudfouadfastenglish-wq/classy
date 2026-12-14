function banner(){
  try{
    var old=document.getElementById('cl-cloud-bar');if(old)old.remove();
    if(DEMO)return;
    var need=!syncOn()||!FB||!FB.auth.currentUser;
    if(!need)return;
    var d=document.createElement('div');
    d.id='cl-cloud-bar';
    d.style.cssText='position:sticky;top:0;z-index:60;background:#1d4e89;color:#fff;padding:8px 12px;display:flex;gap:10px;align-items:center;justify-content:center;font-weight:700;flex-wrap:wrap';
    d.innerHTML='<span>☁ بياناتك محفوظة في السحابة — سجّل الدخول بجوجل لتظهر على هذا الجهاز</span><button class="ok sm" onclick="syncStart()">تسجيل الدخول</button>';
    document.body.insertBefore(d,document.body.firstChild);
  }catch(e){}
}

async function boot(){
  if(DEMO)return;
  banner();
  if(!syncOn())return;
  try{
    if(!FB)await fbLoad();
    var u=FB&&FB.auth.currentUser;
    if(!u&&FB){
      u=await new Promise(function(res){
        var done=false,f=function(x){if(done)return;done=true;res(x)};
        try{FB.au.onAuthStateChanged(FB.auth,f)}catch(e){}
        setTimeout(function(){f(FB.auth.currentUser)},5000);
      });
    }
    if(!u){banner();return}
    await pull(true);
    attach();
    banner();
    try{render()}catch(e){}
  }catch(e){status('تعذر الاتصال بالسحابة: '+((e&&(e.code||e.message))||''))}
}

if(TEST){
  try{
    var tb=document.createElement('div');
    tb.style.cssText='background:#7a3ea8;color:#fff;padding:6px 10px;text-align:center;font-weight:700;font-size:14px';
    tb.textContent='نسخة تجريبية للاختبار — بياناتك الحقيقية في التطبيق الأساسي';
    document.body.insertBefore(tb,document.body.firstChild);
  }catch(e){}
}

window.__cloud={bucket:bucket,shardize:shardize,pull:pull,push:push,attach:attach,
  info:function(){return {ready:cloudReady,docs:cloudDocs,sub:SUB,shards:Object.keys(cloudLast),stat:cloudStat}}};

if(document.readyState==='complete')setTimeout(boot,300);
else addEventListener('load',function(){setTimeout(boot,300)});
}catch(e){try{console.error('cloud init',e)}catch(_){}}
})();
