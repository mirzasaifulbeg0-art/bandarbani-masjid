/* =====================================================================
   Prayer time calculation (compact solar algorithm)
   Supports Fajr/Dhuhr/Asr/Maghrib/Isha for a given lat/lng/timezone.
   Adapted from the standard PrayTimes approach (Hanafi Asr).
   ===================================================================== */
(function (global) {
  "use strict";

  var METHODS = {
    MWL:     { fajr: 18,   isha: 17 },
    Karachi: { fajr: 18,   isha: 18 },
    Egypt:   { fajr: 19.5, isha: 17.5 },
    Makkah:  { fajr: 18.5, isha: "90 min" },
    Tehran:  { fajr: 17.7, isha: 14 }
  };

  var DEG = Math.PI / 180;
  function dsin(d){ return Math.sin(d * DEG); }
  function dcos(d){ return Math.cos(d * DEG); }
  function dtan(d){ return Math.tan(d * DEG); }
  function darcsin(x){ return Math.asin(x) / DEG; }
  function darccos(x){ return Math.acos(x) / DEG; }
  function darctan2(y, x){ return Math.atan2(y, x) / DEG; }
  function darccot(x){ return Math.atan2(1, x) / DEG; }
  function fixHour(h){ h = h % 24; return h < 0 ? h + 24 : h; }

  // Sun position for a given Julian date -> {declination, equationOfTime}
  function sunPosition(jd) {
    var D = jd - 2451545.0;
    var g = fixAngle(357.529 + 0.98560028 * D);
    var q = fixAngle(280.459 + 0.98564736 * D);
    var L = fixAngle(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g));
    var e = 23.439 - 0.00000036 * D;
    var RA = darctan2(dcos(e) * dsin(L), dcos(L)) / 15;
    var eqt = q / 15 - fixHour(RA);
    var decl = darcsin(dsin(e) * dsin(L));
    return { declination: decl, equation: eqt };
  }
  function fixAngle(a){ a = a % 360; return a < 0 ? a + 360 : a; }

  function julian(year, month, day) {
    if (month <= 2) { year -= 1; month += 12; }
    var A = Math.floor(year / 100);
    var B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (year + 4716)) +
           Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
  }

  // hour angle for a given sun altitude angle
  function sunAngleTime(angle, decl, lat, noon) {
    var t = (1 / 15) * darccos(
      (-dsin(angle) - dsin(decl) * dsin(lat)) /
      (dcos(decl) * dcos(lat))
    );
    return noon - t; // morning side; caller adds for evening
  }

  // Asr (Hanafi: shadow factor 2)
  function asrTime(decl, lat, noon) {
    var factor = 2;
    var angle = -darccot(factor + dtan(Math.abs(lat - decl)));
    var t = (1 / 15) * darccos(
      (-dsin(angle) - dsin(decl) * dsin(lat)) /
      (dcos(decl) * dcos(lat))
    );
    return noon + t;
  }

  function toClock(hours, lang) {
    hours = fixHour(hours + 0.5 / 60); // round to nearest minute
    var h = Math.floor(hours);
    var m = Math.floor((hours - h) * 60);
    var suffix = h < 12 ? "am" : "pm";
    var labels = { am: { bn: "পূর্বাহ্ন", en: "AM" }, pm: { bn: "অপরাহ্ন", en: "PM" } };
    var h12 = ((h + 11) % 12) + 1;
    var mm = (m < 10 ? "0" : "") + m;
    var str = h12 + ":" + mm;
    if (lang === "bn") str = toBnDigits(str);
    return { text: str, suffix: (lang === "bn" ? labels[suffix].bn : labels[suffix].en), h24: h, m: m };
  }

  function toBnDigits(s) {
    var map = ["০","১","২","৩","৪","৫","৬","৭","৮","৯"];
    return s.replace(/\d/g, function (d) { return map[d]; });
  }

  // Main: compute today's times. Returns object keyed by prayer.
  function compute(config, date, lang) {
    var loc = config.location;
    var m = METHODS[loc.method] || METHODS.Karachi;
    var jd = julian(date.getFullYear(), date.getMonth() + 1, date.getDate())
             - loc.longitude / (15 * 24);

    var sp = sunPosition(jd + 0.5);
    var decl = sp.declination, eqt = sp.equation;

    var noon = fixHour(12 - eqt - loc.longitude / 15 + loc.timezone);
    var lat = loc.latitude;

    var fajr    = sunAngleTime(m.fajr, decl, lat, noon);
    var sunrise = sunAngleTime(0.833, decl, lat, noon);
    var dhuhr   = noon + 65 / 60 / 60; // small offset
    var asr     = asrTime(decl, lat, noon);
    var maghrib = noon + (noon - sunAngleTime(0.833, decl, lat, noon)); // sunset
    var isha;
    if (typeof m.isha === "string") { // "90 min"
      var mins = parseInt(m.isha, 10);
      isha = maghrib + mins / 60;
    } else {
      isha = noon + (noon - sunAngleTime(m.isha, decl, lat, noon));
    }

    return {
      fajr:    toClock(fajr, lang),
      dhuhr:   toClock(dhuhr, lang),
      asr:     toClock(asr, lang),
      maghrib: toClock(maghrib, lang),
      isha:    toClock(isha, lang)
    };
  }

  // Parse a "HH:MM" manual string into a clock object
  function fromManual(str, lang) {
    var parts = str.split(":");
    var h = parseInt(parts[0], 10), m = parseInt(parts[1], 10);
    return toClock(h + m / 60, lang);
  }

  global.PrayerCalc = { compute: compute, fromManual: fromManual, toBnDigits: toBnDigits };
})(window);
