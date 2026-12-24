/* حسنين للمأكولات السورية — قنا. موقع طلب بسيط بدون مكتبات (غير خريطة Leaflet المحلية). */
(function () {
  "use strict";

  var PHONE = "+201010603102";
  var WA = "201010603102";
  var REST = { lat: 26.1575809, lon: 32.7215428 };

  /* الأسعار من صورة منيو المطعم اللي بعتها صاحب المطعم — كل سعر مكتوب زي ما هو في المنيو. */
  var CATS = [
    { id: "shsand",   label: "ساندوتشات الشاورما" },
    { id: "shawarma", label: "وجبات الشاورما العربي" },
    { id: "arabi",    label: "وجبات عربي" },
    { id: "weight",   label: "وجبات الوزن" },
    { id: "diet",     label: "وجبات الدايت" },
    { id: "west",     label: "ساندوتشات الغربي" },
    { id: "boxes",    label: "وجبات الغربي" },
    { id: "fatat",    label: "وجبات الفتات" },
    { id: "broast",   label: "بوكسات البروست" },
    { id: "masa7ab",  label: "فراخ مسحب على الفحم" },
    { id: "tawfir",   label: "بوكسات ووجبات التوفير" },
    { id: "burger",   label: "ساندوتشات البرجر" },
    { id: "grill",    label: "وجبات الفراخ الشوية" },
    { id: "pizza",    label: "قسم البيتزا" },
    { id: "manakish", label: "المناقيش" },
    { id: "adds",     label: "الإضافات" }
  ];

  var DESC = {
    shsand: "الإضافات من أول الوسط: تومية وفرنساوي ومخلل وكاتشب.",
    shawarma: "الإضافات: محمرة + عيش محمص + تومية + مخلل + كاتشب + كلوسلو (من أول الوجبة الدبل).",
    arabi: "الإضافات: بطاطس وتومية ومخلل وكاتشب.",
    weight: "الإضافات: عيش سوري وتومية ومخلل.",
    diet: "",
    west: "الإضافات: كاتشب ومخلل وبطاطس.",
    boxes: "الإضافات: تومية عادي + تومية حار + مخلل + كاتشب + عيش كيزر + سوسيس من أول الوجبة الـ٤ قطع.",
    fatat: "الإضافات: محمرة + عيش محمص + تومية + مخلل + كاتشب + كلوسلو من أول العائلي.",
    broast: "الإضافات: عيش وارز وتومية ومخلل وبطاطس وكاتشب.",
    masa7ab: "على الفحم.",
    tawfir: "",
    burger: "السعر / بالجبنة.",
    grill: "الإضافات: عيش وارز وتومية ومخلل وبطاطس وكاتشب.",
    pizza: "وسط / كبير.",
    manakish: "",
    adds: "صغير / وسط / كبير."
  };

  var IMG = {
    sandF: "sand-f", sandM: "sand-m", sandX: "sand-x",
    arabiF: "arabi-f", arabiM: "arabi-m",
    weightF: "weight-f", weightM: "weight-m",
    grillQ: "grill-q", grillH: "grill-h", grillW: "grill-w",
    mealF: "meal-f", mealM: "meal-m", diet: "diet", kids: "kids",
    fattaF: "fatta-f", fattaM: "fatta-m",
    pizza: "pizza", manakish: "manakish"
  };

  function it(id, c, n, p, img) { return { id: id, c: c, n: n, p: p, img: img }; }

  var ITEMS = [
    /* shsand */
    it("ss1", "shsand", "ساندوتش شاورما فراخ — شامي", 57, IMG.sandF),
    it("ss2", "shsand", "ساندوتش شاورما فراخ — صغير", 77, IMG.sandF),
    it("ss3", "shsand", "ساندوتش شاورما فراخ — وسط", 87, IMG.sandF),
    it("ss4", "shsand", "ساندوتش شاورما فراخ — كبير", 98, IMG.sandF),
    it("ss5", "shsand", "ساندوتش شاورما فراخ — P.ROLL", 135, IMG.sandF),
    it("ss6", "shsand", "ساندوتش شاورما فراخ — كيزر", 77, IMG.sandF),
    it("ss7", "shsand", "ساندوتش شاورما فراخ — فرنساوي", 110, IMG.sandF),
    it("ss8", "shsand", "ساندوتش شاورما ميكس — شامي", 63, IMG.sandM),
    it("ss9", "shsand", "ساندوتش شاورما ميكس — صغير", 83, IMG.sandM),
    it("ss10", "shsand", "ساندوتش شاورما ميكس — وسط", 93, IMG.sandM),
    it("ss11", "shsand", "ساندوتش شاورما ميكس — كبير", 103, IMG.sandM),
    it("ss12", "shsand", "ساندوتش شاورما ميكس — P.ROLL", 150, IMG.sandM),
    it("ss13", "shsand", "ساندوتش شاورما ميكس — كيزر", 83, IMG.sandM),
    it("ss14", "shsand", "ساندوتش شاورما ميكس — فرنساوي", 115, IMG.sandM),
    it("ss15", "shsand", "ساندوتش شاورما لحمة — شامي", 70, IMG.sandM),
    it("ss16", "shsand", "ساندوتش شاورما لحمة — صغير", 88, IMG.sandM),
    it("ss17", "shsand", "ساندوتش شاورما لحمة — وسط", 98, IMG.sandM),
    it("ss18", "shsand", "ساندوتش شاورما لحمة — كبير", 108, IMG.sandM),
    it("ss19", "shsand", "ساندوتش شاورما لحمة — P.ROLL", 160, IMG.sandM),
    it("ss20", "shsand", "ساندوتش شاورما لحمة — كيزر", 88, IMG.sandM),
    it("ss21", "shsand", "ساندوتش شاورما لحمة — فرنساوي", 120, IMG.sandM),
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
    /* arabi */
    it("ar1", "arabi", "وجبة عربي فراخ", 180, IMG.arabiF),
    it("ar2", "arabi", "وجبة عربي ميكس", 190, IMG.arabiM),
    it("ar3", "arabi", "وجبة عربي لحمة", 200, IMG.arabiM),
    it("ar4", "arabi", "وجبة عربي فاهيتا فراخ", 177, IMG.arabiF),
    it("ar5", "arabi", "وجبة عربي ميكسيكي حار", 179, IMG.arabiM),
    it("ar6", "arabi", "وجبة عربي كريسبي", 183, IMG.arabiF),
    it("ar7", "arabi", "وجبة عربي زنجر", 185, IMG.arabiF),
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
    /* diet */
    it("di1", "diet", "وجبة دايت فراخ", 130, IMG.diet),
    it("di2", "diet", "وجبة دايت ميكس", 140, IMG.diet),
    it("di3", "diet", "وجبة دايت لحمة", 150, IMG.diet),
    it("di4", "diet", "وجبة دايت فاهيتا فراخ", 125, IMG.diet),
    it("di5", "diet", "وجبة دايت ميكسيكي حار", 127, IMG.diet),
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
    /* boxes */
    it("bx1", "boxes", "وجبة كريسبي — قطعتين", 165, IMG.mealF),
    it("bx2", "boxes", "وجبة كريسبي — ٤ قطع", 275, IMG.mealF),
    it("bx3", "boxes", "وجبة كريسبي — ٦ قطع", 360, IMG.mealF),
    it("bx4", "boxes", "وجبة كريسبي — ٨ قطع", 470, IMG.mealF),
    it("bx5", "boxes", "وجبة كريسبي — ١٢ قطعة", 670, IMG.mealF),
    it("bx6", "boxes", "وجبة زنجر — قطعتين", 168, IMG.mealF),
    it("bx7", "boxes", "وجبة زنجر — ٤ قطع", 278, IMG.mealF),
    it("bx8", "boxes", "وجبة زنجر — ٦ قطع", 365, IMG.mealF),
    it("bx9", "boxes", "وجبة زنجر — ٨ قطع", 475, IMG.mealF),
    it("bx10", "boxes", "وجبة زنجر — ١٢ قطعة", 675, IMG.mealF),
    it("bx11", "boxes", "وجبة سوبر كرانش — قطعتين", 175, IMG.mealM),
    it("bx12", "boxes", "وجبة سوبر كرانش — ٤ قطع", 295, IMG.mealM),
    it("bx13", "boxes", "وجبة سوبر كرانش — ٦ قطع", 390, IMG.mealM),
    it("bx14", "boxes", "وجبة سوبر كرانش — ٨ قطع", 500, IMG.mealM),
    it("bx15", "boxes", "وجبة سوبر كرانش — ١٢ قطعة", 710, IMG.mealM),
    it("bx16", "boxes", "وجبة اسكالوب فراخ — قطعتين", 172, IMG.mealM),
    it("bx17", "boxes", "وجبة اسكالوب فراخ — ٤ قطع", 285, IMG.mealM),
    it("bx18", "boxes", "وجبة اسكالوب فراخ — ٦ قطع", 375, IMG.mealM),
    it("bx19", "boxes", "وجبة اسكالوب فراخ — ٨ قطع", 480, IMG.mealM),
    it("bx20", "boxes", "وجبة اسكالوب فراخ — ١٢ قطعة", 690, IMG.mealM),
    /* fatat */
    it("ft1", "fatat", "فتة فراخ — صغير", 105, IMG.fattaF),
    it("ft2", "fatat", "فتة فراخ — وسط", 145, IMG.fattaF),
    it("ft3", "fatat", "فتة فراخ — دبل", 210, IMG.fattaF),
    it("ft4", "fatat", "فتة فراخ — عائلي", 499, IMG.fattaF),
    it("ft5", "fatat", "فتة ميكس — صغير", 113, IMG.fattaM),
    it("ft6", "fatat", "فتة ميكس — وسط", 155, IMG.fattaM),
    it("ft7", "fatat", "فتة ميكس — دبل", 230, IMG.fattaM),
    it("ft8", "fatat", "فتة ميكس — عائلي", 525, IMG.fattaM),
    it("ft9", "fatat", "فتة لحمة — صغير", 120, IMG.fattaM),
    it("ft10", "fatat", "فتة لحمة — وسط", 165, IMG.fattaM),
    it("ft11", "fatat", "فتة لحمة — دبل", 250, IMG.fattaM),
    it("ft12", "fatat", "فتة لحمة — عائلي", 550, IMG.fattaM),
    it("ft13", "fatat", "فتة فاهيتا فراخ — صغير", 100, IMG.fattaF),
    it("ft14", "fatat", "فتة فاهيتا فراخ — وسط", 135, IMG.fattaF),
    it("ft15", "fatat", "فتة فاهيتا فراخ — وسط بالجبنة", 145, IMG.fattaF),
    it("ft16", "fatat", "فتة ميكسيكي حار — صغير", 102, IMG.fattaM),
    it("ft17", "fatat", "فتة ميكسيكي حار — وسط", 137, IMG.fattaM),
    it("ft18", "fatat", "فتة ميكسيكي حار — وسط بالجبنة", 147, IMG.fattaM),
    it("ft19", "fatat", "وجبة ريزو — صغير", 105, IMG.fattaM),
    /* broast */
    it("br1", "broast", "بروست — قطعتين", 120, IMG.mealF),
    it("br2", "broast", "بروست — ٣ قطع", 180, IMG.mealF),
    it("br3", "broast", "بروست — ٤ قطع", 240, IMG.mealF),
    it("br4", "broast", "بروست — ٦ قطع", 360, IMG.mealF),
    it("br5", "broast", "بروست — ٨ قطع", 480, IMG.mealF),
    it("br6", "broast", "بروست — ١٢ قطعة", 699, IMG.mealF),
    /* masa7ab */
    it("ms1", "masa7ab", "نص فرخة مسحب", 250, IMG.grillH),
    it("ms2", "masa7ab", "فرخة مسحب كاملة", 470, IMG.grillW),
    it("ms3", "masa7ab", "نص فرخة بالعضم", 180, IMG.grillH),
    it("ms4", "masa7ab", "فرخة كاملة بالعضم", 350, IMG.grillW),
    /* tawfir */
    it("tw1", "tawfir", "بوكس حسنين عربي", 470, IMG.mealF),
    it("tw2", "tawfir", "بوكس شلتو", 180, IMG.mealM),
    it("tw3", "tawfir", "بوكس الشلة الكبيرة", 350, IMG.mealF),
    /* burger */
    it("bu1", "burger", "برجر سينجل", 120, IMG.sandM),
    it("bu2", "burger", "برجر سينجل بالجبنة", 145, IMG.sandM),
    it("bu3", "burger", "برجر كومبو", 140, IMG.sandM),
    it("bu4", "burger", "برجر كومبو بالجبنة", 165, IMG.sandM),
    it("bu5", "burger", "برجر دبل", 180, IMG.sandM),
    it("bu6", "burger", "برجر دبل بالجبنة", 230, IMG.sandM),
    it("bu7", "burger", "برجر دبل كومبو", 210, IMG.sandM),
    it("bu8", "burger", "برجر دبل كومبو بالجبنة", 260, IMG.sandM),
    /* grill */
    it("gr1", "grill", "ربع ورك", 120, IMG.grillQ),
    it("gr2", "grill", "ربع صدر", 135, IMG.grillQ),
    it("gr3", "grill", "نص فرخة", 230, IMG.grillH),
    it("gr4", "grill", "فرخة كاملة", 420, IMG.grillW),
    it("gr5", "grill", "دبل ورك", 210, IMG.grillH),
    it("gr6", "grill", "نص بدون اضافات", 200, IMG.grillH),
    it("gr7", "grill", "فرخة بدون اضافات", 380, IMG.grillW),
    /* pizza */
    it("pz1", "pizza", "بيتزا شاورما فراخ — وسط", 155, IMG.pizza),
    it("pz2", "pizza", "بيتزا شاورما فراخ — كبير", 200, IMG.pizza),
    it("pz3", "pizza", "بيتزا شاورما ميكس — وسط", 165, IMG.pizza),
    it("pz4", "pizza", "بيتزا شاورما ميكس — كبير", 210, IMG.pizza),
    it("pz5", "pizza", "بيتزا شاورما لحمة — وسط", 175, IMG.pizza),
    it("pz6", "pizza", "بيتزا شاورما لحمة — كبير", 220, IMG.pizza),
    it("pz7", "pizza", "بيتزا كريسبي — وسط", 160, IMG.pizza),
    it("pz8", "pizza", "بيتزا كريسبي — كبير", 210, IMG.pizza),
    it("pz9", "pizza", "بيتزا زنجر — وسط", 162, IMG.pizza),
    it("pz10", "pizza", "بيتزا زنجر — كبير", 212, IMG.pizza),
    it("pz11", "pizza", "بيتزا شيش طاووق — وسط", 160, IMG.pizza),
    it("pz12", "pizza", "بيتزا شيش طاووق — كبير", 210, IMG.pizza),
    it("pz13", "pizza", "بيتزا سجق — وسط", 150, IMG.pizza),
    it("pz14", "pizza", "بيتزا سجق — كبير", 199, IMG.pizza),
    it("pz15", "pizza", "بيتزا مارجريتا — وسط", 150, IMG.pizza),
    it("pz16", "pizza", "بيتزا مارجريتا — كبير", 199, IMG.pizza),
    it("pz17", "pizza", "بيتزا ميكس جبن — وسط", 150, IMG.pizza),
    it("pz18", "pizza", "بيتزا ميكس جبن — كبير", 199, IMG.pizza),
    it("pz19", "pizza", "بيتزا الفصول الأربعة — وسط", 150, IMG.pizza),
    it("pz20", "pizza", "بيتزا الفصول الأربعة — كبير", 199, IMG.pizza),
    it("pz21", "pizza", "بيتزا تونة — وسط", 150, IMG.pizza),
    it("pz22", "pizza", "بيتزا تونة — كبير", 199, IMG.pizza),
    it("pz23", "pizza", "بيتزا نوتيلا — وسط", 105, IMG.pizza),
    it("pz24", "pizza", "بيتزا نوتيلا — كبير", 145, IMG.pizza),
    /* manakish */
    it("mn1", "manakish", "منقوشة شاورما فراخ", 60, IMG.manakish),
    it("mn2", "manakish", "منقوشة شاورما ميكس", 65, IMG.manakish),
    it("mn3", "manakish", "منقوشة شاورما لحمة", 70, IMG.manakish),
    it("mn4", "manakish", "منقوشة شيش طاووق", 55, IMG.manakish),
    it("mn5", "manakish", "منقوشة سجق", 55, IMG.manakish),
    it("mn6", "manakish", "منقوشة جبنة كيري", 50, IMG.manakish),
    it("mn7", "manakish", "منقوشة سجق بالباكيري", 60, IMG.manakish),
    it("mn8", "manakish", "منقوشة ميكس جبن", 50, IMG.manakish),
    it("mn9", "manakish", "منقوشة موتزريلا", 40, IMG.manakish),
    it("mn10", "manakish", "منقوشة بطاطس", 45, IMG.manakish),
    it("mn11", "manakish", "منقوشة زعتر", 30, IMG.manakish),
    it("mn12", "manakish", "منقوشة زعتر بالعسل", 40, IMG.manakish),
    it("mn13", "manakish", "منقوشة نوتيلا", 40, IMG.manakish),
    it("mn14", "manakish", "منقوشة نوتيلا بالموز", 45, IMG.manakish),
    it("mn15", "manakish", "منقوشة عيش بالجبنة", 50, IMG.manakish),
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
    it("ad15", "adds", "ارز — كبير", 50, IMG.diet),
    it("ad16", "adds", "محمرة — وسط", 25, IMG.diet),
    it("ad17", "adds", "محمرة بالجبنة — وسط", 40, IMG.diet),
    it("ad18", "adds", "بافت بطاطس — وسط", 35, IMG.diet),
    it("ad19", "adds", "بافت بطاطس — كبير", 45, IMG.diet)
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

  var TOP = ["ss5", "sh1", "bx1", "ft1", "br4", "ms2", "tw1", "gr1"];

  /* ---------- state ---------- */
  var CART_KEY = "hsn-cart-v1";
  var ORDER_KEY = "hsn-order-v1";
  var ZONE_KEY = "hsn-zone-v1";
  var MODE_KEY = "hsn-mode-v1";

  var cart = {};
  try { cart = JSON.parse(localStorage.getItem(CART_KEY) || "{}") || {}; } catch (e) { cart = {}; }
  var zone = null;
  try { zone = JSON.parse(localStorage.getItem(ZONE_KEY) || "null"); } catch (e) { zone = null; }
  var mode = "delivery";
  try { mode = localStorage.getItem(MODE_KEY) === "pickup" ? "pickup" : "delivery"; } catch (e) { mode = "delivery"; }
  var MEM_KEY = "hsn-customer-v1";
  var mem = {};
  try { mem = JSON.parse(localStorage.getItem(MEM_KEY) || "{}") || {}; } catch (e) { mem = {}; }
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
  function photoOf(item) {
    var s = item && item.img ? String(item.img) : "";
    if (!s) return "";
    if (s.indexOf("data:") === 0 || s.indexOf("http") === 0) return s;
    return "assets/images/menu/" + s + ".webp";
  }
  function save() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function rows() {
    return Object.keys(cart).map(function (k) { return cart[k]; }).filter(function (r) { return r && r.q > 0; });
  }
  function count() { return rows().reduce(function (s, r) { return s + r.q; }, 0); }
  function subtotal() { return rows().reduce(function (s, r) { return s + r.q * r.p; }, 0); }
  function distKm() {
    if (!pin) return 0;
    return kmBetween({ lat: REST.lat, lon: REST.lon }, pin);
  }
  function fee() {
    if (!pin) return 0;
    return Math.max(DEL.min, Math.round(distKm() * DEL.perKm));
  }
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
        '<div class="thumb">' + (ph ? '<img src="' + esc(ph) + '" alt="' + esc(item.n) + '" loading="lazy" decoding="async">' : '<span class="thumb-ph">' + IC.plate + '</span>') + '</div>' +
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
        '<div class="best-art">' + (ph ? '<img src="' + esc(ph) + '" alt="' + esc(item.n) + '" loading="lazy" decoding="async">' : '<span class="ph">' + IC.plate + '</span>') + '</div>' +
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
      '<span class="cat-img">' + (ph ? '<img src="' + esc(ph) + '" alt="" loading="lazy">' : '<span class="cat-ph">' + IC.plate + '</span>') + '</span>' +
      '<span class="cat-lbl">' + esc(c.label) + '</span></a>';
  }

  /* ---------- views ---------- */
  function renderHome() {
    var tops = TOP.map(findItem).filter(Boolean);
    return '' +
      '<section>' +
        '<a class="poster" href="#/menu">' +
          '<img class="poster-bg" src="assets/images/menu/arabi-f.webp" alt="" loading="eager">' +
          '<div class="poster-in">' +
            '<img class="poster-logo" src="brand/hassanin-logo.svg" alt="" width="64" height="64">' +
            '<span class="poster-chip">شاورما حسنين · قنا</span>' +
            '<h1>معلمين في الشاورما<br>وكل المأكولات السورية</h1>' +
            '<p>ميدان الساعة، أمام المحكمة · من ١١ الصبح لـ ٣ الفجر</p>' +
            '<span class="poster-cta">اطلب دلوقتي ‹</span>' +
          '</div>' +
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
        '<p>التوصيل داخل قنا. بنكلمك على التليفون بعد الطلب لتأكيد العنوان ووقت التوصيل.</p>' +
        '<h3>مكاننا</h3>' +
        '<div class="map-embed"><iframe src="https://maps.google.com/maps?q=' + REST.lat + ',' + REST.lon + '&amp;z=16&amp;hl=ar&amp;output=embed" title="خريطة موقع حسنين" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
      '</div>';
  }

  function renderTerms() {
    return '<div class="sec-head" style="margin-top:6px"><h2>الشروط والأحكام</h2><a class="more" href="#/">الرئيسية</a></div>' +
      '<div class="prose">' +
        '<h3>الطلبات</h3><p>الطلب بيوصل على طول لشاشة الكاشير في المطعم، والمطعم بيكلمك على الرقم اللي كتبته لتأكيد الطلب.</p>' +
        '<h3>الأسعار</h3><p>الأسعار بالجنيه المصري زي ما هي مكتوبة في منيو المطعم.</p>' +
        '<h3>الطلب والتوصيل</h3><p>الطلب بيتبعت للمطعم على طول، والمطعم بيكلمك على تليفونك لتأكيد العنوان ووقت التوصيل. الدفع عند الاستلام. التوصيل داخل قنا.</p>' +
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
        '' +
        '<div class="bill-row bill-total"><span>الإجمالي</span><b>' + money(last.total) + ' ج.م</b></div></div>' +
        '<ul class="track-lines">' + lines + '</ul>' +
        '<a class="btn btn-ghost btn-wide" href="tel:+201010603102">اتصل بالمطعم</a>' +
        '<p class="note">الطلبات في النسخة التجريبية دي بتوصل لشاشة الكاشير في المطعم، والتتبع بيتحدّث بتأكيد المطعم على التليفون.</p>' +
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
    var p3 = document.getElementById("pane3"); if (p3) p3.hidden = n !== 3;
    document.getElementById("orderOk").hidden = true;
    document.getElementById("cartTitle").textContent = n === 1 ? "السلة" : "بيانات الطلب";
    if (n === 2) initCoMap();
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
    if (b3) b3.disabled = mode === "pickup" ? false : !zone;
    var dbox = document.getElementById("deliveryBox");
    if (dbox) dbox.hidden = mode === "pickup";
    var pnote = document.getElementById("pickupNote");
    if (pnote) pnote.hidden = mode !== "pickup";
    var tog = document.getElementById("modeTog");
    if (tog) {
      Array.prototype.forEach.call(tog.querySelectorAll("button"), function (b) {
        b.classList.toggle("on", b.getAttribute("data-mode") === mode);
      });
    }
    if (name && mode === "pickup") name.textContent = "استلام من الفرع";
  }

  function setMode(m) {
    mode = m === "pickup" ? "pickup" : "delivery";
    try { localStorage.setItem(MODE_KEY, mode); } catch (e) {}
    paintZones(); paintCart();
    if (typeof refreshSend === "function") refreshSend();
  }

  (function () {
    var tog = document.getElementById("modeTog");
    if (!tog) return;
    tog.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-mode]") : null;
      if (!b) return;
      setMode(b.getAttribute("data-mode"));
    });
  })();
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
    var d = distKm();
    el.innerHTML =
      '<div class="bill-row"><span>الطلبات</span><b>' + money(sub) + ' ج.م</b></div>' +
      (pin
        ? '<div class="bill-row"><span>التوصيل — ' + (d < 1 ? Math.round(d * 1000) + ' متر' : d.toFixed(1) + ' كم') + ' × ' + DEL.perKm + ' ج</span><b>' + money(f) + ' ج.م</b></div>'
        : '<div class="bill-row"><span>التوصيل</span><b>حدد موقعك على الخريطة</b></div>') +
      '<div class="bill-row bill-total"><span>الإجمالي</span><b>' + money(sub + f) + ' ج.م</b></div>' +
      '<p class="bill-note">' + (pin ? 'المسافة بخط مستقيم من موقعك للمطعم، وأقل رسوم توصيل ' + DEL.min + ' ج.م. ' : '') + 'الدفع عند الاستلام.</p>';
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
  if (nameIn && mem.name) nameIn.value = mem.name;
  if (phoneIn && mem.phone) phoneIn.value = mem.phone;
  var addrIn = document.getElementById("coAddr") || { value: "" };
  var noteIn = document.getElementById("coNote");
  var hint = document.getElementById("coHint");

  function phoneOk(v) { return /^01[0125]\d{8}$/.test(String(v || "").replace(/[^\d]/g, "")); }
  function refreshSend() {
    if (!sendBtn) return;
    var ok = rows().length > 0 && phoneOk(phoneIn.value) && !!pin;
    sendBtn.disabled = !ok;
    if (hint) {
      hint.textContent = !rows().length ? "اختار صنف الأول." :
        !pin ? "حدد موقعك على الخريطة عشان نحسب التوصيل." :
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
      "الدفع: عند الاستلام",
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
    if (!rows().length || !phoneOk(phoneIn.value) || !pin) { refreshSend(); return; }
    var lines = rows().map(function (r) { return { id: r.id, n: r.n, p: r.p, q: r.q }; });
    var _no = orderNo();
    var order = {
      no: _no,
      code: _no,
      when: new Date().toLocaleString("ar-EG", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }),
      lines: lines,
      sub: subtotal(),
      dist: Math.round(distKm() * 100) / 100,
      fee: fee(),
      total: subtotal() + fee(),
      mode: "delivery",
      zone: "",
      name: String(nameIn.value || "").trim().slice(0, 60),
      phone: String(phoneIn.value || "").replace(/[^\d]/g, ""),
      addr: "",
      mapsLink: mapsLinkVal,
      note: String(noteIn.value || "").trim().slice(0, 200),
      pin: pin ? { lat: pin.lat, lon: pin.lon } : null
    };
    function showDone(code) {
      try { localStorage.setItem(ORDER_KEY, JSON.stringify(order)); } catch (e) {}
      try { localStorage.setItem(MEM_KEY, JSON.stringify({ name: order.name, phone: order.phone })); } catch (e) {}
      document.getElementById("orderNo").textContent = code || order.no;
      document.getElementById("orderOk").hidden = false;
      var p3b = document.getElementById("pane3"); if (p3b) p3b.hidden = true;
      document.getElementById("steps").hidden = true;
      document.getElementById("cartTitle").textContent = "تم تجهيز الطلب";
      cart = {}; save(); paintCart();
    }
    function showFail(msg) {
      toast(msg || "الطلب ما وصلش للمطعم — جرّب تاني");
      refreshSend();
    }
    if (!API) { showFail("مفيش اتصال بالسيرفر — الطلب ما اتبعتش. كلّم المطعم على 01010603102"); return; }
    if (sending) return;
    var chk = revalidateCart();
    if (chk.changed.length || chk.removed) {
      paintCart();
      showFail(chk.changed.length ? "أسعار بعض الأصناف اتغيّرت — راجع السلة واضغط إرسال تاني" : "فيه أصناف اتشالت من المنيو — راجع السلة");
      return;
    }
    sending = true;
    sendBtn.disabled = true;
    sendBtn.textContent = "بنبعت الطلب…";
    fetch(API + "/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order)
    }).then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.ok) showDone(d.code);
        else showFail(d && d.error);
      })
      .catch(function () { showFail("مفيش اتصال — الطلب ما اتبعتش، جرّب تاني"); })
      .then(function () {
        sending = false;
        sendBtn.textContent = "أرسل الطلب";
        sendBtn.disabled = false;
        refreshSend();
      });
  });

  var okClose = document.getElementById("orderOkClose");
  if (okClose) okClose.addEventListener("click", function () {
    document.getElementById("orderOk").hidden = true;
    document.getElementById("steps").hidden = false;
    closePanels();
    nameIn.value = ""; phoneIn.value = ""; addrIn.value = ""; noteIn.value = "";
    pin = null;
    var ps = document.getElementById("pinState"); if (ps) ps.textContent = "لسه محددتش موقع";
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
  var pinBtnEl = document.getElementById("pinBtn"); if (pinBtnEl) pinBtnEl.addEventListener("click", openPin);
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

  /* ---------- خريطة العميل ---------- */
  var coMap = null, coMarker = null, coIcon = null, mapsLinkVal = "", sending = false;

  function kmBetween(a, b) {
    var R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLon = (b.lon - a.lon) * Math.PI / 180;
    var la1 = a.lat * Math.PI / 180, la2 = b.lat * Math.PI / 180;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function locStateTxt(lat, lon) {
    var st = document.getElementById("locState");
    if (!st) return;
    var d = kmBetween({ lat: REST.lat, lon: REST.lon }, { lat: lat, lon: lon });
    st.textContent = "تم تحديد موقعك ✓ يبعد " + (d < 1 ? Math.round(d * 1000) + " متر" : d.toFixed(1) + " كم") + " عن المطعم";
    st.classList.add("ok");
  }
  function setCoPin(lat, lon) {
    pin = { lat: lat, lon: lon };
    locStateTxt(lat, lon);
    paintBill(); refreshSend();
    if (!coMap || !window.L) return;
    if (!coIcon) coIcon = window.L.divIcon({ className: "pin-dot", html: "", iconSize: [18, 18] });
    if (coMarker) coMarker.setLatLng([lat, lon]);
    else {
      coMarker = window.L.marker([lat, lon], { icon: coIcon, draggable: true }).addTo(coMap);
      coMarker.on("dragend", function () {
        var p = coMarker.getLatLng();
        pin = { lat: p.lat, lon: p.lng };
        locStateTxt(p.lat, p.lng);
        paintBill(); refreshSend();
      });
    }
    try {
      coMap.fitBounds([[REST.lat, REST.lon], [lat, lon]], { padding: [40, 40], maxZoom: 16 });
    } catch (e) { coMap.setView([lat, lon], 15); }
  }
  function initCoMap() {
    if (coMap || !window.L) return;
    var el = document.getElementById("coMap");
    if (!el) return;
    coMap = window.L.map(el, { center: [REST.lat, REST.lon], zoom: 14 });
    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: '&copy; OpenStreetMap'
    }).addTo(coMap);
    var restIcon = window.L.divIcon({ className: "pin-rest", html: "", iconSize: [16, 16] });
    window.L.marker([REST.lat, REST.lon], { icon: restIcon }).addTo(coMap).bindTooltip("مطعم حسنين", { permanent: false });
    coMap.on("click", function (e) { setCoPin(e.latlng.lat, e.latlng.lng); });
    if (pin) setCoPin(pin.lat, pin.lon);
    setTimeout(function () { coMap.invalidateSize(); }, 150);
    setTimeout(function () { coMap.invalidateSize(); }, 600);
  }
  var MAPS_HOSTS = ["maps.google.com","www.google.com","google.com","maps.google.com.eg","www.google.com.eg","goo.gl","maps.app.goo.gl","google.com.eg"];
  function mapsUrlOk(u) {
    var x;
    try { x = new URL(String(u || "")); } catch (e) { return false; }
    if (x.protocol !== "https:" && x.protocol !== "http:") return false;
    var h = x.hostname.toLowerCase();
    if (MAPS_HOSTS.indexOf(h) > -1) return true;
    if (/\.google\.[a-z]{2,3}(\.[a-z]{2})?$/.test(h) && h.split(".")[0] === "maps") return true;
    return false;
  }
  function parseMapsLink(v) {
    var t = String(v || "");
    if (!mapsUrlOk(t)) return null;
    var m = t.match(/@(-?\d{1,3}\.\d+),(-?\d{1,3}\.\d+)/) ||
            t.match(/[?&](?:q|ll|destination|center|query)=(-?\d{1,3}\.\d+),(-?\d{1,3}\.\d+)/) ||
            t.match(/!3d(-?\d{1,3}\.\d+)!4d(-?\d{1,3}\.\d+)/);
    if (!m) return null;
    var lat = parseFloat(m[1]), lon = parseFloat(m[2]);
    if (!isFinite(lat) || !isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
    return { lat: lat, lon: lon };
  }
  (function () {
    var my = document.getElementById("myLoc");
    function inAppBrowser() {
      var ua = String(navigator.userAgent || "");
      return /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Messenger|Line\/|Twitter/i.test(ua);
    }
    function locHelp(msg, show) {
      var el = document.getElementById("locHelp");
      if (!el) return;
      if (!show) { el.hidden = true; el.textContent = ""; return; }
      el.hidden = false;
      el.textContent = msg;
    }
    function geoFail(code) {
      var inApp = inAppBrowser();
      if (inApp) {
        locHelp("انت فاتح اللينك من جوّه فيسبوك/إنستجرام، والمتصفح ده بيمنع تحديد الموقع. افتح اللينك في كروم أو سفاري واسمح بالموقع، أو دوس على الخريطة تحت وحدد مكانك بإيدك، أو الصق رابط من خرائط جوجل.", true);
        return;
      }
      if (code === 1) {
        locHelp("المتصفح رفض تحديد الموقع. تقدر تسمح بالموقع من إعدادات المتصفح وتجرّب تاني، أو دوس على الخريطة تحدد مكانك بإيدك، أو الصق رابط من خرائط جوجل.", true);
      } else if (code === 3) {
        locHelp("تحديد الموقع خد وقت طويل. جرّب تاني، أو دوس على الخريطة تحدد مكانك بإيدك، أو الصق رابط من خرائط جوجل.", true);
      } else {
        locHelp("مش قادرين نحدد موقعك دلوقتي. دوس على الخريطة تحدد مكانك بإيدك، أو الصق رابط من خرائط جوجل.", true);
      }
    }
    if (my) my.addEventListener("click", function () {
      my.disabled = false;
      if (!navigator.geolocation) {
        locHelp("المتصفح ده مش بيدعم تحديد الموقع. دوس على الخريطة تحدد مكانك بإيدك، أو الصق رابط من خرائط جوجل.", true);
        toast("حدد مكانك على الخريطة أو الصق لينك");
        return;
      }
      locHelp("", false);
      my.disabled = true;
      var done = false;
      var guard = setTimeout(function () { if (!done) { done = true; my.disabled = false; geoFail(3); } }, 7000);
      navigator.geolocation.getCurrentPosition(function (pos) {
        if (done) return;
        done = true; clearTimeout(guard); my.disabled = false;
        locHelp("", false);
        setCoPin(pos.coords.latitude, pos.coords.longitude);
      }, function (err) {
        if (done) return;
        done = true; clearTimeout(guard); my.disabled = false;
        geoFail(err && err.code);
        toast("مش قادرين ناخد موقعك — حدد على الخريطة أو الصق لينك");
      }, { enableHighAccuracy: true, timeout: 6000, maximumAge: 0 });
    });
    var lk = document.getElementById("mapsLink");
    if (lk) lk.addEventListener("change", function () {
      var raw = String(lk.value || "").trim();
      if (raw && !mapsUrlOk(raw)) { mapsLinkVal = ""; toast("اللينك لازم يكون لينك خرائط جوجل — دوس على الخريطة أو الصق لينك من خرائط جوجل"); return; }
      mapsLinkVal = raw;
      var p = parseMapsLink(mapsLinkVal);
      if (p) { setCoPin(p.lat, p.lon); toast("اتقرأ الموقع من الرابط ✓"); }
      else if (mapsLinkVal) toast("الرابط مش مفهوم — دوس على الخريطة");
    });
  })();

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
  var locBtnEl = document.getElementById("locBtn");
  if (locBtnEl) locBtnEl.addEventListener("click", function () { paintZones(); openPanel(locDrawer); });
  scrim.addEventListener("click", closePanels);
  document.getElementById("toStep2").addEventListener("click", function () { setStep(2); paintBill(); refreshSend(); });
  var b1 = document.getElementById("back1"); if (b1) b1.addEventListener("click", function () { setStep(1); });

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

  /* ---------- المنيو الحيّ (لو صاحب المطعم عدّل حاجة من لوحة التحكم) ---------- */
  var CFG = window.HSN_CONFIG || {};
  var API = String(CFG.api || "").replace(/\/+$/, "");
  var DEL = { perKm: 10, min: 15 };
  var shopNote = "";
  var shopClosed = false;

  function revalidateCart() {
    var byId = {}, changed = [], removed = 0;
    ITEMS.forEach(function (i) { byId[i.id] = i; });
    Object.keys(cart).forEach(function (k) {
      var it = byId[k];
      if (!it) { delete cart[k]; removed++; return; }
      if (Number(it.p) !== Number(cart[k].p) || String(it.n) !== String(cart[k].n)) {
        changed.push(it.n);
        cart[k].p = Number(it.p);
        cart[k].n = String(it.n);
      }
    });
    if (changed.length || removed) save();
    return { changed: changed, removed: removed };
  }

  function applyMenu(d) {
    if (!d || !d.items || !d.cats || !d.items.length) return;
    var onCats = d.cats.filter(function (c) { return c.on !== false; });
    var ok = {};
    onCats.forEach(function (c) { ok[c.id] = 1; });
    var newItems = d.items.filter(function (i) { return i.on !== false && ok[i.c]; })
      .map(function (i) { return { id: i.id, c: i.c, n: i.n, p: i.p, img: i.img }; });
    if (!newItems.length) return;
    CATS = onCats.map(function (c) { return { id: c.id, label: c.label }; });
    ITEMS = newItems;
    if (d.zones && d.zones.length) {
      var zs = d.zones.filter(function (z) { return z.on !== false; });
      if (zs.length) ZONES = zs.map(function (z) { return { id: z.id, name: z.name, fee: z.fee, ph: 1 }; });
    }
    var ch = revalidateCart();
    save();
    if (ch.changed.length) toast("الأسعار اتحدّثت: " + ch.changed.slice(0, 2).join("، ") + (ch.changed.length > 2 ? " وغيرها" : "") + " — راجع السلة قبل ما تطلب");
    if (ch.removed) toast("أصناف اتشالت من المنيو (" + ch.removed + ") — اتشالت من سلتك");
    if (zone && !ZONES.some(function (z) { return z.id === zone.id; })) zone = null;
    if (d.settings) {
      DEL.perKm = Number(d.settings.deliveryPerKm) || 10;
      DEL.min = Number(d.settings.deliveryMin) || 15;
    }
    shopNote = (d.settings && d.settings.note) || "";
    shopClosed = !!(d.settings && d.settings.closed);
  }

  function syncMenu() {
    if (!API) return;
    fetch(API + "/api/menu", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.items || !d.items.length) return;
        applyMenu(d);
        paintZones(); paintCart(); route(); afterRender();
        if (shopClosed) toast("المطعم مقفول مؤقتاً — الطلبات هتتراجع مع المطعم");
      })
      .catch(function () {});
  }

  function afterRender() {
    var v = document.getElementById("view");
    if (v && shopNote) {
      var old = v.querySelector(".shop-note");
      if (old) old.remove();
      var p = document.createElement("p");
      p.className = "shop-note";
      p.style.cssText = "margin:10px 16px 0;padding:10px 12px;border-radius:12px;background:#fff7e6;border:1px solid #f0dfb8;font-size:13.5px;line-height:1.6";
      p.textContent = shopNote;
      v.insertBefore(p, v.firstChild);
    }
    if (API && (location.hash || "").indexOf("track") > -1) {
      var last = null;
      try { last = JSON.parse(localStorage.getItem(ORDER_KEY) || "null"); } catch (e) { last = null; }
      var card = document.querySelector(".track-card");
      if (last && last.no && card && !card.querySelector(".live-st")) {
        var el = document.createElement("p");
        el.className = "live-st";
        el.style.cssText = "margin:10px 0 0;font-size:13px;font-weight:600;color:#1f6f4a";
        el.textContent = "بنحدّث حالة الطلب…";
        card.appendChild(el);
        fetch(API + "/api/track?code=" + encodeURIComponent(last.no))
          .then(function (r) { return r.json(); })
          .then(function (d) {
            if (!d || !d.found) {
              el.style.color = "#b26a00";
              el.textContent = "الطلب لسه ما وصلش للمطعم — كلّم المطعم على التليفون.";
              return;
            }
            var map = { new: "المطعم استلم طلبك", cooking: "طلبك بيتحضر", ready: "طلبك جاهز", done: "تم التسليم", cancel: "الطلب اتلغى" };
            el.textContent = "حالة الطلب دلوقتي: " + (map[d.status] || d.status);
          })
          .catch(function () { el.remove(); });
      }
    }
  }

  /* ---------- boot ---------- */
  function syncTopbarHeight() {
    if (topbar) document.documentElement.style.setProperty("--tb-h", topbar.offsetHeight + "px");
  }
  syncTopbarHeight();
  window.addEventListener("resize", syncTopbarHeight);
  paintZones();
  paintCart();
  window.addEventListener("hashchange", function () { route(); afterRender(); });
  route();
  afterRender();
  syncMenu();
})();
