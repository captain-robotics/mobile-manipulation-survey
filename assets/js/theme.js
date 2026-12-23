/* Light / Night theme: boot, toggle, persistence and the night starfield.
 * Loaded synchronously in <head> before the stylesheets so html[data-theme]
 * is set before first paint (no flash). R6_SPECS §A.1–A.3.
 *
 *   default            light (never follows prefers-color-scheme)
 *   ?theme=dark|night  preview dark for this visit (not saved)
 *   ?theme=light       preview light for this visit (not saved)
 *   toggle             saves localStorage["mm-theme"] = "light" | "dark"
 *
 * On every change: html[data-theme], <meta name="theme-color">,
 * #btnThemeToggle aria-pressed / aria-label / title, and
 * window 'mm:themechange' { detail: { theme } }.
 */
(function () {
  'use strict';
  var KEY = 'mm-theme';
  var PAGE_STARFIELD = false;
  var root = document.documentElement;
  var META_COLOR = { light: '#ffffff', dark: '#101722' };
  var LABELS = {
    en: { light: 'Switch to dark theme', dark: 'Switch to light theme', titleLight: 'Dark mode', titleDark: 'Light mode' },
    zh: { light: '切换至深色模式', dark: '切换至浅色模式', titleLight: '深色模式', titleDark: '浅色模式' },
  };

  function norm(t) {
    return t === 'dark' || t === 'night' ? 'dark' : t === 'light' ? 'light' : null;
  }
  function stored() {
    try { return norm(localStorage.getItem(KEY)); } catch (e) { return null; }
  }
  var query = null;
  try { query = norm(new URLSearchParams(location.search).get('theme')); } catch (e) {}
  var theme = query || stored() || 'light';
  root.setAttribute('data-theme', theme);

  function lang() {
    return /^zh/i.test(root.lang || '') ? 'zh' : 'en';
  }

  function syncButton() {
    var btn = document.getElementById('btnThemeToggle');
    if (!btn) return;
    var L = LABELS[lang()];
    var dark = theme === 'dark';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? L.dark : L.light);
    btn.setAttribute('title', dark ? L.titleDark : L.titleLight);
  }

  function syncMeta() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', META_COLOR[theme]);
  }

  function apply(next, save) {
    next = norm(next) || 'light';
    var changed = next !== theme;
    theme = next;
    root.setAttribute('data-theme', theme);
    if (save) {
      try { localStorage.setItem(KEY, theme); } catch (e) {}
    }
    syncMeta();
    syncButton();
    Starfield.sync();
    if (changed) window.dispatchEvent(new CustomEvent('mm:themechange', { detail: { theme: theme } }));
  }

  // If other code sets html[data-theme] directly, adopt it (unsaved);
  // if something strips it, put it back.
  new MutationObserver(function () {
    var attr = norm(root.getAttribute('data-theme'));
    if (!attr) root.setAttribute('data-theme', theme);
    else if (attr !== theme) apply(attr, false);
  }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  /* ------------------------------------------------------------------ *
   * "漫天繁星" starfield — fixed canvas behind the page, dark theme only.
   * ------------------------------------------------------------------ */
  var Starfield = (function () {
    var canvas = null, ctx = null, stars = [], glints = [];
    var vw = 0, vh = 0, dpr = 1, raf = 0, lastT = 0, odd = false, clearTimer = 0;
    var reduced = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
    var listening = false, scrollQueued = false;
    var TAU = Math.PI * 2;

    function mulberry32(a) {
      return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function pick(rnd, table) {
      var u = rnd(), acc = 0;
      for (var i = 0; i < table.length; i++) { acc += table[i][0]; if (u < acc) return table[i][1]; }
      return table[table.length - 1][1];
    }
    function hexRgb(h) {
      var n = parseInt(h.slice(1), 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

    var T1 = [[0.65, hexRgb('#DCE6F8')], [0.35, hexRgb('#F2ECD9')]];
    var T2 = [[0.45, hexRgb('#F5F8FF')], [0.35, hexRgb('#B6C8FF')], [0.20, hexRgb('#F7DF9A')]];
    var GOLD = [228, 179, 100], BLUE = [157, 178, 255];

    // Pre-rendered soft sprites (drawn once per DPR), stamped with drawImage.
    var halo2 = null, coronaGold = null, coronaBlue = null;
    function sprite(size, stops) {
      var c = document.createElement('canvas');
      c.width = c.height = size;
      var g = c.getContext('2d');
      var grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      for (var i = 0; i < stops.length; i++) grd.addColorStop(stops[i][0], stops[i][1]);
      g.fillStyle = grd;
      g.fillRect(0, 0, size, size);
      return c;
    }
    function buildSprites() {
      halo2 = sprite(64, [[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,0.35)'], [1, 'rgba(255,255,255,0)']]);
      coronaGold = sprite(64, [[0, rgba(GOLD, 0.30)], [0.45, rgba(GOLD, 0.12)], [1, rgba(GOLD, 0)]]);
      coronaBlue = sprite(64, [[0, rgba(BLUE, 0.28)], [0.45, rgba(BLUE, 0.11)], [1, rgba(BLUE, 0)]]);
    }

    function generate() {
      var rnd = mulberry32(20261220);
      var count = Math.max(95, Math.min(270, Math.round((vw * vh) / 6000)));
      var nGlint = Math.round(count * 0.08);
      var nClear = Math.round(count * 0.24);
      stars = []; glints = [];
      // Tier 3 first so the spacing test only scans other glints.
      var tries = 0;
      while (glints.length < nGlint && tries < nGlint * 40) {
        tries++;
        var x = rnd() * vw, y = rnd() * vh, ok = true;
        for (var j = 0; j < glints.length; j++) {
          var dx = glints[j].x - x, dy = glints[j].y - y;
          if (dx * dx + dy * dy < 95 * 95) { ok = false; break; }
        }
        if (!ok) continue;
        var gold = rnd() < 0.6;
        glints.push({
          tier: 3, x: x, y: y,
          r: 1.5 + rnd() * 0.6,
          corona: 7 + rnd() * 4,
          arm: 5.5 + rnd() * 4,
          period: 3800 + rnd() * 2400,
          phase: rnd() * TAU,
          sprite: gold ? 'gold' : 'blue',
        });
      }
      for (var i = 0; i < count - glints.length; i++) {
        var clear = i < nClear;
        stars.push(clear ? {
          tier: 2, x: rnd() * vw, y: rnd() * vh,
          r: 1.0 + rnd() * 0.55,
          a: 0.52 + rnd() * 0.28,
          c: pick(rnd, T2),
          period: 4200 + rnd() * 2800,
          phase: rnd() * TAU,
        } : {
          tier: 1, x: rnd() * vw, y: rnd() * vh,
          r: 0.55 + rnd() * 0.4,
          a: 0.24 + rnd() * 0.22,
          c: pick(rnd, T1),
          period: 6500 + rnd() * 4500,
          phase: rnd() * TAU,
        });
      }
      // Batch by tier so fillStyle changes stay few.
      stars.sort(function (p, q) { return p.tier - q.tier; });
    }

    function resize() {
      if (!canvas) return;
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      generate();
      draw(performance.now());
    }

    // Stars over the central reading column dim once the reader leaves the hero.
    function feather(x, k) {
      if (k <= 0) return 1;
      var d = Math.abs(x - vw / 2);
      var f;
      if (d <= 360) f = 0.35;
      else if (d >= 450) f = 1;
      else f = 0.35 + 0.65 * (0.5 - 0.5 * Math.cos(Math.PI * (d - 360) / 90));
      return 1 - k * (1 - f);
    }
    // Glint spikes read as stray glyphs over text, and some prose and figure
    // blocks run the full stage width: fold the spikes away across it.
    function spikeFeather(x, k) {
      if (k <= 0) return 1;
      var d = Math.abs(x - vw / 2);
      var f = d <= 560 ? 0 : d >= 640 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * (d - 560) / 80);
      return 1 - k * (1 - f);
    }

    function draw(now) {
      if (!ctx) return;
      var still = reduced.matches;
      var t = still ? 0 : now;
      var sy = window.scrollY || 0;
      var k = sy <= 200 ? 0 : sy >= 300 ? 1 : (sy - 200) / 100;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);
      var i, s, y, a, u, f;
      for (i = 0; i < stars.length; i++) {
        s = stars[i];
        y = still ? s.y : (((s.y - sy * (0.04 + s.tier * 0.03)) % vh) + vh) % vh;
        f = feather(s.x, k);
        if (s.tier === 1) {
          a = s.a * (still ? 1 : 0.82 + 0.18 * Math.sin(TAU * t / s.period + s.phase)) * f;
          ctx.fillStyle = rgba(s.c, a.toFixed(3));
          ctx.fillRect(s.x - s.r, y - s.r, s.r * 2, s.r * 2);
        } else {
          u = Math.sin(Math.PI * (t / s.period) + s.phase);
          a = s.a * (still ? 0.84 : 0.68 + 0.32 * u * u) * f;
          var hr = s.r * 2.8;
          ctx.globalAlpha = a * 0.24;
          ctx.drawImage(halo2, s.x - hr, y - hr, hr * 2, hr * 2);
          ctx.globalAlpha = 1;
          ctx.fillStyle = rgba(s.c, a.toFixed(3));
          ctx.beginPath();
          ctx.arc(s.x, y, s.r, 0, TAU);
          ctx.fill();
        }
      }
      for (i = 0; i < glints.length; i++) {
        s = glints[i];
        y = still ? s.y : (((s.y - sy * (0.04 + 3 * 0.03)) % vh) + vh) % vh;
        f = feather(s.x, k);
        var pulse;
        if (still) pulse = 0.78;
        else { u = Math.sin(Math.PI * (t / s.period) + s.phase); pulse = 0.58 + 0.42 * u * u; }
        var cr = s.corona * (0.85 + 0.15 * pulse);
        ctx.globalAlpha = f * (0.7 + 0.3 * pulse);
        ctx.drawImage(s.sprite === 'gold' ? coronaGold : coronaBlue, s.x - cr, y - cr, cr * 2, cr * 2);
        // Concave four-point diffraction spike.
        var arm = s.arm * pulse, w = arm * 0.12, sf = spikeFeather(s.x, k);
        ctx.globalAlpha = f * sf * (0.55 + 0.45 * pulse);
        ctx.fillStyle = s.sprite === 'gold' ? '#FFF4D6' : '#EAF0FF';
        ctx.beginPath();
        ctx.moveTo(s.x, y - arm);
        ctx.quadraticCurveTo(s.x + w, y - w, s.x + arm, y);
        ctx.quadraticCurveTo(s.x + w, y + w, s.x, y + arm);
        ctx.quadraticCurveTo(s.x - w, y + w, s.x - arm, y);
        ctx.quadraticCurveTo(s.x - w, y - w, s.x, y - arm);
        ctx.fill();
        ctx.globalAlpha = f;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function frame(now) {
      raf = 0;
      if (!running()) return;
      // ~30 fps: paint every other display frame.
      odd = !odd;
      if (odd) draw(now);
      raf = requestAnimationFrame(frame);
    }
    function running() {
      return canvas && root.getAttribute('data-theme') === 'dark' && !document.hidden && !reduced.matches;
    }
    function loop() {
      if (raf || !running()) return;
      raf = requestAnimationFrame(frame);
    }
    function stopLoop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
    function onScroll() {
      // The animated loop already reads scrollY each frame.
      if (raf || scrollQueued || theme !== 'dark') return;
      scrollQueued = true;
      requestAnimationFrame(function () { scrollQueued = false; draw(performance.now()); });
    }
    function onVisibility() {
      if (document.hidden) stopLoop(); else if (theme === 'dark') { draw(performance.now()); loop(); }
    }
    function onMotion() {
      stopLoop();
      if (theme === 'dark') { draw(performance.now()); loop(); }
    }
    var resizeTimer = 0;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { if (theme === 'dark') resize(); }, 120);
    }

    function ensure() {
      if (canvas || !document.body) return !!canvas;
      canvas = document.getElementById('nightStarfield');
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.id = 'nightStarfield';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.insertBefore(canvas, document.body.firstChild);
      }
      ctx = canvas.getContext('2d');
      buildSprites();
      return true;
    }
    function listen(on) {
      if (on === listening) return;
      listening = on;
      var m = on ? 'addEventListener' : 'removeEventListener';
      window[m]('scroll', onScroll, { passive: true });
      window[m]('resize', onResize);
      document[m]('visibilitychange', onVisibility);
      if (reduced[m]) reduced[m]('change', onMotion);
    }

    function sync() {
      // review (2026-12-21): no page-background starfield; the "漫天繁星" request
      // was about the stars inside Fig. 2 and the industry timeline.
      if (!PAGE_STARFIELD) return;
      if (theme === 'dark') {
        if (!ensure()) return;
        clearTimeout(clearTimer);
        listen(true);
        resize();
        loop();
      } else if (canvas) {
        stopLoop();
        listen(false);
        // Let the 360 ms opacity fade finish, then free the backing store.
        clearTimeout(clearTimer);
        clearTimer = setTimeout(function () {
          if (theme === 'dark' || !canvas) return;
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          canvas.width = canvas.height = 0;
        }, 420);
      }
    }
    // Debug hook for perf checks: returns ms for one paint.
    function bench() {
      if (!ctx) return null;
      var t0 = performance.now();
      draw(t0);
      return performance.now() - t0;
    }
    return { sync: sync, bench: bench, count: function () { return { stars: stars.length, glints: glints.length }; } };
  })();

  function init() {
    syncMeta();
    syncButton();
    Starfield.sync();
    var btn = document.getElementById('btnThemeToggle');
    if (btn) btn.addEventListener('click', function () { apply(theme === 'dark' ? 'light' : 'dark', true); });
    window.addEventListener('mm:langchange', syncButton);
    // Another tab toggled the theme.
    window.addEventListener('storage', function (e) {
      if (e.key === KEY && !query) apply(norm(e.newValue) || 'light', false);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.MMTheme = {
    get: function () { return theme; },
    set: function (t) { apply(t, true); },
    starfield: Starfield,
  };
})();
