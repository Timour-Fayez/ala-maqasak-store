(function () {
  "use strict";
  var S = window.STORE, P = window.PRODUCTS, PG = window.PAGES;

  /* ---------- النصوص / UI text ---------- */
  var T = {
    ar: {
      nav_home: "الرئيسية", nav_shop: "المنتجات", nav_about: "من نحن", nav_contact: "تواصل معنا", nav_returns: "الاستبدال والاسترجاع",
      lang_btn: "English", menu: "القائمة", to_dark: "الوضع الداكن", to_light: "الوضع الفاتح",
      hero_kicker: "تشكيلة الشتا وصلت",
      hero_a: "الطبقة اللي", hero_b: "تكمّل لوكك",
      hero_sub: "هوديز شبابي وبناتي بقصّات مريحة وألوان مظبوطة. تختار، وتطلب على واتساب في دقيقة.",
      hero_cta: "تسوّق دلوقتي", hero_cta2: "اطلب على واتساب", sticker: "جديد",
      new_title: "وصل حديثًا", offers_title: "العروض", all_products: "كل المنتجات",
      cats_title: "اختار قسمك", boys: "شبابي", girls: "بناتي",
      boys_full: "هوديز شبابي", girls_full: "هوديز بناتي",
      boys_blurb: "قصّات أوفر سايز وزيب وهيفي ويت.", girls_blurb: "كروب وأوفر سايز وزيب بألوان هادية.",
      browse: "شوف القسم",
      how_title: "إزاي تطلب؟",
      steps: [
        ["اختار الهودي", "حدّد اللون والمقاس والكمية من صفحة المنتج."],
        ["دوس زر الطلب", "هيفتح واتساب أو ماسنجر برسالة جاهزة فيها تفاصيل طلبك."],
        ["أكّد معانا", "ابعت الرسالة وهنكلمك نأكد العنوان والتوصيل."]
      ],
      shop_title: "المنتجات", all: "الكل", count: "{n} منتج",
      home: "الرئيسية", crumb_shop: "المنتجات",
      sale: "خصم", is_new: "جديد", color: "اللون", size: "المقاس", qty: "الكمية", total: "الإجمالي",
      order_wa: "اطلب عبر واتساب", order_ms: "اطلب عبر ماسنجر",
      ms_hint: "الماسنجر مش بيقبل رسالة جاهزة، فبننسخ طلبك تلقائيًا. الصقه في المحادثة.",
      copied: "تم نسخ الطلب. الصقه في محادثة ماسنجر.", copy_failed: "اختار الرسالة وانسخها يدويًا.",
      details: "التفاصيل", related: "ممكن يعجبك كمان", not_found: "المنتج ده مش موجود.", back_shop: "ارجع للمنتجات",
      contact_title: "تواصل معنا", contact_sub: "أسرع طريقة للتواصل هي واتساب أو ماسنجر.",
      wa: "واتساب", ms: "ماسنجر", mail: "البريد الإلكتروني", follow: "تابعنا", open_chat: "ابدأ المحادثة",
      foot_pages: "الصفحات", foot_follow: "تابعنا", rights: "كل الحقوق محفوظة.",
      msg: { hi: "أهلاً، عايز أطلب:", p: "المنتج", c: "اللون", s: "المقاس", q: "الكمية", pr: "السعر", t: "الإجمالي", l: "رابط المنتج" }
    },
    en: {
      nav_home: "Home", nav_shop: "Shop", nav_about: "About", nav_contact: "Contact", nav_returns: "Exchange & returns",
      lang_btn: "العربية", menu: "Menu", to_dark: "Dark mode", to_light: "Light mode",
      hero_kicker: "Winter drop is here",
      hero_a: "The layer that", hero_b: "finishes your look",
      hero_sub: "Youth and girls hoodies in easy cuts and well-picked colours. Choose one and order on WhatsApp in a minute.",
      hero_cta: "Shop now", hero_cta2: "Order on WhatsApp", sticker: "NEW",
      new_title: "New arrivals", offers_title: "Offers", all_products: "All products",
      cats_title: "Pick your section", boys: "Youth", girls: "Girls",
      boys_full: "Youth hoodies", girls_full: "Girls hoodies",
      boys_blurb: "Oversized, zip and heavyweight cuts.", girls_blurb: "Cropped, oversized and zip in soft colours.",
      browse: "Browse",
      how_title: "How to order",
      steps: [
        ["Pick your hoodie", "Choose colour, size and quantity on the product page."],
        ["Press the order button", "WhatsApp or Messenger opens with a ready message holding your order."],
        ["Confirm with us", "Send it and we will contact you to confirm address and delivery."]
      ],
      shop_title: "Shop", all: "All", count: "{n} items",
      home: "Home", crumb_shop: "Shop",
      sale: "off", is_new: "NEW", color: "Colour", size: "Size", qty: "Quantity", total: "Total",
      order_wa: "Order via WhatsApp", order_ms: "Order via Messenger",
      ms_hint: "Messenger cannot take a pre-filled message, so your order is copied for you. Paste it into the chat.",
      copied: "Order copied. Paste it into the Messenger chat.", copy_failed: "Select the message and copy it manually.",
      details: "Details", related: "You may also like", not_found: "This product does not exist.", back_shop: "Back to shop",
      contact_title: "Contact us", contact_sub: "The fastest way to reach us is WhatsApp or Messenger.",
      wa: "WhatsApp", ms: "Messenger", mail: "Email", follow: "Follow us", open_chat: "Start chat",
      foot_pages: "Pages", foot_follow: "Follow us", rights: "All rights reserved.",
      msg: { hi: "Hi, I would like to order:", p: "Product", c: "Colour", s: "Size", q: "Quantity", pr: "Price", t: "Total", l: "Product link" }
    }
  };

  var lang = "ar";
  try { lang = localStorage.getItem("tabaqa-lang") || "ar"; } catch (e) {}
  if (lang !== "ar" && lang !== "en") lang = "ar";

  var theme = "";
  try { theme = localStorage.getItem("tabaqa-theme") || ""; } catch (e) {}
  function applyTheme() {
    if (theme === "dark" || theme === "light") document.documentElement.setAttribute("data-theme", theme);
    else document.documentElement.removeAttribute("data-theme");
  }
  function isDark() {
    if (theme) return theme === "dark";
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  applyTheme();

  var state = { pid: null, color: 0, size: null, qty: 1, view: "front" };
  var menuOpen = false;

  function t(k) { return T[lang][k]; }
  function L(o) { return (o && (o[lang] || o.ar)) || ""; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  function money(n) { return n.toLocaleString(lang === "ar" ? "ar-EG" : "en-US") + " " + L(S.currency); }
  function num(n) { return n.toLocaleString(lang === "ar" ? "ar-EG" : "en-US"); }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function brandHTML() {
    var n = L(S.name);
    return '<a class="brand" href="#home">' + esc(n) + "<b>.</b></a>";
  }

  /* ---------- صور مؤقتة: هودي SVG بأي لون ---------- */
  function lum(hex) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }
  function hoodieSVG(p, hex, view) {
    var ink = lum(hex) < 0.45 ? "#FFFFFF" : "#141414";
    var crop = p && p.fit === "crop";
    var zip = p && p.style === "zip";
    var b = crop ? 372 : 440;
    var st = 'stroke="#000" stroke-opacity=".28" stroke-width="2" stroke-linejoin="round"';
    var o = '<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(p ? L(p.name) : "hoodie") + '">';
    o += '<path d="M135 78 L62 112 L22 296 L74 308 L106 196 L106 ' + b + ' L294 ' + b + ' L294 196 L326 308 L378 296 L338 112 L265 78 Z" fill="' + hex + '" ' + st + "/>";
    o += '<path d="M22 296 L74 308 L68 334 L16 322 Z M378 296 L326 308 L332 334 L384 322 Z" fill="' + hex + '" ' + st + "/>";
    o += '<path d="M22 296 L74 308 L68 334 L16 322 Z M378 296 L326 308 L332 334 L384 322 Z" fill="#000" fill-opacity=".14"/>';
    o += '<rect x="106" y="' + (b - 26) + '" width="188" height="26" fill="#000" fill-opacity=".14" ' + st + "/>";
    if (view === "back") {
      o += '<path d="M138 80 C126 14 274 14 262 80 C250 106 150 106 138 80 Z" fill="' + hex + '" ' + st + "/>";
      o += '<path d="M200 98 L200 ' + (b - 26) + '" stroke="#000" stroke-opacity=".2" stroke-width="2" fill="none"/>';
      if (p && p.print) o += '<text x="200" y="210" text-anchor="middle" font-family="Lalezar,Impact,sans-serif" font-size="46" letter-spacing="3" fill="' + ink + '">' + esc(p.print) + "</text>";
    } else {
      o += '<path d="M138 80 C126 14 274 14 262 80 C258 118 228 148 200 148 C172 148 142 118 138 80 Z" fill="' + hex + '" ' + st + "/>";
      o += '<path d="M160 82 C156 46 244 46 240 82 C236 112 220 132 200 132 C180 132 164 112 160 82 Z" fill="#000" fill-opacity=".38"/>';
      if (zip) {
        o += '<path d="M200 136 L200 ' + (b - 26) + '" stroke="' + ink + '" stroke-opacity=".75" stroke-width="4" stroke-dasharray="3 4" fill="none"/>';
        o += '<rect x="194" y="150" width="12" height="22" fill="' + ink + '" fill-opacity=".9"/>';
      } else {
        o += '<path d="M186 140 L182 216 M214 140 L218 216" stroke="' + ink + '" stroke-opacity=".85" stroke-width="5" stroke-linecap="round" fill="none"/>';
        o += '<circle cx="182" cy="220" r="6" fill="' + ink + '"/><circle cx="218" cy="220" r="6" fill="' + ink + '"/>';
      }
      if (p && p.print && !zip) o += '<text x="200" y="262" text-anchor="middle" font-family="Lalezar,Impact,sans-serif" font-size="26" letter-spacing="3" fill="' + ink + '">' + esc(p.print) + "</text>";
      if (!crop) o += '<path d="M146 332 L254 332 L272 ' + (b - 40) + ' L128 ' + (b - 40) + ' Z" fill="#000" fill-opacity=".1" ' + st + "/>";
    }
    return o + "</svg>";
  }
  function art(p, ci, view) {
    var c = p.colors[ci || 0];
    if (c.image) return '<img class="photo' + (p.photoFit === "contain" ? " contain" : "") + '" src="' + esc(c.image) + '" alt="' + esc(L(p.name) + " - " + L(c)) + '" loading="lazy">';
    if (p.images && p.images.length) {
      var idx = view === "back" && p.images[1] ? 1 : 0;
      return '<img src="' + esc(p.images[idx]) + '" alt="' + esc(L(p.name)) + '" loading="lazy">';
    }
    return hoodieSVG(p, c.hex, view || "front");
  }

  /* ---------- مكوّنات ---------- */
  function badgesHTML(p) {
    var h = "";
    if (p.oldPrice) h += '<span class="badge sale">-' + num(Math.round((1 - p.price / p.oldPrice) * 100)) + "%</span>";
    if (p.isNew) h += '<span class="badge">' + t("is_new") + "</span>";
    return h ? '<div class="badges">' + h + "</div>" : "";
  }
  function priceHTML(p) {
    return '<div class="price"><span>' + money(p.price) + "</span>" + (p.oldPrice ? "<s>" + money(p.oldPrice) + "</s>" : "") + "</div>";
  }
  function cardHTML(p) {
    var dots = p.colors.map(function (c) { return '<i class="dot" style="background:' + c.hex + '"></i>'; }).join("");
    return '<a class="card" href="#p-' + p.id + '"><div class="tile ' + p.gender + '">' + badgesHTML(p) + art(p, 0) + "</div>" +
      "<h3>" + esc(L(p.name)) + "</h3>" + priceHTML(p) + '<div class="dots" aria-hidden="true">' + dots + "</div></a>";
  }
  function gridHTML(list) { return '<div class="grid">' + list.map(cardHTML).join("") + "</div>"; }

  /* ---------- الصفحات ---------- */
  function homeHTML() {
    var hero = P[0], hero2 = byId("g-01") || P[P.length - 1];
    var news = P.filter(function (p) { return p.isNew; }).slice(0, 4);
    var offers = P.filter(function (p) { return p.oldPrice; }).slice(0, 4);
    var boysP = P.filter(function (p) { return p.gender === "boys"; })[0], girlsP = P.filter(function (p) { return p.gender === "girls"; })[0];
    var h = '<section class="hero"><div class="wrap hero-grid"><div>' +
      '<span class="kicker">' + t("hero_kicker") + "</span>" +
      "<h1>" + t("hero_a") + " <em>" + t("hero_b") + "</em></h1>" +
      '<p class="sub">' + t("hero_sub") + "</p>" +
      '<div class="hero-actions"><a class="btn btn-blue" href="#shop">' + t("hero_cta") + '</a><a class="btn btn-wa" target="_blank" rel="noopener" href="' + waURL("") + '">' + t("hero_cta2") + "</a></div></div>" +
      '<div class="hero-art"><span class="sticker">' + t("sticker") + "</span>" +
      '<div class="tile ' + hero.gender + '">' + art(hero, 0) + "</div>" +
      '<div class="tile girls">' + art(hero2, 0) + "</div></div></div></section>";
    h += '<section class="section"><div class="wrap"><div class="section-head"><h2>' + t("new_title") + '</h2><a class="more" href="#shop">' + t("all_products") + "</a></div>" + gridHTML(news) + "</div></section>";
    h += '<section class="section" style="padding-top:0"><div class="wrap"><div class="section-head"><h2>' + t("cats_title") + '</h2></div><div class="cats">' +
      '<a class="cat boys" href="#shop-boys"><div><h3>' + t("boys_full") + "</h3><p>" + t("boys_blurb") + '</p><span class="go">' + t("browse") + "</span></div>" + hoodieSVG(boysP, "#1B1C20", "front") + "</a>" +
      '<a class="cat girls" href="#shop-girls"><div><h3>' + t("girls_full") + "</h3><p>" + t("girls_blurb") + '</p><span class="go">' + t("browse") + "</span></div>" + hoodieSVG(girlsP, "#E8E4DA", "front") + "</a>" +
      "</div></div></section>";
    if (offers.length) h += '<section class="section" style="padding-top:0"><div class="wrap"><div class="section-head"><h2>' + t("offers_title") + "</h2></div>" + gridHTML(offers) + "</div></section>";
    var steps = t("steps").map(function (s) { return '<div class="step"><h3>' + s[0] + "</h3><p>" + s[1] + "</p></div>"; }).join("");
    h += '<section class="section" style="padding-top:0"><div class="wrap"><div class="section-head"><h2>' + t("how_title") + '</h2></div><div class="steps">' + steps + "</div></div></section>";
    return h;
  }

  function shopHTML(filter) {
    var list = P.filter(function (p) { return !filter || p.gender === filter; });
    var tabs = [["", "all", "#shop"], ["boys", "boys_full", "#shop-boys"], ["girls", "girls_full", "#shop-girls"]].map(function (x) {
      return '<a class="tab" href="' + x[2] + '"' + ((filter || "") === x[0] ? ' aria-current="page"' : "") + ">" + (x[0] ? t(x[1]) : t("all")) + "</a>";
    }).join("");
    return '<div class="wrap section" style="padding-top:36px"><h1 class="page-title">' + (filter ? t(filter + "_full") : t("shop_title")) + "</h1>" +
      '<div class="tabs">' + tabs + '<span class="count">' + fmt(t("count"), { n: num(list.length) }) + "</span></div>" + gridHTML(list) + "</div>";
  }

  function orderText(p) {
    var m = T[S.orderLang === "en" ? "en" : "ar"].msg, c = p.colors[state.color];
    var cl = S.orderLang === "en" ? "en" : "ar", cur = S.currency[cl];
    var nf = function (n) { return n.toLocaleString(cl === "ar" ? "ar-EG" : "en-US") + " " + cur; };
    var link = location.href.split("#")[0] + "#p-" + p.id;
    return [m.hi, m.p + ": " + p.name[cl], m.c + ": " + c[cl], m.s + ": " + state.size, m.q + ": " + state.qty,
      m.pr + ": " + nf(p.price), m.t + ": " + nf(p.price * state.qty), m.l + ": " + link].join("\n");
  }
  function waURL(text) { return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text); }

  function productHTML(p) {
    if (!p) return '<div class="wrap empty"><p>' + t("not_found") + '</p><p style="margin-top:16px"><a class="btn" href="#shop">' + t("back_shop") + "</a></p></div>";
    if (state.pid !== p.id) {
      state.pid = p.id; state.color = 0; state.qty = 1; state.view = "front";
      state.size = p.sizes.indexOf("M") > -1 ? "M" : p.sizes[0];
    }
    var c = p.colors[state.color];
    var thumbs = c.image ? [] : ["front", "back"].map(function (v) {
      return '<button class="thumb" data-act="view" data-v="' + v + '" aria-pressed="' + (state.view === v) + '" aria-label="' + v + '"><div class="tile ' + p.gender + '">' + art(p, state.color, v) + "</div></button>";
    }).join("");
    var sw = p.colors.map(function (x, i) {
      return '<button class="sw" data-act="color" data-i="' + i + '" aria-pressed="' + (i === state.color) + '" aria-label="' + esc(L(x)) + '" title="' + esc(L(x)) + '"><i style="--c:' + x.hex + '"></i></button>';
    }).join("");
    var sz = p.sizes.map(function (s) { return '<button class="sz" data-act="size" data-s="' + s + '" aria-pressed="' + (s === state.size) + '">' + s + "</button>"; }).join("");
    var text = orderText(p);
    var rel = P.filter(function (x) { return x.gender === p.gender && x.id !== p.id; }).slice(0, 4);
    var backHref = p.gender === "boys" ? "#shop-boys" : "#shop-girls";
    return '<div class="wrap"><nav class="crumbs"><a href="#home">' + t("home") + '</a> / <a href="#shop">' + t("crumb_shop") + '</a> / <a href="' + backHref + '">' + t(p.gender + "_full") + "</a></nav>" +
      '<div class="pdp"><div class="gallery"><div class="tile main ' + p.gender + '">' + badgesHTML(p) + art(p, state.color, state.view) + '</div>' + (c.image ? "" : '<div class="thumbs">' + thumbs + "</div>") + "</div>" +
      '<div class="info"><h1>' + esc(L(p.name)) + "</h1>" + priceHTML(p) + '<p class="lead">' + esc(L(p.desc)) + "</p>" +
      '<div class="field"><div class="label">' + t("color") + " <span>" + esc(L(c)) + '</span></div><div class="swatches">' + sw + "</div></div>" +
      '<div class="field"><div class="label">' + t("size") + '</div><div class="sizes">' + sz + "</div></div>" +
      '<div class="field"><div class="label">' + t("qty") + '</div><div class="qty"><button data-act="dec" aria-label="-">−</button><output aria-live="polite">' + num(state.qty) + '</output><button data-act="inc" aria-label="+">+</button></div></div>' +
      '<div class="total"><span>' + t("total") + "</span><strong>" + money(p.price * state.qty) + "</strong></div>" +
      '<div class="order"><a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="' + waURL(text) + '">' + t("order_wa") + "</a>" +
      '<a class="btn btn-blue btn-block" data-act="ms" target="_blank" rel="noopener" href="' + esc(S.messenger) + '">' + t("order_ms") + '</a><p class="hint">' + t("ms_hint") + "</p></div>" +
      '<ul class="details" aria-label="' + t("details") + '">' + L(p.details ? { ar: p.details.ar.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""), en: p.details.en.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") } : {}) + "</ul>" +
      "</div></div>" +
      (rel.length ? '<section class="section" style="padding-top:8px"><div class="section-head"><h2>' + t("related") + "</h2></div>" + gridHTML(rel) + "</section>" : "") + "</div>";
  }

  function textPage(key) {
    var pg = PG[key];
    var body = (pg.body[lang] || pg.body.ar).map(function (s) { return "<p>" + esc(fmt(s, { days: num(S.returnDays) })) + "</p>"; }).join("");
    return '<div class="wrap section" style="padding-top:36px"><h1 class="page-title">' + L(pg.title) + '</h1><div class="prose">' + body + "</div></div>";
  }

  function contactHTML() {
    var so = S.socials;
    var links = Object.keys(so).map(function (k) { return '<a class="btn" target="_blank" rel="noopener" href="' + esc(so[k]) + '">' + k.charAt(0).toUpperCase() + k.slice(1) + "</a>"; }).join("");
    return '<div class="wrap section" style="padding-top:36px"><h1 class="page-title">' + t("contact_title") + '</h1><p class="lead" style="color:var(--muted);margin-bottom:28px;max-width:56ch">' + t("contact_sub") + "</p>" +
      '<div class="contact-grid">' +
      '<div class="box"><h3>' + t("wa") + '</h3><a class="ltr" style="font-weight:600;font-size:1.2rem" target="_blank" rel="noopener" href="' + waURL("") + '">' + esc(S.phoneDisplay) + '</a><a class="btn btn-wa" target="_blank" rel="noopener" href="' + waURL("") + '">' + t("open_chat") + "</a></div>" +
      '<div class="box"><h3>' + t("ms") + '</h3><p class="hint">Facebook Messenger</p><a class="btn btn-blue" target="_blank" rel="noopener" href="' + esc(S.messenger) + '">' + t("open_chat") + "</a></div>" +
      '<div class="box"><h3>' + t("follow") + '</h3><div class="links">' + links + "</div></div></div></div>";
  }

  /* ---------- الهيدر والفوتر ---------- */
  function headerHTML(route) {
    var cur = route.name === "product" ? "shop" : route.name;
    if (cur === "shop-boys" || cur === "shop-girls") cur = "shop";
    var items = [["home", "#home", "nav_home"], ["shop", "#shop", "nav_shop"], ["about", "#about", "nav_about"], ["returns", "#returns", "nav_returns"], ["contact", "#contact", "nav_contact"]];
    var nav = items.map(function (i) { return '<a href="' + i[1] + '"' + (cur === i[0] ? ' aria-current="page"' : "") + ">" + t(i[2]) + "</a>"; }).join("");
    var dark = isDark(), lbl = dark ? t("to_light") : t("to_dark");
    var icon = dark
      ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    return '<header class="site-header"><div class="wrap bar">' + brandHTML() +
      '<nav class="nav' + (menuOpen ? " open" : "") + '">' + nav + '<button class="lang" data-act="lang">' + t("lang_btn") + "</button></nav>" +
      '<button class="theme-btn" data-act="theme" aria-label="' + lbl + '" title="' + lbl + '">' + icon + "</button>" +
      '<button class="burger" data-act="menu" aria-label="' + t("menu") + '" aria-expanded="' + menuOpen + '"><span></span><span></span><span></span></button></div></header>';
  }
  function footerHTML() {
    var so = S.socials;
    var sl = Object.keys(so).map(function (k) { return '<li><a target="_blank" rel="noopener" href="' + esc(so[k]) + '">' + k.charAt(0).toUpperCase() + k.slice(1) + "</a></li>"; }).join("");
    return '<footer class="site-footer"><div class="wrap foot"><div>' + brandHTML() + "<p>" + esc(L(S.tagline)) + "</p></div>" +
      "<div><h4>" + t("foot_pages") + '</h4><ul><li><a href="#shop">' + t("nav_shop") + '</a></li><li><a href="#about">' + t("nav_about") + '</a></li><li><a href="#returns">' + t("nav_returns") + '</a></li><li><a href="#contact">' + t("nav_contact") + "</a></li></ul></div>" +
      "<div><h4>" + t("foot_follow") + "</h4><ul>" + sl + "</ul></div></div>" +
      '<div class="wrap copy">© ' + new Date().getFullYear() + " " + esc(L(S.name)) + ". " + t("rights") + "</div></footer>";
  }

  /* ---------- الراوتر ---------- */
  function parse() {
    var h = (location.hash || "").replace(/^#/, "") || "home";
    if (h.indexOf("p-") === 0) return { name: "product", id: h.slice(2) };
    return { name: h };
  }
  function mainHTML(r) {
    switch (r.name) {
      case "home": return homeHTML();
      case "shop": return shopHTML("");
      case "shop-boys": return shopHTML("boys");
      case "shop-girls": return shopHTML("girls");
      case "product": return productHTML(byId(r.id));
      case "about": return textPage("about");
      case "returns": return textPage("returns");
      case "contact": return contactHTML();
      default: return homeHTML();
    }
  }
  function titleFor(r) {
    var n = L(S.name), s = "";
    if (r.name === "product") { var p = byId(r.id); if (p) s = L(p.name); }
    else if (r.name === "shop") s = t("shop_title");
    else if (r.name === "shop-boys") s = t("boys_full");
    else if (r.name === "shop-girls") s = t("girls_full");
    else if (r.name === "about") s = L(PG.about.title);
    else if (r.name === "returns") s = L(PG.returns.title);
    else if (r.name === "contact") s = t("contact_title");
    return s ? s + " | " + n : n + " | " + L(S.tagline);
  }
  function render(scrollTop) {
    var r = parse();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = titleFor(r);
    var root = document.getElementById("app");
    var y = window.pageYOffset;
    root.innerHTML = headerHTML(r) + "<main>" + mainHTML(r) + "</main>" + footerHTML();
    window.scrollTo(0, scrollTop ? 0 : y);
  }

  /* ---------- أحداث ---------- */
  var toastTimer;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg; el.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("on"); }, 3600);
  }
  function copyText(text) {
    var done = function () { toast(t("copied")); };
    var fallback = function () {
      try {
        var ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        ok ? done() : toast(t("copy_failed"));
      } catch (e) { toast(t("copy_failed")); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) { if (menuOpen && e.target.closest(".nav a")) { menuOpen = false; } return; }
    var act = el.getAttribute("data-act"), p = byId(state.pid);
    if (act === "lang") {
      lang = lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("tabaqa-lang", lang); } catch (x) {}
      menuOpen = false; render(false);
    } else if (act === "theme") {
      theme = isDark() ? "light" : "dark";
      try { localStorage.setItem("tabaqa-theme", theme); } catch (x) {}
      applyTheme(); render(false);
    } else if (act === "menu") { menuOpen = !menuOpen; render(false); }
    else if (act === "color") { state.color = +el.getAttribute("data-i"); render(false); }
    else if (act === "size") { state.size = el.getAttribute("data-s"); render(false); }
    else if (act === "view") { state.view = el.getAttribute("data-v"); render(false); }
    else if (act === "inc") { state.qty = Math.min(10, state.qty + 1); render(false); }
    else if (act === "dec") { state.qty = Math.max(1, state.qty - 1); render(false); }
    else if (act === "ms" && p) { copyText(orderText(p)); }
  });
  window.addEventListener("hashchange", function () { menuOpen = false; render(true); });

  var app = document.getElementById("app");
  var toastEl = document.createElement("div");
  toastEl.id = "toast"; toastEl.className = "toast"; toastEl.setAttribute("role", "status");
  document.body.appendChild(toastEl);
  render(true);
})();
