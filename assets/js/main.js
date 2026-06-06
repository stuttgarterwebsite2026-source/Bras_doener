/* =====================================================================
   BRA'S – main.js
   Steuerung: Sprache (DE/EN), Menü-Rendering, Live-Öffnungsstatus,
   Navigation/Hamburger, Cookie-Banner, Rechts-Modals, Scroll-Effekte.
   ===================================================================== */
(function () {
  "use strict";

  var LS_LANG = "bras_lang";
  var LS_COOKIE = "bras_cookie_consent";
  var DEFAULT_LANG = "de";

  var state = { lang: DEFAULT_LANG };

  /* ---------- Helpers ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function t(key) {
    var dict = window.TRANSLATIONS[state.lang] || {};
    return dict[key] != null ? dict[key] : key;
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------- i18n ---------- */
  function applyTranslations() {
    document.documentElement.lang = state.lang;

    $all("[data-i18n]").forEach(function (node) {
      node.textContent = t(node.getAttribute("data-i18n"));
    });
    $all("[data-i18n-html]").forEach(function (node) {
      node.innerHTML = t(node.getAttribute("data-i18n-html"));
    });
    $all("[data-i18n-attr]").forEach(function (node) {
      // Format: "attr:key, attr2:key2"
      node.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) node.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });

    // <title> & meta description
    document.title = t("meta.title");
    var md = $('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.description"));

    // Lang toggles active state
    $all("[data-lang-btn]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === state.lang);
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-btn") === state.lang ? "true" : "false");
    });
  }

  function setLanguage(lang) {
    if (lang !== "de" && lang !== "en") lang = DEFAULT_LANG;
    state.lang = lang;
    try { localStorage.setItem(LS_LANG, lang); } catch (e) {}
    applyTranslations();
    renderMenu();
    renderHours();
    renderFooterHours();
    refreshOpenModal();
  }

  /* ---------- Menu rendering ---------- */
  // Kategorien, die auf großen Screens breiter dargestellt werden (lange Listen)
  var WIDE = { pizza: "span-2", pasta: "span-2" };

  function priceTag(price) {
    return el("span", "dish-price", price + " €");
  }

  function dishNode(item, lang) {
    var dish = el("div", "dish");

    if (item.variants && item.variants.length) {
      var group = el("div", "variant-group");
      group.appendChild(el("span", "dish-name", item.name[lang]));
      item.variants.forEach(function (v) {
        var row = el("div", "variant");
        var label = el("span", "v-label", v.label[lang] + (v.note ? ' <span class="v-note">' + v.note[lang] + "</span>" : ""));
        var leader = el("span", "dish-leader");
        row.appendChild(label);
        row.appendChild(leader);
        row.appendChild(priceTag(v.price));
        group.appendChild(row);
      });
      dish.appendChild(group);
      return dish;
    }

    var row = el("div", "dish-row");
    var nameHtml = item.name[lang];
    if (item.flag) nameHtml += ' <span class="flag-check">[' + t("menu.checkNote") + "]</span>";
    var name = el("span", "dish-name", nameHtml);
    var leader = el("span", "dish-leader");
    row.appendChild(name);
    row.appendChild(leader);
    row.appendChild(priceTag(item.price));
    dish.appendChild(row);

    if (item.note) dish.appendChild(el("div", "dish-note", item.note[lang]));
    return dish;
  }

  function renderMenu() {
    var grid = $("#menuGrid");
    if (!grid || !window.MENU_CATEGORIES) return;
    var lang = state.lang;
    grid.innerHTML = "";

    window.MENU_CATEGORIES.forEach(function (cat) {
      var card = el("article", "menu-card reveal" + (WIDE[cat.id] ? " " + WIDE[cat.id] : ""));
      card.id = "cat-" + cat.id;

      var head = el("div", "menu-card-head");
      head.appendChild(el("span", "cat-icon", cat.icon || "🍴"));
      head.appendChild(el("h3", null, cat.title[lang]));
      card.appendChild(head);

      if (cat.intro) card.appendChild(el("p", "cat-intro", cat.intro[lang]));

      cat.items.forEach(function (item) { card.appendChild(dishNode(item, lang)); });
      grid.appendChild(card);
    });

    observeReveals();
  }

  /* ---------- Opening hours / live status ---------- */
  // Liefert true, wenn jetzt geöffnet (berücksichtigt Öffnung über Mitternacht & 24h).
  function isOpenNow(now) {
    var hours = window.OPENING_HOURS;
    var day = now.getDay();
    var mins = now.getHours() * 60 + now.getMinutes();

    var today = hours[day];
    if (today) {
      if (today.type === "24h") return true;
      var close = Math.min(today.close, 1440); // Teil bis Mitternacht
      if (mins >= today.open && mins < close) return true;
    }
    // Übertrag vom Vortag (z. B. Mo 10–02 → Di 00–02)
    var prevDay = (day + 6) % 7;
    var prev = hours[prevDay];
    if (prev && prev.type !== "24h" && prev.close > 1440) {
      if (mins < prev.close - 1440) return true;
    }
    return false;
  }

  function dayLabel(d) { return t("days." + d); }

  function timeLabel(cfg) {
    if (!cfg) return "–";
    if (cfg.type === "24h") return t("hours.24h");
    return cfg.label[state.lang];
  }

  function renderHours() {
    var tbody = $("#hoursTable");
    if (!tbody || !window.OPENING_HOURS) return;
    tbody.innerHTML = "";

    var now = new Date();
    var todayIdx = now.getDay();
    var order = [1, 2, 3, 4, 5, 6, 0]; // Mo..So

    order.forEach(function (d) {
      var tr = el("tr");
      if (d === todayIdx) tr.className = "today";
      var dayTd = el("td", "day");
      dayTd.textContent = dayLabel(d);
      if (d === todayIdx) {
        var tag = el("span", "today-tag");
        tag.textContent = t("hours.today");
        dayTd.appendChild(tag);
      }
      var timeTd = el("td", "time");
      timeTd.textContent = timeLabel(window.OPENING_HOURS[d]);
      tr.appendChild(dayTd);
      tr.appendChild(timeTd);
      tbody.appendChild(tr);
    });

    // Status pills (Öffnungszeiten-Sektion + Kontakt-Sektion)
    var open = isOpenNow(now);
    var label = open ? t("hours.open") : t("hours.closed");
    ["#statusPill", "#statusPillSmall"].forEach(function (sel) {
      var pill = $(sel);
      if (!pill) return;
      var keepInline = pill.id === "statusPillSmall";
      pill.className = "status-pill " + (open ? "is-open" : "is-closed");
      if (keepInline) pill.style.margin = "0";
      pill.innerHTML = '<span class="live-dot"></span><span>' + label + "</span>";
    });
  }

  function renderFooterHours() {
    var box = $("#footerHours");
    if (!box || !window.OPENING_HOURS) return;
    box.innerHTML = "";
    var todayIdx = new Date().getDay();
    var order = [1, 2, 3, 4, 5, 6, 0];
    order.forEach(function (d) {
      var row = el("div", "f-hours-row" + (d === todayIdx ? " today" : ""));
      row.appendChild(el("span", null, dayLabel(d)));
      row.appendChild(el("span", null, timeLabel(window.OPENING_HOURS[d])));
      box.appendChild(row);
    });
  }

  /* ---------- Navbar scroll ---------- */
  function initNavbarScroll() {
    var nav = $("#navbar");
    if (!nav) return;
    function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 24); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile menu ---------- */
  function initMobileMenu() {
    var menu = $("#mobileMenu");
    var openBtn = $("#hamburger");
    var closeBtn = $("#mmClose");
    if (!menu || !openBtn) return;

    function open() {
      menu.classList.add("open");
      document.body.classList.add("no-scroll");
      openBtn.setAttribute("aria-expanded", "true");
    }
    function close() {
      menu.classList.remove("open");
      document.body.classList.remove("no-scroll");
      openBtn.setAttribute("aria-expanded", "false");
    }
    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    $all("a", menu).forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------- Language toggles ---------- */
  function initLangToggles() {
    $all("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () { setLanguage(btn.getAttribute("data-lang-btn")); });
    });
  }

  /* ---------- Cookie banner ---------- */
  function initCookie() {
    var banner = $("#cookieBanner");
    if (!banner) return;
    var consent = null;
    try { consent = localStorage.getItem(LS_COOKIE); } catch (e) {}
    if (!consent) {
      setTimeout(function () { banner.classList.add("show"); }, 700);
    }
    function decide(value) {
      try { localStorage.setItem(LS_COOKIE, value); } catch (e) {}
      banner.classList.remove("show");
    }
    var acc = $("#cookieAccept"), dec = $("#cookieDecline");
    if (acc) acc.addEventListener("click", function () { decide("accepted"); });
    if (dec) dec.addEventListener("click", function () { decide("declined"); });
  }

  /* ---------- Legal modals ---------- */
  var openModalKey = null;
  function openModal(key) {
    var overlay = $("#legalModal");
    if (!overlay) return;
    openModalKey = key;
    $("#legalModalTitle").textContent = t(key + ".title");
    $("#legalModalBody").innerHTML = t(key + ".body");
    overlay.classList.add("open");
    document.body.classList.add("no-scroll");
    overlay.setAttribute("aria-hidden", "false");
    var closeBtn = $("#legalModalClose");
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    var overlay = $("#legalModal");
    if (!overlay) return;
    openModalKey = null;
    overlay.classList.remove("open");
    document.body.classList.remove("no-scroll");
    overlay.setAttribute("aria-hidden", "true");
  }
  function refreshOpenModal() {
    if (!openModalKey) return;
    $("#legalModalTitle").textContent = t(openModalKey + ".title");
    $("#legalModalBody").innerHTML = t(openModalKey + ".body");
  }
  function initModals() {
    $all("[data-modal]").forEach(function (btn) {
      btn.addEventListener("click", function (e) { e.preventDefault(); openModal(btn.getAttribute("data-modal")); });
    });
    var overlay = $("#legalModal");
    if (overlay) {
      overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(); });
    }
    var closeBtn = $("#legalModalClose");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && openModalKey) closeModal(); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealObserver = null;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      $all(".reveal").forEach(function (n) { n.classList.add("in"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    $all(".reveal:not(.in)").forEach(function (n) { revealObserver.observe(n); });
  }

  /* ---------- Init ---------- */
  function init() {
    // Sprache aus localStorage
    var saved = DEFAULT_LANG;
    try { saved = localStorage.getItem(LS_LANG) || DEFAULT_LANG; } catch (e) {}
    state.lang = (saved === "en") ? "en" : "de";

    applyTranslations();
    renderMenu();
    renderHours();
    renderFooterHours();

    initNavbarScroll();
    initMobileMenu();
    initLangToggles();
    initCookie();
    initModals();
    observeReveals();

    // Jahr im Footer
    var yearEl = $("#footerYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Live-Status minütlich aktualisieren
    setInterval(renderHours, 60 * 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
