/* =====================================================================
   App logic: language toggle, prayer render, notices, nav.
   ===================================================================== */
(function () {
  "use strict";

  var I18N   = window.MASJID_I18N || {};
  var CONFIG = window.MASJID_CONFIG || {};
  var NOTICES = window.MASJID_NOTICES || [];
  var MONTHS = window.MASJID_MONTHS || { bn: [], en: [] };

  var PRAYERS = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
  var ICONS = { fajr: "🌄", dhuhr: "☀️", asr: "🌤️", maghrib: "🌅", isha: "🌙" };

  function getLang() { return localStorage.getItem("masjidLang") || "bn"; }
  function setLang(l) { localStorage.setItem("masjidLang", l); }

  function t(key, lang) {
    var e = I18N[key];
    return e ? (e[lang] || e.en || key) : key;
  }

  /* ---- Apply translations to all [data-i18n] elements ---- */
  function applyI18n(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (I18N[key]) el.textContent = t(key, lang);
    });
  }

  /* ---- Prayer times ---- */
  function renderPrayer(lang) {
    var grid = document.getElementById("prayerGrid");
    var now = new Date();
    var times, mode = CONFIG.prayerMode === "manual" ? "manual" : "auto";

    try {
      if (mode === "manual") {
        times = {};
        PRAYERS.forEach(function (p) {
          times[p] = window.PrayerCalc.fromManual(CONFIG.manualTimes[p], lang);
        });
      } else {
        times = window.PrayerCalc.compute(CONFIG, now, lang);
      }
    } catch (err) {
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#a33">' +
        (lang === "bn" ? "নামাজের সময় লোড করা যায়নি।" : "Could not load prayer times.") + "</p>";
      return;
    }

    // determine next prayer (by 24h minutes)
    var nowMin = now.getHours() * 60 + now.getMinutes();
    var nextKey = null;
    for (var i = 0; i < PRAYERS.length; i++) {
      var c = times[PRAYERS[i]];
      if (c.h24 * 60 + c.m > nowMin) { nextKey = PRAYERS[i]; break; }
    }
    if (!nextKey) nextKey = "fajr"; // after Isha → next is tomorrow's Fajr

    grid.innerHTML = PRAYERS.map(function (p) {
      var c = times[p];
      var isNext = p === nextKey;
      return '<div class="prayer-card' + (isNext ? " next" : "") + '">' +
        '<span class="p-icon">' + ICONS[p] + '</span>' +
        '<span class="p-name">' + t("prayer." + p, lang) + '</span>' +
        '<span class="p-time">' + c.text + ' <small>' + c.suffix + '</small></span>' +
        '<span class="p-badge">' + t("prayer.next", lang) + '</span>' +
        '</div>';
    }).join("");

    // Jumu'ah
    var jc = window.PrayerCalc.fromManual(CONFIG.jumuah || "13:30", lang);
    document.getElementById("jumuahTime").textContent = jc.text + " " + jc.suffix;

    // mode note
    document.getElementById("prayerMode").textContent =
      t(mode === "manual" ? "prayer.mode_manual" : "prayer.mode_auto", lang);

    // date
    var dateStr = now.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB",
      { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    document.getElementById("todayDate").textContent = dateStr;
  }

  /* ---- Notices ---- */
  function renderNotices(lang) {
    var list = document.getElementById("noticeList");
    if (!NOTICES.length) {
      list.innerHTML = '<p style="text-align:center;color:#5b5b5b">' + t("notices.empty", lang) + "</p>";
      return;
    }
    list.innerHTML = NOTICES.map(function (n) {
      var d = new Date(n.date);
      var day = d.getDate(), mon = MONTHS[lang][d.getMonth()] || "";
      if (lang === "bn") day = window.PrayerCalc.toBnDigits(String(day));
      return '<div class="notice-card">' +
        '<div class="notice-date"><span class="d">' + day + '</span><span class="m">' + mon + '</span></div>' +
        '<div class="notice-body"><h4>' + (n.title[lang] || n.title.en) + '</h4>' +
        '<p>' + (n.body[lang] || n.body.en) + '</p></div>' +
        '</div>';
    }).join("");
  }

  /* ---- Render everything for a language ---- */
  function renderAll(lang) {
    applyI18n(lang);
    renderPrayer(lang);
    renderNotices(lang);
    // toggle button shows the OTHER language
    var btn = document.getElementById("langToggle");
    if (btn) btn.setAttribute("aria-label", lang === "bn" ? "Switch to English" : "বাংলায় দেখুন");
  }

  /* ---- Init ---- */
  document.addEventListener("DOMContentLoaded", function () {
    var lang = getLang();
    renderAll(lang);

    document.getElementById("year").textContent =
      lang === "bn" ? window.PrayerCalc.toBnDigits(String(new Date().getFullYear())) : new Date().getFullYear();

    // language toggle
    document.getElementById("langToggle").addEventListener("click", function () {
      var newLang = getLang() === "bn" ? "en" : "bn";
      setLang(newLang);
      renderAll(newLang);
      document.getElementById("year").textContent =
        newLang === "bn" ? window.PrayerCalc.toBnDigits(String(new Date().getFullYear())) : new Date().getFullYear();
    });

    // mobile nav
    var nav = document.getElementById("nav");
    document.getElementById("navToggle").addEventListener("click", function () {
      nav.classList.toggle("open");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); });
    });
  });
})();
