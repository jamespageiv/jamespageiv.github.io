/* Launch shapes: the tasks from the funnel come in from the left, large, and land in the preset they belong to.
   Same presets as the launch app: Full, Lite, Promo burst, Evergreen feature, Back in stock, Moment. Illustrative grouping. */
(function () {
  var W = 1400, CW = 430, CHh = 226, GAP = 30, X0 = 25, Y0 = 8, ROWY = [Y0, Y0 + CHh + 26];
  var LC = ['#e0527a', '#f0a24b', '#4fb3a6', '#6c7ae0', '#b36cd9', '#58b368', '#e0c14b'];
  var PRE = [
    { n: 'Launch: Full', s: '7 sends, access and outreach', tag: 'Most tasks, biggest saving', t: [['Launch brief', 0], ['Tease emails', 3], ['Signup page', 3], ['Access codes', 3], ['Hero images', 1], ['Retail banners', 2], ['Social posts', 5], ['Text drafts', 3], ['Journeys', 3], ['Launch email', 3], ['Retail toolkit', 4], ['Inventory plan', 6], ['Legal approval', 0], ['Follow-up email', 3]] },
    { n: 'Launch: Lite', s: '4 sends, no access program', tag: 'Easiest first pilot', t: [['Launch brief', 0], ['Tease email', 3], ['Launch email', 3], ['Follow-up email', 3], ['Product images', 2], ['Social posts', 5], ['Product page', 6], ['Legal approval', 0]] },
    { n: 'Promo burst', s: '3 sends, short window', tag: 'Repeats every season', t: [['Offer brief', 0], ['Announce email', 3], ['Last chance email', 3], ['Promo banners', 2], ['Social posts', 5], ['Text drafts', 3], ['Price claim check', 0]] },
    { n: 'Evergreen feature', s: '1 send, single feature', tag: 'Low risk, high repeat', t: [['Feature email', 3], ['Product images', 2], ['Social post', 5], ['Link update', 6]] },
    { n: 'Back in stock', s: '1 send plus text', tag: 'Trigger driven', t: [['Restock alert', 3], ['Text alert', 3], ['Inventory check', 6], ['Product page', 6]] },
    { n: 'Moment: reactive', s: '3 sends, hours not weeks', tag: 'Speed matters most', t: [['Moment brief', 0], ['Fast creative', 2], ['Announce email', 3], ['Winners email', 3], ['Social posts', 5], ['Brand safety check', 0], ['Shop follow-up', 3]] }
  ];
  function ease(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  window.buildPresets = function (sec, esc, num) {
    var txt = (sec.p || []).map(function (p) { return '<p class="b">' + esc(p) + '</p>'; }).join('');
    return '<article class="fh-sec fh-fun fh-pre rv"><div class="fn-run"><div class="fn-pin"><div class="fn-head"><h3><span>' + num + '</span>' + esc(sec.h) + '</h3><div class="fn-txt">' + txt + '</div></div>' +
      '<div class="fn-stage"><svg viewBox="0 0 ' + W + ' 620" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Illustration: launch tasks grouped into six reusable presets, shared across brands"></svg></div>' +
      '<p class="fn-note">Illustrative grouping. The markers are hypotheses to test in a pilot, not measured results.</p></div></div></article>';
  };

  window.initPresets = function (root) {
    var el = root.querySelector('.fh-pre'); if (!el || el._on) return; el._on = 1;
    var svg = el.querySelector('svg'), run = el.querySelector('.fn-run'), pin = el.querySelector('.fn-pin');
    var sc = root.closest('.inner') || root.closest('.sheet');
    var full = !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
    var NS = 'http://www.w3.org/2000/svg';
    function mk(tag, at, par) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); (par || svg).appendChild(e); return e; }
    var r = rnd(11), cards = [], chips = [], N = 0;
    PRE.forEach(function (p, i) { N += p.t.length; });
    var seq = 0;
    PRE.forEach(function (p, i) {
      var cx = X0 + (i % 3) * (CW + GAP), cy = ROWY[Math.floor(i / 3)];
      var g = mk('g', { 'class': 'pr-card' });
      var rect = mk('rect', { x: cx, y: cy, width: CW, height: CHh, rx: 16, 'class': 'pr-rect' }, g);
      var t1 = mk('text', { x: cx + 18, y: cy + 32, 'class': 'pr-n' }, g); t1.textContent = p.n;
      var t2 = mk('text', { x: cx + 18, y: cy + 52, 'class': 'pr-s' }, g); t2.textContent = p.s;
      var ct = mk('text', { x: cx + CW - 18, y: cy + 32, 'text-anchor': 'end', 'class': 'pr-c' }, g); ct.textContent = '0 tasks';
      var tg = mk('g', { 'class': 'pr-tag', opacity: 0 }, g);
      var tw = p.tag.length * 7.4 + 22;
      mk('rect', { x: cx + CW - 18 - tw, y: cy + CHh - 34, width: tw, height: 24, rx: 12, fill: '#e0527a' }, tg);
      var tt = mk('text', { x: cx + CW - 18 - tw / 2, y: cy + CHh - 17.5, 'text-anchor': 'middle', 'class': 'pr-tt' }, tg); tt.textContent = p.tag;
      var card = { g: g, rect: rect, ct: ct, tag: tg, n: p.t.length, landed: 0 }; cards.push(card);
      p.t.forEach(function (it, j) {
        var col = j % 3, row = Math.floor(j / 3);
        var chip = { lane: it[1], lab: it[0], card: card, tx: cx + 16 + col * 132, ty: cy + 66 + row * 25, k: seq++ };
        chips.push(chip);
      });
    });
    var gC = mk('g', { 'class': 'fn-chips' });
    chips.forEach(function (c) {
      c.sx = -420 - r() * 120; c.sy = c.ty + (r() * 2 - 1) * 90;
      c.Ps = 0.04 + c.k / N * 0.62; c.dur = 0.2;
      var g = mk('g', { 'class': 'fn-c', opacity: 0 }, gC);
      mk('rect', { width: 122, height: 22, rx: 6, fill: LC[c.lane] }, g);
      var t = mk('text', { x: 8, y: 15, 'class': 'pr-ct' }, g); t.textContent = c.lab; c.g = g;
    });
    /* brands */
    var by = ROWY[1] + CHh + 22, bg = mk('g', { 'class': 'pr-brands', opacity: 0 });
    var bl = mk('text', { x: X0, y: by + 22, 'class': 'pr-s pr-bl' }, bg); bl.textContent = 'Same shapes, every brand';
    mk('line', { x1: X0 + 268, x2: X0 + 334, y1: by + 17, y2: by + 17, 'class': 'pr-bline' }, bg);
    ['Brand A', 'Brand B', 'Brand C'].forEach(function (b, i) {
      var bx = X0 + 356 + i * 150;
      mk('rect', { x: bx, y: by, width: 132, height: 34, rx: 17, 'class': 'pr-brand' }, bg);
      var t = mk('text', { x: bx + 66, y: by + 22, 'text-anchor': 'middle', 'class': 'pr-bt' }, bg); t.textContent = b;
    });

    function draw(P) {
      cards.forEach(function (c) { c.landed = 0; });
      chips.forEach(function (c) {
        if (P < c.Ps) { c.g.setAttribute('opacity', 0); return; }
        var t = ease((P - c.Ps) / c.dur), s = 2.3 - 1.3 * t, x = c.sx + (c.tx - c.sx) * t, y = c.sy + (c.ty - c.sy) * t;
        c.g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + s.toFixed(3) + ')');
        c.g.setAttribute('opacity', Math.min(1, (P - c.Ps) / 0.03).toFixed(2));
        if (t >= 1) c.card.landed++;
      });
      cards.forEach(function (c) {
        c.ct.textContent = c.landed + (c.landed === 1 ? ' task' : ' tasks');
        c.rect.setAttribute('class', 'pr-rect' + (c.landed ? ' on' : '') + (c.landed >= c.n ? ' full' : ''));
        c.tag.setAttribute('opacity', ease((P - 0.74) / 0.08).toFixed(2));
      });
      bg.setAttribute('opacity', ease((P - 0.86) / 0.08).toFixed(2));
    }
    if (!full) { draw(1); return; }
    var vh = 0;
    function upd() {
      var h = (sc && sc.clientHeight) || window.innerHeight;
      if (h !== vh) { vh = h; el.style.setProperty('--fnh', (h - 72) + 'px'); run.style.height = ((h - 72) + h * 2.2) + 'px'; }
      var t = (window.fitPx || function (n) { return n; })(run.getBoundingClientRect().top - (sc ? sc.getBoundingClientRect().top : 0)) - 72;
      draw(Math.max(0, Math.min(1, -t / Math.max(1, run.offsetHeight - pin.offsetHeight))));
    }
    el.classList.add('fn-anim');
    upd(); if (sc) { sc.addEventListener('scroll', upd, { passive: true }); if (window.ResizeObserver) new ResizeObserver(upd).observe(sc); }
    window.addEventListener('resize', upd); setTimeout(upd, 400); setTimeout(upd, 1200);
  };
})();
