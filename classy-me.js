/* Classy — تبويب «صفحتي» + تصدير الدرجات إلى Excel.
   ملف مستقل يُحمَّل آخر ملفات التطبيق. لا يغيّر منطق الدرجات ولا الحساب ولا بيانات الطلاب. */
(function () {
  if (window.__classyMe) return;
  window.__classyMe = 1;

  /* ---------- 1) تبويب «صفحتي» في القائمة ---------- */
  try {
    var hasMe = false;
    for (var i = 0; i < TABS.length; i++) if (TABS[i][0] === 'me') hasMe = true;
    if (!hasMe) {
      var at = -1;
      for (var j = 0; j < TABS.length; j++) if (TABS[j][0] === 'tools' || TABS[j][0] === 'sett') at = j;
      var item = ['me', '👤 صفحتي'];
      if (at < 0) TABS.push(item); else TABS.splice(at, 0, item);
    }
  } catch (e) {}

  /* ---------- 2) صفحة التبويب: الاسم فقط ---------- */
  VIEWS.me = function () {
    var name = (typeof S !== 'undefined' && S && S.teacher) ? String(S.teacher) : '';
    return '<div class="card" style="border:3px solid #0d9488;background:linear-gradient(160deg,#0b1526 0%,#132a45 100%);text-align:center;padding:36px 18px">'
      + '<div style="font-size:64px;line-height:1">👤</div>'
      + '<div style="margin-top:16px;font-size:14px;color:#a9b8d4;letter-spacing:.5px">المعلم</div>'
      + '<div style="margin-top:6px;font-size:30px;font-weight:800;color:#ffffff;word-break:break-word">'
      + (name ? esc(name) : '—') + '</div>'
      + '<div class="row" style="justify-content:center;margin-top:22px">'
      + '<button class="sec sm" onclick="setTeacher()">✏ تغيير الاسم</button></div>'
      + '</div>';
  };

  /* ---------- 3) زرار Excel في تبويب الدرجات ---------- */
  try {
    var _g = VIEWS.grades;
    if (typeof _g === 'function') {
      VIEWS.grades = function () {
        var h = _g.apply(this, arguments) || '';
        var btn = '<button class="ok" onclick="xlsGrades()">📊 Excel</button>';
        if (h.indexOf('onclick="expImg()"') >= 0) {
          return h.replace('<button onclick="expImg()">', btn + '<button onclick="expImg()">');
        }
        return h;
      };
    }
  } catch (e) {}

  /* ---------- 4) بناء ملف Excel (SpreadsheetML) ---------- */
  function xa(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function sheetName(c) {
    var n = String((c && c.name) || 'الفصل').replace(/[\\\/\?\*\[\]:]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!n) n = 'الفصل';
    if (n.length > 28) n = n.slice(0, 28);
    return n;
  }
  function cellStr(v, style) {
    return '<Cell' + (style ? ' ss:StyleID="' + style + '"' : '') + '><Data ss:Type="String">' + xa(v) + '</Data></Cell>';
  }
  function cellNum(v, style) {
    return '<Cell' + (style ? ' ss:StyleID="' + style + '"' : '') + '><Data ss:Type="Number">' + v + '</Data></Cell>';
  }
  function gradeCell(v, style) {
    if (v === undefined || v === null || v === '') return cellStr('', style);
    var n = parseFloat(v);
    return isNaN(n) ? cellStr(v, style) : cellNum(n, style);
  }

  function gradesXML(c) {
    var mt = maxT(c);
    var cols = (c && c.cols) || [];
    var rows = az(c);
    var head = ['#', 'الطالب'];
    for (var i = 0; i < cols.length; i++) head.push(cols[i].name + ' /' + cols[i].max);
    head.push('المجموع /' + mt);

    var out = '<?xml version="1.0" encoding="UTF-8"?>\n'
      + '<?mso-application progid="Excel.Sheet"?>\n'
      + '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"'
      + ' xmlns:o="urn:schemas-microsoft-com:office:office"'
      + ' xmlns:x="urn:schemas-microsoft-com:office:excel"'
      + ' xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\n'
      + '<Styles>\n'
      + '<Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Center" ss:Horizontal="Center" ss:WrapText="0"/>'
      + '<Font ss:FontName="Arial" ss:Size="12"/><Borders>'
      + '<Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C9D3E4"/>'
      + '<Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C9D3E4"/>'
      + '<Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C9D3E4"/>'
      + '<Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C9D3E4"/>'
      + '</Borders></Style>\n'
      + '<Style ss:ID="t"><Font ss:Bold="1" ss:Size="14"/><Interior ss:Pattern="None"/><Alignment ss:Horizontal="Center" ss:Vertical="Center"/></Style>\n'
      + '<Style ss:ID="nm"><Font ss:FontName="Arial" ss:Size="12"/><Interior ss:Pattern="None"/><Alignment ss:Horizontal="Right" ss:Vertical="Center"/></Style>\n'
      + '<Style ss:ID="tot"><Font ss:Bold="1" ss:FontName="Arial" ss:Size="12"/><Interior ss:Pattern="None"/><Alignment ss:Horizontal="Center" ss:Vertical="Center"/></Style>\n'
      + '<Style ss:ID="h"><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#0D9488" ss:Pattern="Solid"/>'
      + '<Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/></Style>\n'
      + '</Styles>\n'
      + '<Worksheet ss:Name="' + xa(sheetName(c)) + '">\n<Table>\n'
      + '<Column ss:Width="34"/><Column ss:Width="170"/>';
    for (var w = 0; w < cols.length; w++) out += '<Column ss:Width="78"/>';
    out += '<Column ss:Width="88"/>\n';

    out += '<Row ss:Height="24"><Cell ss:StyleID="t">'
      + '<Data ss:Type="String">' + xa('درجات ' + String((c && c.name) || '')) + ' — ' + xa(dateAr()) + '</Data></Cell></Row>\n';

    out += '<Row ss:Height="34">';
    for (var hh = 0; hh < head.length; hh++) out += cellStr(head[hh], 'h');
    out += '</Row>\n';

    for (var r = 0; r < rows.length; r++) {
      var s = rows[r];
      out += '<Row>';
      out += cellNum(r + 1);
      out += cellStr(s.name, 'nm');
      for (var k = 0; k < cols.length; k++) out += gradeCell((s.g || {})[cols[k].id]);
      out += cellNum(total(c, s), 'tot');
      out += '</Row>\n';
    }

    out += '</Table>\n<WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel">'
      + '<DisplayRightToLeft/><FreezePanes/><FrozenNoSplit/>'
      + '<SplitHorizontalPosition>2</SplitHorizontalPosition><TopRowBottomPane>2</TopRowBottomPane>'
      + '<ActivePane>2</ActivePane></WorksheetOptions>\n</Worksheet>\n</Workbook>\n';
    return out;
  }

  function xlsGrades() {
    var c = C();
    if (!c || !c.students || !c.students.length) { toast('مفيش طلاب في الفصل'); return; }
    var xml = gradesXML(c);
    var fn = 'grades-' + String(c.name || '').replace(/[\\\/\?\*\[\]:\s]+/g, '-').replace(/^-+|-+$/g, '') + '-' + today() + '.xls';
    dl(fn, '\ufeff' + xml, 'application/vnd.ms-excel');
    toast('تم تصدير الدرجات إلى Excel');
  }
  window.xlsGrades = xlsGrades;
  window.__classyGradesXML = gradesXML;

  /* ---------- 5) إعادة الرسم ليظهر التبويب ---------- */
  try { if (window.__classyBooted) render(); } catch (e) {}
})();
