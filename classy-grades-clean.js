/* Classy grades clean v1 (2026-12-31)
   أمر المستر ٨ ديسمبر: «احذف الـSpelling تمامًا من قائمة الدرجات، وخلي درجات Spelling
   في قائمة Spelling فقط». الجدول لسه كان بيعرض ١٢ عمود Sp1..Sp12 جوه جدول الدرجات.
   الملف ده بيخلي جدول الدرجات يعرض الأعمدة الرسمية بس، وقت الرسم فقط، وبيرجّع
   الأعمدة كلها زي ما هي بعد الرسم — يعني البيانات نفسها ما بتتغيرش ولا تتحذف،
   والحسابات (المجموع /100 والنسب) بتتحسب زي ما هي لأنها مش داخلة في الـ100.
   درجات Spelling تفضل مكانها في تبويب Spelling زي ما هي. */
(function () {
  if (window.__cgc) return;
  window.__cgc = 1;
  try {
    if (typeof VIEWS === 'undefined' || typeof C !== 'function' || typeof render !== 'function') return;

    var SP = /^\s*Sp\s*\d+\s*$/i;
    function isSp(k) { return !!(k && SP.test(String(k.name || ''))); }

    var _grades = VIEWS.grades;
    if (typeof _grades !== 'function') return;

    VIEWS.grades = function () {
      var c = null;
      try { c = C(); } catch (e) { return _grades.apply(this, arguments); }
      if (!c || !c.cols || !c.cols.length) return _grades.apply(this, arguments);

      var full = c.cols.slice();
      var off = full.filter(function (k) { return !isSp(k); });
      if (off.length === full.length || !off.length) return _grades.apply(this, arguments);

      c.cols = off;
      var h;
      try { h = _grades.apply(this, arguments); }
      finally { c.cols = full; }
      return h;
    };

    try { if (tab === 'grades') render(); } catch (e) {}
  } catch (e) {
    try { window.__cgcErr = String(e && e.message || e); } catch (x) {}
  }
})();


/* ---- تقرير ولي الأمر: الأعمدة الرسمية فقط (٣١/١٢) ---- */
(function () {
  if (window.__crc) return;
  window.__crc = 1;
  try {
    if (typeof C !== 'function') return;
    function isSp(k) { return !!(k && (k.sp === true || /^\s*Sp\s*\d+\s*$/i.test(String(k.name || '')))); }
    function wrap(fn) {
      if (typeof fn !== 'function') return fn;
      return function () {
        var c = null;
        try { c = C(); } catch (e) {}
        if (!c || !c.cols || !c.cols.length) return fn.apply(this, arguments);
        var full = c.cols.slice();
        var off = full.filter(function (k) { return !isSp(k); });
        if (!off.length || off.length === full.length) return fn.apply(this, arguments);
        c.cols = off;
        try { return fn.apply(this, arguments); }
        finally { c.cols = full; }
      };
    }
    window.drawRep = wrap(window.drawRep);
    window.repText = wrap(window.repText);
  } catch (e) { try { window.__crcErr = String(e && e.message || e); } catch (x) {} }
})();
