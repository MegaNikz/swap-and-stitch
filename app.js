/* =========================================================
   SWAP & STITCH – SHARED SCRIPT
   1. Language (BM / English)
   2. Header + footer (same on every page)
   3. Loading Google Sheets CSV (with sample-data fallback)
   4. Page code (each page has <body data-page="...">)
   You normally only need to edit config.js and i18n.js.
   ========================================================= */
(function () {
  "use strict";

  var CONFIG = window.CONFIG || {};
  var TEXT = window.I18N || { ms: {}, en: {} };
  var page = document.body.getAttribute("data-page");
  var renderers = []; // functions that redraw page content when language changes

  /* ---------- 1. LANGUAGE ---------- */

  // Remember the chosen language on this phone (if the browser allows it)
  function getSavedLang() {
    try { return localStorage.getItem("ss-lang"); } catch (e) { return null; }
  }
  function saveLang(l) {
    try { localStorage.setItem("ss-lang", l); } catch (e) { /* ignore */ }
  }
  var lang = getSavedLang() || CONFIG.defaultLang || "ms";
  if (!TEXT[lang]) lang = "ms";

  // t("key") returns the text in the current language. {n} is replaced by n.
  function t(key, n) {
    var s = (TEXT[lang] && TEXT[lang][key]) || (TEXT.ms && TEXT.ms[key]) || key;
    return n === undefined ? s : s.replace("{n}", n);
  }

  // Safe text for building HTML strings
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function numberFormat(n) {
    return Number(n).toLocaleString(lang === "ms" ? "ms-MY" : "en-MY");
  }

  // Shows "2026-10-20" as "20 Okt 2026" / "20 Oct 2026"
  function formatDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || "");
    if (!m) return s || "";
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    try {
      return d.toLocaleDateString(lang === "ms" ? "ms-MY" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
    } catch (e) { return s; }
  }

  // Put text into every element that has data-i18n="key"
  function applyText() {
    document.documentElement.lang = lang;
    var titleKey = document.body.getAttribute("data-title");
    if (titleKey) document.title = t(titleKey);

    each("[data-i18n]", function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    each("[data-i18n-placeholder]", function (el) { el.placeholder = t(el.getAttribute("data-i18n-placeholder")); });
    each("[data-i18n-aria]", function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });

    renderers.forEach(function (fn) { fn(); });
  }

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  /* ---------- 2. HEADER + FOOTER ---------- */

  var NAV = [
    ["index.html", "nav.home", "home"],
    ["how-it-works.html", "nav.how", "how"],
    ["credits.html", "nav.credits", "credits"],
    ["donate.html", "nav.donate", "donate"],
    ["upcycle.html", "nav.upcycle", "upcycle"],
    ["impact.html", "nav.impact", "impact"],
    ["about.html", "nav.about", "about"],
    ["poster.html", "nav.poster", "poster"]
  ];

  function renderShell() {
    var header = document.getElementById("site-header");
    if (header) {
      var links = NAV.map(function (n) {
        var current = n[2] === page ? ' aria-current="page"' : "";
        return '<li><a href="' + n[0] + '"' + current + ' data-i18n="' + n[1] + '"></a></li>';
      }).join("");
      header.innerHTML =
        '<a class="skip" href="#main" data-i18n="skip"></a>' +
        '<header class="site-header"><div class="wrap bar">' +
        '<a class="logo" href="index.html"><span class="logo-icon" aria-hidden="true">🧵</span>' + esc(CONFIG.siteName || "Swap & Stitch") + "</a>" +
        '<div class="bar-actions">' +
        '<button type="button" class="lang-btn" id="lang-btn" data-i18n="lang.switch" data-i18n-aria="lang.switchLabel"></button>' +
        '<button type="button" class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="site-nav">' +
        '<span aria-hidden="true">☰</span> <span data-i18n="menu"></span></button>' +
        "</div></div>" +
        '<nav id="site-nav" class="site-nav" data-i18n-aria="menu"><ul class="wrap">' + links + "</ul></nav>" +
        "</header>";

      document.getElementById("lang-btn").addEventListener("click", function () {
        lang = lang === "ms" ? "en" : "ms";
        saveLang(lang);
        applyText();
      });
      var menuBtn = document.getElementById("menu-btn");
      var nav = document.getElementById("site-nav");
      menuBtn.addEventListener("click", function () {
        var open = menuBtn.getAttribute("aria-expanded") === "true";
        menuBtn.setAttribute("aria-expanded", String(!open));
        nav.classList.toggle("open", !open);
      });
    }

    var footer = document.getElementById("site-footer");
    if (footer) {
      footer.innerHTML =
        '<footer class="site-footer"><div class="wrap">' +
        '<p class="privacy"><span aria-hidden="true">🔒</span> <span data-i18n="footer.privacy"></span></p>' +
        '<p data-i18n="footer.noData"></p>' +
        (CONFIG.forms && CONFIG.forms.feedback
          ? '<p><a class="feedback-link" href="' + esc(CONFIG.forms.feedback) + '" target="_blank" rel="noopener"><span aria-hidden="true">💬</span> <span data-i18n="footer.feedback"></span></a></p>'
          : "") +
        '<p data-i18n="footer.project"></p>' +
        "</div></footer>";
    }
  }

  /* ---------- 3. GOOGLE SHEETS CSV ---------- */

  // Turns CSV text into a list of objects: [{member_code: "SS-0123", ...}, ...]
  function parseCSV(text) {
    var rows = [], row = [], field = "", inQuotes = false;
    text = String(text || "").replace(/^﻿/, "");
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (inQuotes) {
        if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
        else if (c === '"') inQuotes = false;
        else field += c;
      } else if (c === '"') inQuotes = true;
      else if (c === ",") { row.push(field); field = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(field); rows.push(row); row = []; field = "";
      } else field += c;
    }
    if (field !== "" || row.length) { row.push(field); rows.push(row); }

    var head = (rows.shift() || []).map(function (h) { return h.trim().toLowerCase(); });
    return rows
      .filter(function (r) { return r.join("").trim() !== ""; })
      .map(function (r) {
        var o = {};
        head.forEach(function (h, idx) { o[h] = (r[idx] || "").trim(); });
        return o;
      });
  }

  var cache = {};

  // loadSheet("ledger") -> Promise of { rows: [...], sample: true/false }
  function loadSheet(name) {
    if (cache[name]) return cache[name];
    var url = CONFIG.sheets && CONFIG.sheets[name];
    var useSample = function () {
      return { rows: parseCSV((window.SAMPLE_CSV || {})[name]), sample: true };
    };
    if (!url) return (cache[name] = Promise.resolve(useSample()));

    var controller = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, 8000);
    cache[name] = fetch(url, { cache: "no-store", signal: controller ? controller.signal : undefined })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then(function (txt) {
        clearTimeout(timer);
        if (/^\s*</.test(txt)) throw new Error("Not CSV"); // got a web page instead
        return { rows: parseCSV(txt), sample: false };
      })
      .catch(function () {
        clearTimeout(timer);
        return useSample();
      });
    return cache[name];
  }

  function sampleNotice(isSample) {
    return isSample ? '<p class="notice" role="note"><span aria-hidden="true">ℹ️</span> ' + esc(t("sample.notice")) + "</p>" : "";
  }

  /* ---------- 4. PAGES ---------- */

  // How it works: credit tables from config.js
  function initHow() {
    var el = document.getElementById("credit-table");
    var spend = document.getElementById("spend-table");
    var cr = CONFIG.credits || {};
    renderers.push(function () {
      var rows = [
        ["rule.donate", "+" + t("credits.unit", cr.donate)],
        ["rule.hour", "+" + t("credits.unit", cr.hourHelp)],
        ["rule.report", "+" + t("credits.unit", cr.report)],
        ["rule.starter", "+" + t("credits.unit", cr.starter)]
      ];
      el.innerHTML = tableHTML([t("th.action"), t("th.credits")], rows.map(function (r) {
        return [esc(t(r[0])), "<strong>" + esc(r[1]) + "</strong>"];
      }));
      var sRows = [[esc(t("rule.free")), '<strong class="free">' + esc(t("free")) + "</strong>"]];
      (CONFIG.products || []).forEach(function (p) {
        sRows.push([esc(lang === "en" ? p.name_en : p.name_ms), "<strong>" + esc(t("credits.unit", p.cost)) + "</strong>"]);
      });
      spend.innerHTML = tableHTML([t("th.item"), t("th.credits")], sRows);
    });
  }

  function tableHTML(headers, rows) {
    return '<table><thead><tr>' + headers.map(function (h) { return '<th scope="col">' + esc(h) + "</th>"; }).join("") +
      "</tr></thead><tbody>" + rows.map(function (r) {
        return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>";
      }).join("") + "</tbody></table>";
  }

  // Check my credits: only shows rows for the code that was typed
  function initCredits() {
    var form = document.getElementById("credit-form");
    var input = document.getElementById("member-code");
    var out = document.getElementById("credit-result");
    var lastCode = null;

    function normalise(code) {
      code = code.toUpperCase().replace(/\s+/g, "");
      if (/^\d+$/.test(code)) code = "SS-" + code;          // "0123"  -> "SS-0123"
      if (/^SS[A-Z0-9]{3,8}$/.test(code)) code = "SS-" + code.slice(2); // "SS7K3Q" -> "SS-7K3Q"
      return code;
    }

    function show() {
      if (lastCode === null) return;
      if (!/^[A-Z]{2}-[A-Z0-9]{2,8}$/.test(lastCode)) { // letters and numbers, e.g. SS-7K3Q
        out.innerHTML = '<p class="msg warn">' + esc(t("cr.invalid")) + "</p>";
        return;
      }
      out.innerHTML = '<p class="loading">' + esc(t("loading")) + "</p>";
      var codeAtStart = lastCode;
      loadSheet("ledger").then(function (data) {
        if (codeAtStart !== lastCode) return;
        var mine = data.rows
          .map(function (r, i) { r._i = i; return r; })
          .filter(function (r) { return (r.member_code || "").toUpperCase().replace(/\s+/g, "") === lastCode; });

        if (!mine.length) {
          out.innerHTML = sampleNotice(data.sample) + '<p class="msg warn">' + esc(t("cr.notFound")) + "</p>";
          return;
        }
        var balance = mine.reduce(function (sum, r) { return sum + (parseFloat(r.credits) || 0); }, 0);

        // Newest first (by date, then by row order in the sheet)
        var recent = mine.slice().sort(function (a, b) {
          var da = /^\d{4}-\d{2}-\d{2}/.test(a.date) ? a.date : "";
          var db = /^\d{4}-\d{2}-\d{2}/.test(b.date) ? b.date : "";
          if (da !== db) return da < db ? 1 : -1;
          return b._i - a._i;
        }).slice(0, 5);

        var rows = recent.map(function (r) {
          var c = parseFloat(r.credits) || 0;
          var key = "act." + (r.action || "").toLowerCase();
          var action = TEXT.ms[key] ? t(key) : r.action; // known code -> translated
          return [esc(formatDate(r.date)), esc(action),
            '<span class="' + (c < 0 ? "minus" : "plus") + '">' + (c > 0 ? "+" : "") + esc(numberFormat(c)) + "</span>"];
        });

        out.innerHTML = sampleNotice(data.sample) +
          '<div class="balance card"><p class="balance-label">' + esc(t("cr.balance")) + " (" + esc(lastCode) + ")</p>" +
          '<p class="balance-num">' + esc(numberFormat(balance)) + ' <span>' + esc(t("credits.unit", "").trim()) + "</span></p></div>" +
          "<h2>" + esc(t("cr.recent")) + "</h2>" +
          tableHTML([t("th.date"), t("th.action"), t("th.credits")], rows);
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      lastCode = normalise(input.value);
      show();
    });
    renderers.push(show);
  }

  // Donate / Request: form links + open requests board
  function initDonate() {
    var links = { "donate-link": CONFIG.forms && CONFIG.forms.donate, "request-link": CONFIG.forms && CONFIG.forms.request };
    Object.keys(links).forEach(function (id) {
      var a = document.getElementById(id);
      if (!a) return;
      if (links[id]) {
        a.href = links[id];
        a.target = "_blank";
        a.rel = "noopener";
      } else {
        a.removeAttribute("href");
        a.setAttribute("aria-disabled", "true");
        a.classList.add("disabled");
        var note = document.getElementById(id + "-note");
        if (note) note.hidden = false;
      }
    });

    var board = document.getElementById("request-board");
    var data = null;
    function draw() {
      if (!data) return;
      var open = data.rows.filter(function (r) {
        var s = (r.status || "").toLowerCase();
        return s === "open" || s === "buka" || s === "terbuka";
      });
      // Only item, size and status are shown. Never names.
      var list = open.length
        ? '<ul class="requests">' + open.map(function (r) {
            return '<li class="card"><span class="req-item">' + esc(r.item) + (r.size ? ", " + esc(t("th.size").toLowerCase()) + " " + esc(r.size) : "") +
              '</span> <span class="badge open">' + esc(t("dn.open")) + "</span>" +
              (r.date ? '<span class="req-date">' + esc(formatDate(r.date)) + "</span>" : "") + "</li>";
          }).join("") + "</ul>"
        : '<p class="msg">' + esc(t("dn.none")) + "</p>";
      board.innerHTML = sampleNotice(data.sample) + list;
    }
    board.innerHTML = '<p class="loading">' + esc(t("loading")) + "</p>";
    loadSheet("requests").then(function (d) { data = d; draw(); });
    renderers.push(draw);
  }

  // Upcycle Shop: products from config.js with simple SVG pictures
  var PRODUCT_SVG = {
    tote: '<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M42 40 C42 18 78 18 78 40" fill="none" stroke="#7a4b2a" stroke-width="6"/><rect x="24" y="38" width="72" height="68" rx="6" fill="#e9a66b"/><path d="M24 62 H96" stroke="#b5452f" stroke-width="5" stroke-dasharray="6 5"/><circle cx="60" cy="84" r="9" fill="#2f6f68"/></svg>',
    pouch: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="18" y="40" width="84" height="54" rx="12" fill="#2f6f68"/><path d="M18 52 H102" stroke="#f3d9a4" stroke-width="5"/><rect x="88" y="44" width="10" height="16" rx="3" fill="#f3d9a4"/><path d="M30 78 l10 -8 10 8 10 -8 10 8 10 -8 10 8" fill="none" stroke="#e9a66b" stroke-width="4"/></svg>',
    cloth: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="22" y="52" width="76" height="16" rx="4" fill="#b5452f"/><rect x="26" y="70" width="70" height="16" rx="4" fill="#e9a66b"/><rect x="20" y="88" width="80" height="16" rx="4" fill="#2f6f68"/><path d="M28 60 H92 M32 78 H90 M26 96 H94" stroke="#fdf8f1" stroke-width="2" stroke-dasharray="4 4"/><circle cx="84" cy="34" r="10" fill="#9fc3bf"/><circle cx="70" cy="28" r="6" fill="#9fc3bf"/></svg>',
    other: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="62" r="38" fill="#e9a66b"/><path d="M40 62 H80 M60 42 V82" stroke="#b5452f" stroke-width="6"/></svg>'
  };

  function initUpcycle() {
    var grid = document.getElementById("product-grid");
    renderers.push(function () {
      grid.innerHTML = (CONFIG.products || []).map(function (p) {
        var name = lang === "en" ? p.name_en : p.name_ms;
        var descKey = "up.desc." + p.id;
        return '<li class="card product"><div class="product-img">' + (PRODUCT_SVG[p.id] || PRODUCT_SVG.other) + "</div>" +
          "<h2>" + esc(name) + "</h2>" +
          (TEXT.ms[descKey] ? "<p>" + esc(t(descKey)) + "</p>" : "") +
          '<p class="price">' + esc(t("credits.unit", p.cost)) + "</p></li>";
      }).join("");
    });
  }

  // Our Impact: counters + simple CSS bar chart
  function initImpact() {
    var grid = document.getElementById("impact-grid");
    var chart = document.getElementById("impact-chart");
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var data = null, animated = false;

    function draw() {
      if (!data) return;
      var rows = data.rows.filter(function (r) { return r.metric; });
      var max = Math.max.apply(null, rows.map(function (r) { return parseFloat(r.value) || 0; }).concat([1]));

      grid.innerHTML = sampleNotice(data.sample) + '<ul class="counters">' + rows.map(function (r) {
        var v = parseFloat(r.value) || 0;
        return '<li class="card counter"><span class="count" data-value="' + v + '">' + esc(numberFormat(animated || reduceMotion ? v : 0)) + "</span>" +
          '<span class="count-label">' + esc(t("metric." + r.metric)) + "</span></li>";
      }).join("") + "</ul>";

      chart.innerHTML = rows.map(function (r) {
        var v = parseFloat(r.value) || 0;
        return '<li><span class="bar-label">' + esc(t("metric." + r.metric)) + '</span>' +
          '<span class="bar-track"><span class="bar-fill" style="width:' + Math.max(2, (v / max) * 100) + '%"></span></span>' +
          '<span class="bar-value">' + esc(numberFormat(v)) + "</span></li>";
      }).join("");

      if (!animated && !reduceMotion) countUp();
      animated = true;
    }

    function countUp() {
      var els = grid.querySelectorAll(".count");
      var start = null, duration = 1200;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / duration);
        var ease = 1 - Math.pow(1 - p, 3);
        Array.prototype.forEach.call(els, function (el) {
          el.textContent = numberFormat(Math.round(parseFloat(el.getAttribute("data-value")) * ease));
        });
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    grid.innerHTML = '<p class="loading">' + esc(t("loading")) + "</p>";
    loadSheet("impact").then(function (d) { data = d; draw(); });
    renderers.push(draw);
  }

  // Poster: QR code made in the browser (qrcode.js, no server needed)
  function initPoster() {
    var url = CONFIG.siteUrl || location.href.replace(/poster\.html.*$/, "").replace(/[?#].*$/, "");
    var box = document.getElementById("qr");
    var urlText = document.getElementById("poster-url");
    if (!CONFIG.siteUrl) document.getElementById("no-url").hidden = false;
    urlText.textContent = url;
    if (window.qrcode) {
      var qr = window.qrcode(0, "M");
      qr.addData(url);
      qr.make();
      box.innerHTML = qr.createSvgTag({ cellSize: 8, margin: 4, scalable: true, title: "QR code: " + url });
    }
    document.getElementById("print-btn").addEventListener("click", function () { window.print(); });
  }

  /* ---------- START ---------- */
  renderShell();
  var inits = { how: initHow, credits: initCredits, donate: initDonate, upcycle: initUpcycle, impact: initImpact, poster: initPoster };
  if (inits[page]) inits[page]();
  applyText();
})();
