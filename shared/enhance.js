/* Shared enhancements for archived campaign sites.
   Configure on the script tag:
     data-reveal="selectors"   fade text and images up as they scroll into view
     data-count="selectors"    count numbers up from zero the first time they are seen
     data-bars="container|bar" grow bars from zero when their container is seen
     data-videos               play background videos only while they are on screen
   Everything is skipped for people who ask for reduced motion. */
(function () {
  var me = document.currentScript;
  var cfg = me ? me.dataset : {};
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  // Typography: an ampersand never ends a line; it starts the next one.
  function fixAmpersands(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeValue.indexOf(' & ') > -1 && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) {
        n.nodeValue = n.nodeValue.replace(/ & /g, ' & ');
      }
    }
  }

  function once(els, fn, opts) {
    if (!els.length) return;
    if (!hasIO) { els.forEach(fn); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); }
      });
    }, opts || { threshold: 0.15 });
    els.forEach(function (el) { io.observe(el); });
  }

  function all(sel) { return sel ? Array.prototype.slice.call(document.querySelectorAll(sel)) : []; }

  // Reveal
  function reveal() {
    var els = all(cfg.reveal).filter(function (el) {
      if (el.closest('.animated')) return false;            // the site's own animations win
      var cs = getComputedStyle(el);
      return cs.transform === 'none' && cs.position !== 'absolute' && cs.position !== 'fixed';
    });
    els.forEach(function (el) { el.classList.add('rx'); });
    once(els, function (el) {
      // small stagger among siblings that arrive together
      var sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
      el.style.transitionDelay = Math.min(sib, 4) * 70 + 'ms';
      el.classList.add('rx-in');
    });
  }

  // Count-up
  var NUM = /^([^\d]*?)(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?([^\d]*)$/;
  function countUp(el) {
    var txt = el.textContent.trim();
    var m = txt.match(NUM);
    if (!m) return;
    var whole = parseInt(m[2].replace(/,/g, ''), 10);
    var dec = m[3] ? m[3].length - 1 : 0;
    var target = whole + (m[3] ? parseFloat(m[3]) : 0);
    var commas = m[2].indexOf(',') > -1 || whole >= 10000;
    var t0 = null, dur = Math.min(1600, 700 + target * 2);
    el.style.fontVariantNumeric = 'tabular-nums';
    function fmt(v) {
      var s = v.toFixed(dec);
      if (commas) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return m[1] + s + m[4];
    }
    function tick(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * e);
      if (p < 1) requestAnimationFrame(tick); else el.textContent = txt;
    }
    el.textContent = fmt(0);
    requestAnimationFrame(tick);
  }

  // Bars
  function bars() {
    if (!cfg.bars) return;
    var parts = cfg.bars.split('|');
    var boxes = all(parts[0]);
    boxes.forEach(function (b) { b.classList.add('bx'); b.setAttribute('data-bar', parts[1]); });
    once(boxes, function (b) {
      Array.prototype.forEach.call(b.querySelectorAll(parts[1]), function (bar, i) {
        bar.style.transitionDelay = i * 90 + 'ms';
      });
      requestAnimationFrame(function () { b.classList.add('bx-in'); });
    }, { threshold: 0.3 });
  }

  // Background videos: load and play only while visible. In a slider, only the current slide plays.
  function videos() {
    var vids = all('video[data-autoplay]');
    if (!vids.length) return;
    if (!hasIO) { vids.forEach(function (v) { v.preload = 'auto'; v.play(); }); return; }
    var seen = new Map();
    function current(v) { var s = v.closest('.slick-slide'); return !s || s.classList.contains('slick-current'); }
    function update(v) {
      if (seen.get(v) && current(v)) {
        if (v.preload !== 'auto') v.preload = 'auto';
        if (!still && v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      } else if (!v.paused) v.pause();
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { seen.set(e.target, e.isIntersecting && e.intersectionRatio > 0.4); update(e.target); });
    }, { threshold: [0, 0.4, 0.8] });
    vids.forEach(function (v) { io.observe(v); });
    if ('MutationObserver' in window) {
      new MutationObserver(function (list) {
        list.forEach(function (m) {
          if (m.target.classList && m.target.classList.contains('slick-slide')) {
            Array.prototype.forEach.call(m.target.querySelectorAll('video[data-autoplay]'), update);
          }
        });
      }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
    }
  }

  function start() {
    fixAmpersands(document.body);
    videos();
    if (still) return;
    document.documentElement.classList.add('rx-on');
    reveal();
    once(all(cfg.count), countUp, { threshold: 0.6 });
    bars();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
