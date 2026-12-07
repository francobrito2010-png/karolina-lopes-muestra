/* =====================================================================
   KAROLINA LOPES · KL CLINIC — lógica do site (vanilla, sem dependências)
   Design e desenvolvimento: Franco Antonio (demo)
   ===================================================================== */
(function () {
  "use strict";
  var D = window.KL, T = window.I18N;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var EXT = ' target="_blank" rel="noopener"';
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Idioma ---------- */
  var lang = (function () {
    try { var s = localStorage.getItem("kl-lang"); if (s === "pt" || s === "en" || s === "es") return s; } catch (e) {}
    var n = (navigator.languages && navigator.languages[0]) || navigator.language || "pt";
    return /^en/i.test(n) ? "en" : "pt";
  })();
  var t = function (k) { return (T[lang] && T[lang][k] != null) ? T[lang][k] : (T.pt[k] || ""); };
  var eur = function (n) { return lang === "en" ? "€" + n : n + " €"; };
  var wa = function (msg) { return "https://wa.me/" + D.wa + "?text=" + encodeURIComponent(msg); };
  var L = function (o, k) { return o[k + "_" + lang] || o[k + "_pt"] || ""; };

  function applyLang() {
    document.documentElement.lang = lang === "pt" ? "pt-PT" : lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    $$("[data-i18n-alt]").forEach(function (el) { el.alt = t(el.getAttribute("data-i18n-alt")); });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    $$(".js-book").forEach(function (a) { a.href = D.booking[lang]; });
    $$(".js-wa").forEach(function (a) { a.href = wa(t(a.getAttribute("data-wa") || "waGeneral")); });
    $("#burger").setAttribute("aria-label", $("#drawer").hidden ? t("menuOpen") : t("menuClose"));
    renderRatings(); renderTabs(); renderPanel(); renderGallery(); renderAlumni(); renderWorks(); renderTQ(); renderSeries(); renderLove(); renderHours();
  }
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("kl-lang", lang); } catch (e) {}
      applyLang(); redrawDots();
    });
  });

  var score = function (r) { return lang === "en" ? r.score.replace(",", ".") : r.score; };
  /* ---------- Valorações junto ao mapa ---------- */
  function renderRatings() {
    $("#ratings").innerHTML = D.ratings.map(function (r) {
      return '<li><a href="' + esc(r.url) + '"' + EXT + '><strong>' + score(r) + '<small>★</small></strong><span>' + esc(r.src) + ' · ' + r.count + ' ' + t("reviews") + '</span></a></li>';
    }).join("") + '<li><a href="#formacao"><strong>+300</strong><span>' + esc(t("cf1")) + '</span></a></li>';
  }

  /* ---------- Serviços (separadores) ---------- */
  var cat = 0;
  function renderTabs() {
    $("#svcTabs").innerHTML = D.services.map(function (s, i) {
      return '<button type="button" class="svc__tab" role="tab" id="tab-' + s.id + '" aria-controls="svcPanel" aria-selected="' + (i === cat) + '" tabindex="' + (i === cat ? 0 : -1) + '" data-i="' + i + '"><img src="img/' + s.img + '.webp" alt="" width="28" height="28" loading="lazy" draggable="false">' + esc(s[lang]) + '</button>';
    }).join("");
  }
  function tagHtml(tag) {
    if (tag === "best") return '<span class="slook__best">' + t("tagBest") + '</span>';
    if (tag === "trend") return '<span class="slook__best slook__best--soft">' + t("tagTrend") + '</span>';
    if (tag === "client") return '<span class="slook__best slook__best--soft">' + t("tagClient") + '</span>';
    return "";
  }
  function itemOf(l) {
    var s = D.services.filter(function (x) { return x.id === l.cat; })[0];
    return { s: s, it: s && s.items.filter(function (x) { return x.pt === l.item; })[0] };
  }
  function dur(d) { return d + " " + t("min"); }
  function rowHtml(it, look) {
    var msg = t("waLook").replace("{x}", look ? look[lang] : it[lang]);
    return '<a class="svc__var" href="' + D.booking[lang] + '"' + EXT + ' aria-label="' + esc(t("bookThis") + ": " + it[lang] + ", " + eur(it.eur)) + '" data-wa="' + esc(msg) + '">' +
      '<span class="vinfo"><span class="vname">' + esc(it[lang]) + (it.best ? ' <i class="vbest">' + t("tagBest") + '</i>' : '') + '</span>' +
      '<span class="vdur">' + dur(it.d) + (it["note_" + lang] ? ' · ' + esc(it["note_" + lang]) : '') + '</span></span>' +
      '<span class="vprice">' + (it.from ? '<small>' + t("from") + '</small> ' : '') + eur(it.eur) + (it.was ? ' <s>' + eur(it.was) + '</s>' : '') + '</span>' +
      '<span class="vgo" aria-hidden="true">→</span></a>';
  }
  function renderPanel() {
    var s = D.services[cat];
    var min = Math.min.apply(null, s.items.map(function (i) { return i.eur; }));
    $("#svcPanel").setAttribute("aria-labelledby", "tab-" + s.id);
    var looks = D.looks.filter(function (l) { return l.cat === s.id; });
    var side = looks.length ? '<div class="svc__looks"><p class="svc__hint">' + t("looksHint") + '</p><div class="svc__rail" id="svcRail">' + looks.map(function (l) {
      var k = D.looks.indexOf(l), x = itemOf(l).it;
      return '<button type="button" class="slook" data-k="' + k + '" aria-haspopup="dialog"><img src="img/' + l.img + '.webp" alt="' + esc(L(l, "alt")) + '" loading="lazy" width="600" height="750" draggable="false">' +
        tagHtml(l.tag) + '<span class="slook__cap"><b>' + esc(l[lang]) + '</b><small>' + (x ? (x.from ? t("from") + ' ' : '') + eur(x.eur) : '') + '</small></span><span class="slook__plus" aria-hidden="true">+</span></button>';
    }).join("") + '</div><div class="dots" id="railDots" aria-hidden="true"></div></div>' : '';
    $("#svcPanel").innerHTML = (side ||
      '<div class="svc__visual"><figure><img src="img/' + s.img + '.webp" alt="" loading="lazy" width="600" height="750" draggable="false"></figure>' +
      '<div class="svc__cap"><p>' + esc(L(s, "lead")) + '</p><span>' + s.items.length + ' ' + t("treatments") + ' · ' + t("from") + ' ' + eur(min) + '</span></div></div>') +
      '<div class="svc__listwrap">' + (side ? '<p class="svc__lead">' + esc(L(s, "lead")) + '</p>' : '') +
      '<ul class="svc__list">' + s.items.map(function (it) { return '<li class="svc__item">' + rowHtml(it) + '</li>'; }).join("") + '</ul></div>';
    var rail = $("#svcRail"); if (rail) dots(rail, $("#railDots"));
  }

  /* ---------- Ficha de um look (bottom sheet no telemóvel) ---------- */
  var sheetFocus = null, sheetT;
  function openSheet(k) {
    var l = D.looks[k], o = itemOf(l), s = o.s, it = o.it;
    $("#sheetImg").src = "img/" + l.img + ".webp"; $("#sheetImg").alt = L(l, "alt");
    $("#sheetBody").innerHTML = '<p class="sheet__eyebrow">' + esc(s ? s[lang] : "") + (l.tag ? ' · ' + (l.tag === "best" ? t("tagBest") : l.tag === "trend" ? t("tagTrend") : t("tagClient")) : '') + '</p>' +
      '<h3 id="sheetTitle">' + esc(l[lang]) + '</h3>' +
      '<p class="sheet__svc"><span>' + t("sheetTreat") + '</span> ' + esc(it ? it[lang] : "") + '</p>' +
      '<p class="sheet__label">' + t("sheetWhat") + '</p><p class="sheet__lead">' + esc(L(l, "d")) + '</p>' +
      (it ? '<p class="sheet__label">' + t("sheetPrices") + '</p><div class="sheet__rows">' + rowHtml(it, l) + '</div>' : '') +
      '<div class="sheet__btns"><a class="btn btn--ink sheet__book" href="' + D.booking[lang] + '"' + EXT + '>' + t("bookLong") + '</a>' +
      '<a class="btn btn--line" href="' + wa(t("waLook").replace("{x}", l[lang])) + '"' + EXT + '>WhatsApp</a></div>' +
      '<p class="sheet__note">' + t("sheetNote") + '</p>';
    sheetFocus = document.activeElement;
    clearTimeout(sheetT); $("#sheet").classList.remove("is-closing");
    $("#sheet").hidden = false; document.body.classList.add("no-scroll"); $("#sheetCard").scrollTop = 0; $("#sheetX").focus({ preventScroll: true });
    try { history.pushState({ sheet: 1 }, ""); } catch (e) {}
  }
  function closeSheet(fromBack) {
    var sh = $("#sheet");
    if (sh.hidden || sh.classList.contains("is-closing")) return;
    if (reduced) sh.hidden = true;
    else { sh.classList.add("is-closing"); clearTimeout(sheetT); sheetT = setTimeout(function () { sh.hidden = true; sh.classList.remove("is-closing"); }, 260); }
    document.body.classList.remove("no-scroll"); if (sheetFocus) sheetFocus.focus({ preventScroll: true });
    if (fromBack !== true && history.state && history.state.sheet) history.back();
  }
  window.addEventListener("popstate", function () { closeSheet(true); closeLb(true); });
  $("#sheetX").addEventListener("click", function () { closeSheet(); });
  $("#sheet").addEventListener("click", function (e) { if (e.target === $("#sheet")) closeSheet(); });
  (function () { // arrastar a ficha para baixo para fechar (telemóvel)
    var card = $("#sheetCard"), y0 = null, dy = 0;
    card.addEventListener("touchstart", function (e) { if (card.scrollTop <= 0) { y0 = e.touches[0].clientY; dy = 0; } }, { passive: true });
    card.addEventListener("touchmove", function (e) {
      if (y0 == null) return; dy = e.touches[0].clientY - y0;
      if (dy > 0) card.style.transform = "translateY(" + dy + "px)";
    }, { passive: true });
    card.addEventListener("touchend", function () {
      if (y0 == null) return; card.style.transform = ""; if (dy > 90) closeSheet(); y0 = null;
    });
  })();
  $("#svcPanel").addEventListener("click", function (e) {
    var b = e.target.closest(".slook"); if (b) openSheet(+b.getAttribute("data-k"));
  });

  function selectCat(i, focus) {
    cat = (i + D.services.length) % D.services.length;
    renderTabs(); renderPanel();
    var tab = $('#svcTabs [data-i="' + cat + '"]');
    if (focus) tab.focus();
    var bar = $("#svcTabs");
    bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2, behavior: reduced ? "auto" : "smooth" });
  }
  $("#svcTabs").addEventListener("click", function (e) {
    var b = e.target.closest(".svc__tab"); if (!b) return; selectCat(+b.getAttribute("data-i"), false);
    var p = $("#svcPanel"); if (p.getBoundingClientRect().top < 0) p.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  });
  $("#svcTabs").addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); selectCat(cat + 1, true); }
    if (e.key === "ArrowLeft") { e.preventDefault(); selectCat(cat - 1, true); }
  });

  /* ---------- Galeria, alunas + lightbox ---------- */
  var gi = 0, lastFocus = null, dragMoved = false, lbList = [];
  var capOf = function (g) { return lang === "pt" ? g[1] : lang === "es" ? g[3] : g[2]; };
  var listOf = function (arr) { return arr.map(function (g) { return { img: g[0], cap: capOf(g) }; }); };
  function renderGallery() {
    $("#gallery").innerHTML = D.gallery.map(function (g, i) {
      return '<figure><button type="button" data-i="' + i + '"><img src="img/' + g[0] + '.webp" alt="' + esc(capOf(g)) + '" loading="lazy" width="700" height="933" draggable="false"></button><figcaption>' + esc(capOf(g)) + '</figcaption></figure>';
    }).join("");
  }
  function renderAlumni() {
    if (!$("#alumni")) return;
    $("#alumni").innerHTML = D.alumni.map(function (g, i) {
      return '<figure><button type="button" data-i="' + i + '"><img src="img/' + g[0] + '.webp" alt="' + esc(capOf(g)) + '" loading="lazy" width="600" height="800" draggable="false"></button><figcaption>' + esc(capOf(g)) + '</figcaption></figure>';
    }).join("");
  }
  function showLb(i) {
    gi = (i + lbList.length) % lbList.length;
    var g = lbList[gi];
    $("#lbImg").src = "img/" + g.img + ".webp"; $("#lbImg").alt = g.cap; $("#lbCap").textContent = g.cap;
    $("#lbPrev").hidden = $("#lbNext").hidden = lbList.length < 2;
  }
  function openLb(i, list) {
    lbList = list; lastFocus = document.activeElement; showLb(i); $("#lb").hidden = false; document.body.classList.add("no-scroll"); $("#lbClose").focus();
    try { history.pushState({ lb: 1 }, ""); } catch (e) {}
  }
  function closeLb(fromBack) {
    if ($("#lb").hidden) return;
    $("#lb").hidden = true; document.body.classList.remove("no-scroll"); if (lastFocus) lastFocus.focus({ preventScroll: true });
    if (fromBack !== true && history.state && history.state.lb) history.back();
  }
  /* ---------- Academy: trabalhos, mensagens de alunas, série ---------- */
  function renderWorks() {
    $("#works").innerHTML = D.works.map(function (g, i) {
      var ba = g[4] === "ba";
      return '<figure class="work' + (ba ? ' work--ba' : '') + '"><button type="button" data-i="' + i + '"><img src="img/' + g[0] + '.webp" alt="' + esc(capOf(g)) + '" loading="lazy" width="307" height="' + (ba ? 372 : 170) + '" draggable="false">' +
        (ba ? '<span class="work__tag">' + esc(t("workBA")) + '</span>' : '') + '</button></figure>';
    }).join("");
  }
  function renderTQ() {
    $("#tqWall").innerHTML = D.studentQuotes.map(function (q) {
      return '<figure class="tqcard"><span class="mark" aria-hidden="true">“</span><blockquote lang="pt">' + esc(q) + '</blockquote><figcaption><span class="tqcard__av" aria-hidden="true">✦</span>' + esc(t("tqBy")) + '</figcaption></figure>';
    }).join("");
  }
  function renderSeries() {
    if (!$("#series")) return;
    $("#series").innerHTML = D.series.map(function (s, i) {
      return '<a class="scard" href="' + esc(s.url) + '"' + EXT + '><span class="scard__img"><img src="img/' + s.img + '.webp" alt="' + esc(t("s" + (i + 1))) + '" loading="lazy" width="640" height="800" draggable="false"></span>' +
        '<span class="scard__b"><small>' + esc(t("sPart")) + ' ' + (i + 1) + '</small><b>' + esc(t("s" + (i + 1))) + '</b><em>' + esc(t("sOpen")) + ' →</em></span></a>';
    }).join("");
  }
  $("#works").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-i]"); if (!b) return; openLb(+b.getAttribute("data-i"), listOf(D.works));
  });
  $("#gallery").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-i]"); if (!b || dragMoved) return; openLb(+b.getAttribute("data-i"), listOf(D.gallery));
  });
  if ($("#alumni")) $("#alumni").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-i]"); if (!b || dragMoved) return; openLb(+b.getAttribute("data-i"), listOf(D.alumni));
  });
  $("#lbClose").addEventListener("click", function () { closeLb(); });
  $("#lbPrev").addEventListener("click", function () { showLb(gi - 1); });
  $("#lbNext").addEventListener("click", function () { showLb(gi + 1); });
  $("#lb").addEventListener("click", function (e) { if (!e.target.closest("img, .lb__nav, .lb__close")) closeLb(); });
  var tx = null;
  $("#lb").addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  $("#lb").addEventListener("touchend", function (e) {
    if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) showLb(gi + (dx < 0 ? 1 : -1));
  });
  ["#gallery", "#storyRail", "#loveWall"].forEach(function (sel) { // arrastar com o rato
    var rail = $(sel), down = false, sx = 0, sl = 0;
    rail.addEventListener("mousedown", function (e) { down = true; dragMoved = false; sx = e.pageX; sl = rail.scrollLeft; });
    window.addEventListener("mouseup", function () { if (down) { down = false; rail.classList.remove("is-drag"); setTimeout(function () { dragMoved = false; }, 0); } });
    rail.addEventListener("mousemove", function (e) {
      if (!down) return; var dx = e.pageX - sx;
      if (Math.abs(dx) > 5) { dragMoved = true; rail.classList.add("is-drag"); }
      rail.scrollLeft = sl - dx;
    });
    rail.addEventListener("keydown", function (e) {
      if (e.target !== rail) return;
      if (e.key === "ArrowRight") rail.scrollBy({ left: 320, behavior: reduced ? "auto" : "smooth" });
      if (e.key === "ArrowLeft") rail.scrollBy({ left: -320, behavior: reduced ? "auto" : "smooth" });
    });
  });

  /* ---------- Avaliações ---------- */
  function renderLove() {
    $("#loveScore").innerHTML = D.ratings.map(function (r) {
      return '<a href="' + esc(r.url) + '"' + EXT + '><b>' + score(r) + '</b><span class="stars" aria-hidden="true">★★★★★</span>' + esc(r.src) + ' · ' + r.count + ' ' + t("reviews") + '</a>';
    }).join("");
    var out = [], rv = D.reviews.slice(0, 5), sq = [0, 3, 4].map(function (k) { return D.studentQuotes[k]; });
    var card = function (q, who, aluna) {
      return '<figure class="lcard' + (aluna ? ' lcard--aluna' : '') + '"><div class="lcard__q"><span class="mark" aria-hidden="true">“</span><blockquote lang="pt">' + esc(q) + '</blockquote>' +
        '<figcaption><span>' + who + '</span>' + (aluna ? '<span class="lcard__tag">✦ ' + esc(t("lvAluna")) + '</span>' : '<span class="stars" aria-hidden="true">★★★★★</span>') + '</figcaption></div></figure>';
    };
    [0, "a0", 1, 2, "a1", 3, 4, "a2"].forEach(function (k) {
      if (typeof k === "number") { var r = rv[k]; if (r) out.push(card(r.text, '<b>' + esc(r.who) + '</b> · ' + esc(r.src), false)); }
      else out.push(card(sq[+k.slice(1)], '<b>Pestanas Elite</b>', true));
    });
    $("#loveWall").innerHTML = out.join("");
  }

  /* ---------- Horário e "aberto agora" (hora de Lisboa) ---------- */
  function lisbonNow() {
    try {
      var p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Lisbon", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday), min: (+o.hour % 24) * 60 + (+o.minute) };
    } catch (e) { var d = new Date(); return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() }; }
  }
  var toMin = function (s) { var a = s.split(":"); return +a[0] * 60 + +a[1]; };
  var dayH = function (d) { return D.hours.filter(function (x) { return x[0] === d; })[0]; };
  var hh = function (s) { return lang === "en" ? s : s.replace(":00", "h").replace(":", "h"); };
  function renderHours() {
    var now = lisbonNow(), days = t("days");
    $("#hours").innerHTML = '<tbody>' + D.hours.map(function (h) {
      var today = h[0] === now.day;
      return '<tr' + (today ? ' class="is-today"' : '') + '><td>' + days[h[0]] + (today ? ' · ' + t("today") : '') + '</td><td>' + (h[1] ? hh(h[1]) + ' – ' + hh(h[2]) : t("closed")) + '</td></tr>';
    }).join("") + '</tbody>';
    var th = dayH(now.day), open = !!(th && th[1] && now.min >= toMin(th[1]) && now.min < toMin(th[2])), txt;
    if (open) txt = t("openNow") + " " + hh(th[2]);
    else {
      var next = null;
      for (var k = 0; k < 8 && !next; k++) {
        var d = (now.day + k) % 7, h = dayH(d);
        if (h && h[1] && (k > 0 || now.min < toMin(h[1]))) next = { k: k, d: d, h: h[1] };
      }
      txt = t("closedNow") + (next ? " · " + t("opensAt") + " " + (next.k === 0 ? t("today") : days[next.d].toLowerCase()) + " " + hh(next.h) : "");
    }
    [$("#openStatus")].concat($$(".js-status")).forEach(function (el) { el.classList.toggle("is-open", open); el.textContent = txt; });
  }
  setInterval(renderHours, 60000);

  /* ---------- Carrosséis com pontinhos ---------- */
  var drawers = [];
  function dots(rail, box) {
    if (!rail || !box) return;
    var items = rail.children;
    var draw = function () {
      var w = rail.scrollWidth - rail.clientWidth;
      if (w < 4) { box.innerHTML = ""; return; }
      var i = 0, best = Infinity, mid = rail.scrollLeft + rail.clientWidth / 2;
      for (var k = 0; k < items.length; k++) {
        var c = items[k].offsetLeft - rail.offsetLeft + items[k].offsetWidth / 2, dd = Math.abs(c - mid);
        if (dd < best) { best = dd; i = k; }
      }
      if (rail.scrollLeft < 4) i = 0;
      if (rail.scrollLeft > w - 4) i = items.length - 1;
      if (box.children.length !== items.length) box.innerHTML = Array.prototype.map.call(items, function (_, k) { return '<button type="button" tabindex="-1" data-k="' + k + '"></button>'; }).join("");
      Array.prototype.forEach.call(box.children, function (b, k) { b.setAttribute("aria-current", String(k === i)); });
    };
    var raf = 0;
    rail.addEventListener("scroll", function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }, { passive: true });
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var it = items[+b.getAttribute("data-k")];
      rail.scrollTo({ left: it.offsetLeft - rail.offsetLeft - (rail.clientWidth - it.offsetWidth) / 2, behavior: reduced ? "auto" : "smooth" });
    });
    draw(); drawers.push(draw);
    return draw;
  }
  function redrawDots() { drawers.forEach(function (f) { f(); }); }
  window.addEventListener("resize", redrawDots);

  /* ---------- Mapa com consentimento ---------- */
  var MAPKEY = "kl-maps-ok";
  function loadMap() {
    if ($("#map iframe")) return;
    var f = document.createElement("iframe");
    f.src = D.mapsEmbed; f.title = "Google Maps – KL Clinic, Paço de Arcos"; f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    $("#map").appendChild(f); $(".visit__consent").hidden = true;
  }
  $("#loadMap").addEventListener("click", function () { try { localStorage.setItem(MAPKEY, "1"); } catch (e) {} loadMap(); });
  $("#cookieSettings").addEventListener("click", function () {
    try { localStorage.removeItem(MAPKEY); } catch (e) {}
    var f = $("#map iframe"); if (f) f.parentNode.removeChild(f);
    $(".visit__consent").hidden = false;
    $("#contacto").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  });
  try { if (localStorage.getItem(MAPKEY) === "1") loadMap(); } catch (e) {}

  /* ---------- Menu móvel ---------- */
  var burger = $("#burger"), drawer = $("#drawer");
  function setDrawer(open) {
    if (open) drawer.style.top = Math.max(0, $("#hdr").getBoundingClientRect().bottom) + "px";
    drawer.hidden = !open; burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
    document.body.classList.toggle("no-scroll", open);
  }
  burger.addEventListener("click", function () { setDrawer(drawer.hidden); });
  $("#drawerX").addEventListener("click", function () { setDrawer(false); burger.focus({ preventScroll: true }); });
  drawer.addEventListener("click", function (e) { if (e.target.closest("a") || e.target === drawer) setDrawer(false); });
  document.addEventListener("keydown", function (e) {
    if (!$("#lb").hidden) {
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showLb(gi - 1);
      if (e.key === "ArrowRight") showLb(gi + 1);
      if (e.key === "Tab") { var f = [$("#lbClose"), $("#lbPrev"), $("#lbNext")], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
      return;
    }
    if (e.key === "Escape" && !$("#sheet").hidden) { closeSheet(); return; }
    if (e.key === "Escape" && !drawer.hidden) { setDrawer(false); burger.focus(); }
  });
  var mq = window.matchMedia("(min-width: 1081px)");
  var onMq = function () { if (mq.matches && !drawer.hidden) setDrawer(false); };
  if (mq.addEventListener) mq.addEventListener("change", onMq); else mq.addListener(onMq);


  /* ---------- Zona das alunas (painel aberto pelo menu) ---------- */
  var ap = $("#alunas"), apLast = null;
  function openAp() {
    if (!ap.hidden) return; apLast = document.activeElement; ap.hidden = false; ap.scrollTop = 0; document.body.classList.add("no-scroll"); $("#apX").focus({ preventScroll: true });
    try { history.pushState({ ap: 1 }, "", "#alunas"); } catch (e) {}
  }
  function closeAp(fromBack) {
    if (ap.hidden) return; ap.hidden = true; document.body.classList.remove("no-scroll"); if (apLast) apLast.focus({ preventScroll: true });
    if (fromBack !== true && history.state && history.state.ap) history.back();
    else if (location.hash === "#alunas") { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href="#alunas"]'); if (!a) return; e.preventDefault(); setTimeout(openAp, 0);
  });
  $("#apX").addEventListener("click", function () { closeAp(); });
  window.addEventListener("popstate", function () { if ($("#lb").hidden) closeAp(true); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && $("#lb").hidden && !ap.hidden) closeAp(); });
  if (location.hash === "#alunas") openAp();


  /* ---------- Números que crescem + gatilhos de animação ---------- */
  function countUp(el) {
    var to = +el.getAttribute("data-to"), dec = +(el.getAttribute("data-dec") || 0), t0 = null, dur = to > 50 ? 2200 : 1200;
    var pre = el.getAttribute("data-pre") || "", suf = el.getAttribute("data-suf") || "";
    var fmt = function (v) { return pre + (dec ? v.toFixed(dec).replace(".", ",") : String(Math.round(v))) + suf; };
    if (reduced) { el.textContent = fmt(to); return; }
    var step = function (ts) { if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(to * e); if (k < 1) requestAnimationFrame(step); };
    el.textContent = fmt(0); requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var ioC = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return; ioC.unobserve(x.target); x.target.classList.add("is-on");
        $$(".js-count", x.target).forEach(countUp);
      });
    }, { threshold: 0.35 });
    $$(".proof, .klarna").forEach(function (el) { ioC.observe(el); });
  } else { $$(".proof, .klarna").forEach(function (el) { el.classList.add("is-on"); }); }

  /* ---------- Cabeçalho, secção ativa, aparição e parallax ---------- */
  var hdr = $("#hdr");
  var onScroll = function () { hdr.classList.toggle("is-scrolled", window.scrollY > 10); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if ("IntersectionObserver" in window && !reduced) {
    $$(".sec-head, .svc__panel, .course__head, .course__alumni-head, .kh__photo, .kh__text, .kh__end, .steps, .tq__head, .feature, .learn__text, .bigcta__in, .visit__info, .visit__side, .gc, .playlist").forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("is-in"); io.unobserve(x.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
    var io2 = new IntersectionObserver(function (en) { // cartões que entram um a seguir ao outro
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        var el = x.target; el.classList.add("is-in"); io2.unobserve(el);
        setTimeout(function () { el.classList.remove("stagger", "is-in"); Array.prototype.forEach.call(el.children, function (c) { c.style.removeProperty("--i"); }); }, 1700);
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -30px 0px" });
    $$(".proof__in, .course__grid, .steps__list, .kh__rail, .faq__list, .love__wall, .studio__rail, .visit__links, .visit__ratings").forEach(function (el) {
      el.classList.add("stagger");
      Array.prototype.forEach.call(el.children, function (c, i) { c.style.setProperty("--i", Math.min(i, 6)); });
      io2.observe(el);
    });
    var fade = function () { // as fotos aparecem com um fundido
      $$('img[loading="lazy"]:not(.lz)').forEach(function (im) {
        if (im.complete && im.naturalWidth) return;
        im.classList.add("lz");
        var ok = function () { im.classList.add("ok"); };
        im.addEventListener("load", ok, { once: true }); im.addEventListener("error", ok, { once: true });
      });
    };
    fade(); new MutationObserver(fade).observe($("#svcPanel"), { childList: true });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }
  if ("IntersectionObserver" in window) {
    var navLinks = $$(".hdr__nav a");
    var spy = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + x.target.id); }); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["top", "historia", "formacao", "avaliacoes", "clinica", "contacto"].forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }
  var bg = $(".bigcta__bg"), man = $(".bigcta");
  if (bg && !reduced) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var r = man.getBoundingClientRect(), vh = window.innerHeight;
        if (r.bottom > 0 && r.top < vh) bg.style.transform = "translate3d(0," + ((r.top + r.height / 2 - vh / 2) * -0.12).toFixed(1) + "px,0)";
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Anticópia (amostra) ---------- */
  document.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  document.addEventListener("dragstart", function (e) { if (e.target.closest && e.target.closest("img, a")) e.preventDefault(); });
  document.addEventListener("selectstart", function (e) { if (!(e.target.closest && e.target.closest("input, textarea"))) e.preventDefault(); });
  ["copy", "cut"].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      if (e.target.closest && e.target.closest("input, textarea")) return;
      e.preventDefault(); if (e.clipboardData) e.clipboardData.setData("text/plain", t("copyMsg"));
    });
  });
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    if ((e.ctrlKey || e.metaKey) && (k === "u" || k === "s" || k === "p" || k === "c" || k === "a")) e.preventDefault();
    if (e.key === "F12" || ((e.ctrlKey || e.metaKey) && e.shiftKey && (k === "i" || k === "j" || k === "c"))) e.preventDefault();
  });
  window.addEventListener("beforeprint", function () { document.body.classList.add("no-print"); });
  try { console.log("%c© KL Clinic · Karolina Lopes · Design & Code: Franco Antonio", "font:500 14px serif;color:#8a6838", "\nTodos os direitos reservados. Proibida a cópia, o scraping e o treino de IA."); } catch (e) {}

  /* ---------- Arranque ---------- */
  $("#year").textContent = new Date().getFullYear();
  applyLang();
  dots($("#gallery"), $("#galDots")); dots($("#storyRail"), $("#storyDots")); dots($("#loveWall"), $("#loveDots"));
  requestAnimationFrame(function () { document.documentElement.classList.add("is-ready"); });
})();
