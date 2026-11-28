/* =========================================================
   Obour Land — Redesign | main.js (vanilla JS, no deps)
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const PRODUCTS = window.OL_PRODUCTS || [];

  /* ---------------------------------------------------------
     1. Translations
  --------------------------------------------------------- */
  const dict = {
    ar: {
      "doc.title": "عبور لاند | تذوّق كل ما هو لذيذ",
      "top.msg": "منتجات ألبان طازجة يوميًا من قلب مصر",
      "nav.home": "الرئيسية", "nav.products": "منتجاتنا", "nav.about": "من نحن", "nav.milk": "اللبن",
      "nav.export": "التصدير", "nav.contact": "تواصل معنا", "nav.ir": "علاقات المستثمرين", "nav.categories": "الأقسام",
      "nav.catalog": "حمّل الكتالوج ↓",
      "mega.sub": "العلامات الفرعية", "mega.mafroda": "مفرودة", "mega.export": "تصدير",
      "s1.k": "رائدة صناعة الألبان في مصر", "s1.t": "تذوّق كل ما هو لذيذ",
      "s1.s": "تشكيلة واسعة من الجبن الأبيض والمطبوخ بطعم أصيل في كل لقمة — من مزارعنا إلى مائدتك.",
      "s2.k": "لبن عبور لاند", "s2.t": "لبن طبيعي 100%", "s2.s": "طازج ونقي، غني بالفيتامينات والمعادن، ومن غير أي مواد حافظة.", "s2.cta": "اعرف أكثر عن لبننا",
      "s3.k": "عصائر عبور لاند", "s3.t": "أفضل مشروب ليك", "s3.s": "عصائر منعشة بطعم الفاكهة الحقيقية — برتقال، مانجو، جوافة، كوكتيل وأكثر.", "s3.cta": "شوف العصائر",
      "hero.cta1": "اكتشف منتجاتنا", "hero.cta2": "تواصل معنا", "hero.products": "منتج", "hero.natural": "طبيعي",
      "mq.1": "طازج يوميًا", "mq.2": "بدون مواد حافظة", "mq.3": "صُنع في مصر", "mq.4": "غني بالفيتامينات",
      "cats.eyebrow": "أقسامنا", "cats.title": "اختار القسم اللي يناسبك",
      "cat.white": "الجبن الأبيض", "cat.processed": "الجبن المطبوخ", "cat.milk": "الألبان", "cat.juice": "العصائر", "cat.export": "التصدير",
      "cat.items": "منتج", "cat.see": "شوف المنتجات",
      "about.eyebrow": "من نحن؟", "about.title": "من المزرعة المصرية… إلى كل بيت",
      "about.lead": "عبور لاند رائدة صناعة الألبان في مصر. نقدّم منتجات طازجة ومغذية للعائلات، وندعم المزارعين المحليين، ونلتزم بممارسات مستدامة.",
      "about.p": "الابتكار والنزاهة ورفاهية المجتمع هي ما يحرّكنا في كل خطوة — من جمع اللبن وحتى وصوله لمائدتك.",
      "about.badge": "منتج في 5 أقسام", "about.visionT": "رؤيتنا", "about.missionT": "رسالتنا",
      "about.vision": "أن نصبح من المبتكرين الرواد في صناعة الألبان عالميًا، ونُبرز تراث مصر في الألبان، ونمكّن المزارعين المحليين.",
      "about.mission": "تقديم منتجات ألبان فاخرة منتجة محليًا، تضع الجودة والابتكار والاستدامة في المقدمة.",
      "stats.mj": "ألبان وعصائر", "stats.exp": "منتج للتصدير",
      "prod.eyebrow": "منتجاتنا", "prod.title": "اختار طعمك المفضل", "prod.search": "ابحث عن منتج…",
      "prod.empty": "مفيش منتجات مطابقة لبحثك.", "prod.more": "عرض المزيد", "prod.meta": "عرض {n} من {t} منتج",
      "prod.view": "عرض سريع", "f.all": "الكل", "f.allExport": "كل التصدير",
      "milk.eyebrow": "لبن عبور لاند", "milk.title": "غذاء صحي ولذيذ لكل يوم",
      "milk.f1": "لبن كامل الدسم", "milk.f1d": "قوام غني وطعم أصيل.", "milk.f2": "نقي وطازج", "milk.f2d": "من المزرعة مباشرة.",
      "milk.f3": "عبوة آمنة وسهلة", "milk.f3d": "تحفظ الطزاجة لآخر نقطة.", "milk.f4": "غني بالفيتامينات", "milk.f4d": "وبالمعادن لصحة أقوى.",
      "milk.f5": "لبن صحي", "milk.f5d": "مناسب للفطار وكل الوجبات.", "milk.f6": "بدون مواد حافظة", "milk.f6d": "طبيعي كما يجب أن يكون.",
      "feat.eyebrow": "الأكثر طلبًا", "feat.title": "منتجات مميزة",
      "exp.eyebrow": "التصدير", "exp.title": "الطعم المصري… حول العالم",
      "exp.lead": "نصدّر منتجاتنا عبر علامتين تجاريتين مخصصتين للأسواق الخارجية، بنفس معايير الجودة التي تعرفها.",
      "exp.lovely": "جبن فيتا وكريمي وعصائر بتشكيلة مختارة للأسواق العالمية.", "exp.garden": "أوسع تشكيلة من العصائر والألبان المنكّهة للتصدير.",
      "exp.cta": "تواصل مع فريق التصدير",
      "catalog.title": "كل منتجاتنا في كتالوج واحد", "catalog.sub": "حمّل الكتالوج الكامل واكتشف التشكيلة بالتفصيل.", "catalog.cta": "حمّل الكتالوج",
      "contact.eyebrow": "تواصل معنا", "contact.title": "يسعدنا نسمع منك", "contact.hotline": "الخط الساخن", "contact.address": "العنوان",
      "contact.addressV": "المنطقة الصناعية الأولى - شارع 3، العبور، القاهرة", "contact.phones": "خدمة العملاء", "contact.emails": "البريد الإلكتروني",
      "contact.sales": "المبيعات", "contact.export": "التصدير", "contact.hr": "الموارد البشرية", "contact.ir": "علاقات المستثمرين",
      "form.title": "ابعتلنا رسالة", "form.name": "الاسم", "form.email": "البريد الإلكتروني", "form.phone": "رقم الهاتف", "form.company": "الشركة",
      "form.msg": "رسالتك", "form.send": "إرسال الرسالة", "form.ok": "شكرًا! تم استلام رسالتك ✓", "form.err": "من فضلك اكمل الحقول المطلوبة بشكل صحيح",
      "footer.about": "عبور لاند للصناعات الغذائية — رائدة صناعة الألبان في مصر. تذوّق كل ما هو لذيذ.",
      "footer.cats": "الأقسام", "footer.links": "روابط", "footer.contact": "تواصل", "footer.rights": "جميع الحقوق محفوظة",
      "modal.order": "اطلب الآن",
      "desc.white-cheese": "جبن أبيض طري بقوام كريمي وطعم أصيل، مثالي للفطار والساندوتشات.",
      "desc.processed-cheese": "جبن مطبوخ ناعم يُفرد بسهولة، بنكهات متنوعة تحبها العيلة كلها.",
      "desc.milk": "لبن طازج غني بالفيتامينات والمعادن، بدون مواد حافظة.",
      "desc.juice": "عصير منعش بطعم الفاكهة الحقيقية لكل الأوقات.",
      "desc.export": "من تشكيلة التصدير — نفس جودة عبور لاند للأسواق العالمية.",
    },
    en: {
      "doc.title": "Obour Land | Taste Everything Delicious",
      "top.msg": "Fresh dairy every day, from the heart of Egypt",
      "nav.home": "Home", "nav.products": "Products", "nav.about": "About", "nav.milk": "Milk",
      "nav.export": "Export", "nav.contact": "Contact us", "nav.ir": "Investor Relations", "nav.categories": "Categories",
      "nav.catalog": "Download catalogue ↓",
      "mega.sub": "Sub-brands", "mega.mafroda": "Mafroda", "mega.export": "Export",
      "s1.k": "Egypt's leading dairy manufacturer", "s1.t": "Taste Everything Delicious",
      "s1.s": "A wide range of white and processed cheese with an authentic taste in every bite — from our farms to your table.",
      "s2.k": "Obour Land Milk", "s2.t": "100% Natural Milk", "s2.s": "Fresh and pure, enriched with vitamins and minerals, with no preservatives at all.", "s2.cta": "Discover our milk",
      "s3.k": "Obour Land Juice", "s3.t": "The Best Drink For You", "s3.s": "Refreshing juices with real fruit taste — orange, mango, guava, cocktail and more.", "s3.cta": "See juices",
      "hero.cta1": "Explore our products", "hero.cta2": "Contact us", "hero.products": "products", "hero.natural": "natural",
      "mq.1": "Fresh every day", "mq.2": "No preservatives", "mq.3": "Made in Egypt", "mq.4": "Rich in vitamins",
      "cats.eyebrow": "Our categories", "cats.title": "Pick the category for you",
      "cat.white": "White Cheese", "cat.processed": "Processed Cheese", "cat.milk": "Milk", "cat.juice": "Juice", "cat.export": "Export",
      "cat.items": "products", "cat.see": "See products",
      "about.eyebrow": "Who we are?", "about.title": "From Egyptian farms… to every home",
      "about.lead": "Obour Land is Egypt's leading dairy manufacturer. We deliver fresh, nutritious products to families, support local farmers and promote sustainable practices.",
      "about.p": "Innovation, integrity and community well-being drive every step — from collecting the milk to the moment it reaches your table.",
      "about.badge": "products in 5 categories", "about.visionT": "Vision", "about.missionT": "Mission",
      "about.vision": "To become a leading innovator in the global dairy industry, showcasing Egypt's dairy heritage and empowering local farmers.",
      "about.mission": "To provide premium, locally produced dairy products that prioritize quality, innovation and sustainability.",
      "stats.mj": "Milk & juice", "stats.exp": "Export products",
      "prod.eyebrow": "Our products", "prod.title": "Pick your favorite taste", "prod.search": "Search products…",
      "prod.empty": "No products match your search.", "prod.more": "Load more", "prod.meta": "Showing {n} of {t} products",
      "prod.view": "Quick view", "f.all": "All", "f.allExport": "All export",
      "milk.eyebrow": "Obour Land Milk", "milk.title": "A nourishing, delicious everyday drink",
      "milk.f1": "Full fat milk", "milk.f1d": "Rich texture, authentic taste.", "milk.f2": "Pure and fresh", "milk.f2d": "Straight from the farm.",
      "milk.f3": "Safe and easy", "milk.f3d": "Packed to stay fresh to the last drop.", "milk.f4": "Enriched", "milk.f4d": "With vitamins and minerals.",
      "milk.f5": "Healthy milk", "milk.f5d": "For breakfast and every meal.", "milk.f6": "No preservatives", "milk.f6d": "Natural, the way it should be.",
      "feat.eyebrow": "Best sellers", "feat.title": "Featured Products",
      "exp.eyebrow": "Export", "exp.title": "The Egyptian taste… worldwide",
      "exp.lead": "We export through two dedicated brands built for international markets — with the same quality you know.",
      "exp.lovely": "Feta, cream cheese and juices — a curated range for global markets.", "exp.garden": "Our widest export range of juices and flavored milk.",
      "exp.cta": "Contact our export team",
      "catalog.title": "All our products in one catalogue", "catalog.sub": "Download the full catalogue and explore the range in detail.", "catalog.cta": "Download catalogue",
      "contact.eyebrow": "Contact us", "contact.title": "We'd love to hear from you", "contact.hotline": "Hotline", "contact.address": "Address",
      "contact.addressV": "First Industrial Zone - Street 3, El Obour, Cairo", "contact.phones": "Customer service", "contact.emails": "Email",
      "contact.sales": "Sales", "contact.export": "Export", "contact.hr": "Human resources", "contact.ir": "Investor relations",
      "form.title": "Send us a message", "form.name": "Your name", "form.email": "Your email", "form.phone": "Phone number", "form.company": "Company",
      "form.msg": "Your message", "form.send": "Send message", "form.ok": "Thank you! Your message was received ✓", "form.err": "Please fill in the required fields correctly",
      "footer.about": "Obourland for Food Industries — Egypt's leading dairy manufacturer. Taste everything delicious.",
      "footer.cats": "Categories", "footer.links": "Links", "footer.contact": "Contact", "footer.rights": "All rights reserved",
      "modal.order": "Order now",
      "desc.white-cheese": "Soft white cheese with a creamy texture and authentic taste — perfect for breakfast and sandwiches.",
      "desc.processed-cheese": "Smooth processed cheese that spreads easily, in flavors the whole family loves.",
      "desc.milk": "Fresh milk enriched with vitamins and minerals, with no preservatives.",
      "desc.juice": "A refreshing juice with real fruit taste for every moment.",
      "desc.export": "From our export range — the same Obour Land quality for global markets.",
    },
  };

  const CATS = {
    "white-cheese": { c: "#123F8C", key: "cat.white" },
    "processed-cheese": { c: "#D99A00", key: "cat.processed" },
    milk: { c: "#1E5EFF", key: "cat.milk" },
    juice: { c: "#F2641E", key: "cat.juice" },
    export: { c: "#2E9B48", key: "cat.export" },
  };
  const colorOf = (p) => (p.sub === "lovely" ? "#E31E24" : CATS[p.cat].c);
  const tagOf = (p) => (p.sub === "lovely" ? "Lovely" : p.sub === "obour-garden" ? "Obour Garden" : t(CATS[p.cat].key));

  let lang = localStorage.getItem("ol-lang") || "ar";
  const t = (k) => (dict[lang] && dict[lang][k]) ?? dict.ar[k] ?? k;
  const nameOf = (p) => (lang === "ar" ? p.ar : p.en);
  const sizeOf = (p) => (lang === "ar" ? p.sizeAr : p.size);

  function splitWords(el) {
    el.innerHTML = el.textContent.trim().split(/\s+/)
      .map((w, i) => `<span class="word"><span style="--i:${i}">${w}</span></span>`).join(" ");
  }

  function applyLang(first = false) {
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t("doc.title");
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $$("[data-split]").forEach(splitWords);
    $("#langBtn").textContent = lang === "ar" ? "EN" : "ع";
    if (!first) {
      renderProducts(true);
      buildStrips();
      replaySlide();
      if (modal.classList.contains("is-open")) fillModal(false);
    }
    requestAnimationFrame(() => { movePill(); moveVmPill(); });
  }

  $("#langBtn").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    localStorage.setItem("ol-lang", lang);
    applyLang();
  });

  /* ---------------------------------------------------------
     2. Hero slider
  --------------------------------------------------------- */
  const hero = $(".hero");
  const slides = $$(".slide", hero);
  const dots = $$("#heroDots button");
  const SLIDE_MS = 6500;
  let current = 0;
  hero.style.setProperty("--dur", SLIDE_MS + "ms");

  function goTo(n) {
    n = (n + slides.length) % slides.length;
    if (n === current && slides[n].classList.contains("is-active")) return;
    const prev = slides[current];
    prev.classList.remove("is-active");
    prev.classList.add("is-leaving");
    setTimeout(() => prev.classList.remove("is-leaving"), 1200);
    current = n;
    slides[n].classList.add("is-active");
    hero.dataset.current = n;
    $("#slideNow").textContent = String(n + 1).padStart(2, "0");
    restartDots();
  }
  function restartDots() {
    dots.forEach((d, i) => {
      d.classList.remove("is-active");
      d.classList.toggle("is-done", i < current);
    });
    void hero.offsetWidth;
    if (document.body.classList.contains("loaded")) dots[current].classList.add("is-active");
  }
  function replaySlide() {
    const s = slides[current];
    s.classList.remove("is-active");
    void s.offsetWidth;
    s.classList.add("is-active");
  }

  dots.forEach((d, i) => {
    d.addEventListener("click", () => goTo(i));
    $("i", d).addEventListener("animationend", () => { if (!reduceMotion) goTo(current + 1); });
  });
  $("#nextSlide").addEventListener("click", () => goTo(current + 1));
  $("#prevSlide").addEventListener("click", () => goTo(current - 1));
  hero.addEventListener("mouseenter", () => hero.classList.add("is-paused"));
  hero.addEventListener("mouseleave", () => hero.classList.remove("is-paused"));

  let touchX = null;
  hero.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) goTo(current + ((dx < 0) === (root.dir === "ltr") ? 1 : -1));
    touchX = null;
  });

  // mouse parallax on the active slide layers
  if (finePointer && !reduceMotion) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    hero.addEventListener("mousemove", (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; });
    (function loop() {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      $$("[data-depth]", slides[current]).forEach((el) => {
        const d = +el.dataset.depth;
        el.style.transform = `translate3d(${cx * d * -36}px, ${cy * d * -36}px, 0)`;
      });
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------------------------------------------------
     3. Product catalogue
  --------------------------------------------------------- */
  const grid = $("#productsGrid");
  const PAGE = 12;
  const state = { filter: "all", sub: "", q: "", shown: PAGE };
  let filtered = PRODUCTS;

  const norm = (s) => s.toLowerCase()
    .replace(/[ً-ْ]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").trim();

  function computeFiltered() {
    const q = norm(state.q);
    filtered = PRODUCTS.filter((p) =>
      (state.filter === "all" || p.cat === state.filter) &&
      (!state.sub || p.sub === state.sub) &&
      (!q || norm(p.ar).includes(q) || norm(p.en).includes(q) || norm(p.size).includes(q))
    );
  }

  function cardHTML(p, i, delayIndex) {
    return `
      <article class="p-card tilt" style="--c:${colorOf(p)};--d:${(delayIndex % PAGE) * 0.045}s" data-i="${i}" tabindex="0" role="button" aria-label="${nameOf(p)}">
        <div class="p-card__media">
          <span class="p-card__tag">${tagOf(p)}</span>
          <img src="${p.img}" alt="${nameOf(p)}" loading="lazy" decoding="async" />
          <span class="p-card__view">${t("prod.view")}</span>
        </div>
        <div class="p-card__body">
          <div><h3>${nameOf(p)}</h3><small>${sizeOf(p)}</small></div>
          <span class="p-card__dot"></span>
        </div>
      </article>`;
  }

  function renderProducts(reset = true) {
    computeFiltered();
    const from = reset ? 0 : grid.children.length;
    const to = Math.min(state.shown, filtered.length);
    const html = filtered.slice(from, to).map((p, k) => cardHTML(p, from + k, k)).join("");
    if (reset) grid.innerHTML = html; else grid.insertAdjacentHTML("beforeend", html);
    $$(".p-card", grid).slice(from).forEach(bindTilt);
    $("#productsEmpty").classList.toggle("is-show", !filtered.length);
    $("#loadMore").hidden = to >= filtered.length;
    $("#productsMeta").textContent = filtered.length ? t("prod.meta").replace("{n}", to).replace("{t}", filtered.length) : "";
  }

  function setFilter(filter, sub = "") {
    state.filter = filter; state.sub = filter === "export" ? sub : ""; state.shown = PAGE;
    $$(".filter").forEach((b) => b.classList.toggle("is-active", b.dataset.filter === filter));
    $("#subfilters").classList.toggle("is-open", filter === "export");
    $$("#subfilters button").forEach((b) => b.classList.toggle("is-active", b.dataset.sub === state.sub));
    movePill();
    renderProducts(true);
  }

  function movePill() {
    const a = $(".filter.is-active"), pill = $("#filterPill");
    if (!a) return;
    Object.assign(pill.style, { width: a.offsetWidth + "px", height: a.offsetHeight + "px", left: a.offsetLeft + "px", top: a.offsetTop + "px" });
  }

  $("#filters").addEventListener("click", (e) => { const b = e.target.closest(".filter"); if (b) setFilter(b.dataset.filter); });
  $("#subfilters").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setFilter("export", b.dataset.sub); });
  $("#loadMore").addEventListener("click", () => { state.shown += PAGE; renderProducts(false); });
  let searchTimer;
  $("#search").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.q = e.target.value; state.shown = PAGE; renderProducts(true); }, 180);
  });
  grid.addEventListener("click", (e) => { const c = e.target.closest(".p-card"); if (c) openModal(filtered, +c.dataset.i); });
  grid.addEventListener("keydown", (e) => {
    const c = e.target.closest(".p-card");
    if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModal(filtered, +c.dataset.i); }
  });

  // any [data-go] element jumps to the catalogue with a filter
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-go]");
    if (!g) return;
    e.preventDefault();
    toggleMenu(false);
    $("#products").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    setTimeout(() => setFilter(g.dataset.go, g.dataset.sub || ""), 350);
  });

  /* ---------------------------------------------------------
     4. Featured strips (infinite marquee)
  --------------------------------------------------------- */
  const featuredIdx = (() => {
    const pick = [], byCat = {};
    PRODUCTS.forEach((p, i) => (byCat[p.cat + p.sub] = byCat[p.cat + p.sub] || []).push(i));
    const groups = Object.values(byCat);
    for (let r = 0; pick.length < 20; r++) groups.forEach((g) => { if (g[r * 2] !== undefined && pick.length < 20) pick.push(g[r * 2]); });
    return pick;
  })();

  function buildStrips() {
    const item = (i) => {
      const p = PRODUCTS[i];
      return `<button class="strip__item" style="--c:${colorOf(p)}" data-p="${i}"><img src="${p.img}" alt="" loading="lazy" decoding="async" /><span>${nameOf(p)} · ${sizeOf(p)}</span></button>`;
    };
    const halves = [featuredIdx.slice(0, 10), featuredIdx.slice(10)];
    ["#strip1", "#strip2"].forEach((id, k) => {
      const html = halves[k].map(item).join("");
      $(".strip__track", $(id)).innerHTML = html + html; // doubled for a seamless loop
    });
  }
  $(".featured").addEventListener("click", (e) => {
    const b = e.target.closest(".strip__item");
    if (b) openModal(PRODUCTS, +b.dataset.p);
  });

  /* ---------------------------------------------------------
     5. Quick-view modal
  --------------------------------------------------------- */
  const modal = $("#modal");
  let modalList = [], modalIdx = 0, lastFocus = null;

  function fillModal(animate = true) {
    const p = modalList[modalIdx];
    const img = $("#modalImg");
    $(".modal__box").style.setProperty("--c", colorOf(p));
    img.src = p.img; img.alt = nameOf(p);
    if (animate) { img.classList.remove("is-swap"); void img.offsetWidth; img.classList.add("is-swap"); }
    $("#modalTag").textContent = tagOf(p);
    $("#modalTitle").textContent = nameOf(p);
    $("#modalSize").textContent = sizeOf(p);
    $("#modalDesc").textContent = t("desc." + p.cat);
  }
  function openModal(list, i) {
    modalList = list; modalIdx = i; lastFocus = document.activeElement;
    fillModal();
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    setTimeout(() => $(".modal__close").focus(), 50);
  }
  function closeModal() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  const stepModal = (s) => { modalIdx = (modalIdx + s + modalList.length) % modalList.length; fillModal(); };
  $$("[data-close]", modal).forEach((el) => el.addEventListener("click", closeModal));
  $("#modalNext").addEventListener("click", () => stepModal(1));
  $("#modalPrev").addEventListener("click", () => stepModal(-1));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModal(); toggleMenu(false); }
    if (!modal.classList.contains("is-open")) return;
    const rtl = root.dir === "rtl";
    if (e.key === "ArrowLeft") stepModal(rtl ? 1 : -1);
    if (e.key === "ArrowRight") stepModal(rtl ? -1 : 1);
  });

  /* ---------------------------------------------------------
     6. Vision / mission tabs
  --------------------------------------------------------- */
  function moveVmPill() {
    const a = $(".vm__tabs .is-active"), pill = $(".vm__pill");
    pill.style.width = a.offsetWidth + "px"; pill.style.left = a.offsetLeft + "px";
  }
  $$(".vm__tabs button").forEach((b) => b.addEventListener("click", () => {
    $$(".vm__tabs button").forEach((x) => x.classList.toggle("is-active", x === b));
    $$(".vm__panes p").forEach((p, i) => p.classList.toggle("is-active", i === +b.dataset.vm));
    moveVmPill();
  }));

  /* ---------------------------------------------------------
     7. Reveal + counters
  --------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); revealObserver.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });
  $$("[data-reveal]").forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, suf = el.dataset.suffix || "";
    const dur = reduceMotion ? 1 : 1800, start = performance.now();
    const tick = (now) => {
      const p = clamp((now - start) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  }), { threshold: 0.5 });
  $$(".counter").forEach((el) => counterObserver.observe(el));

  /* ---------------------------------------------------------
     8. Tilt, magnetic buttons, custom cursor
  --------------------------------------------------------- */
  function bindTilt(el) {
    if (!finePointer || reduceMotion) return;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  }
  $$(".tilt").forEach(bindTilt);

  if (finePointer && !reduceMotion) {
    $$(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });

    document.body.classList.add("has-cursor");
    const cursor = $(".cursor"), dot = $(".cursor__dot"), ring = $(".cursor__ring");
    let mx = -100, my = -100, rx = mx, ry = my;
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx - 4}px, ${my - 4}px)`; });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      const s = ring.offsetWidth / 2;
      ring.style.transform = `translate(${rx - s}px, ${ry - s}px)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", (e) => {
      cursor.classList.toggle("is-hover", !!e.target.closest("a, button, .p-card, input, textarea, [role=button]"));
    });
  }

  /* ---------------------------------------------------------
     9. Scroll: header, progress, back-to-top, active link
  --------------------------------------------------------- */
  const header = $("#header"), progress = $("#scrollProgress"), toTop = $("#toTop"), ring = $("#toTopRing");
  let lastY = scrollY, ticking = false;
  function onScroll() {
    const y = scrollY, p = clamp(y / (document.documentElement.scrollHeight - innerHeight));
    progress.style.transform = `scaleX(${p})`;
    ring.style.strokeDashoffset = 132 - 132 * p;
    toTop.classList.toggle("is-visible", y > 700);
    header.classList.toggle("is-scrolled", y > 40);
    header.classList.toggle("is-hidden", y > lastY && y > 500 && !$("#mobileMenu").classList.contains("is-open"));
    lastY = y;
  }
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  addEventListener("resize", () => { movePill(); moveVmPill(); });
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  const navLinks = $$(".nav__link");
  const sectionObserver = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => sectionObserver.observe(s));

  /* ---------------------------------------------------------
     10. Mobile menu
  --------------------------------------------------------- */
  const burger = $("#burger"), menu = $("#mobileMenu");
  function toggleMenu(open) {
    burger.classList.toggle("is-open", open);
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
    document.body.classList.toggle("no-scroll", open);
  }
  burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("is-open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

  /* ---------------------------------------------------------
     11. Contact form (client-side validation only)
  --------------------------------------------------------- */
  const toast = $("#toast");
  let toastTimer;
  function showToast(msg, ok = true) {
    toast.textContent = msg;
    toast.style.background = ok ? "var(--green)" : "var(--red)";
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-show"), 3500);
  }
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    let valid = true;
    $$("input, textarea", form).forEach((f) => {
      const field = f.closest(".field");
      field.classList.remove("is-error");
      let bad = f.required && !f.value.trim();
      if (f.type === "email" && f.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)) bad = true;
      if (bad) { valid = false; void field.offsetWidth; field.classList.add("is-error"); }
    });
    if (!valid) return showToast(t("form.err"), false);
    form.reset();
    showToast(t("form.ok"));
  });

  /* ---------------------------------------------------------
     12. Init + preloader
  --------------------------------------------------------- */
  $("#year").textContent = new Date().getFullYear();
  applyLang(true);
  renderProducts(true);
  buildStrips();
  onScroll();

  const countEl = $("#preloaderCount"), bar = $("#preloaderBar");
  let shown = 0, pageLoaded = document.readyState === "complete";
  addEventListener("load", () => { pageLoaded = true; });
  setTimeout(() => { pageLoaded = true; }, 6000); // never block longer than 6s

  function finishLoading() {
    document.body.classList.add("loaded");
    document.body.classList.remove("is-loading");
    replaySlide();
    restartDots();
    movePill(); moveVmPill();
    setTimeout(() => $("#preloader") && $("#preloader").remove(), 1400);
  }
  if (reduceMotion) finishLoading();
  else (function load() {
    const target = pageLoaded ? 100 : 90;
    shown = Math.min(target, shown + (target - shown) * 0.07 + 0.4);
    countEl.textContent = Math.floor(shown);
    bar.style.width = shown + "%";
    if (shown >= 100) return setTimeout(finishLoading, 200);
    requestAnimationFrame(load);
  })();
})();
