/* حسنين — لوحة صاحب المطعم: تعديل المنيو والأسعار والصور ومناطق التوصيل. */
(function () {
  var CFG = window.HSN_CONFIG || {};
  var API = String(CFG.api || "").replace(/\/+$/, "");
  var PIN_KEY = "hsn_manager_pin";
  var PIN = localStorage.getItem(PIN_KEY) || "";
  var M = null, dirty = false, tab = "items", filterCat = "all", q = "", pickTarget = null;

  function $(id) { return document.getElementById(id); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toast(m) {
    var t = $("toastMsg"); t.textContent = m; t.classList.add("on");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 2400);
  }
  function photo(it) {
    var s = String(it.img || "");
    if (!s) return "";
    if (s.indexOf("data:") === 0 || s.indexOf("http") === 0) return s;
    return "../assets/images/menu/" + s + ".webp";
  }
  function mark() {
    dirty = true;
    var b = $("saveBtn"); b.classList.add("dirty"); b.textContent = "حفظ التعديلات •";
  }
  function clean() {
    dirty = false;
    var b = $("saveBtn"); b.classList.remove("dirty"); b.textContent = "محفوظ ✓";
  }
  function counts() {
    $("stItems").textContent = M.items.length;
    $("stCats").textContent = M.cats.length;
  }

  /* ---------- تحميل / حفظ ---------- */
  function fetchMenu() {
    if (!API) return Promise.resolve(clone(CFG.seed));
    return fetch(API + "/api/menu", { cache: "no-store" }).then(function (r) { return r.json(); })
      .then(function (d) { return (d && d.items && d.items.length) ? d : clone(CFG.seed); })
      .catch(function () { toast("مفيش اتصال — بتشتغل على نسخة محفوظة"); return clone(CFG.seed); });
  }
  function save() {
    if (!API) { toast("السيرفر مش متظبط — كلّم صاحب الموقع"); return; }
    $("saveBtn").disabled = true;
    fetch(API + "/api/menu", {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Pin": PIN },
      body: JSON.stringify(Object.assign({}, M, { baseVersion: M.version || 0 }))
    }).then(function (r) {
      if (r.status === 401) throw new Error("pin");
      return r.json();
    }).then(function (d) {
      $("saveBtn").disabled = false;
      if (d && d.conflict) { toast("حد تاني عدّل المنيو بعد ما فتحت الصفحة — بنجيب آخر نسخة، راجع تعديلاتك وبعدين احفظ"); fetchMenu().then(function(d){ M = d; M.version = d.version || 0; render(); }); return; }
      if (d && d.ok) { M.version = d.version || M.version; clean(); toast("اتحفظ — التعديلات ظاهرة على الموقع والكاشير"); }
      else toast((d && d.error) || "مش عارف أحفظ");
    }).catch(function (e) {
      $("saveBtn").disabled = false;
      if (e && e.message === "pin") { lock("رقم السر غلط أو اتغير."); return; }
      toast("مفيش اتصال بالسيرفر — التعديلات لسه محفوظة هنا بس");
    });
  }

  /* ---------- تبويب الأصناف ---------- */
  function itemsHTML() {
    var cats = M.cats.filter(function (c) { return true; });
    var chips = '<div class="chipset"><button class="chip ' + (filterCat === "all" ? "on" : "") + '" data-cat="all" type="button">كل الأصناف</button>' +
      cats.map(function (c) {
        var n = M.items.filter(function (i) { return i.c === c.id; }).length;
        return '<button class="chip ' + (filterCat === c.id ? "on" : "") + '" data-cat="' + esc(c.id) + '" type="button">' + esc(c.label) + " (" + n + ")</button>";
      }).join("") + "</div>";

    var list = M.items.filter(function (i) {
      if (filterCat !== "all" && i.c !== filterCat) return false;
      if (q && String(i.n).indexOf(q) < 0) return false;
      return true;
    });
    var rows = list.map(function (it) {
      return '<div class="f-item ' + (it.on === false ? "off" : "") + '" data-id="' + esc(it.id) + '">' +
        '<img class="thumb" src="' + esc(photo(it)) + '" alt="" data-photo="' + esc(it.id) + '" title="تغيير الصورة">' +
        '<div class="f-name"><input value="' + esc(it.n) + '" data-f="n" data-id="' + esc(it.id) + '" aria-label="اسم الصنف"></div>' +
        '<div class="f-price"><input type="number" min="0" step="1" value="' + (it.p || 0) + '" data-f="p" data-id="' + esc(it.id) + '" aria-label="السعر"></div>' +
        '<button class="btn sm ' + (it.on === false ? "acc" : "gh") + '" style="color:' + (it.on === false ? "#fff" : "#5a4f45") + ';border-color:#cfc3b1" data-tog="' + esc(it.id) + '" type="button">' + (it.on === false ? "مخفي" : "ظاهر") + "</button>" +
        '<button class="btn sm" style="background:#efe7d9;color:#8a3b2a" data-del="' + esc(it.id) + '" type="button">حذف</button>' +
        "</div>";
    }).join("") || '<p class="hint">مفيش أصناف بالفلتر ده.</p>';

    return '<div class="card"><h3>إضافة صنف جديد</h3><div class="row">' +
      '<div style="flex:2"><label>اسم الصنف</label><input id="newName" placeholder="مثال: ساندوتش شاورما فراخ — كبير"></div>' +
      '<div><label>السعر (ج.م)</label><input id="newPrice" type="number" min="0" step="1" placeholder="0"></div>' +
      '<div><label>القسم</label><select id="newCat">' + M.cats.map(function (c) {
        return '<option value="' + c.id + '">' + esc(c.label) + "</option>";
      }).join("") + "</select></div>" +
      '<div style="flex:0 0 auto"><button class="btn ok" id="addBtn" type="button">إضافة</button></div>' +
      "</div></div>" +
      '<div class="card"><h3>الأصناف والأسعار <span class="hint">(' + list.length + ' صنف)</span></h3>' +
      '<div class="row" style="margin-bottom:8px"><div style="flex:1"><input id="q" placeholder="دوّر على صنف…" value="' + esc(q) + '"></div></div>' +
      chips + rows + "</div>";
  }

  /* ---------- تبويب الأقسام ---------- */
  function catsHTML() {
    var rows = M.cats.map(function (c, i) {
      var n = M.items.filter(function (x) { return x.c === c.id; }).length;
      return '<div class="f-item ' + (c.on === false ? "off" : "") + '" data-cid="' + c.id + '">' +
        '<div class="f-name"><input value="' + esc(c.label) + '" data-cf="label" data-id="' + c.id + '"></div>' +
        '<div style="flex:0 0 70px;text-align:center;font-size:12.5px;color:#7b6f63">' + n + " صنف</div>" +
        '<button class="btn sm gh" style="color:#5a4f45;border-color:#cfc3b1" data-cup="' + c.id + '" type="button">▲</button>' +
        '<button class="btn sm gh" style="color:#5a4f45;border-color:#cfc3b1" data-cdown="' + c.id + '" type="button">▼</button>' +
        '<button class="btn sm ' + (c.on === false ? "acc" : "gh") + '" style="color:' + (c.on === false ? "#fff" : "#5a4f45") + ';border-color:#cfc3b1" data-ctog="' + c.id + '" type="button">' + (c.on === false ? "مخفي" : "ظاهر") + "</button>" +
        "</div>";
    }).join("");
    return '<div class="card"><h3>الأقسام</h3><p class="hint">تقدر تغيّر اسم أي قسم وتخفي قسم كامل من الموقع. الترتيب هو ترتيب الظهور في المنيو.</p>' + rows +
      '<div class="row" style="margin-top:12px"><div style="flex:2"><input id="newCatName" placeholder="اسم قسم جديد"></div><div style="flex:0 0 auto"><button class="btn ok" id="addCatBtn" type="button">إضافة قسم</button></div></div></div>';
  }

  /* ---------- تبويب التوصيل ---------- */
  function zonesHTML() {
    var rows = M.zones.map(function (z) {
      return '<div class="f-item ' + (z.on === false ? "off" : "") + '">' +
        '<div class="f-name"><input value="' + esc(z.name) + '" data-zf="name" data-id="' + z.id + '"></div>' +
        '<div class="f-price"><input type="number" min="0" step="1" value="' + (z.fee || 0) + '" data-zf="fee" data-id="' + z.id + '"></div>' +
        '<button class="btn sm ' + (z.on === false ? "acc" : "gh") + '" style="color:' + (z.on === false ? "#fff" : "#5a4f45") + ';border-color:#cfc3b1" data-ztog="' + z.id + '" type="button">' + (z.on === false ? "مقفول" : "مفتوح") + "</button>" +
        '<button class="btn sm" style="background:#efe7d9;color:#8a3b2a" data-zdel="' + z.id + '" type="button">حذف</button>' +
        "</div>";
    }).join("");
    return '<div class="card"><h3>مناطق التوصيل ورسومها</h3><p class="hint">الرسوم دي اللي بتظهر للعميل في آخر خطوة قبل تأكيد الطلب. لو قفلت منطقة، مش هتظهر للعملاء.</p>' + rows +
      '<div class="row" style="margin-top:12px"><div style="flex:2"><input id="newZoneName" placeholder="اسم منطقة جديدة"></div><div><input id="newZoneFee" type="number" min="0" step="1" placeholder="الرسوم"></div><div style="flex:0 0 auto"><button class="btn ok" id="addZoneBtn" type="button">إضافة</button></div></div></div>';
  }

  /* ---------- تبويب بيانات المطعم ---------- */
  function infoHTML() {
    var r = M.restaurant || {}, s = (M.settings = M.settings || {});
    return '<div class="card"><h3>بيانات المطعم</h3><div class="row">' +
      '<div style="flex:2"><label>اسم المطعم</label><input value="' + esc(r.name) + '" data-rf="name"></div>' +
      '<div style="flex:1"><label>الجملة التعريفية</label><input value="' + esc(r.tagline) + '" data-rf="tagline"></div></div>' +
      '<div class="row" style="margin-top:10px"><div style="flex:2"><label>العنوان</label><input value="' + esc(r.address) + '" data-rf="address"></div>' +
      '<div style="flex:2"><label>مواعيد العمل</label><input value="' + esc(r.hours) + '" data-rf="hours"></div></div>' +
      '<div class="row" style="margin-top:10px"><div style="flex:2"><label>أرقام التليفون (بينهم فاصلة)</label><input value="' + esc((r.phones || []).join(", ")) + '" data-rf="phones"></div>' +
      '<div><label>رقم واتساب (بصيغة دولية)</label><input value="' + esc(r.wa) + '" data-rf="wa"></div></div></div>' +
      '<div class="card"><h3>إعدادات الطلب</h3><div class="row">' +
      '<div><label>أقل قيمة طلب (ج.م)</label><input type="number" min="0" value="' + (s.minOrder || 0) + '" data-sf="minOrder"></div>' +
      '<div><label>المطعم مقفول مؤقتاً؟</label><select data-sf="closed"><option value="0"' + (!s.closed ? " selected" : "") + '>مفتوح</option><option value="1"' + (s.closed ? " selected" : "") + '>مقفول</option></select></div></div>' +
      '<div class="row" style="margin-top:10px"><div><label>يفتح الساعة</label><input type="time" value="' + esc((s.hours && s.hours.open) || "11:00") + '" data-sf="hoursOpen"></div>' +
      '<div><label>يقفل الساعة</label><input type="time" value="' + esc((s.hours && s.hours.close) || "03:00") + '" data-sf="hoursClose"></div>' +
      '<div><label>يفتح الجمعة</label><input type="time" value="' + esc((s.hours && s.hours.fridayOpen) || "13:00") + '" data-sf="hoursFri"></div></div>' +
      '<p class="hint">الموقع بيمنع الطلبات برة المواعيد دي (بتوقيت القاهرة).</p>' +
      '<div style="margin-top:10px"><label>رسالة للعملاء فوق المنيو (اختياري)</label><input value="' + esc(s.note || "") + '" data-sf="note" placeholder="مثال: التوصيل متاح من ١ ظهراً"></div></div>' +
      '<div class="card"><h3>حساب التوصيل</h3><p class="hint">التوصيل بيتحسب بالمسافة على الخريطة: سعر الكيلو × المسافة، وأقل حاجة الرسوم اللي تحت.</p><div class="row">' +
      '<div><label>سعر الكيلو (ج.م)</label><input type="number" min="0" step="1" value="' + (s.deliveryPerKm != null ? s.deliveryPerKm : 10) + '" data-sf="deliveryPerKm"></div>' +
      '<div><label>أقل رسوم توصيل (ج.م)</label><input type="number" min="0" step="1" value="' + (s.deliveryMin != null ? s.deliveryMin : 15) + '" data-sf="deliveryMin"></div></div></div>';
  }

  /* ---------- تبويب النسخة الاحتياطية ---------- */
  function backupHTML() {
    return '<div class="card"><h3>نسخة احتياطية</h3><p class="hint">نزّل نسخة من المنيو بأسعاره على جهازك، أو ارجّع نسخة قديمة.</p>' +
      '<div class="row"><div style="flex:0 0 auto"><button class="btn ok" id="expBtn" type="button">نزّل نسخة (JSON)</button></div>' +
      '<div style="flex:0 0 auto"><button class="btn" id="impBtn" type="button">ارجّع نسخة من ملف</button></div>' +
      '<div style="flex:0 0 auto"><button class="btn" style="background:#8a3b2a" id="resetBtn" type="button">رجّع المنيو الأصلي</button></div></div>' +
      '<input type="file" id="impFile" accept="application/json,.json" hidden>' +
      '<p class="hint" style="margin-top:12px">آخر حفظ على السيرفر: <b>' + esc((M.updated || "—").slice(0, 16).replace("T", " ")) + "</b></p></div>";
  }

  function render() {
    var html = tab === "items" ? itemsHTML() : tab === "cats" ? catsHTML() : tab === "info" ? infoHTML() : backupHTML();
    $("wrap").innerHTML = html;
    counts();
    document.querySelectorAll("#tabs .tab").forEach(function (t) {
      t.classList.toggle("on", t.getAttribute("data-tab") === tab);
    });
  }

  /* ---------- أحداث ---------- */
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t.id === "q") { q = t.value.trim(); var pos = t.selectionStart; render(); var n = $("q"); if (n) { n.focus(); n.setSelectionRange(pos, pos); } return; }
    if (t.dataset.f) {
      var it = M.items.filter(function (x) { return x.id === t.dataset.id; })[0]; if (!it) return;
      if (t.dataset.f === "p") it.p = Math.max(0, parseInt(t.value || "0", 10) || 0);
      else it.n = t.value;
      mark(); return;
    }
    if (t.dataset.cf) {
      var c = M.cats.filter(function (x) { return x.id === t.dataset.id; })[0]; if (c) { c.label = t.value; mark(); } return;
    }
    if (t.dataset.zf) {
      var z = M.zones.filter(function (x) { return x.id === t.dataset.id; })[0]; if (!z) return;
      if (t.dataset.zf === "fee") z.fee = Math.max(0, parseInt(t.value || "0", 10) || 0); else z.name = t.value;
      mark(); return;
    }
    if (t.dataset.rf) {
      M.restaurant = M.restaurant || {};
      if (t.dataset.rf === "phones") M.restaurant.phones = t.value.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
      else M.restaurant[t.dataset.rf] = t.value;
      mark(); return;
    }
    if (t.dataset.sf) {
      M.settings = M.settings || {};
      if (t.dataset.sf === "minOrder") M.settings.minOrder = Math.max(0, parseInt(t.value || "0", 10) || 0);
      else if (t.dataset.sf === "deliveryPerKm" || t.dataset.sf === "deliveryMin") M.settings[t.dataset.sf] = Math.max(0, parseInt(t.value || "0", 10) || 0);
      else if (t.dataset.sf === "closed") M.settings.closed = t.value === "1";
      else if (t.dataset.sf === "hoursOpen" || t.dataset.sf === "hoursClose" || t.dataset.sf === "hoursFri") {
        M.settings.hours = M.settings.hours || {};
        if (t.dataset.sf === "hoursOpen") M.settings.hours.open = t.value || "11:00";
        if (t.dataset.sf === "hoursClose") M.settings.hours.close = t.value || "03:00";
        if (t.dataset.sf === "hoursFri") M.settings.hours.fridayOpen = t.value || "13:00";
      }
      else M.settings[t.dataset.sf] = t.value;
      mark(); return;
    }
  });

  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.sf === "closed") { M.settings.closed = t.value === "1"; mark(); }
  });

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-cat],[data-tog],[data-del],[data-photo],[data-cup],[data-cdown],[data-ctog],[data-ztog],[data-zdel]") : null;
    if (t) {
      if (t.dataset.cat !== undefined) { filterCat = t.dataset.cat; render(); return; }
      if (t.dataset.tog) { var i1 = M.items.filter(function (x) { return x.id === t.dataset.tog; })[0]; if (i1) { i1.on = i1.on === false; mark(); render(); } return; }
      if (t.dataset.del) { if (confirm("تحذف الصنف ده؟")) { M.items = M.items.filter(function (x) { return x.id !== t.dataset.del; }); mark(); render(); } return; }
      if (t.dataset.photo) { pickTarget = t.dataset.photo; $("filePick").click(); return; }
      if (t.dataset.cup || t.dataset.cdown) {
        var id = t.dataset.cup || t.dataset.cdown, i = M.cats.findIndex(function (x) { return x.id === id; });
        var j = t.dataset.cup ? i - 1 : i + 1;
        if (i > -1 && j > -1 && j < M.cats.length) { var tmp = M.cats[i]; M.cats[i] = M.cats[j]; M.cats[j] = tmp; mark(); render(); }
        return;
      }
      if (t.dataset.ctog) { var c1 = M.cats.filter(function (x) { return x.id === t.dataset.ctog; })[0]; if (c1) { c1.on = c1.on === false; mark(); render(); } return; }
      if (t.dataset.ztog) { var z1 = M.zones.filter(function (x) { return x.id === t.dataset.ztog; })[0]; if (z1) { z1.on = z1.on === false; mark(); render(); } return; }
      if (t.dataset.zdel) { if (confirm("تحذف المنطقة دي؟")) { M.zones = M.zones.filter(function (x) { return x.id !== t.dataset.zdel; }); mark(); render(); } return; }
    }
    var id = e.target.id;
    if (id === "addBtn") {
      var nm = String(($("newName") || {}).value || "").trim();
      var pr = parseInt(($("newPrice") || {}).value || "0", 10) || 0;
      var cc = ($("newCat") || {}).value;
      if (!nm) { toast("اكتب اسم الصنف"); return; }
      if (!pr) { toast("اكتب السعر"); return; }
      M.items.push({ id: "m" + Date.now().toString(36), c: cc, n: nm, p: pr, img: "sand-f", on: true });
      mark(); render(); toast("اتضاف — متنساش تحفظ");
      return;
    }
    if (id === "addCatBtn") {
      var cn = String(($("newCatName") || {}).value || "").trim();
      if (!cn) { toast("اكتب اسم القسم"); return; }
      M.cats.push({ id: "c" + Date.now().toString(36), label: cn, on: true });
      mark(); render(); toast("اتضاف — متنساش تحفظ");
      return;
    }
    if (id === "addZoneBtn") {
      var zn = String(($("newZoneName") || {}).value || "").trim();
      var zf = parseInt(($("newZoneFee") || {}).value || "0", 10) || 0;
      if (!zn) { toast("اكتب اسم المنطقة"); return; }
      M.zones.push({ id: "z" + Date.now().toString(36), name: zn, fee: zf, on: true });
      mark(); render(); toast("اتضافت — متنساش تحفظ");
      return;
    }
    if (id === "expBtn") {
      var blob = new Blob([JSON.stringify(M, null, 1)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "hassanin-menu-" + new Date().toISOString().slice(0, 10) + ".json";
      a.click();
      return;
    }
    if (id === "impBtn") { $("impFile").click(); return; }
    if (id === "resetBtn") {
      if (!confirm("ترجّع المنيو الأصلي بكل أسعاره؟ التعديلات الحالية هتضيع.")) return;
      M = clone(CFG.seed); mark(); render(); toast("المنيو الأصلي اتحمّل — اضغط حفظ");
      return;
    }
  });

  $("filePick").addEventListener("change", function () {
    var f = this.files && this.files[0];
    this.value = "";
    if (!f || !pickTarget) return;
    var it = M.items.filter(function (x) { return x.id === pickTarget; })[0];
    if (!it) return;
    if (!/^image\/(jpeg|png|webp|gif|bmp|avif|heic|heif)$/i.test(String(f.type || ""))) { toast("الملف لازم يكون صورة (JPG أو PNG أو WEBP)"); return; }
    if (f.size > 6 * 1024 * 1024) { toast("الصورة كبيرة — أقصى حجم ٦ ميجا"); return; }
    var fr = new FileReader();
    fr.onerror = function () { toast("مش قادرين نقرا الصورة — جرّب صورة تانية"); };
    fr.onload = function () {
      var im = new Image();
      im.onerror = function () { toast("الملف مش صورة سليمة"); };
      im.onload = function () {
        var max = 520, w = im.width, h = im.height;
        if (!w || !h) { toast("الملف مش صورة سليمة"); return; }
        var k = Math.min(1, max / Math.max(w, h));
        var cv = document.createElement("canvas");
        cv.width = Math.round(w * k); cv.height = Math.round(h * k);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        var out = cv.toDataURL("image/webp", 0.82);
        if (out.length > 900000) out = cv.toDataURL("image/jpeg", 0.75);
        it.img = out; mark(); render(); toast("الصورة اتغيرت — متنساش تحفظ");
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(f);
  });

  document.addEventListener("change", function (e) {
    if (!e.target || e.target.id !== "impFile") return;
    var inp = e.target;
    var f = inp.files && inp.files[0];
    inp.value = "";
    if (!f) return;
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var d = JSON.parse(fr.result);
        if (!d || !Array.isArray(d.items) || !Array.isArray(d.cats)) throw new Error("bad");
        if (d.items.length > 600 || d.cats.length > 60) throw new Error("big");
        d.items = d.items.filter(function (x) {
          return x && typeof x.id === "string" && typeof x.n === "string" && isFinite(Number(x.p));
        }).slice(0, 600).map(function (x) {
          return {
            id: String(x.id).slice(0, 40), c: String(x.c || "").slice(0, 40),
            n: String(x.n).slice(0, 120), p: Math.max(0, Math.round(Number(x.p) || 0)),
            img: typeof x.img === "string" ? x.img.slice(0, 500000) : "sand-f",
            on: x.on !== false
          };
        });
        if (!d.items.length) throw new Error("bad");
        M = { v: d.v || 1, restaurant: d.restaurant || (CFG.seed && CFG.seed.restaurant) || {}, cats: d.cats.slice(0, 60), items: d.items };
        mark(); render(); toast("النسخة اتحمّلت — اضغط حفظ");
      } catch (err) { toast("الملف مش نسخة منيو صالحة"); }
    };
    fr.readAsText(f);
  });

  $("tabs").addEventListener("click", function (e) {
    var t = e.target.closest(".tab"); if (!t) return;
    tab = t.getAttribute("data-tab"); render();
  });
  $("saveBtn").addEventListener("click", save);
  $("viewBtn").addEventListener("click", function () { window.open("../", "_blank"); });
  $("logoutBtn").addEventListener("click", function () { lock(""); });

  function lock(msg) {
    localStorage.removeItem(PIN_KEY); PIN = "";
    $("gate").style.display = "flex";
    $("pinErr").textContent = msg || "";
  }
  function start() {
    $("gate").style.display = "none";
    fetchMenu().then(function (d) { M = d; M.version = d.version || 0; if (!M.settings) M.settings = {}; render(); clean(); });
  }
  $("pinBtn").addEventListener("click", function () {
    var v = String($("pin").value || "").replace(/[^\d]/g, "");
    if (!v) { $("pinErr").textContent = "اكتب رقم السر."; return; }
    if (!API) { $("pinErr").textContent = "السيرفر مش متظبط — كلّم صاحب الموقع."; return; }
    PIN = v;
    fetch(API + "/api/orders", { headers: { "X-Pin": PIN } }).then(function (r) {
      if (r.status === 401) { $("pinErr").textContent = "رقم السر غلط."; PIN = ""; return; }
      localStorage.setItem(PIN_KEY, PIN);
      $("pin").value = "";
      start();
    }).catch(function () { $("pinErr").textContent = "مفيش اتصال بالسيرفر."; PIN = ""; });
  });
  $("pin").addEventListener("keydown", function (e) { if (e.key === "Enter") $("pinBtn").click(); });

  window.addEventListener("beforeunload", function (e) {
    if (dirty) { e.preventDefault(); e.returnValue = ""; }
  });

  if (PIN) start(); else $("gate").style.display = "flex";
})();
