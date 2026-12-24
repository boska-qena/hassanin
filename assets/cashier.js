/* حسنين — شاشة الكاشير: الطلبات بتوصل من الموقع لحظة بلحظة. */
(function () {
  var CFG = window.HSN_CONFIG || {};
  var API = String(CFG.api || "").replace(/\/+$/, "");
  var PIN_KEY = "hsn_cashier_pin";
  var PIN = localStorage.getItem(PIN_KEY) || "";
  var SND_KEY = "hsn_cashier_sound";
  var soundOn = localStorage.getItem(SND_KEY) !== "0";

  var orders = [];
  var seen = {};
  var timer = null, clockT = null, tickT = null, undoT = null;
  var audio = null;
  var filterMode = "all";
  var search = "";
  var hold = {};
  var undo = null;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeMaps(u) {
    var s = String(u || "");
    try {
      var x = new URL(s);
      if (x.protocol !== "https:" && x.protocol !== "http:") return "";
      var h = x.hostname.toLowerCase();
      if (/(^|\.)google\.[a-z]{2,3}(\.[a-z]{2})?$/.test(h) || h === "goo.gl" || h === "maps.app.goo.gl") return esc(s);
    } catch (e) {}
    return "";
  }
  function toast(m) {
    var t = $("toastMsg"); if (!t) return;
    t.textContent = m; t.classList.add("on");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 2200);
  }
  function hhmm(iso) {
    try { return new Date(iso).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }); }
    catch (e) { return ""; }
  }
  function minsAgo(iso) {
    var d = new Date(iso).getTime();
    if (!d) return 0;
    return Math.max(0, Math.floor((Date.now() - d) / 60000));
  }
  function ST_LABEL(s) {
    return s === "cooking" ? "تحت التحضير" : s === "ready" ? "جاهز للتسليم" : s === "done" ? "تم التسليم" : s === "cancel" ? "ملغي" : "طلب جديد";
  }

  /* ---------- صوت التنبيه ---------- */
  function unlockAudio() {
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
    } catch (e) {}
  }
  function soundBlocked() { return !audio || audio.state !== "running"; }
  function showSoundHint() {
    if (!soundOn) return;
    if (document.getElementById("soundHint")) return;
    var b = document.createElement("button");
    b.id = "soundHint"; b.type = "button"; b.textContent = "🔔 دوس هنا لتشغيل صوت الطلبات";
    b.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:92px;z-index:99;padding:10px 18px;border-radius:999px;border:0;background:#c9a227;color:#2c0c0a;font-weight:800;font-size:14px;box-shadow:0 10px 22px rgba(0,0,0,.35)";
    b.addEventListener("click", function () {
      unlockAudio();
      setTimeout(function () {
        beep(1);
        if (!soundBlocked()) b.remove();
      }, 120);
    });
    document.body.appendChild(b);
  }
  function beep(times) {
    if (!soundOn) return;
    unlockAudio();
    if (!audio) return;
    for (var i = 0; i < times; i++) {
      var t0 = audio.currentTime + i * 0.42;
      [880, 1320].forEach(function (f, j) {
        var o = audio.createOscillator(), g = audio.createGain();
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0, t0 + j * 0.16);
        g.gain.linearRampToValueAtTime(0.28, t0 + j * 0.16 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + j * 0.16 + 0.15);
        o.connect(g); g.connect(audio.destination);
        o.start(t0 + j * 0.16); o.stop(t0 + j * 0.16 + 0.18);
      });
    }
  }

  /* ---------- API ---------- */
  function call(path, opts) {
    opts = opts || {};
    opts.headers = Object.assign({ "X-Pin": PIN }, opts.headers || {});
    return fetch(API + path, opts).then(function (r) {
      if (r.status === 401) { var e = new Error("pin"); e.pin = true; throw e; }
      if (r.status === 429) { var l = new Error("locked"); l.locked = true; throw l; }
      if (r.ok === false) { var g = new Error("http " + r.status); g.http = r.status; throw g; }
      return r.json();
    });
  }
  function setStat(txt, ok) {
    var s = $("stat"), d = $("dot");
    if (s) s.textContent = txt;
    if (d) d.classList.toggle("off", !ok);
  }

  function load(first) {
    if (!API) { setStat("السيرفر مش متظبط — كلّم صاحب الموقع", false); return; }
    call("/api/orders")
      .then(function (d) {
        setStat("متصل — بيحدّث كل ٥ ثواني", true);
        var list = (d && d.orders) || [];
        var news = 0;
        list.forEach(function (o) {
          if (!seen[o.id]) { seen[o.id] = 1; if (!first && o.status === "new") news++; }
        });
        list.forEach(function (o) {
          if (hold[o.id]) {
            var old = orders.filter(function (x) { return x.id === o.id; })[0];
            if (old) o.status = old.status;
          }
        });
        orders = list;
        render();
        if (news) { beep(3); if (soundBlocked()) showSoundHint(); toast("طلب جديد: " + (list[0] ? list[0].code : "")); }
      })
      .catch(function (e) {
        if (e && e.pin) { lock("رقم السر غلط أو اتغير."); return; }
        if (e && e.locked) { setStat("محاولات كتير — الشاشة مقفولة ربع ساعة. الطلبات اللي تحت مش محدّثة.", false); return; }
        setStat("مفيش اتصال بالسيرفر — بيعيد المحاولة…", false);
      });
  }

  function postStatus(id, st) {
    return call("/api/order/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: id, status: st })
    });
  }

  function setStatus(id, st) {
    var o = orders.filter(function (x) { return x.id === id; })[0];
    if (!o) return;
    var prev = o.status;
    o.status = st;
    render();
    showUndo(id, prev, st);
    postStatus(id, st).then(function (d) {
      if (!d || !d.ok) { toast((d && d.error) || "مش عارف أعدّل الطلب"); o.status = prev; render(); }
    }).catch(function () { toast("مفيش اتصال — جرّب تاني"); });
  }

  function showUndo(id, prev, st) {
    undo = { id: id, prev: prev };
    hold[id] = true;
    var bar = $("undoBar");
    if (bar) {
      $("undoTxt").textContent = "الطلب اتنقل لـ «" + ST_LABEL(st) + "»";
      bar.hidden = false;
    }
    clearTimeout(undoT);
    undoT = setTimeout(function () {
      if (bar) bar.hidden = true;
      delete hold[id];
      undo = null;
    }, 5000);
  }

  function doUndo() {
    if (!undo) return;
    var id = undo.id, prev = undo.prev;
    var o = orders.filter(function (x) { return x.id === id; })[0];
    if (o) o.status = prev;
    var bar = $("undoBar"); if (bar) bar.hidden = true;
    delete hold[id];
    undo = null;
    clearTimeout(undoT);
    render();
    postStatus(id, prev).then(function (d) {
      if (!d || !d.ok) toast("مش عارف أرجّع الطلب");
      else toast("رجّعنا الطلب لـ «" + ST_LABEL(prev) + "»");
    }).catch(function () { toast("مفيش اتصال — الطلب رجع محلياً بس"); });
  }

  /* ---------- الرسم ---------- */
  function tmHtml(o) {
    if (o.status === "done" || o.status === "cancel") return "";
    return '<span class="tm" data-at="' + esc(o.at) + '"></span>';
  }
  function card(o) {
    var cancel = o.status === "cancel";
    var pickup = o.mode === "pickup";
    var meta = [];
    if (o.name) meta.push("<b>" + esc(o.name) + "</b>");
    meta.push('<a href="tel:' + esc(o.phone) + '">' + esc(o.phone) + "</a>");
    if (!pickup && o.dist) meta.push("يبعد " + (o.dist < 1 ? Math.round(o.dist * 1000) + " متر" : o.dist.toFixed(1) + " كم") + (o.fee ? " · توصيل " + o.fee + " ج" : ""));
    if (!pickup && o.addr) meta.push(esc(o.addr));
    if (!pickup && o.pin) meta.push('<a href="https://maps.google.com/?q=' + o.pin.lat + "," + o.pin.lon + '" target="_blank" rel="noopener">📍 الموقع على الخريطة</a>');
    else if (!pickup && safeMaps(o.mapsLink)) meta.push('<a href="' + safeMaps(o.mapsLink) + '" target="_blank" rel="noopener">📍 رابط الموقع</a>');
    var lines = (o.lines || []).map(function (l) {
      return "<div><span>" + esc(l.n) + ' <span class="q">× ' + l.q + "</span></span><span>" + (l.p * l.q) + "</span></div>";
    }).join("");
    var act = "";
    if (o.status === "new") {
      act = '<button class="btn ok" data-act="cooking" data-id="' + o.id + '">قبول الطلب</button>' +
            '<button class="btn warn" data-act="cancel" data-id="' + o.id + '">إلغاء</button>';
    } else if (o.status === "cooking") {
      act = '<button class="btn acc" data-act="ready" data-id="' + o.id + '">جاهز</button>';
    } else if (o.status === "ready") {
      act = '<button class="btn ok" data-act="done" data-id="' + o.id + '">تم التسليم</button>';
    }
    act += '<button class="btn ghost" style="color:#5a4f45;border-color:#cfc3b1" data-print="' + o.id + '">طباعة</button>';
    return '<div class="o ' + (o.status === "new" ? "fresh " : "") + (cancel ? "cancel" : "") + '" data-id="' + o.id + '">' +
      '<div class="o-h"><span class="o-code">' + esc(o.code) + '</span><span class="o-time">' + hhmm(o.at) + tmHtml(o) + "</span></div>" +
      '<div class="o-badges"><button type="button" class="badge ' + (pickup ? "pk" : "dl") + '" data-mode="' + o.id + '" title="دوس لتغيير النوع">' + (pickup ? "🥡 استلام من الفرع" : "🛵 توصيل") + "</button></div>" +
      '<div class="o-meta">' + meta.join("<br>") + "</div>" +
      '<div class="o-lines">' + lines + "</div>" +
      (o.note ? '<div class="o-note">ملاحظات: ' + esc(o.note) + "</div>" : "") +
      '<div class="o-tot"><span>الإجمالي</span><span>' + (o.total || 0) + " ج.م</span></div>" +
      '<div class="o-act">' + act + "</div></div>";
  }

  function visible(o) {
    if (filterMode !== "all" && (o.mode || "delivery") !== filterMode) return false;
    if (!search) return true;
    var q = search.toLowerCase();
    var digits = q.replace(/[^\d]/g, "");
    if (String(o.code || "").toLowerCase().indexOf(q) > -1) return true;
    if (String(o.name || "").toLowerCase().indexOf(q) > -1) return true;
    if (digits && String(o.phone || "").indexOf(digits) > -1) return true;
    return false;
  }

  function daySum() {
    var now = new Date();
    var key = now.toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" });
    var n = 0, money = 0;
    orders.forEach(function (o) {
      if (o.status === "cancel") return;
      var d = new Date(o.at);
      var k = isNaN(d) ? "" : d.toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" });
      if (k !== key) return;
      n++; money += Number(o.total) || 0;
    });
    var el = document.getElementById("daySum");
    if (!el) {
      el = document.createElement("div");
      el.id = "daySum";
      el.style.cssText = "margin:8px 12px 0;padding:8px 12px;border-radius:12px;background:#f7efe2;border:1px solid #e6d7c0;font-size:13px;font-weight:700;color:#4a3a2a;text-align:center";
      var bar = document.querySelector(".topbar") || document.body;
      if (bar && bar.parentNode) bar.parentNode.insertBefore(el, bar.nextSibling); else document.body.appendChild(el);
    }
    el.textContent = "النهاردة: " + n + " طلب · " + money + " ج.م (من غير الملغي)";
  }

  function render() {
    var g = { new: [], cooking: [], ready: [], done: [] };
    orders.forEach(function (o) {
      if (!visible(o)) return;
      var k = o.status === "cancel" ? "done" : (g[o.status] ? o.status : "new");
      g[k].push(o);
    });
    $("lNew").innerHTML = g["new"].map(card).join("") || '<div class="empty">مفيش طلبات جديدة</div>';
    $("lCook").innerHTML = g.cooking.map(card).join("") || '<div class="empty">مفيش حاجة تحت التحضير</div>';
    $("lReady").innerHTML = g.ready.map(card).join("") || '<div class="empty">مفيش حاجة جاهزة</div>';
    $("lDone").innerHTML = g.done.slice(0, 12).map(card).join("") || '<div class="empty">لسه مفيش تسليم</div>';
    try { daySum(); } catch (e) {}
    $("cNew").textContent = g["new"].length;
    $("cCook").textContent = g.cooking.length;
    $("cReady").textContent = g.ready.length;
    $("cDone").textContent = g.done.length;

    var today = new Date().toDateString();
    var t = orders.filter(function (o) { return new Date(o.at).toDateString() === today && o.status !== "cancel"; });
    $("sToday").textContent = t.length;
    $("sMoney").textContent = t.reduce(function (s, o) { return s + (o.total || 0); }, 0);
    updateTimers();
  }

  /* عدّاد الوقت: أخضر لحد ١٠ دقايق، أصفر لحد ٢٠، أحمر بعد كده */
  function updateTimers() {
    var list = document.querySelectorAll(".tm");
    Array.prototype.forEach.call(list, function (el) {
      var m = minsAgo(el.getAttribute("data-at"));
      el.textContent = "⏱ " + m + " د";
      el.className = "tm " + (m >= 20 ? "r" : m >= 10 ? "a" : "g");
    });
  }

  /* ---------- طباعة ---------- */
  function print(id) {
    var o = orders.filter(function (x) { return x.id === id; })[0];
    if (!o) return;
    var r = CFG.seed && CFG.seed.restaurant || {};
    var pickup = o.mode === "pickup";
    var lines = (o.lines || []).map(function (l) {
      return '<div class="r"><span>' + esc(l.n) + " × " + l.q + "</span><span>" + (l.p * l.q) + "</span></div>";
    }).join("");
    $("printArea").innerHTML =
      "<h1>" + esc(r.name || "حسنين") + "</h1>" +
      '<div class="c">' + esc(r.tagline || "") + "</div>" +
      '<div class="c">' + esc(r.phones ? r.phones.join(" · ") : "") + "</div>" +
      "<hr>" +
      '<div class="r"><span>طلب</span><span class="b">' + esc(o.code) + "</span></div>" +
      '<div class="r"><span>النوع</span><span class="b">' + (pickup ? "استلام من الفرع" : "توصيل") + "</span></div>" +
      '<div class="r"><span>الوقت</span><span>' + esc(hhmm(o.at)) + " · " + esc(new Date(o.at).toLocaleDateString("ar-EG")) + "</span></div>" +
      '<div class="r"><span>العميل</span><span>' + esc(o.name || "-") + "</span></div>" +
      '<div class="r"><span>تليفون</span><span>' + esc(o.phone) + "</span></div>" +
      (!pickup && o.zone ? '<div class="r"><span>المنطقة</span><span>' + esc(o.zone) + "</span></div>" : "") +
      (!pickup && o.addr ? '<div class="r"><span>العنوان</span><span>' + esc(o.addr) + "</span></div>" : "") +
      "<hr>" + lines + "<hr>" +
      '<div class="r"><span>الطلبات</span><span>' + (o.sub || 0) + "</span></div>" +
      '<div class="r"><span>التوصيل</span><span>' + (o.fee || 0) + "</span></div>" +
      '<div class="r b"><span>الإجمالي</span><span>' + (o.total || 0) + " ج.م</span></div>" +
      (o.note ? "<hr>" + '<div class="r"><span>ملاحظات</span><span>' + esc(o.note) + "</span></div>" : "") +
      '<div class="c" style="margin-top:8px">شكراً لطلبك من حسنين</div>';
    setTimeout(function () { window.print(); }, 60);
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-act],[data-print],[data-fm],[data-mode]") : null;
    if (!t) return;
    if (t.hasAttribute("data-print")) { print(t.getAttribute("data-print")); return; }
    if (t.hasAttribute("data-mode")) { toggleMode(t.getAttribute("data-mode")); return; }
    if (t.hasAttribute("data-fm")) {
      filterMode = t.getAttribute("data-fm");
      Array.prototype.forEach.call(document.querySelectorAll("[data-fm]"), function (b) {
        b.classList.toggle("on", b.getAttribute("data-fm") === filterMode);
      });
      render();
      return;
    }
    setStatus(t.getAttribute("data-id"), t.getAttribute("data-act"));
  });

  function toggleMode(id) {
    var o = orders.filter(function (x) { return x.id === id; })[0];
    if (!o) return;
    var next = (o.mode === "pickup") ? "delivery" : "pickup";
    o.mode = next;
    render();
    call("/api/order/mode", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: id, mode: next })
    }).then(function (d) {
      if (!d || !d.ok) toast("مش عارف أغيّر نوع الطلب");
      else toast(next === "pickup" ? "اتحول لاستلام من الفرع" : "اتحول لتوصيل");
    }).catch(function () { toast("مفيش اتصال"); });
  }

  var qIn = $("q");
  if (qIn) qIn.addEventListener("input", function () { search = qIn.value.trim(); render(); });

  function lock(msg) {
    localStorage.removeItem(PIN_KEY); PIN = "";
    $("gate").style.display = "flex";
    $("pinErr").textContent = msg || "";
    if (timer) { clearInterval(timer); timer = null; }
  }
  function start() {
    $("gate").style.display = "none";
    unlockAudio();
    setTimeout(function () { if (soundOn && soundBlocked()) showSoundHint(); }, 1200);
    load(true);
    if (timer) clearInterval(timer);
    timer = setInterval(function () { load(false); }, 5000);
    if (!tickT) tickT = setInterval(updateTimers, 10000);
  }

  $("pinBtn").addEventListener("click", function () {
    var v = String($("pin").value || "").replace(/[^\d]/g, "");
    if (!v) { $("pinErr").textContent = "اكتب رقم السر."; return; }
    if (!API) { $("pinErr").textContent = "السيرفر مش متظبط — كلّم صاحب الموقع."; return; }
    PIN = v;
    call("/api/orders").then(function () {
      localStorage.setItem(PIN_KEY, PIN);
      $("pin").value = "";
      start();
    }).catch(function (e) {
      $("pinErr").textContent = (e && e.pin) ? "رقم السر غلط." : "مفيش اتصال بالسيرفر.";
      PIN = "";
    });
  });
  $("pin").addEventListener("keydown", function (e) { if (e.key === "Enter") $("pinBtn").click(); });

  $("soundBtn").addEventListener("click", function () {
    soundOn = !soundOn;
    localStorage.setItem(SND_KEY, soundOn ? "1" : "0");
    $("soundBtn").textContent = soundOn ? "🔔 الصوت شغال" : "🔕 الصوت مقفول";
    if (soundOn) beep(1);
  });
  $("soundBtn").textContent = soundOn ? "🔔 الصوت شغال" : "🔕 الصوت مقفول";
  $("refreshBtn").addEventListener("click", function () { load(false); toast("اتحدّث"); });
  $("logoutBtn").addEventListener("click", function () { lock(""); });
  $("undoBtn").addEventListener("click", doUndo);

  if (!clockT) clockT = setInterval(function () {
    var d = new Date();
    $("clock").textContent = d.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }) + " · " +
      d.toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" });
  }, 1000);

  if (PIN) start(); else $("gate").style.display = "flex";
})();
