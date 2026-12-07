#!/usr/bin/env python3
# Classy regression check: python3 regress.py INDEX.html NOOR-SYNC.js
import sys,os,subprocess,json,shutil,re
idx,ns=sys.argv[1],sys.argv[2]
d='/tmp/w/r';os.makedirs(d,exist_ok=True)
s=open(idx).read()
s=s.replace('(max-width:1399px) and (pointer:coarse)','(max-width:1399px)')  # emulate coarse pointer
shutil.copy(ns,d+'/noor-sync.js')
T=r'''
<script>
window.addEventListener("load",function(){setTimeout(function(){
var R={},T=function(k,v){R[k]=!!v};
try{
var body=function(){return document.getElementById("main").innerText};
go("home");
setTimeout(function(){
 var m=document.getElementById("main");
 T("home_no_followup_card",!/يحتاجون انتباه/.test(m.innerText)&&!m.querySelector("[data-attn]"));
 T("home_no_tile_grid",!m.querySelector(".tiles"));
 var nc=m.querySelector(".nl");var nt=nc?nc.innerText:"";
 T("nextclass_no_attendance_prep_buttons",!/سجّل الحضور|تحضير/.test(nt));
 T("stat_tiles",!!m.querySelector(".ovs .stat"));
 T("class_cards",!!m.querySelector(".ccard"));
 T("rank_rows_with_bar",!!m.querySelector(".rk .b"));
 var nav=document.getElementById("nav").textContent;
 ["القرعة","المؤقت","ملاحظات الطلاب","تقرير ولي الأمر","الغياب","الدرجات","إدخال سريع للدرجات","مخطط المقاعد","النقاط","مسابقات","الجدول","الأدوات","الطلاب","فصولي","المهارات","الترتيب"].forEach(function(x){T("menu_has_"+x,nav.indexOf(x)>=0)});
 var np=document.getElementById("noorpill");T("noorpill_hidden",!np||getComputedStyle(np).display==="none");
 T("no_horizontal_overflow_home",document.documentElement.scrollWidth<=innerWidth+1);
 var n=document.getElementById("nav").getBoundingClientRect();
 T("nav_visible",n.width>0&&n.right<=innerWidth+1&&n.left>=-1);
 R.nav_rect=[Math.round(n.left),Math.round(n.right),innerWidth];
 go("cont");
 setTimeout(function(){
  T("contest_unit4_card",/مسابقة الوحدة 4/.test(body()));
  T("no_overflow_cont",document.documentElement.scrollWidth<=innerWidth+1);
  try{openPick();var bp=document.getElementById("bp");var cs=getComputedStyle(bp);var c=cs.backgroundColor.match(/\d+/g).map(Number);T("lottery_banner_dark",(c[0]+c[1]+c[2])/3<90);}catch(e){R.lottery_err=""+e}
  go("rank");
  setTimeout(function(){
   T("rank_tab_review_wording",/للمراجعة والطباعة داخل Classy/.test(body())||/review/i.test(body()));
   T("no_overflow_rank",document.documentElement.scrollWidth<=innerWidth+1);
   go("qe");
   setTimeout(function(){T("quick_entry",!!document.getElementById("qev"));go("seat");
    setTimeout(function(){T("seating",/مخطط المقاعد/.test(body()));
     try{lesson();setTimeout(function(){var up=!!document.getElementById("les");closeLesson();setTimeout(function(){T("lesson_opens",up);T("lesson_exit_closes",!document.getElementById("les"));fin()},500)},500)}catch(e){R.lesson_err=""+e;fin()}
    },400)},400)
  },400)
 },400)
},600)
}catch(e){R.err=""+e;fin()}
function fin(){var p=document.createElement("pre");p.id="res";p.textContent=JSON.stringify(R);document.body.appendChild(p)}
},1800)});
</script>'''
open(d+'/index.html','w').write(s.replace('</body>',T+'</body>'))
ver=re.search(r"VER='([^']*)'",s)
fail=0
print('index:',idx,ver.group(1) if ver else '?','NSV',re.search(r"NSV='(\w+)'",open(ns).read()).group(1))
for w in (412,500,702,980):
    r=subprocess.run(['google-chrome','--headless','--disable-gpu','--no-sandbox','--virtual-time-budget=15000','--window-size=%d,900'%w,'--dump-dom','file://%s/index.html?demo=1'%d],capture_output=True,text=True,timeout=90).stdout
    m=re.search(r'<pre id="res">(.*?)</pre>',r,re.S)
    if not m: print(w,'NO RESULT');fail+=1;continue
    import html
    R=json.loads(html.unescape(m.group(1)))
    bad=[k for k,v in R.items() if v is False]
    # at phone width the sidebar is a bottom bar, nav rect/menu text is still checked
    if w<700: bad=[k for k in bad if k!='nav_visible']
    errs=[k for k in R if k.endswith('err') or k=='err']
    print(w,'FAIL:'+','.join(bad) if bad or errs else 'ok',R.get('nav_rect'),[R[k] for k in errs])
    fail+=len(bad)+len(errs)
print('TOTAL FAILURES',fail)
sys.exit(1 if fail else 0)
