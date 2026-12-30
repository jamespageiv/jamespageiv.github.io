/* The Problem as a line chart in the style of a dark editorial infographic: one thin track per task, a bar that grows from the day the task
   appears and shifts from blue to red as it ages, and, for customer-facing assets only, a 45 degree bend into a red bundle that leaves
   through Launch Day. Switch on with ?funnel=lines. Illustrative. */
(function () {
  var W = 1400, X0 = 60, X1 = 1060, XD = 935, XE = 1290, EXIT = 1620, TOP = 74, AX = 36;
  function dx(day) { return X0 + (120 - day) / 120 * (X1 - X0); }
  function px(P) { return P <= 0.74 ? dx(120 - P / 0.74 * 120) : X1 + (P - 0.74) / 0.26 * (XE - X1); }
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function ease(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  var PH = [['Align', 120, 90], ['Create', 90, 45], ['Prepare', 45, 15], ['Activate', 15, 0]];

  window.buildFunnelLines = function (sec, esc, num) {
    var txt = (sec.p || []).map(function (p) { return '<p class="b">' + esc(p) + '</p>'; }).join('');
    return '<article class="fh-sec fh-fun fh-fl rv"><div class="fn-run"><div class="fn-pin"><div class="fn-head"><h3><span>' + num + '</span>' + esc(sec.h) + '</h3><div class="fn-txt">' + txt + '</div></div>' +
      '<div class="fn-stage fl-panel"><svg viewBox="0 0 ' + W + ' 640" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Illustration: about 140 launch tasks as lines that age from blue to red, with customer-facing assets leaving through Launch Day"></svg></div>' +
      '<div class="fl-key"><span class="fl-grad"></span><span>Each line is a task. Blue is new, red has been open a long time.</span></div>' +
      '<p class="fn-note">Illustrative. Based on the task list for one launch: about 140 tasks, seven functions, a 120 day window. Every task appears on its own day. Finished tasks turn green and stay. Only customer-facing assets, mostly made in the last 15 days, leave through Launch Day.</p></div></div></article>';
  };

  window.initFunnelLines = function (root) {
    var el = root.querySelector('.fh-fl'); if (!el || el._on || !window.FN_DATA) return; el._on = 1;
    var svg = el.querySelector('svg'), run = el.querySelector('.fn-run'), pin = el.querySelector('.fn-pin'), sc = root.closest('.inner') || root.closest('.sheet');
    var full = !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
    var NS = 'http://www.w3.org/2000/svg', LANES = window.FN_DATA.LANES, INTERNAL = window.FN_DATA.INTERNAL;
    function mk(tag, at, par) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); (par || svg).appendChild(e); return e; }

    var defs = mk('defs', {});
    var gr = mk('linearGradient', { id: 'flg', x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
    [['0', '#2f9be0'], ['.33', '#46c0c4'], ['.55', '#f0d63a'], ['.78', '#f08a2a'], ['1', '#e11d1d']].forEach(function (c) { mk('stop', { offset: c[0], 'stop-color': c[1] }, gr); });
    mk('rect', { x: 0, y: 0, width: W, height: 640, fill: '#08080b', rx: 0 });

    /* tasks, grouped by function, earliest first */
    var r = rnd(7), tasks = [];
    LANES.forEach(function (ln, li) {
      var arr = [];
      for (var j = 0; j < ln.k; j++) {
        var s = Math.max(22, ln.a - (ln.a - ln.b) * Math.pow((j + r() * 0.8) / ln.k, 1.15));
        var base = ln.L[j % ln.L.length];
        arr.push({ lane: li, s: s, lab: base + (j >= ln.L.length ? ' ' + (Math.floor(j / ln.L.length) + 1) : ''), ext: !INTERNAL[base], base: base, dur: 0.2 + r() * 0.1, u: r() });
      }
      arr.sort(function (a, b) { return b.s - a.s; });
      arr.forEach(function (t) { tasks.push(t); });
    });
    var N = tasks.length, GAP = 12, pitch = (440 - GAP * (LANES.length - 1)) / N;
    tasks.forEach(function (t, i) { t.y = TOP + i * pitch + t.lane * GAP; t.x0 = dx(t.s); t.Ps = (120 - t.s) / 120 * 0.74; });

    /* axis and phases */
    var ax = mk('g', {});
    mk('line', { x1: X0, x2: XE + 30, y1: AX, y2: AX, 'class': 'fl-axl' }, ax);
    [120, 90, 60, 45, 30, 15, 0].forEach(function (d) {
      mk('line', { x1: dx(d), x2: dx(d), y1: AX - 5, y2: 590, 'class': d === 15 ? 'fl-div' : 'fl-grid' }, ax);
      var t = mk('text', { x: dx(d), y: AX - 12, 'text-anchor': 'middle', 'class': 'fl-day' }, ax); t.textContent = d === 0 ? 'DAY 0' : 'DAY ' + d;
    });
    var lv = mk('text', { x: XE, y: AX - 12, 'text-anchor': 'middle', 'class': 'fl-day' }, ax); lv.textContent = 'LIVE';
    PH.forEach(function (p) { var a = dx(p[1]), b = dx(p[2]); mk('rect', { x: a + 3, y: 598, width: b - a - 6, height: 26, rx: 8, 'class': 'fl-ph' }, ax); var t = mk('text', { x: (a + b) / 2, y: 616, 'text-anchor': 'middle', 'class': 'fl-pht' }, ax); t.textContent = p[0].toUpperCase(); });
    var dl = mk('text', { x: XD + 6, y: 590 - 2, 'class': 'fl-cap' }, ax); dl.textContent = '';

    /* function labels in the gap above each band */
    LANES.forEach(function (ln, li) {
      var first = tasks.filter(function (t) { return t.lane === li; })[0];
      var lt0 = mk('text', { x: X0, y: first.y - 5, 'class': 'fl-lane', fill: ln.c }, ax); lt0.textContent = ln.n.toUpperCase() + '  ' + ln.k;
    });

    /* thin tracks, bars, dots */
    var gT = mk('g', {}), gB = mk('g', {}), gX = mk('g', {}), gD = mk('g', {}), gL = mk('g', {});
    var ext = tasks.filter(function (t) { return t.ext; }).sort(function (a, b) { return a.y - b.y; });
    var BY0 = 290, BH = 52;
    ext.forEach(function (t, i) { t.yc = BY0 + (ext.length > 1 ? i / (ext.length - 1) : 0.5) * BH; });
    tasks.forEach(function (t) {
      mk('line', { x1: X0, x2: XD, y1: t.y, y2: t.y, 'class': 'fl-trk' }, gT);
      t.bar = mk('rect', { x: t.x0, y: t.y - 0.9, width: 0, height: 1.8, rx: 0.9, fill: 'url(#flg)' }, gB);
      var ti = mk('title', {}, t.bar); ti.textContent = t.lab;
      t.dot = mk('circle', { cx: t.x0, cy: t.y, r: 2.4, fill: LANES[t.lane].c, opacity: 0 }, gD);
      if (t.ext) {
        var xs = XD, dy = Math.abs(t.y - t.yc), sgn = t.yc > t.y ? 1 : -1, xb = xs + 6;
        t.path = mk('path', { d: 'M' + xs + ' ' + t.y + 'H' + xb + 'L' + (xb + dy) + ' ' + t.yc + 'H' + EXIT, 'class': 'fl-exit', opacity: 0 }, gX);
        t.len = t.path.getTotalLength(); t.path.style.strokeDasharray = t.len; t.path.style.strokeDashoffset = t.len;
      }
    });
    var rd = rnd(31); tasks.forEach(function (t) { if (!t.ext) t.dn = window.FN_DATA.doneAt(t.base, t.Ps, rd()); });
    /* first in, first out, from Day 15 at a pace one small team can sustain */
    var rr = rnd(23), last = 0.6475;
    tasks.filter(function (t) { return t.ext; }).sort(function (a, b) { return a.Ps - b.Ps; }).forEach(function (t) { var tc = Math.max(last + 0.001 + rr() * 0.0025, t.Ps + t.dur + 0.02); t.tc = tc; last = tc; });

    /* launch day, semi transparent, on top */
    mk('rect', { x: XE - 34, y: 60, width: 68, height: 500, rx: 14, 'class': 'fl-launch' });
    var lt = mk('text', { transform: 'translate(' + XE + ' 310) rotate(-90)', 'text-anchor': 'middle', 'class': 'fl-lt' }, svg); lt.textContent = 'LAUNCH DAY';
    var bl = mk('text', { x: (X0 + XD) / 2 - 90, y: 626 - 600, 'class': 'fl-cap' }); bl.textContent = '';
    var head = mk('line', { x1: X0, x2: X0, y1: AX, y2: 592, 'class': 'fl-head' });
    var hit = mk('rect', { x: X0 - 24, y: AX - 32, width: XE - X0 + 60, height: 64, fill: 'transparent', 'class': 'fn-hit' });
    var knob = mk('g', { 'class': 'fn-knob' }); mk('circle', { r: 15, 'class': 'fn-kr' }, knob); mk('path', { d: 'M-5 -4L-9 0L-5 4M5 -4L9 0L5 4', 'class': 'fn-ka' }, knob);

    var HUD = document.createElement('div'); HUD.className = 'fn-hud fl-hud';
    HUD.innerHTML = '<div class="fn-cnt"><b data-k="day">Day 120</b><span>to launch</span></div><div class="fn-cnt"><b data-k="open">0</b><span>tasks in play</span></div><div class="fn-cnt"><b data-k="done">0</b><span>assets launched</span></div>';
    el.querySelector('.fn-stage').appendChild(HUD);
    var RD = document.createElement('div'); RD.className = 'fl-read';
    var byPs = tasks.slice().sort(function (a, b) { return a.Ps - b.Ps; }), byTc = tasks.filter(function (t) { return t.ext; }).sort(function (a, b) { return a.tc - b.tc; }), tkKey = '';
    function chip(t) { return '<i style="background:' + LANES[t.lane].c + '"></i>' + t.lab; }
    function ticker(P) {
      var a = [], b = [], i;
      for (i = 0; i < byPs.length && byPs[i].Ps <= P; i++) a.push(byPs[i]);
      for (i = 0; i < byTc.length && byTc[i].tc <= P; i++) b.push(byTc[i]);
      a = a.slice(-6).reverse(); b = b.slice(-5).reverse();
      var key = a.map(function (t) { return t.lab; }).join() + '|' + b.map(function (t) { return t.lab; }).join(); if (key === tkKey || hov) return; tkKey = key;
      RD.innerHTML = '<div><em>Just appeared</em>' + (a.length ? a.map(chip).join('<s></s>') : 'Nothing yet') + '</div>' + (b.length ? '<div class="out"><em>Leaving through Launch Day</em>' + b.map(chip).join('<s></s>') + '</div>' : '');
    }
    function backToTicker() { tkKey = ''; ticker(lastP); } el.querySelector('.fn-stage').appendChild(RD);
    var hov = null;
    svg.addEventListener('mousemove', function (e) {
      var m = svg.getScreenCTM(); if (!m || drag) return;
      var x = (e.clientX - m.e) / m.a, y = (e.clientY - m.f) / m.d, best = null, bd = 3.2;
      tasks.forEach(function (t) { var d = Math.abs(t.y - y); if (d < bd && x >= t.x0 - 4 && x <= XD + 4 && (px(lastP) >= t.x0)) { bd = d; best = t; } });
      if (hov && hov !== best) { hov.bar.setAttribute('height', 1.8); hov.bar.setAttribute('y', hov.y - 0.9); }
      hov = best;
      if (best) { best.bar.setAttribute('height', 4.4); best.bar.setAttribute('y', best.y - 2.2); RD.innerHTML = '<b>' + best.lab + '</b> ' + LANES[best.lane].n + ' | appears Day ' + Math.round(best.s) + (best.ext ? ' | customer-facing, leaves through Launch Day' : ' | stays in the funnel'); }
      else backToTicker();
    });
    svg.addEventListener('mouseleave', function () { if (hov) { hov.bar.setAttribute('height', 1.8); hov.bar.setAttribute('y', hov.y - 0.9); hov = null; } backToTicker(); });
    var kd = HUD.querySelector('[data-k=day]'), ko = HUD.querySelector('[data-k=open]'), kn = HUD.querySelector('[data-k=done]'), lastP = 0;

    function draw(P) {
      lastP = P; var hx = px(P), day = 120 - Math.min(1, P / 0.74) * 120, open = 0, done = 0;
      head.setAttribute('x1', hx); head.setAttribute('x2', hx); head.style.opacity = P > 0.005 ? 1 : 0;
      knob.setAttribute('transform', 'translate(' + hx.toFixed(1) + ' ' + AX + ')');
      tasks.forEach(function (t) {
        if (hx < t.x0) { t.bar.setAttribute('width', 0); t.dot.setAttribute('opacity', 0); return; }
        t.dot.setAttribute('opacity', 1);
        t.bar.setAttribute('width', Math.max(0, Math.min(hx, XD) - t.x0).toFixed(1));
        if (t.ext) {
          var g = ease((P - t.tc) / 0.13);
          t.path.setAttribute('opacity', g > 0 ? 1 : 0); t.path.style.strokeDashoffset = (t.len * (1 - g)).toFixed(1);
          if (g >= 1) done++; else open++;
        } else if (P > t.dn) { t.bar.setAttribute('fill', '#3ecf74'); t.dot.setAttribute('fill', '#3ecf74'); t.bar.setAttribute('width', Math.max(0, Math.min(px(t.dn), XD) - t.x0).toFixed(1)); }
        else { t.bar.setAttribute('fill', 'url(#flg)'); t.dot.setAttribute('fill', LANES[t.lane].c); open++; }
      });
      ticker(P);
      kd.textContent = P >= 0.74 ? 'Day 0' : 'Day ' + Math.round(day); ko.textContent = open; kn.textContent = done;
    }
    if (!full) { draw(1); return; }
    var vh = 0;
    function upd() {
      var h = (sc && sc.clientHeight) || window.innerHeight;
      if (h !== vh) { vh = h; el.style.setProperty('--fnh', (h - 72) + 'px'); run.style.height = ((h - 72) + h * 2.6) + 'px'; }
      var t = (window.fitPx || function (n) { return n; })(run.getBoundingClientRect().top - (sc ? sc.getBoundingClientRect().top : 0)) - 72;
      draw(Math.max(0, Math.min(1, -t / Math.max(1, run.offsetHeight - pin.offsetHeight))));
    }
    el.classList.add('fn-anim');
    var drag = false;
    function scrub(e) {
      var m = svg.getScreenCTM(); if (!m || !sc) return;
      var x = (e.clientX - m.e) / m.a, target = x <= X1 ? Math.max(0, (x - X0) / (X1 - X0)) * 0.74 : Math.min(1, 0.74 + (x - X1) / (XE - X1) * 0.26), range = run.offsetHeight - pin.offsetHeight;
      sc.style.scrollBehavior = 'auto'; sc.scrollTop += (target - lastP) * range; upd();
    }
    svg.addEventListener('pointerdown', function (e) { if (!e.target.closest('.fn-hit,.fn-knob')) return; drag = true; try { svg.setPointerCapture(e.pointerId); } catch (x) {} scrub(e); e.preventDefault(); });
    svg.addEventListener('pointermove', function (e) { if (drag) scrub(e); });
    function end() {
      var was = drag; drag = false;
      if (was && lastP >= 0.97 && sc && el.nextElementSibling) {
        var d = (window.fitPx || function (n) { return n; })(el.nextElementSibling.getBoundingClientRect().top - sc.getBoundingClientRect().top) - 80;
        sc.style.scrollBehavior = 'smooth'; sc.scrollTop += d; setTimeout(function () { sc.style.scrollBehavior = 'auto'; }, 1200);
      }
    }
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    upd(); if (sc) { sc.addEventListener('scroll', upd, { passive: true }); if (window.ResizeObserver) new ResizeObserver(upd).observe(sc); }
    window.addEventListener('resize', upd); setTimeout(upd, 400); setTimeout(upd, 1200);
  };
})();
