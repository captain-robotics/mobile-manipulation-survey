/* R9 reading controls (spec §A6, review item 8: "加入可调字体大小等功能，方便年纪大的看").
 *
 *   text size     100% / 112% / 125% / 140%  -> html[data-text-scale] (absent at 100%)
 *   line spacing  Standard / Relaxed         -> html[data-line-relax="1"]
 *
 * Saved in localStorage "mm-text-scale" ("1" | "1.12" | "1.25" | "1.4") and
 * "mm-line-relax" ("0" | "1"). An inline script in <head> applies both before
 * first paint; this file wires the masthead button (#btnReadingPrefs) and its
 * popover (#readingPrefsPop), keeps EN/ZH labels in step with mm:langchange,
 * and fires window 'mm:textscale' { detail: { scale, relax } } on change.
 * The scaling itself is CSS: assets/css/r9-chrome.css.
 */
(function () {
  'use strict';
  var KEY_SCALE = 'mm-text-scale';
  var KEY_RELAX = 'mm-line-relax';
  var STEPS = ['1', '1.12', '1.25', '1.4'];
  var root = document.documentElement;

  // Labels: "Text size", "Default size" and their ZH come from the R9-W1 task;
  // the spacing labels and the button's combined label from design spec §A6.
  var L = {
    en: { trigger: 'Text size and spacing', size: 'Text size', reset: 'Default size', lead: 'Line spacing', std: 'Standard', relax: 'Relaxed' },
    zh: { trigger: '字号与行距', size: '字号', reset: '默认字号', lead: '行距', std: '标准', relax: '宽松' },
  };

  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function write(key, v) { try { localStorage.setItem(key, v); } catch (e) { /* private mode */ } }

  var scale = read(KEY_SCALE);
  if (STEPS.indexOf(scale) < 0) scale = '1';
  var relax = read(KEY_RELAX) === '1';

  function applyRoot() {
    if (scale === '1') root.removeAttribute('data-text-scale');
    else root.setAttribute('data-text-scale', scale);
    if (relax) root.setAttribute('data-line-relax', '1');
    else root.removeAttribute('data-line-relax');
  }
  applyRoot();

  function lang() { return /^zh/i.test(root.lang || '') ? 'zh' : 'en'; }

  var wrap, btn, pop, pct, resetBtn, sizeBtns, leadBtns;

  function paint() {
    if (!btn) return;
    var active = scale !== '1' || relax;
    btn.classList.toggle('is-active', active);
    pct.textContent = scale === '1' ? '' : Math.round(parseFloat(scale) * 100) + '%';
    sizeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.scale === scale)); b.tabIndex = b.dataset.scale === scale ? 0 : -1; });
    leadBtns.forEach(function (b) { var on = (b.dataset.relax === '1') === relax; b.setAttribute('aria-pressed', String(on)); b.tabIndex = on ? 0 : -1; });
    resetBtn.setAttribute('aria-hidden', String(scale === '1'));
  }

  function paintLabels() {
    if (!btn) return;
    var t = L[lang()];
    btn.setAttribute('aria-label', t.trigger);
    btn.title = t.trigger;
    pop.setAttribute('aria-label', t.trigger);
    document.getElementById('rpSizeLbl').textContent = t.size;
    document.getElementById('rpLeadLbl').textContent = t.lead;
    resetBtn.textContent = t.reset;
    leadBtns[0].textContent = t.std;
    leadBtns[1].textContent = t.relax;
  }

  function commit() {
    applyRoot();
    write(KEY_SCALE, scale);
    write(KEY_RELAX, relax ? '1' : '0');
    paint();
    window.dispatchEvent(new CustomEvent('mm:textscale', { detail: { scale: parseFloat(scale), relax: relax } }));
  }

  // Keep the reader's place: the element at the top of the viewport stays put
  // while the text around it grows or shrinks.
  function keepAnchor(fn) {
    var y = (parseFloat(getComputedStyle(root).getPropertyValue('--nav-h')) || 56) + 12;
    var anchor = window.scrollY > 40 ? document.elementFromPoint(Math.round(window.innerWidth / 2), y) : null;
    if (anchor && anchor.closest('.masthead, .reading-prefs')) anchor = null;
    var before = anchor ? anchor.getBoundingClientRect().top : 0;
    fn();
    if (anchor && anchor.isConnected) {
      var delta = anchor.getBoundingClientRect().top - before;
      if (Math.abs(delta) > 1) window.scrollBy(0, delta);
    }
  }

  function setScale(next) {
    if (STEPS.indexOf(next) < 0 || next === scale) return;
    keepAnchor(function () { scale = next; commit(); });
  }
  function setRelax(next) {
    if (next === relax) return;
    keepAnchor(function () { relax = next; commit(); });
  }

  function isOpen() { return wrap.classList.contains('is-open'); }
  function open() {
    if (isOpen()) return;
    wrap.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    var cur = pop.querySelector('.rp-seg-size button[aria-pressed="true"]');
    if (cur) cur.focus({ preventScroll: true });
  }
  function close(returnFocus) {
    if (!isOpen()) return;
    wrap.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    if (returnFocus) btn.focus({ preventScroll: true });
  }

  // Arrow keys move within a segmented group and select (radio-style).
  function onSegKey(e, list, select) {
    var i = list.indexOf(document.activeElement);
    if (i < 0) return;
    var j = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = Math.min(list.length - 1, i + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = Math.max(0, i - 1);
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = list.length - 1;
    if (j < 0) return;
    e.preventDefault();
    select(list[j]);
    list[j].focus({ preventScroll: true });
  }

  function init() {
    wrap = document.getElementById('readingPrefs');
    btn = document.getElementById('btnReadingPrefs');
    pop = document.getElementById('readingPrefsPop');
    if (!wrap || !btn || !pop) return;
    pct = btn.querySelector('.ntb-pct');
    resetBtn = pop.querySelector('[data-rp-reset]');
    sizeBtns = Array.prototype.slice.call(pop.querySelectorAll('[data-scale]'));
    leadBtns = Array.prototype.slice.call(pop.querySelectorAll('[data-relax]'));

    btn.addEventListener('click', function () { if (isOpen()) close(false); else open(); });
    sizeBtns.forEach(function (b) { b.addEventListener('click', function () { setScale(b.dataset.scale); }); });
    leadBtns.forEach(function (b) { b.addEventListener('click', function () { setRelax(b.dataset.relax === '1'); }); });
    resetBtn.addEventListener('click', function () {
      setScale('1');
      var cur = pop.querySelector('.rp-seg-size button[aria-pressed="true"]');
      if (cur) cur.focus({ preventScroll: true });
    });
    pop.querySelector('.rp-seg-size').addEventListener('keydown', function (e) {
      onSegKey(e, sizeBtns, function (b) { setScale(b.dataset.scale); });
    });
    pop.querySelector('.rp-seg-lead').addEventListener('keydown', function (e) {
      onSegKey(e, leadBtns, function (b) { setRelax(b.dataset.relax === '1'); });
    });
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { e.stopPropagation(); close(true); }
    });
    document.addEventListener('pointerdown', function (e) {
      if (isOpen() && !wrap.contains(e.target)) close(false);
    });
    wrap.addEventListener('focusout', function (e) {
      if (isOpen() && e.relatedTarget && !wrap.contains(e.relatedTarget)) close(false);
    });

    window.addEventListener('mm:langchange', paintLabels);
    // Another tab changed the setting.
    window.addEventListener('storage', function (e) {
      if (e.key === KEY_SCALE) { var v = STEPS.indexOf(e.newValue) < 0 ? '1' : e.newValue; if (v !== scale) { scale = v; applyRoot(); paint(); } }
      if (e.key === KEY_RELAX) { var r = e.newValue === '1'; if (r !== relax) { relax = r; applyRoot(); paint(); } }
    });

    paintLabels();
    paint();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.MMReading = {
    get: function () { return { scale: parseFloat(scale), relax: relax }; },
    setScale: function (s) { setScale(String(s)); },
    setRelax: function (r) { setRelax(!!r); },
  };
})();
