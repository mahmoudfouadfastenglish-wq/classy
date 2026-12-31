/* Classy backup status v1 (2026-12-31)
   المشكلة: شاشة البيانات كانت بتقول «آخر نسخة احتياطية: <تاريخ قديم>» والبانر الأحمر
   كان بيظهر كل مرة، مع إن النسخ التلقائي على الدرايف بيشتغل كل يوم. الاتنين كانوا
   بيقروا تاريخ النسخة اليدوية فقط (S.lastBackup). الملف ده بيوضّح الحقيقة:
   النسخة التلقائية آخر مرة امتى، واليدوية آخر مرة امتى، والبانر بيتشال لما التلقائية تنجح.
   كود عرض فقط — لا يلمس بيانات ولا درجات ولا يغيّر منطق النسخ. */
(function () {
  if (window.__cbk) return;
  window.__cbk = 1;
  try {
    if (typeof VIEWS === 'undefined' || typeof S === 'undefined' || typeof render !== 'function') return;

    function p2(n) { return String(n).padStart(2, '0'); }
    function today() {
      var d = new Date();
      return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
    }
    function autoDate() { try { return localStorage.getItem('classy-bk-done') || ''; } catch (e) { return ''; } }
    function autoAt() { try { var t = +(localStorage.getItem('classy-bk-at') || 0); return t ? new Date(t) : null; } catch (e) { return null; } }
    function autoTime() {
      var a = autoAt();
      if (!a) return '';
      try { return a.toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; }
    }

    /* 1) البانر الأحمر: ما يظهرش لو النسخة التلقائية اتعملت النهاردة */
    try {
      var _bb = backupBanner;
      backupBanner = function () {
        try { if (autoDate() === today()) return ''; } catch (e) {}
        return _bb.apply(this, arguments);
      };
    } catch (e) {}

    /* 2) شاشة البيانات: توضيح النسختين */
    try {
      var _data = VIEWS.data;
      if (typeof _data === 'function') {
        VIEWS.data = function () {
          var h = _data.apply(this, arguments) || '';
          try {
            var d = autoDate(), t = autoTime();
            var line = d
              ? ('آخر نسخة تلقائية على الدرايف: ' + d + (t ? ' · ' + t : '') + (d === today() ? ' ✓' : ''))
              : 'لم تُنسخ تلقائيًا على الدرايف بعد';
            var manual = 'آخر نسخة يدوية (ملف على جهازك): ' + (S.lastBackup || '—');
            h = String(h).replace(
              /<b>آخر نسخة احتياطية:[^<]*<\/b>/,
              '<b>' + esc(line) + '</b><br><span class="muted">' + esc(manual) + '</span>'
            );
          } catch (e) {}
          return h;
        };
      }
    } catch (e) {}

    /* 3) كارت النسخ: صياغة أدق (أُرسلت، لا «نُسخت») */
    try {
      if (typeof bkCard === 'function') {
        var _bk = bkCard;
        bkCard = function () {
          return String(_bk.apply(this, arguments) || '')
            .replace('✓ نُسخت بيانات اليوم', '✓ أُرسلت نسخة اليوم إلى الدرايف');
        };
      }
    } catch (e) {}

    try { render(); } catch (e) {}
  } catch (e) {
    try { window.__cbkErr = String(e && e.message || e); } catch (x) {}
  }
})();
