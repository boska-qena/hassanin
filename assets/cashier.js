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
  var timer = null;
  var audio = null;
  var lastOk = 0;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toast(m) {
    var t = $("toastMsg"); if (!t) return;
    t.textContent = m; t.classList.add("on");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 2200);
  }
  function hhmm(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
    } catch (e) { return ""; }
  }

  /* ---------- صوت التنبيه ---------- */
  function unlockAudio() {
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
    } catch (e) {}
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
        lastOk = Date.now();
        setStat("متصل — بيحدّث كل ٥ ثواني", true);
        var list = (d && d.orders) || [];
        var news = 0;
        list.forEach(function (o) {
          if (!seen[o.id]) { seen[o.id] = 1; if (!first && o.status === "new") news++; }
        });
        orders = list;
        render(news);
        if (news) { beep(3); toast("طلب جديد: " + (list[0] ? list[0].code : "")); }
      })
      .catch(function (e) {
        if (e && e.pin) { lock("رقم السر غلط أو اتغير."); return; }
        setStat("مفيش اتصال بالسيرفر — بيعيد المحاولة…", false);
      });
  }

  function setStatus(id, st) {
    call("/api/order/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: id, status: st })
    }).then(function (d) {
      if (d && d.ok) {
        var o = orders.filter(function (x) { return x.id === id; })[0];
        if (o) o.status = st;
        render(0);
        toast(st === "cooking" ? "تم قبول الطلب" : st === "ready" ? "الطلب جاهز" : st === "done" ? "تم التسليم" : "تم الإلغاء");
      } else { toast((d && d.error) || "مش عارف أعدّل الطلب"); }
    }).catch(function () { toast("مفيش اتصال — جرّب تاني"); });
  }

  /* ---------- الرسم ---------- */
  function card(o) {
    var cancel = o.status === "cancel";
    var meta = [];
    if (o.name) meta.push("<b>" + esc(o.name) + "</b>");
    meta.push('<a href="tel:' + esc(o.phone) + '">' + esc(o.phone) + "</a>");
    if (o.zone) meta.push(esc(o.zone) + (o.fee ? " · توصيل " + o.fee + " ج" : ""));
    if (o.addr) meta.push(esc(o.addr));
    if (o.pin) meta.push('<a href="https://maps.google.com/?q=' + o.pin.lat + "," + o.pin.lon + '" target="_blank" rel="noopener">الموقع على الخريطة</a>');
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
      '<div class="o-h"><span class="o-code">' + esc(o.code) + '</span><span class="o-time">' + hhmm(o.at) + "</span></div>" +
      '<div class="o-meta">' + meta.join("<br>") + "</div>" +
      '<div class="o-lines">' + lines + "</div>" +
      (o.note ? '<div class="o-note">ملاحظات: ' + esc(o.note) + "</div>" : "") +
      '<div class="o-tot"><span>الإجمالي</span><span>' + (o.total || 0) + " ج.م</span></div>" +
      '<div class="o-act">' + act + "</div></div>";
  }

  function render() {
    var g = { new: [], cooking: [], ready: [], done: [] };
    orders.forEach(function (o) {
      var k = o.status === "cancel" ? "done" : (g[o.status] ? o.status : "new");
      g[k].push(o);
    });
    $("lNew").innerHTML = g["new"].map(card).join("") || '<div class="empty">مفيش طلبات جديدة</div>';
    $("lCook").innerHTML = g.cooking.map(card).join("") || '<div class="empty">مفيش حاجة تحت التحضير</div>';
    $("lReady").innerHTML = g.ready.map(card).join("") || '<div class="empty">مفيش حاجة جاهزة</div>';
    $("lDone").innerHTML = g.done.slice(0, 12).map(card).join("") || '<div class="empty">لسه مفيش تسليم</div>';
    $("cNew").textContent = g["new"].length;
    $("cCook").textContent = g.cooking.length;
    $("cReady").textContent = g.ready.length;
    $("cDone").textContent = g.done.length;

    var today = new Date().toDateString();
    var t = orders.filter(function (o) { return new Date(o.at).toDateString() === today && o.status !== "cancel"; });
    $("sToday").textContent = t.length;
    $("sMoney").textContent = t.reduce(function (s, o) { return s + (o.total || 0); }, 0);
  }

  /* ---------- طباعة ---------- */
  function print(id) {
    var o = orders.filter(function (x) { return x.id === id; })[0];
    if (!o) return;
    var r = CFG.seed && CFG.seed.restaurant || {};
    var lines = (o.lines || []).map(function (l) {
      return '<div class="r"><span>' + esc(l.n) + " × " + l.q + "</span><span>" + (l.p * l.q) + "</span></div>";
    }).join("");
    $("printArea").innerHTML =
      "<h1>" + esc(r.name || "حسنين") + "</h1>" +
      '<div class="c">' + esc(r.tagline || "") + "</div>" +
      '<div class="c">' + esc(r.phones ? r.phones.join(" · ") : "") + "</div>" +
      "<hr>" +
      '<div class="r"><span>طلب</span><span class="b">' + esc(o.code) + "</span></div>" +
      '<div class="r"><span>الوقت</span><span>' + esc(hhmm(o.at)) + " · " + esc(new Date(o.at).toLocaleDateString("ar-EG")) + "</span></div>" +
      '<div class="r"><span>العميل</span><span>' + esc(o.name || "-") + "</span></div>" +
      '<div class="r"><span>تليفون</span><span>' + esc(o.phone) + "</span></div>" +
      (o.zone ? '<div class="r"><span>المنطقة</span><span>' + esc(o.zone) + "</span></div>" : "") +
      (o.addr ? '<div class="r"><span>العنوان</span><span>' + esc(o.addr) + "</span></div>" : "") +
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
    var t = e.target.closest ? e.target.closest("[data-act],[data-print]") : null;
    if (!t) return;
    if (t.hasAttribute("data-print")) { print(t.getAttribute("data-print")); return; }
    setStatus(t.getAttribute("data-id"), t.getAttribute("data-act"));
  });

  function lock(msg) {
    localStorage.removeItem(PIN_KEY); PIN = "";
    $("gate").style.display = "flex";
    $("pinErr").textContent = msg || "";
    if (timer) { clearInterval(timer); timer = null; }
  }
  function start() {
    $("gate").style.display = "none";
    unlockAudio();
    load(true);
    if (timer) clearInterval(timer);
    timer = setInterval(function () { load(false); }, 5000);
  }

  $("pinBtn").addEventListener("click", function () {
    var v = String($("pin").value || "").replace(/[^\d]/g, "");
    if (!v) { $("pinErr").textContent = "اكتب رقم السر."; return; }
    if (!API) { $("pinErr").textContent = "السيرفر مش متظبط — كلّم صاحب الموقع."; return; }
    PIN = v;
    call("/api/orders").then(function (d) {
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

  setInterval(function () {
    var d = new Date();
    $("clock").textContent = d.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }) + " · " +
      d.toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" });
  }, 1000);

  if (PIN) start(); else $("gate").style.display = "flex";
})();
