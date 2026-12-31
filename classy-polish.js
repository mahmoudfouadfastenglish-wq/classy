/* Classy polish layer v1 (2026-12-31)
   الهدف: تباين أوضح، أيقونات أكبر وأثبت، قائمة جانبية تظهر كاملة على اللابتوب،
   صفحة المعلم بلا زرار «تغيير الاسم»، وحذف بقايا الواجبات والاختبارات.
   كود فقط — لا يلمس بيانات الطلاب ولا الدرجات ولا الحسابات. */
(function () {
  if (window.__clp) return;
  window.__clp = 1;
  try {
    if (typeof VIEWS === 'undefined' || typeof TABS === 'undefined' || typeof S === 'undefined' || typeof render !== 'function') return;

    /* ================= 1) التباين والقراءة ================= */
    var CSS = [
      /* النصوص الثانوية: من #a9b8d4 إلى #c6d5ec (أعلى تباين على الخلفية الكحلية) */
      ':root{--mut:#c6d5ec}',
      '.muted{color:#c6d5ec!important}',
      '.ccard .muted,.bx small,.empty{color:#c6d5ec!important}',
      /* أصغر حجم للخط للبيانات الصغيرة: 12.5px بدل 11px */
      'main small,td small,.chip small,.card small{font-size:12.5px}',
      /* رؤوس الجداول أوضح */
      'th{color:#f4f8ff;font-weight:800;background:#22324f}',
      'th small{color:#d6e2f5!important;font-weight:700}',
      /* حقول الدرجات: حدود أوضح داخل الجدول */
      'td input.g{border-color:#4a608a!important}',
      /* أزرار اختيار الفصل (5.1 / 5.2 / 5.3) بنفس لون المنصة بدل الأصفر */
      '#main button[onclick^="cur="]{background:#1c2b45!important;color:#dbe7fa!important;border:2px solid #3c5480!important;font-weight:800}',
      '#main button[onclick^="cur="].on{background:#0f766e!important;color:#fff!important;border-color:#14b8a6!important;box-shadow:0 2px 10px #0f766e55}',
      /* تحديد واضح بالكيبورد */
      'button:focus-visible,select:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #5eead4;outline-offset:2px}',
      /* القائمة الجانبية على اللابتوب: أيقونة أكبر، سطر أقصر، فتظهر كل العناصر بلا قص */
      '@media(min-width:700px){',
      'nav{padding:8px 8px 10px!important;gap:2px!important}',
      'nav .sbhead{padding:2px 4px 8px!important;margin-bottom:4px!important}',
      'nav .sbhead .sblogo{width:40px!important;height:40px!important;margin-bottom:4px!important}',
      'nav .sbhead b{font-size:18px!important}nav .sbhead small{font-size:11.5px!important}',
      'nav button.sbi{padding:3px 6px!important;gap:9px!important;font-size:15px!important;min-height:34px}',
      'nav button.sbi .nico{width:29px!important;height:29px!important;border-radius:9px!important}',
      'nav button.sbi .nico svg{width:23px!important;height:23px!important;stroke-width:2.5}',
      'nav button.sbpro{padding:8px!important;font-size:16px!important;min-height:38px}',
      'nav .sbgroup{font-size:11.5px!important;padding:6px 10px 2px!important;letter-spacing:.2px}',
      '}',
      /* الجوال: أيقونة أوضح واسم مقروء */
      '@media(max-width:699px){',
      'nav button.sbi .nico svg{width:25px!important;height:25px!important}',
      'nav button.sbi{font-size:12.5px!important}',
      /* الشريط السفلي على الجوال: عناصر بعرض طبيعي تتمشى بالعرض بدل عنصر واحد بعرض الشاشة */
      'nav.nball>button{width:auto!important;min-width:66px!important;max-width:104px!important;padding:5px 4px!important}',
      'nav.nball>button .ntx{font-size:11.5px!important;line-height:1.15}',
      '}',
      /* صفحة المعلم */
      '#me-card{background:linear-gradient(165deg,#12233c 0%,#17304f 100%);border:2px solid #14b8a6;border-radius:22px;padding:34px 18px 30px;text-align:center}',
      '#me-card .mm{width:84px;height:84px;margin:0 auto}',
      '#me-card .mlbl{margin-top:16px;font-size:14px;font-weight:700;color:#c6d5ec;letter-spacing:.4px}',
      '#me-card .mname{margin-top:6px;font-size:30px;font-weight:800;color:#fff;word-break:break-word;line-height:1.35}',
      '#me-card .mline{width:64px;height:4px;border-radius:4px;background:#14b8a6;margin:18px auto 0}'
    ].join('');
    var st = document.createElement('style');
    st.id = 'clp-css';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);

    /* ================= 2) حذف بقايا الواجبات والاختبارات ================= */
    /* الأقسام دي اتشالت من القائمة بقرار المستر (5 ديسمبر). نشيل مفاتيحها من القائمة
       ومن دوال العرض نهائيًا، فلا تعود حتى لو أعادها ملف قديم. */
    try {
      var DEAD = { prep: 1, exam: 1, qb: 1 };
      for (var i = TABS.length - 1; i >= 0; i--) {
        if (DEAD[TABS[i][0]]) TABS.splice(i, 1);
      }
      Object.keys(DEAD).forEach(function (k) {
        try { delete VIEWS[k]; } catch (e) { VIEWS[k] = undefined; }
      });
      /* أي زرار مخفي في الإعدادات أو الرئيسية بيشاور على الأقسام دي يتشال */
      var junk = document.querySelectorAll('[onclick*="go(\'prep\')"],[onclick*="go(\'exam\')"],[onclick*="go(\'qb\')"]');
      for (var j = 0; j < junk.length; j++) junk[j].parentNode && junk[j].parentNode.removeChild(junk[j]);
    } catch (e) {}

    /* ================= 3) صفحة المعلم: الاسم فقط، بلا زرار تغيير الاسم ================= */
    var MONO = '<svg class="mm" viewBox="0 0 100 100" aria-hidden="true">' +
      '<defs><linearGradient id="clpm" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#2a6df4"/><stop offset="1" stop-color="#0d9488"/></linearGradient></defs>' +
      '<rect width="100" height="100" rx="26" fill="url(#clpm)"/>' +
      '<path d="M69 33A25 25 0 1 0 69 67" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M81 12l2.7 5.5 6 .9-4.3 4.2 1 6-5.3-2.9-5.4 2.9 1-6-4.3-4.2 6-.9z" fill="#ffd43b"/></svg>';

    VIEWS.me = function () {
      var name = (typeof S !== 'undefined' && S && S.teacher) ? String(S.teacher) : '';
      return '<div class="card" id="me-card">' + MONO +
        '<div class="mlbl">المعلم</div>' +
        '<div class="mname">' + (name ? esc(name) : '—') + '</div>' +
        '<div class="mline"></div>' +
        '</div>';
    };

    /* ================= 4) أيقونة «صفحتي» + منع زرار تغيير الاسم من الظهور ================= */
    var MESVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="18" r="7.5"/><path d="M9 40c0-8 7-13 15-13s15 5 15 13"/></svg>';
    var _render = render;
    render = function () {
      var r = _render.apply(this, arguments);
      try {
        var nv = document.getElementById('nav');
        if (nv) {
          var bs = nv.getElementsByTagName('button');
          for (var b = 0; b < bs.length; b++) {
            var tx = (bs[b].textContent || '').trim();
            if (tx.indexOf('صفحتي') === 0) {
              var ic = bs[b].querySelector('.nico');
              if (ic && !ic.querySelector('path')) ic.innerHTML = MESVG;
            }
          }
        }
        var rt = document.querySelectorAll('[onclick="setTeacher()"]');
        for (var q = 0; q < rt.length; q++) rt[q].parentNode && rt[q].parentNode.removeChild(rt[q]);
      } catch (e) {}
      return r;
    };

    /* ================= 5) إعادة الرسم ================= */
    try { render(); } catch (e) {}
  } catch (e) { try { window.__clpErr = String(e && e.message || e); } catch (x) {} }
})();
