/* حسنين للمأكولات السورية — قنا. موقع طلب بسيط بدون مكتبات (غير خريطة Leaflet المحلية). */
(function () {
  "use strict";

  var PHONE = "+201010603102";
  var WA = "201010603102";
  var REST = { lat: 26.1575809, lon: 32.7215428 };

  /* الأسعار من صورة منيو المطعم اللي بعتها صاحب المطعم — كل سعر مكتوب زي ما هو في المنيو. */
  var CATS = [
    { id: "weight",   label: "وجبات الوزن" },
    { id: "arabi",    label: "وجبات عربي" },
    { id: "shawarma", label: "وجبات الشاورما العربي" },
    { id: "west",     label: "ساندوتشات الغربي" },
    { id: "burger",   label: "ساندوتشات البرجر" },
    { id: "boxes",    label: "وجبات الغربي" },
    { id: "grill",    label: "وجبات الفراخ الشوية" },
    { id: "pizza",    label: "قسم البيتزا" },
    { id: "manakish", label: "المناقيش" },
    { id: "adds",     label: "الإضافات" }
  ];

  var DESC = {
    weight: "الإضافات: عيش سوري وتومية ومخلل.",
    arabi: "الإضافات: بطاطس وتومية ومخلل وكاتشب.",
    shawarma: "الإضافات: محمرة + عيش محمص + تومية + مخلل + كاتشب + كلوسلو (من أول الوجبة الدبل).",
    west: "الإضافات: كاتشب ومخلل وبطاطس.",
    burger: "السعر / بالجبنة.",
    boxes: "",
    grill: "الإضافات: عيش وارز وتومية ومخلل وبطاطس وكاتشب.",
    pizza: "",
    manakish: "",
    adds: "صغير / وسط / كبير."
  };

  var IMG = {
    sandF: "sand-f", sandM: "sand-m", sandX: "sand-x",
    arabiF: "arabi-f", arabiM: "arabi-m",
    weightF: "weight-f", weightM: "weight-m",
    grillQ: "grill-q", grillH: "grill-h", grillW: "grill-w",
    mealF: "meal-f", mealM: "meal-m", diet: "diet", kids: "kids"
  };

  function it(id, c, n, p, img) { return { id: id, c: c, n: n, p: p, img: img }; }

  var ITEMS = [
    /* weight */
    it("wt1", "weight", "فراخ — ربع كيلو", 220, IMG.weightF),
    it("wt2", "weight", "فراخ — نص كيلو", 420, IMG.weightF),
    it("wt3", "weight", "فراخ — كيلو", 750, IMG.weightF),
    it("wt4", "weight", "ميكس — ربع كيلو", 235, IMG.weightM),
    it("wt5", "weight", "ميكس — نص كيلو", 450, IMG.weightM),
    it("wt6", "weight", "ميكس — كيلو", 825, IMG.weightM),
    it("wt7", "weight", "لحمة — ربع كيلو", 250, IMG.weightM),
    it("wt8", "weight", "لحمة — نص كيلو", 475, IMG.weightM),
    it("wt9", "weight", "لحمة — كيلو", 875, IMG.weightM),
    it("wt10", "weight", "كفتة لحمة — ربع كيلو", 225, IMG.weightM),
    it("wt11", "weight", "كفتة لحمة — نص كيلو", 420, IMG.weightM),
    it("wt12", "weight", "كفتة لحمة — كيلو", 800, IMG.weightM),
    it("wt13", "weight", "شيش طاووق — ربع كيلو", 220, IMG.weightM),
    it("wt14", "weight", "شيش طاووق — نص كيلو", 420, IMG.weightM),
    it("wt15", "weight", "شيش طاووق — كيلو", 750, IMG.weightM),
    /* arabi */
    it("ar1", "arabi", "وجبة عربي فراخ", 180, IMG.arabiF),
    it("ar2", "arabi", "وجبة عربي ميكس", 190, IMG.arabiM),
    it("ar3", "arabi", "وجبة عربي لحمة", 200, IMG.arabiM),
    it("ar4", "arabi", "وجبة عربي فاهيتا فراخ", 177, IMG.arabiF),
    it("ar5", "arabi", "وجبة عربي ميكسيكي حار", 179, IMG.arabiM),
    it("ar6", "arabi", "وجبة عربي كريسبي", 183, IMG.arabiF),
    it("ar7", "arabi", "وجبة عربي زنجر", 185, IMG.arabiF),
    /* shawarma */
    it("sh1", "shawarma", "شاورما عربي فراخ — سنجل", 140, IMG.arabiF),
    it("sh2", "shawarma", "شاورما عربي فراخ — دبل", 260, IMG.arabiF),
    it("sh3", "shawarma", "شاورما عربي فراخ — تريبل", 365, IMG.arabiF),
    it("sh4", "shawarma", "شاورما عربي فراخ — عائلي (٤ افراد)", 475, IMG.arabiF),
    it("sh5", "shawarma", "شاورما عربي فراخ — عائلي (٥ افراد)", 575, IMG.arabiF),
    it("sh6", "shawarma", "شاورما عربي ميكس — سنجل", 150, IMG.arabiM),
    it("sh7", "shawarma", "شاورما عربي ميكس — دبل", 270, IMG.arabiM),
    it("sh8", "shawarma", "شاورما عربي ميكس — تريبل", 380, IMG.arabiM),
    it("sh9", "shawarma", "شاورما عربي ميكس — عائلي (٤ افراد)", 495, IMG.arabiM),
    it("sh10", "shawarma", "شاورما عربي ميكس — عائلي (٥ افراد)", 600, IMG.arabiM),
    it("sh11", "shawarma", "شاورما عربي لحمة — سنجل", 160, IMG.arabiM),
    it("sh12", "shawarma", "شاورما عربي لحمة — دبل", 280, IMG.arabiM),
    it("sh13", "shawarma", "شاورما عربي لحمة — تريبل", 395, IMG.arabiM),
    it("sh14", "shawarma", "شاورما عربي لحمة — عائلي (٤ افراد)", 515, IMG.arabiM),
    it("sh15", "shawarma", "شاورما عربي لحمة — عائلي (٥ افراد)", 625, IMG.arabiM),
    /* west */
    it("we1", "west", "كريسبي — صاج", 105, IMG.sandF),
    it("we2", "west", "كريسبي — كيزر", 80, IMG.sandF),
    it("we3", "west", "كريسبي — فرنساوي", 110, IMG.sandF),
    it("we4", "west", "زنجر — صاج", 107, IMG.sandF),
    it("we5", "west", "زنجر — كيزر", 82, IMG.sandF),
    it("we6", "west", "زنجر — فرنساوي", 112, IMG.sandF),
    it("we7", "west", "سوبر كرانشي — صاج", 115, IMG.sandX),
    it("we8", "west", "سوبر كرانشي — كيزر", 90, IMG.sandX),
    it("we9", "west", "سوبر كرانشي — فرنساوي", 125, IMG.sandX),
    it("we10", "west", "فاهيتا فراخ — صاج", 103, IMG.sandF),
    it("we11", "west", "فاهيتا فراخ — كيزر", 80, IMG.sandF),
    it("we12", "west", "فاهيتا فراخ — فرنساوي", 110, IMG.sandF),
    it("we13", "west", "ميكسيكي حار — صاج", 105, IMG.sandM),
    it("we14", "west", "ميكسيكي حار — كيزر", 82, IMG.sandM),
    it("we15", "west", "ميكسيكي حار — فرنساوي", 112, IMG.sandM),
    it("we16", "west", "شيش طاووق — صاج", 105, IMG.sandM),
    it("we17", "west", "شيش طاووق — كيزر", 80, IMG.sandM),
    it("we18", "west", "شيش طاووق — فرنساوي", 110, IMG.sandM),
    it("we19", "west", "كفتة لحمة — صاج", 105, IMG.sandM),
    it("we20", "west", "كفتة لحمة — كيزر", 80, IMG.sandM),
    it("we21", "west", "كفتة لحمة — فرنساوي", 110, IMG.sandM),
    it("we22", "west", "استاكوز فراخ — صاج", 108, IMG.sandF),
    it("we23", "west", "استاكوز فراخ — كيزر", 85, IMG.sandF),
    it("we24", "west", "استاكوز فراخ — فرنساوي", 115, IMG.sandF),
    it("we25", "west", "بطاطس — صاج", 53, IMG.sandX),
    it("we26", "west", "بطاطس — كيزر", 52, IMG.sandX),
    it("we27", "west", "بطاطس — فرنساوي", 58, IMG.sandX),
    it("we28", "west", "بطاطس بالجبنة — صاج", 62, IMG.sandX),
    it("we29", "west", "بطاطس بالجبنة — كيزر", 65, IMG.sandX),
    it("we30", "west", "بطاطس بالجبنة — فرنساوي", 68, IMG.sandX),
    it("we31", "west", "بطاطس بالشيدر — صاج", 68, IMG.sandX),
    it("we32", "west", "بطاطس بالشيدر — كيزر", 65, IMG.sandX),
    it("we33", "west", "بطاطس بالشيدر — فرنساوي", 73, IMG.sandX),
    /* burger */
    it("bu1", "burger", "برجر سينجل", 120, IMG.sandM),
    it("bu2", "burger", "برجر سينجل بالجبنة", 145, IMG.sandM),
    it("bu3", "burger", "برجر كومبو", 140, IMG.sandM),
    it("bu4", "burger", "برجر كومبو بالجبنة", 165, IMG.sandM),
    it("bu5", "burger", "برجر دبل", 180, IMG.sandM),
    it("bu6", "burger", "برجر دبل بالجبنة", 230, IMG.sandM),
    it("bu7", "burger", "برجر دبل كومبو", 210, IMG.sandM),
    it("bu8", "burger", "برجر دبل كومبو بالجبنة", 260, IMG.sandM),
    /* boxes */
    it("bx1", "boxes", "بوكس حسنين عربي", 470, IMG.mealF),
    it("bx2", "boxes", "بوكس شلتو", 180, IMG.mealM),
    it("bx3", "boxes", "بوكس الشلة الكبيرة", 350, IMG.mealF),
    /* grill */
    it("gr1", "grill", "ربع ورك", 120, IMG.grillQ),
    it("gr2", "grill", "ربع صدر", 135, IMG.grillQ),
    it("gr3", "grill", "نص فرخة", 230, IMG.grillH),
    it("gr4", "grill", "فرخة كاملة", 420, IMG.grillW),
    it("gr5", "grill", "دبل ورك", 210, IMG.grillH),
    it("gr6", "grill", "نص بدون اضافات", 200, IMG.grillH),
    it("gr7", "grill", "فرخة بدون اضافات", 380, IMG.grillW),
    /* pizza */
    it("pz1", "pizza", "بيتزا شاورما فراخ — وسط", 155, IMG.arabiM),
    it("pz2", "pizza", "بيتزا شاورما فراخ — كبير", 200, IMG.arabiM),
    it("pz3", "pizza", "بيتزا شاورما ميكس — وسط", 165, IMG.arabiM),
    it("pz4", "pizza", "بيتزا شاورما ميكس — كبير", 210, IMG.arabiM),
    it("pz5", "pizza", "بيتزا شاورما لحمة — وسط", 175, IMG.arabiM),
    it("pz6", "pizza", "بيتزا شاورما لحمة — كبير", 220, IMG.arabiM),
    it("pz7", "pizza", "بيتزا كريسبي — وسط", 160, IMG.arabiM),
    it("pz8", "pizza", "بيتزا كريسبي — كبير", 210, IMG.arabiM),
    it("pz9", "pizza", "بيتزا زنجر — وسط", 162, IMG.arabiM),
    it("pz10", "pizza", "بيتزا زنجر — كبير", 212, IMG.arabiM),
    it("pz11", "pizza", "بيتزا شيش طاووق — وسط", 160, IMG.arabiM),
    it("pz12", "pizza", "بيتزا شيش طاووق — كبير", 210, IMG.arabiM),
    it("pz13", "pizza", "بيتزا سجق — وسط", 150, IMG.arabiM),
    it("pz14", "pizza", "بيتزا سجق — كبير", 199, IMG.arabiM),
    it("pz15", "pizza", "بيتزا مارجريتا — وسط", 150, IMG.arabiM),
    it("pz16", "pizza", "بيتزا مارجريتا — كبير", 199, IMG.arabiM),
    it("pz17", "pizza", "بيتزا ميكس جبن — وسط", 150, IMG.arabiM),
    it("pz18", "pizza", "بيتزا ميكس جبن — كبير", 199, IMG.arabiM),
    it("pz19", "pizza", "بيتزا الفصول الأربعة — وسط", 150, IMG.arabiM),
    it("pz20", "pizza", "بيتزا الفصول الأربعة — كبير", 199, IMG.arabiM),
    /* manakish */
    it("mn1", "manakish", "منقوشة شاورما فراخ", 60, IMG.arabiF),
    it("mn2", "manakish", "منقوشة شاورما ميكس", 65, IMG.arabiF),
    it("mn3", "manakish", "منقوشة شاورما لحمة", 70, IMG.arabiF),
    it("mn4", "manakish", "منقوشة شيش طاووق", 55, IMG.arabiF),
    it("mn5", "manakish", "منقوشة سجق", 55, IMG.arabiF),
    it("mn6", "manakish", "منقوشة جبنة كيري", 50, IMG.arabiF),
    it("mn7", "manakish", "منقوشة سجق بالباكيري", 60, IMG.arabiF),
    it("mn8", "manakish", "منقوشة ميكس جبن", 50, IMG.arabiF),
    it("mn9", "manakish", "منقوشة موتزريلا", 40, IMG.arabiF),
    it("mn10", "manakish", "منقوشة بطاطس", 45, IMG.arabiF),
    it("mn11", "manakish", "منقوشة زعتر", 30, IMG.arabiF),
    it("mn12", "manakish", "منقوشة زعتر بالعسل", 40, IMG.arabiF),
    it("mn13", "manakish", "منقوشة نوتيلا", 40, IMG.arabiF),
    /* adds */
    it("ad1", "adds", "تومية عادية — صغير", 14, IMG.diet),
    it("ad2", "adds", "تومية عادية — وسط", 30, IMG.diet),
    it("ad3", "adds", "تومية عادية — كبير", 40, IMG.diet),
    it("ad4", "adds", "تومية حار — صغير", 14, IMG.diet),
    it("ad5", "adds", "تومية حار — وسط", 30, IMG.diet),
    it("ad6", "adds", "تومية حار — كبير", 40, IMG.diet),
    it("ad7", "adds", "طحينة — صغير", 15, IMG.diet),
    it("ad8", "adds", "طحينة — وسط", 35, IMG.diet),
    it("ad9", "adds", "طحينة — كبير", 45, IMG.diet),
    it("ad10", "adds", "صوص — صغير", 23, IMG.diet),
    it("ad11", "adds", "صوص — وسط", 40, IMG.diet),
    it("ad12", "adds", "صوص — كبير", 50, IMG.diet),
    it("ad13", "adds", "ارز — صغير", 30, IMG.diet),
    it("ad14", "adds", "ارز — وسط", 40, IMG.diet),
    it("ad15", "adds", "ارز — كبير", 50, IMG.diet)
  ];

  /* مناطق التوصيل — الأسماء من مناطق التوصيل المسجّلة للمطعم، والرسوم مبدئية (المطعم لسه ما حددهاش). */
  var ZONES = [
    { id: "z1", name: "ميدان الساعة / أمام المحكمة", fee: 10, ph: 1 },
    { id: "z2", name: "حي العرب", fee: 10, ph: 1 },
    { id: "z3", name: "سنتر إيبي / الهلال", fee: 10, ph: 1 },
    { id: "z4", name: "الحجاز / أبو نواس", fee: 15, ph: 1 },
    { id: "z5", name: "ميدان السقالة / الوفاء", fee: 15, ph: 1 },
    { id: "z6", name: "الجامعة / شيراتون", fee: 20, ph: 1 },
    { id: "z7", name: "مجاويش", fee: 25, ph: 1 }
  ];

  var TOP = ["bx1", "sh1", "wt1", "gr1", "pz1", "mn1"];

  /* ---------- state ---------- */
  var CART_KEY = "hsn-cart-v1";
  var ORDER_KEY = "hsn-order-v1";
  var ZONE_KEY = "hsn-zone-v1";

  var cart = {};
  try { cart = JSON.parse(localStorage.getItem(CART_KEY) || "{}") || {}; } catch (e) { cart = {}; }
  var zone = null;
  try { zone = JSON.parse(localStorage.getItem(ZONE_KEY) || "null"); } catch (e) { zone = null; }
  var pin = null;
  var step = 1;
  var query = "";

  var view = document.getElementById("view");
  var topbar = document.getElementById("topbar");

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) { return String(Math.round(Number(n) || 0)); }
  function catLabel(id) {
    var c = CATS.filter(function (x) { return x.id === id; })[0];
    return c ? c.label : "";
  }
  function findItem(id) {
    return ITEMS.filter(function (x) { return x.id === id; })[0] || null;
  }
  function photoOf(item) { return item && item.img ? "assets/images/menu/" + item.img + ".webp" : ""; }
  function save() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function rows() {
    return Object.keys(cart).map(function (k) { return cart[k]; }).filter(function (r) { return r && r.q > 0; });
  }
  function count() { return rows().reduce(function (s, r) { return s + r.q; }, 0); }
  function subtotal() { return rows().reduce(function (s, r) { return s + r.q * r.p; }, 0); }
  function fee() { return zone ? zone.fee : 0; }
  function total() { return subtotal() + fee(); }
  function norm(s) { return String(s || "").replace(/[\u064B-\u0652\u0670]/g, "").replace(/\s+/g, " ").trim(); }

  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.hidden = true; }, 3200);
  }

  /* ---------- icons ---------- */
  var IC = {
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg>',
    plate: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4.6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2a7 7 0 0 0-7 7c0 5.2 7 12.6 7 12.6s7-7.4 7-12.6a7 7 0 0 0-7-7Zm0 9.4a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8Z" fill="currentColor"/></svg>',
    cart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7.5h11l3 3v6H4z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
  };

  /* ---------- cards ---------- */
  function dishCard(item) {
    var ph = photoOf(item);
    return '' +
      '<article class="dish" data-act="item" data-id="' + esc(item.id) + '" tabindex="0" role="button" aria-label="' + esc(item.n) + '">' +
        '<div class="thumb">' + (ph ? '<img src="' + ph + '" alt="' + esc(item.n) + '" loading="lazy" decoding="async">' : '<span class="thumb-ph">' + IC.plate + '</span>') + '</div>' +
        '<div class="dish-body">' +
          '<h3>' + esc(item.n) + '</h3>' +
          '<div class="dish-foot"><span class="price">' + money(item.p) + ' <small>ج.م</small></span>' +
          '<button class="add-circle" type="button" data-act="add" data-id="' + esc(item.id) + '" aria-label="أضف ' + esc(item.n) + ' للسلة">+</button></div>' +
        '</div>' +
      '</article>';
  }

  function bestCard(item) {
    var ph = photoOf(item);
    return '' +
      '<article class="best-card" data-act="item" data-id="' + esc(item.id) + '" tabindex="0" role="button" aria-label="' + esc(item.n) + '">' +
        '<div class="best-art">' + (ph ? '<img src="' + ph + '" alt="' + esc(item.n) + '" loading="lazy" decoding="async">' : '<span class="ph">' + IC.plate + '</span>') + '</div>' +
        '<div class="best-body">' +
          '<h3>' + esc(item.n) + '</h3>' +
          '<p class="best-cat">' + esc(catLabel(item.c)) + '</p>' +
          '<div class="best-foot"><span class="price">' + money(item.p) + ' <small>ج.م</small></span>' +
          '<button class="add-circle" type="button" data-act="add" data-id="' + esc(item.id) + '" aria-label="أضف ' + esc(item.n) + ' للسلة">+</button></div>' +
        '</div>' +
      '</article>';
  }

  function catCircle(c) {
    var first = ITEMS.filter(function (x) { return x.c === c.id && photoOf(x); })[0];
    var ph = first ? photoOf(first) : "";
    return '<a class="cat" href="#/cat/' + esc(c.id) + '">' +
      '<span class="cat-img">' + (ph ? '<img src="' + ph + '" alt="" loading="lazy">' : '<span class="cat-ph">' + IC.plate + '</span>') + '</span>' +
      '<span class="cat-lbl">' + esc(c.label) + '</span></a>';
  }

  /* ---------- views ---------- */
  function renderHome() {
    var tops = TOP.map(findItem).filter(Boolean);
    return '' +
      '<section>' +
        '<a class="banner" href="#/menu">' +
          '<div class="banner-txt"><span class="banner-chip">حسنين — قنا</span>' +
          '<h1>شاورما سورية على الأصول</h1><p>ميدان الساعة، أمام المحكمة · من ١١ الصبح لـ ٣ الفجر</p>' +
          '<span class="banner-cta">اطلب دلوقتي ‹</span></div>' +
          '<div class="banner-art"><img src="assets/images/menu/sand-f.webp" alt="" loading="lazy"></div>' +
        '</a>' +
      '</section>' +
      '<div class="sec-head"><h2>' + IC.menu + ' منيو حسنين</h2><a class="more" href="#/menu">عرض الكل</a></div>' +
      '<div class="cats-row">' + CATS.map(catCircle).join("") + '</div>' +
      '<div class="sec-head"><h2>' + IC.star + ' الأكثر طلباً</h2><a class="more" href="#/menu">المنيو</a></div>' +
      '<div class="best-row">' + tops.map(bestCard).join("") + '</div>' +
      '<div class="sec-head" style="margin-top:24px"><h2>كل الأصناف</h2></div>' +
      '<div class="menu-grid">' + ITEMS.map(dishCard).join("") + '</div>' +
      '<p class="note">الصور توضيحية للأصناف وليست صوراً فعلية من المطعم. الأسعار من منيو المطعم المعلن وبتتأكد مع المطعم قبل التحضير.</p>';
  }

  function chipsHtml(activeId) {
    return CATS.map(function (c) {
      return '<button class="chip" type="button" data-act="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === activeId) + '">' + esc(c.label) + '</button>';
    }).join("");
  }

  function renderMenu(catId) {
    var active = catId || (CATS[0] || {}).id;
    var list = ITEMS.filter(function (x) { return x.c === active; });
    return '' +
      '<div class="sec-head" style="margin-top:6px"><h2>' + IC.menu + ' المنيو</h2><a class="more" href="#/">الرئيسية</a></div>' +
      '<div class="chips">' + chipsHtml(active) + '</div>' +
      '<div class="menu-grid" aria-live="polite">' + (list.length ? list.map(dishCard).join("") : '<p class="empty">مفيش أصناف في القسم ده.</p>') + '</div>' +
      '<p class="note">الصور توضيحية. الأسعار من منيو المطعم وبتتأكد مع المطعم قبل التحضير.</p>';
  }

  function renderSearch() {
    var q = norm(query);
    var list = q ? ITEMS.filter(function (x) { return norm(x.n).indexOf(q) > -1; }) : [];
    return '<div class="sec-head" style="margin-top:6px"><h2>نتائج البحث</h2><a class="more" href="#/">رجوع</a></div>' +
      (q ? '<p class="sec-sub">' + list.length + ' نتيجة عن «' + esc(query) + '»</p>' : '<p class="sec-sub">اكتب اسم الصنف في خانة البحث فوق.</p>') +
      (list.length ? '<div class="menu-grid">' + list.map(dishCard).join("") + '</div>'
        : (q ? '<div class="gate"><h2>مفيش نتائج</h2><p>جرّب كلمة تانية، أو اتفرج على المنيو كله.</p><a class="btn btn-ghost" href="#/menu">المنيو</a></div>' : ''));
  }

  function renderAbout() {
    return '<div class="sec-head" style="margin-top:6px"><h2>عن حسنين</h2><a class="more" href="#/">الرئيسية</a></div>' +
      '<div class="prose">' +
        '<h2>مطعم وكافيه حسنين للمأكولات السورية</h2>' +
        '<p>شاورما فراخ ولحمة وميكس، ووجبات عربي وفتة شاورما وفراخ مشوية على الطريقة السورية — في ميدان الساعة أمام المحكمة بقنا.</p>' +
        '<div class="facts">' +
          '<div class="fact"><b>ميدان الساعة</b><span>أمام المحكمة، قنا</span></div>' +
          '<div class="fact"><b>١١ ص — ٣ ص</b><span>الجمعة من ١ م</span></div>' +
          '<div class="fact"><b><bdi dir="ltr">010 10603102</bdi></b><span>للتوصيل والاستفسار</span></div>' +
        '</div>' +
        '<h3>التوصيل</h3>' +
        '<p>التوصيل داخل قنا حسب المنطقة، والرسوم بتظهر في خطوة الموقع قبل إرسال الطلب.</p>' +
        '<h3>مكاننا</h3>' +
        '<div class="map-embed"><iframe src="https://maps.google.com/maps?q=' + REST.lat + ',' + REST.lon + '&amp;z=16&amp;hl=ar&amp;output=embed" title="خريطة موقع حسنين" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
      '</div>';
  }

  function renderTerms() {
    return '<div class="sec-head" style="margin-top:6px"><h2>الشروط والأحكام</h2><a class="more" href="#/">الرئيسية</a></div>' +
      '<div class="prose">' +
        '<h3>الطلبات</h3><p>الطلب بيتبعت للمطعم على واتساب من خلال الموقع، والمطعم بيكلمك على الرقم اللي كتبته لتأكيد الطلب.</p>' +
        '<h3>الأسعار</h3><p>الأسعار بالجنيه المصري زي ما هي مكتوبة في منيو المطعم.</p>' +
        '<h3>التوصيل</h3><p>رسوم التوصيل حسب المنطقة، وبتظهر قبل إرسال الطلب. التوصيل داخل قنا فقط.</p>' +
        '<h3>الصور</h3><p>صور الأصناف توضيحية، والصور الفعلية بتتحدّث من إدارة المطعم.</p>' +
        '<h3>الخصوصية</h3><p>بنستخدم اسمك ورقمك ومكانك لتوصيل الطلب بس. مفيش بيانات بتتباع لأي جهة تانية.</p>' +
      '</div>';
  }

  function renderTrack() {
    var last = null;
    try { last = JSON.parse(localStorage.getItem(ORDER_KEY) || "null"); } catch (e) { last = null; }
    if (!last) {
      return '<div class="page-head"><h1>طلبي</h1><p>تابع طلبك من هنا</p></div>' +
        '<div class="gate"><div class="gate-ico">' + IC.cart + '</div><h2>مفيش طلب لسه</h2>' +
        '<p>أول ما تبعت طلب من الموقع هيظهر هنا بكل تفاصيله.</p>' +
        '<a class="btn btn-solid" href="#/menu">اتفرج على المنيو</a></div>';
    }
    var lines = (last.lines || []).map(function (l) {
      return '<li><span>' + esc(l.n) + ' × ' + l.q + '</span><b>' + money(l.p * l.q) + ' ج.م</b></li>';
    }).join("");
    return '<div class="page-head"><h1>طلبي <span style="color:var(--accent)">' + esc(last.no) + '</span></h1>' +
        '<p>' + esc(last.when) + '</p></div>' +
      '<div class="track-card">' +
        '<ol class="timeline">' +
          '<li class="done"><b>تم إرسال الطلب</b><span>' + esc(last.when) + '</span></li>' +
          '<li class="now"><b>مستني تأكيد المطعم</b><span>المطعم بيكلمك على ' + esc(last.phone) + ' لتأكيد الطلب والتوصيل.</span></li>' +
          '<li><b>التحضير</b><span>بيبدأ بعد تأكيد المطعم.</span></li>' +
          '<li><b>التوصيل</b><span>بيتحدد معاك على التليفون.</span></li>' +
        '</ol>' +
        '<div class="bill"><div class="bill-row"><span>الطلبات</span><b>' + money(last.sub) + ' ج.م</b></div>' +
        '<div class="bill-row"><span>التوصيل — ' + esc(last.zone) + '</span><b>' + money(last.fee) + ' ج.م</b></div>' +
        '<div class="bill-row bill-total"><span>الإجمالي</span><b>' + money(last.total) + ' ج.م</b></div></div>' +
        '<ul class="track-lines">' + lines + '</ul>' +
        '<a class="btn btn-ghost btn-wide" href="tel:+201010603102">اتصل بالمطعم</a>' +
        '<p class="note">الطلبات في النسخة التجريبية دي بتتبعت على واتساب المطعم، والتتبع بيتحدّث بتأكيد المطعم على التليفون.</p>' +
      '</div>';
  }

  /* ---------- router ---------- */
  function route() {
    var h = location.hash || "#/";
    var parts = h.replace(/^#\/?/, "").split("/");
    var page = parts[0] || "";
    var html;
    if (page === "menu") html = renderMenu();
    else if (page === "cat") html = renderMenu(decodeURIComponent(parts[1] || ""));
    else if (page === "search") html = renderSearch();
    else if (page === "about") html = renderAbout();
    else if (page === "terms") html = renderTerms();
    else if (page === "track") html = renderTrack();
    else html = renderHome();
    view.innerHTML = html;
    paintTabs(page);
    window.scrollTo(0, 0);
    document.getElementById("year").textContent = String(new Date().getFullYear());
  }

  function paintTabs(page) {
    var map = { "": "home", menu: "home", cat: "home", search: "home", about: "about", terms: "about", track: "track" };
    var cur = map[page] || "home";
    Array.prototype.forEach.call(document.querySelectorAll(".tab[data-tab]"), function (el) {
      if (el.dataset.tab === cur) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    });
  }

  /* ---------- dish dialog ---------- */
  var dv = document.getElementById("dishView");
  var dvItem = null;
  function openDish(item) {
    if (!item || !dv) return;
    dvItem = item;
    document.getElementById("dvName").textContent = item.n;
    document.getElementById("dvCat").textContent = catLabel(item.c) || "";
    document.getElementById("dvPrice").textContent = money(item.p);
    var d = String(item.d || DESC[item.c] || "").trim();
    var dEl = document.getElementById("dvDesc");
    dEl.textContent = d;
    dEl.hidden = !d;
    var box = document.getElementById("dvPhoto");
    box.textContent = "";
    var src = photoOf(item);
    if (src) {
      var im = document.createElement("img");
      im.src = src; im.alt = item.n; im.decoding = "async";
      box.appendChild(im);
    }
    if (dv.showModal) { if (!dv.open) dv.showModal(); }
  }
  var dvAdd = document.getElementById("dvAdd");
  if (dvAdd) dvAdd.addEventListener("click", function () {
    if (dvItem) addToCart(dvItem);
    if (dv.close) dv.close();
  });

  /* ---------- cart ---------- */
  function addToCart(item) {
    cart[item.id] = cart[item.id] || { id: item.id, n: item.n, p: item.p, q: 0 };
    cart[item.id].q += 1;
    save(); paintCart(); openCart(1);
  }

  function paintCart() {
    var box = document.getElementById("cartItems");
    var list = rows();
    box.textContent = "";
    if (!list.length) {
      var p = document.createElement("p");
      p.className = "empty";
      p.textContent = "السلة فاضية. اختار من المنيو.";
      box.appendChild(p);
    } else {
      list.forEach(function (r) {
        var d = document.createElement("div");
        d.className = "ci";
        d.innerHTML = '<span class="ci-name"></span><span class="ci-q"><button type="button" data-act="q-" aria-label="قلل">−</button><b></b><button type="button" data-act="q+" aria-label="زود">+</button></span>';
        d.querySelector(".ci-name").textContent = r.n + " · " + r.p + " ج.م";
        d.querySelector("b").textContent = r.q;
        d.querySelector('[data-act="q+"]').addEventListener("click", function () { r.q += 1; save(); paintCart(); });
        d.querySelector('[data-act="q-"]').addEventListener("click", function () {
          r.q -= 1;
          if (r.q <= 0) delete cart[r.id];
          save(); paintCart();
        });
        box.appendChild(d);
      });
    }
    document.getElementById("cartTotal").textContent = money(subtotal());
    document.getElementById("cartCount").textContent = String(count());
    paintBill();
    refreshSend();
    document.getElementById("toStep2").disabled = list.length === 0;
  }

  /* ---------- steps ---------- */
  function setStep(n) {
    step = n;
    document.getElementById("pane1").hidden = n !== 1;
    document.getElementById("pane2").hidden = n !== 2;
    document.getElementById("pane3").hidden = n !== 3;
    document.getElementById("orderOk").hidden = true;
    document.getElementById("cartTitle").textContent = n === 1 ? "السلة" : (n === 2 ? "منطقة التوصيل" : "بيانات الطلب");
    Array.prototype.forEach.call(document.querySelectorAll("#steps li"), function (li) {
      var s = Number(li.dataset.step);
      if (s === n) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
      li.classList.toggle("done", s < n);
    });
    var body = document.getElementById("cartBody");
    if (body) body.scrollTop = 0;
  }

  function openCart(n) {
    paintCart();
    setStep(n || 1);
    openPanel(cartDrawer);
  }

  /* ---------- zones ---------- */
  function zoneRowsHtml(attr) {
    return ZONES.map(function (z) {
      var on = zone && zone.id === z.id;
      return '<button type="button" class="zone' + (on ? " on" : "") + '" data-act="pick-zone" data-zone="' + esc(z.id) + '" aria-pressed="' + !!on + '">' +
        '<span class="zone-n">' + esc(z.name) + '</span>' +
        '<span class="zone-f">' + money(z.fee) + ' ج.م</span>' +
        '<span class="zone-tick" aria-hidden="true">' + (on ? "✓" : "") + '</span>' +
      '</button>';
    }).join("");
  }
  function paintZones() {
    var a = document.getElementById("zoneList");
    var b = document.getElementById("zoneList2");
    if (a) a.innerHTML = zoneRowsHtml();
    if (b) b.innerHTML = zoneRowsHtml();
    var name = document.getElementById("locName");
    if (name) name.textContent = zone ? zone.name : "اختر المنطقة...";
    var b3 = document.getElementById("toStep3");
    if (b3) b3.disabled = !zone;
  }
  function pickZone(id) {
    zone = ZONES.filter(function (z) { return z.id === id; })[0] || null;
    try { localStorage.setItem(ZONE_KEY, JSON.stringify(zone)); } catch (e) {}
    paintZones();
    paintBill();
    refreshSend();
  }

  /* ---------- bill ---------- */
  function paintBill() {
    var el = document.getElementById("bill");
    if (!el) return;
    var sub = subtotal(), f = fee();
    el.innerHTML =
      '<div class="bill-row"><span>الطلبات</span><b>' + money(sub) + ' ج.م</b></div>' +
      '<div class="bill-row"><span>التوصيل' + (zone ? ' — ' + esc(zone.name) : '') + '</span><b>' + (zone ? money(f) + ' ج.م' : 'يتحدد بعد اختيار المنطقة') + '</b></div>' +
      '<div class="bill-row bill-total"><span>الإجمالي</span><b>' + money(sub + f) + ' ج.م</b></div>';
  }

  /* ---------- drawers ---------- */
  var scrim = document.getElementById("scrim");
  var menuDrawer = document.getElementById("menuDrawer");
  var cartDrawer = document.getElementById("cartDrawer");
  var locDrawer = document.getElementById("locDrawer");

  function openPanel(el) {
    el.classList.add("open");
    el.removeAttribute("inert");
    el.setAttribute("aria-hidden", "false");
    scrim.hidden = false;
    document.body.style.overflow = "hidden";
    var x = el.querySelector(".x");
    if (x) setTimeout(function () { x.focus(); }, 60);
  }
  function closePanels() {
    [menuDrawer, cartDrawer, locDrawer].forEach(function (el) {
      if (!el) return;
      el.classList.remove("open");
      el.setAttribute("inert", "");
      el.setAttribute("aria-hidden", "true");
    });
    scrim.hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------- checkout ---------- */
  var sendBtn = document.getElementById("waSend");
  var nameIn = document.getElementById("coName");
  var phoneIn = document.getElementById("coPhone");
  var addrIn = document.getElementById("coAddr");
  var noteIn = document.getElementById("coNote");
  var hint = document.getElementById("coHint");

  function phoneOk(v) { return /^01[0125]\d{8}$/.test(String(v || "").replace(/[^\d]/g, "")); }
  function refreshSend() {
    if (!sendBtn) return;
    var ok = rows().length > 0 && phoneOk(phoneIn.value) && !!zone;
    sendBtn.disabled = !ok;
    if (hint) {
      hint.textContent = !rows().length ? "اختار صنف الأول." :
        !zone ? "اختار منطقة التوصيل." :
        !phoneOk(phoneIn.value) ? "اكتب رقم موبايل صحيح (١١ رقم)." : "";
    }
  }
  if (phoneIn) phoneIn.addEventListener("input", refreshSend);

  function orderNo() {
    var d = new Date();
    var n = Math.floor(Math.random() * 900 + 100);
    return "HS-" + String(d.getMonth() + 1) + String(d.getDate()) + "-" + n;
  }

  function buildOrderText(order) {
    var lines = order.lines.map(function (l) { return "• " + l.n + " × " + l.q + " = " + (l.p * l.q) + " ج.م"; });
    return [
      "طلب من موقع حسنين",
      "رقم الطلب: " + order.no,
      "",
      lines.join("\n"),
      "",
      "الطلبات: " + order.sub + " ج.م",
      "التوصيل (" + order.zone + "): " + order.fee + " ج.م",
      "الإجمالي: " + order.total + " ج.م",
      "",
      "الاسم: " + order.name,
      "التليفون: " + order.phone,
      order.addr ? "العنوان/علامة: " + order.addr : "",
      order.pin ? "الموقع: https://maps.google.com/?q=" + order.pin.lat.toFixed(6) + "," + order.pin.lon.toFixed(6) : "",
      order.note ? "ملاحظات: " + order.note : ""
    ].filter(Boolean).join("\n");
  }

  if (sendBtn) sendBtn.addEventListener("click", function () {
    if (!rows().length || !phoneOk(phoneIn.value) || !zone) { refreshSend(); return; }
    var lines = rows().map(function (r) { return { id: r.id, n: r.n, p: r.p, q: r.q }; });
    var order = {
      no: orderNo(),
      when: new Date().toLocaleString("ar-EG", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }),
      lines: lines,
      sub: subtotal(),
      fee: zone.fee,
      total: subtotal() + zone.fee,
      zone: zone.name,
      name: String(nameIn.value || "").trim().slice(0, 60),
      phone: String(phoneIn.value || "").replace(/[^\d]/g, ""),
      addr: String(addrIn.value || "").trim().slice(0, 200),
      note: String(noteIn.value || "").trim().slice(0, 200),
      pin: pin
    };
    var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(buildOrderText(order));
    try { localStorage.setItem(ORDER_KEY, JSON.stringify(order)); } catch (e) {}
    document.getElementById("orderNo").textContent = order.no;
    document.getElementById("orderWa").href = url;
    document.getElementById("orderOk").hidden = false;
    document.getElementById("pane3").hidden = true;
    document.getElementById("steps").hidden = true;
    document.getElementById("cartTitle").textContent = "تم تجهيز الطلب";
    cart = {}; save(); paintCart();
    window.open(url, "_blank", "noopener");
  });

  var okClose = document.getElementById("orderOkClose");
  if (okClose) okClose.addEventListener("click", function () {
    document.getElementById("orderOk").hidden = true;
    document.getElementById("steps").hidden = false;
    closePanels();
    nameIn.value = ""; phoneIn.value = ""; addrIn.value = ""; noteIn.value = "";
    pin = null;
    document.getElementById("pinState").textContent = "لسه محددتش موقع";
    setStep(1);
    if ((location.hash || "").indexOf("track") > -1) route();
  });

  /* ---------- pin map ---------- */
  var pinMap = null, pinMarker = null, pinChoice = null, pinIcon = null;
  function setPin(lat, lon) {
    pinChoice = { lat: lat, lon: lon };
    document.getElementById("pinUse").disabled = false;
    if (!pinMap) return;
    if (!pinIcon && window.L) pinIcon = window.L.divIcon({ className: "pin-dot", html: "", iconSize: [18, 18] });
    if (pinMarker) pinMarker.setLatLng([lat, lon]);
    else if (window.L) {
      pinMarker = window.L.marker([lat, lon], { icon: pinIcon, draggable: true }).addTo(pinMap);
      pinMarker.on("dragend", function () {
        var p = pinMarker.getLatLng();
        pinChoice = { lat: p.lat, lon: p.lng };
      });
    }
  }
  function openPin() {
    var dlg = document.getElementById("pinView");
    if (!dlg) return;
    if (!pinMap && window.L) {
      pinMap = window.L.map("pinMap", { center: [REST.lat, REST.lon], zoom: 15 });
      window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(pinMap);
      pinMap.on("click", function (e) { setPin(e.latlng.lat, e.latlng.lng); });
      if (pin) setPin(pin.lat, pin.lon);
    }
    if (dlg.showModal) { if (!dlg.open) dlg.showModal(); }
    setTimeout(function () { if (pinMap) pinMap.invalidateSize(); }, 150);
  }
  document.getElementById("pinBtn").addEventListener("click", openPin);
  document.getElementById("pinHere").addEventListener("click", function () {
    var b = this;
    if (!navigator.geolocation) { toast("جهازك مش بيدعم تحديد الموقع"); return; }
    b.disabled = true;
    navigator.geolocation.getCurrentPosition(function (pos) {
      b.disabled = false;
      setPin(pos.coords.latitude, pos.coords.longitude);
      if (pinMap) pinMap.setView([pos.coords.latitude, pos.coords.longitude], 17);
    }, function () { b.disabled = false; toast("مش قادرين ناخد موقعك. دوس على الخريطة."); }, { enableHighAccuracy: true, timeout: 8000 });
  });
  document.getElementById("pinUse").addEventListener("click", function () {
    if (!pinChoice) return;
    pin = pinChoice;
    document.getElementById("pinState").textContent = "تم تحديد الموقع ✓ (" + pin.lat.toFixed(5) + ", " + pin.lon.toFixed(5) + ")";
    document.getElementById("pinView").close();
  });

  /* ---------- events ---------- */
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-act]");
    if (!el) return;
    var act = el.dataset.act;
    if (act === "add") {
      ev.preventDefault(); ev.stopPropagation();
      var item = findItem(el.dataset.id);
      if (item) addToCart(item);
      return;
    }
    if (act === "item") {
      var it2 = findItem(el.dataset.id);
      if (it2) openDish(it2);
      return;
    }
    if (act === "chip") {
      view.innerHTML = renderMenu(el.dataset.cat);
      return;
    }
    if (act === "pick-zone") { pickZone(el.dataset.zone); return; }
    if (act === "open-menu") { openPanel(menuDrawer); return; }
    if (act === "close-menu" || act === "close-cart" || act === "close-loc") { closePanels(); return; }
    if (act === "open-loc") { closePanels(); paintZones(); openPanel(locDrawer); return; }
    if (act === "close-dish") { document.getElementById("dishView").close(); return; }
    if (act === "close-pin") { document.getElementById("pinView").close(); return; }
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") closePanels();
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.dataset && ev.target.dataset.act === "item") {
      ev.preventDefault();
      var item = findItem(ev.target.dataset.id);
      if (item) openDish(item);
    }
  });

  document.getElementById("tabCart").addEventListener("click", function () { openCart(1); });
  document.getElementById("locBtn").addEventListener("click", function () { paintZones(); openPanel(locDrawer); });
  scrim.addEventListener("click", closePanels);
  document.getElementById("toStep2").addEventListener("click", function () { setStep(2); paintZones(); });
  document.getElementById("toStep3").addEventListener("click", function () { setStep(3); paintBill(); refreshSend(); });
  document.getElementById("back1").addEventListener("click", function () { setStep(1); });
  document.getElementById("back2").addEventListener("click", function () { setStep(2); });

  /* ---------- search ---------- */
  var qIn = document.getElementById("q");
  var qClear = document.getElementById("qClear");
  var qTimer = null;
  qIn.addEventListener("input", function () {
    query = qIn.value;
    qClear.hidden = !query;
    clearTimeout(qTimer);
    qTimer = setTimeout(function () {
      if (String(query).trim()) { if (location.hash.indexOf("#/search") !== 0) location.hash = "#/search"; else route(); }
      else if (location.hash.indexOf("#/search") === 0) location.hash = "#/";
    }, 200);
  });
  qClear.addEventListener("click", function () {
    qIn.value = ""; query = ""; qClear.hidden = true;
    if (location.hash.indexOf("#/search") === 0) location.hash = "#/";
    qIn.focus();
  });
  document.getElementById("searchForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    query = qIn.value;
    if (String(query).trim()) location.hash = "#/search";
    else location.hash = "#/";
  });

  /* ---------- PWA ---------- */
  var installEvt = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    installEvt = e;
  });
  var installBtn = document.getElementById("installBtn");
  if (installBtn) installBtn.addEventListener("click", function () {
    if (installEvt) {
      installEvt.prompt();
      installEvt.userChoice.then(function () { installEvt = null; });
    } else {
      toast("من قائمة المتصفح: «إضافة إلى الشاشة الرئيسية»");
    }
  });
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  /* ---------- WhatsApp menu link ---------- */
  var wa = document.getElementById("waMenu");
  if (wa) wa.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent("عايز منيو حسنين");

  /* ---------- boot ---------- */
  function syncTopbarHeight() {
    if (topbar) document.documentElement.style.setProperty("--tb-h", topbar.offsetHeight + "px");
  }
  syncTopbarHeight();
  window.addEventListener("resize", syncTopbarHeight);
  paintZones();
  paintCart();
  window.addEventListener("hashchange", route);
  route();
})();
