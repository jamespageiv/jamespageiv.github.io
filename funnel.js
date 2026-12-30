/* The Problem as a funnel: scrolling runs a playhead from Day 120 to Day 0 across the screen. Tasks from seven functions drop in
   at their start day and drift right into a narrowing funnel, bunching up in front of one small production team. Illustrative:
   the counts mirror one real launch task list, the labels are generic. */
(function () {
  var W = 1400, CY = 290, X0 = 60, X1 = 1180, NECK = 1010, LAUNCH = 1230, AXY = 34;
  var LANES = [
    { n: 'Brief and comms', c: '#e0527a', k: 22, a: 120, b: 15, L: ['Launch brief', 'Go or no go', 'Messaging approval', 'Kickoff call', 'Catalog copy', 'Retail toolkit copy', 'Shipping comms', 'Pre-launch call', 'Press release', 'Legal approval'] },
    { n: 'Video and photo', c: '#f0a24b', k: 24, a: 105, b: 55, L: ['Shoot lock-in', 'Talent booking', 'Wardrobe order', 'Shot list', 'Pre-production call', 'Shoot day', 'Photo selects', 'Hero spot', 'Cutdowns', 'Social b-roll'] },
    { n: 'Graphics and creative', c: '#4fb3a6', k: 28, a: 85, b: 22, L: ['Product images', 'Final concept', 'Teasers', 'Launch email', 'Long-form email', 'Social graphics', 'Retail banners', 'Display ads', 'Marketplace content', 'Homepage takeover'] },
    { n: 'Digital', c: '#6c7ae0', k: 28, a: 65, b: 8, L: ['Image linking', 'Readiness setup', 'Signup page', 'Confirmation journey', 'Tease email', 'Launch email and text', 'Sold-out send', 'Partner emails', 'Cross-sell staging', 'VIP segment', 'Recap dashboard'] },
    { n: 'Strategic and retail', c: '#b36cd9', k: 16, a: 95, b: 8, L: ['Launch event', 'Retail activation', 'Partner activation', 'Seeding and early access', 'Launch kits', 'Athlete activation', 'Reviews', 'Store screens'] },
    { n: 'Social', c: '#58b368', k: 11, a: 60, b: 8, L: ['Content calendar', 'Influencer activation', 'Post scheduling', 'Link in bio', 'Cover images', 'Channel banners', 'Community plan'] },
    { n: 'Ecommerce', c: '#e0c14b', k: 11, a: 55, b: 4, L: ['Inventory outlook', 'Allocation', 'Early access', 'Product page staging', 'Queue setup', 'Listing page', 'Reviews', 'After launch'] }
  ];
  /* internal work: finished inside the team and never seen by the customer or audience */
  var INTERNAL = {}; ['Launch brief', 'Go or no go', 'Messaging approval', 'Kickoff call', 'Catalog copy', 'Pre-launch call', 'Legal approval', 'Shoot lock-in', 'Talent booking', 'Wardrobe order', 'Shot list', 'Pre-production call', 'Shoot day', 'Photo selects', 'Final concept', 'Image linking', 'Readiness setup', 'VIP segment', 'Recap dashboard', 'Retail activation', 'Partner activation', 'Athlete activation', 'Content calendar', 'Post scheduling', 'Community plan', 'Inventory outlook', 'Allocation', 'Queue setup', 'After launch', 'Retail toolkit copy', 'Shipping comms', 'Cutdowns', 'Social b-roll', 'Seeding and early access', 'Reviews'].forEach(function (k) { INTERNAL[k] = 1; });
  var PH = [['Align', 120, 90], ['Create', 90, 45], ['Prepare', 45, 15], ['Activate', 15, 0]];
  /* Internal tasks are finished and drop out of play soon after they start, because most are inputs to the next step. Only a few
     ongoing ones run on to launch. Returns the progress point at which the task is complete. */
  var ONGOING = { 'Retail activation': 1, 'Partner activation': 1, 'Athlete activation': 1, 'Recap dashboard': 1, 'After launch': 1, 'Reviews': 1, 'Community plan': 1 };
  function doneAt(base, Ps, rand) { return ONGOING[base] ? Math.max(Ps + 0.08, 0.7 + rand * 0.05) : Math.min(0.7, Ps + 0.035 + rand * 0.075); }
  var OWNER = ['Marketing lead', 'Creative producer', 'Designer', 'Digital marketer', 'Retail strategist', 'Social manager', 'Ecommerce manager'];
  var CXL = ['', 'Low', 'Low to medium', 'Medium', 'Medium to high', 'High'];
  /* illustrative detail for the hover card: owner is a role, complexity is a 1 to 5 rating, both generic */
  function info(lane, ext, rand) { var cx = ext ? 2 + Math.floor(rand * 3.99) : 1 + Math.floor(rand * 2.99); return { owner: OWNER[lane], cx: cx, cxl: CXL[cx] }; }
  window.FN_DATA = { LANES: LANES, INTERNAL: INTERNAL, doneAt: doneAt, info: info };
  function dx(day) { return X0 + (120 - day) / 120 * (X1 - X0); }
  var XE = LAUNCH + 6; /* where the dial ends, inside the Launch Day bar */
  function px(P) { return P <= 0.74 ? dx(120 - P / 0.74 * 120) : X1 + (P - 0.74) / 0.26 * (XE - X1); }
  function hh(x) { var t = Math.max(0, Math.min(1, (x - X0) / (NECK - X0))); return 26 + 214 * Math.pow(1 - t, 0.9); }
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function ease(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

  window.buildFunnel = function (sec, esc, num) {
    if (/[?&]funnel=lines/.test(location.search) && window.buildFunnelLines) return window.buildFunnelLines(sec, esc, num);
    var txt = (sec.p || []).map(function (p) { return '<p class="b">' + esc(p) + '</p>'; }).join('');
    return '<article class="fh-sec fh-fun rv"><div class="fn-run"><div class="fn-pin"><div class="fn-head"><h3><span>' + num + '</span>' + esc(sec.h) + '</h3><div class="fn-txt">' + txt + '</div></div>' +
      '<div class="fn-stage' + (/[?&]funnel=classic/.test(location.search) ? '' : ' fl-panel fn-dark') + '"><svg viewBox="0 0 ' + W + ' 590" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Illustration: about 140 launch tasks from seven functions funnel toward one small production team"></svg></div>' +
      '<p class="fn-note">Illustrative. Based on the task list for one launch: about 140 tasks, seven functions, a 120 day window. Every task appears on its own day. Finished tasks turn green and stay. Only customer-facing assets, mostly made in the last 15 days, leave through Launch Day.</p></div></div></article>';
  };

  window.initFunnel = function (root) {
    var el = root.querySelector('.fh-fun:not(.fh-pre):not(.fh-wf):not(.fh-fl)'); if (!el || el._on) return; el._on = 1;
    var svg = el.querySelector('svg'), run = el.querySelector('.fn-run'), pin = el.querySelector('.fn-pin');
    var sc = root.closest('.inner') || root.closest('.sheet');
    var full = !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
    var NS = 'http://www.w3.org/2000/svg';
    function mk(tag, at, par) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); (par || svg).appendChild(e); return e; }

    /* funnel body */
    var top = [], bot = [], x;
    for (x = X0; x <= NECK; x += 10) { top.push(x + ',' + (CY - hh(x)).toFixed(1)); bot.push(x + ',' + (CY + hh(x)).toFixed(1)); }
    var wall = mk('g', { 'class': 'fn-wall' });
    mk('polygon', { points: top.join(' ') + ' ' + NECK + ',' + (CY - 26) + ' ' + (NECK + 90) + ',' + (CY - 26) + ' ' + (NECK + 90) + ',' + (CY + 26) + ' ' + NECK + ',' + (CY + 26) + ' ' + bot.reverse().join(' '), 'class': 'fn-body' }, wall);
    mk('polyline', { points: top.join(' ') + ' ' + (NECK + 90) + ',' + (CY - 26), 'class': 'fn-line' }, wall);
    mk('polyline', { points: bot.slice().reverse().join(' ') + ' ' + (NECK + 90) + ',' + (CY + 26), 'class': 'fn-line' }, wall);
    mk('rect', { x: NECK - 6, y: CY - 32, width: 104, height: 64, rx: 10, 'class': 'fn-neck' }, wall);
    var nl = mk('text', { x: NECK + 46, y: CY - 46, 'text-anchor': 'middle', 'class': 'fn-nl' }, wall); nl.textContent = 'One small production team';

    /* timeline */
    var ax = mk('g', { 'class': 'fn-ax' });
    mk('line', { x1: X0, x2: XE + 24, y1: AXY, y2: AXY, 'class': 'fn-axl' }, ax);
    var lx = mk('text', { x: XE, y: AXY - 14, 'text-anchor': 'middle', 'class': 'fn-day fn-lx' }, ax); lx.textContent = 'LIVE';
    var prog = mk('line', { x1: X0, x2: X0, y1: AXY, y2: AXY, 'class': 'fn-axp' }, ax);
    [120, 90, 60, 45, 30, 15, 0].forEach(function (d) {
      mk('line', { x1: dx(d), x2: dx(d), y1: AXY - 6, y2: AXY + 6, 'class': 'fn-axl' }, ax);
      var t = mk('text', { x: dx(d), y: AXY - 14, 'text-anchor': 'middle', 'class': 'fn-day' }, ax); t.textContent = d === 0 ? 'DAY 0' : 'DAY ' + d;
    });
    PH.forEach(function (p) {
      var a = dx(p[1]), b = dx(p[2]);
      mk('rect', { x: a + 3, y: 540, width: b - a - 6, height: 28, rx: 8, 'class': 'fn-ph' }, ax);
      var t = mk('text', { x: (a + b) / 2, y: 559, 'text-anchor': 'middle', 'class': 'fn-pht' }, ax); t.textContent = p[0].toUpperCase();
    });
    var hit = mk('rect', { x: X0 - 24, y: AXY - 34, width: XE - X0 + 50, height: 70, fill: 'transparent', 'class': 'fn-hit' });
    var head = mk('line', { x1: X0, x2: X0, y1: AXY, y2: 530, 'class': 'fn-head' });

    var knob = mk('g', { 'class': 'fn-knob' });
    mk('circle', { r: 15, cx: 0, cy: 0, 'class': 'fn-kr' }, knob); mk('path', { d: 'M-5 -4L-9 0L-5 4M5 -4L9 0L5 4', 'class': 'fn-ka' }, knob);

    /* tasks */
    var r = rnd(7), chips = [], i, lane, j;
    LANES.forEach(function (ln, li) {
      for (j = 0; j < ln.k; j++) {
        var s = Math.max(22, ln.a - (ln.a - ln.b) * Math.pow((j + r() * 0.8) / ln.k, 1.15));
        var lab = ln.L[j % ln.L.length] + (j >= ln.L.length ? ' ' + (Math.floor(j / ln.L.length) + 1) : '');
        chips.push({ lane: li, s: s, lab: lab, ext: !INTERNAL[ln.L[j % ln.L.length]], base: ln.L[j % ln.L.length], u: (r() * 2 - 1) * 0.86, dur: 0.05 + r() * 0.04 });
      }
    });
    chips.sort(function (a, b) { return a.s - b.s; }); /* earliest start first */
    var N = chips.length;
    /* queue slots: fill from the neck outward, centre first. Chips due soonest sit nearest the neck. */
    var order = chips.map(function (c, k) { return k; }).sort(function (a, b) { return (chips[a].s - 28 * chips[a].dur) - (chips[b].s - 28 * chips[b].dur); });
    var CW = 86, CH = 17, slots = [], col = 0;
    while (slots.length < N) {
      var sx = NECK - 36 - col * (CW * 1.06), rows = Math.max(1, Math.floor(hh(sx) * 2 * 0.92 / (CH + 7)));
      for (j = 0; j < rows; j++) { var off = (j % 2 ? 1 : -1) * Math.ceil(j / 2); slots.push({ x: sx, y: CY + off * (CH + 7) - (rows % 2 ? 0 : (CH + 7) / 2) }); }
      col++;
    }
    /* every task appears at its own day and stays in the funnel. Only customer-facing assets are finished and leave, mostly in the
       last 15 days, first in, first out, at a pace the one small team can sustain. */
    var exn = 0, rr = rnd(23), byPs = chips.slice(), last = 0.6475;
    byPs.forEach(function (c) { c.Ps = (120 - c.s) / 120 * 0.74; });
    byPs.sort(function (a, b) { return a.Ps - b.Ps; });
    byPs.forEach(function (c, rank) {
      c.rank = rank; var ox = dx(c.s), oy = CY + c.u * hh(ox), nx = Math.min(NECK - 50, ox + 26 + rr() * 56);
      c.slot = { x: nx, y: CY + (oy - CY) * hh(nx) / hh(ox) }; /* it stays close to the day it appeared */
      if (!c.ext) c.dn = doneAt(c.base, c.Ps, rr());
      if (c.ext) { var t = Math.max(last + 0.001 + rr() * 0.0025, c.Ps + c.dur + 0.02); if (t <= 0.92) { c.thru = 1; c.tc = t; last = t; c.ly = CY + ((exn++ % 3) - 1) * 21; } }
    });
    el._chips = chips;
    var dark = !!el.querySelector('.fn-dark') || el.querySelector('.fn-stage').classList.contains('fn-dark');
    var AGE = ['#2f9be0', '#46c0c4', '#f0d63a', '#f08a2a', '#e11d1d'];
    function ageCol(a) { a = Math.max(0, Math.min(0.999, a)) * 4; var i = Math.floor(a), f = a - i, A = AGE[i], B = AGE[i + 1], o = '#'; for (var k = 1; k < 7; k += 2) { var v = Math.round(parseInt(A.substr(k, 2), 16) * (1 - f) + parseInt(B.substr(k, 2), 16) * f); o += (v < 16 ? '0' : '') + v.toString(16); } return o; }
    var gC = mk('g', { 'class': 'fn-chips' });
    chips.forEach(function (c) {
      var ln = LANES[c.lane]; c.w = Math.max(54, Math.round(c.lab.length * 5.1 + 16)); c.inf = info(c.lane, c.ext, rr()); c.cw = c.w;
      c.x0 = dx(c.s); c.y0 = CY + c.u * hh(c.x0);
      if (c.slot.x < c.x0 + 14) { var nx = c.x0 + 14; c.slot = { x: nx, y: CY + (c.slot.y - CY) * hh(nx) / hh(c.slot.x) }; }
      c.Ps = (120 - c.s) / 120 * 0.74;
      var g = mk('g', { 'class': 'fn-c', opacity: 0 }, gC);
      if (dark) { c.box = mk('rect', { width: c.w, height: CH, rx: 5, fill: '#1d1d25', stroke: '#2f9be0', 'stroke-width': 1.4 }, g); mk('rect', { width: 4, height: CH, rx: 2, fill: ln.c }, g); }
      else c.rc = mk('rect', { width: c.w, height: CH, rx: 5, fill: ln.c }, g);
      var t = mk('text', { x: dark ? 9 : 6, y: 12, 'class': 'fn-ct' }, g); t.textContent = c.lab;
      c.g = g;
    });

    /* nudge resting positions apart so labels can be read, keeping each task near the day it appeared */
    /* place each task, in order of appearance, at the first free spot at or to the right of its own day, so no two labels ever overlap */
    var RP = CH + 4, placed = [];
    function clash(a, ax_, ay_, b) {
      if ((a.thru && b.Ps > a.tc + 0.13) || (b.thru && a.Ps > b.tc + 0.13)) return false; /* one of them has already left */
      var aw = a.w, bw = b.w;
      return ax_ < b.slot.x + bw + 5 && b.slot.x < ax_ + aw + 5 && Math.abs(ay_ - b.slot.y) < RP;
    }
    chips.slice().sort(function (p, q) { return p.Ps - q.Ps; }).forEach(function (c) {
      var done = false, pr = Math.round(c.u * Math.floor((hh(c.x0 + 14) - CH - 4) / RP));
      for (var xx = c.x0 + 14; xx <= NECK - 40 - c.w && !done; xx += 10) {
        var mr = Math.floor((hh(xx + c.w / 2) - CH - 4) / RP);
        for (var k = 0; k <= 2 * mr && !done; k++) {
          var r = pr + (k % 2 ? 1 : -1) * Math.ceil(k / 2); if (Math.abs(r) > mr) continue;
          var yy = CY + r * RP, ok = true;
          for (var q = 0; q < placed.length; q++) if (clash(c, xx, yy, placed[q])) { ok = false; break; }
          if (ok) { c.slot = { x: xx, y: yy }; done = true; }
        }
      }
      if (!done) c.slot = { x: Math.min(NECK - 40 - c.w, c.x0 + 14), y: CY };
      placed.push(c);
    });
    chips.forEach(function (c) { c.x0 = c.slot.x; c.y0 = c.slot.y; c.dur = 0.02; }); /* a task appears at its own resting place, so nothing slides across other labels */
    var lg = mk('g', { 'class': 'fn-lg' });
    mk('rect', { x: LAUNCH - 34, y: CY - 175, width: 68, height: 350, rx: 14, 'class': 'fn-launch' }, lg);
    var lt = mk('text', { transform: 'translate(' + LAUNCH + ' ' + CY + ') rotate(-90)', 'text-anchor': 'middle', 'class': 'fn-lt' }, lg); lt.textContent = 'LAUNCH DAY';

    /* legend and counters */
    var HUD = document.createElement('div'); HUD.className = 'fn-hud';
    HUD.innerHTML = '<div class="fn-cnt"><b data-k="day">Day 120</b><span>to launch</span></div><div class="fn-cnt"><b data-k="open">0</b><span>tasks in play</span></div><div class="fn-cnt"><b data-k="done">0</b><span>assets launched</span></div>' +
      '<ul class="fn-leg">' + LANES.map(function (l) { return '<li><i style="background:' + l.c + '"></i>' + l.n + ' <em>' + l.k + '</em></li>'; }).join('') + '</ul>';
    el.querySelector('.fn-stage').appendChild(HUD);
    var kd = HUD.querySelector('[data-k=day]'), ko = HUD.querySelector('[data-k=open]'), kn = HUD.querySelector('[data-k=done]');

    var tip = document.createElement('div'); tip.className = 'fn-tip'; el.querySelector('.fn-stage').appendChild(tip);
    svg.addEventListener('mousemove', function (e) {
      var m = svg.getScreenCTM(); if (!m || drag) { tip.style.opacity = 0; return; }
      var X = (e.clientX - m.e) / m.a, Y = (e.clientY - m.f) / m.d, hit = null;
      for (var i = chips.length - 1; i >= 0; i--) { var c = chips[i]; if (!c.vis) continue; var w = (c.cw || c.w) * c.ps, h = CH * c.ps; if (X >= c.px && X <= c.px + w && Y >= c.py - h / 2 && Y <= c.py + h / 2) { hit = c; break; } }
      if (!hit) { tip.style.opacity = 0; return; }
      var done = Math.round(120 - Math.min(0.74, hit.dn || hit.tc || 0.74) / 0.74 * 120), ln = LANES[hit.lane], inf = hit.inf, stage = el.querySelector('.fn-stage').getBoundingClientRect();
      tip.innerHTML = '<b>' + hit.lab + '</b><span class="fn-tl"><i style="background:' + ln.c + '"></i>' + ln.n + '</span>' +
        '<dl><dt>Owner</dt><dd>' + inf.owner + '</dd><dt>Complexity</dt><dd>' + '<u>' + '\u25CF'.repeat(inf.cx) + '</u><s>' + '\u25CF'.repeat(5 - inf.cx) + '</s> ' + inf.cxl + '</dd>' +
        '<dt>Starts</dt><dd>Day ' + Math.round(hit.s) + '</dd><dt>' + (hit.ext ? 'Delivered' : 'Complete') + '</dt><dd>' + (hit.ext ? (hit.thru ? 'Day ' + Math.max(0, Math.round(120 - hit.tc / 0.74 * 120)) : 'Launch Day') : 'Day ' + Math.max(0, done)) + '</dd>' +
        '<dt>Status</dt><dd>' + (hit.st === 'done' ? 'Complete, stays in the funnel' : hit.st === 'out' ? 'Leaving through Launch Day' : 'In progress') + '</dd></dl>' +
        '<em>' + (hit.ext ? 'Customer-facing asset' : 'Internal work') + ' | illustrative detail</em>';
      var tx = e.clientX - stage.left + 16, ty = e.clientY - stage.top + 16; tip.style.left = Math.min(tx, stage.width - 270) + 'px'; tip.style.top = Math.min(ty, stage.height - 190) + 'px'; tip.style.opacity = 1;
    });
    svg.addEventListener('mouseleave', function () { tip.style.opacity = 0; });
    var lastP = 0;
    function draw(P) {
      var pp = Math.min(1, P / 0.74), day = 120 - pp * 120, hx = px(P);
      head.setAttribute('x1', hx); head.setAttribute('x2', hx); prog.setAttribute('x2', hx);
      head.style.opacity = P > 0.005 ? 1 : 0;
      knob.setAttribute('transform', 'translate(' + hx.toFixed(1) + ' ' + AXY + ')'); lastP = P;
      var open = 0, done = 0, cmp = 0;
      chips.forEach(function (c) {
        if (P < c.Ps) { c.g.setAttribute('opacity', 0); c.vis = false; return; }
        var tt = ease((P - c.Ps) / c.dur), x = c.x0 + (c.slot.x - c.x0) * tt, y = c.y0 + (c.slot.y - c.y0) * tt, sc2 = 1 - 0.18 * tt, al = Math.min(1, (P - c.Ps) / 0.02) * 0.95;
        var tcl = c.thru ? c.tc : (c.quick ? c.qt : -1);
        if (tcl >= 0 && P > tcl) {
          /* cleared: squeeze through the neck, cross the Launch Day bar and leave off the right edge */
          var t0 = ease((tcl - c.Ps) / c.dur), sx0 = c.x0 + (c.slot.x - c.x0) * t0, sy0 = c.y0 + (c.slot.y - c.y0) * t0, go = Math.min(1, (P - tcl) / 0.13), NX = NECK + 44, EX = 1560;
          if (go < 0.5) { var u = ease(go / 0.5); x = sx0 + (NX - sx0) * u; y = sy0 + (c.ly - sy0) * u; sc2 = 0.82; al = 0.95; }
          else if (c.ext) { var v = (go - 0.5) / 0.5; x = NX + (EX - NX) * v * v * (3 - 2 * v); y = c.ly; sc2 = 0.82; al = 0.95; }
          else { var w = ease((go - 0.5) / 0.35); x = NX + 6 * w; y = CY; sc2 = 0.82 * (1 - 0.6 * w); al = 0.95 * (1 - w); } /* internal work is done at the neck and drops away */
          if (go >= 1) { al = 0; done++; } else open++;
        } else if (!c.ext && P > c.dn) { /* complete: stays in the funnel, turns green */
          c.fin = 1; cmp++;
        } else open++;
        c.px = x; c.py = y; c.ps = sc2; c.vis = al > 0.05; c.st = (tcl >= 0 && P > tcl) ? 'out' : (!c.ext && P > c.dn ? 'done' : 'open');
        c.g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + (y - CH / 2 * sc2).toFixed(1) + ') scale(' + sc2.toFixed(3) + ')');
        c.g.setAttribute('opacity', al.toFixed(2));
        var fin = !c.ext && P > c.dn; 
        if (c.box) { c.box.setAttribute('stroke', fin ? '#3ecf74' : ageCol((P - c.Ps) / 0.5)); c.box.setAttribute('fill', fin ? '#12301f' : '#1d1d25'); }
        else if (c.rc) c.rc.setAttribute('opacity', fin ? 0.45 : 0.95);
      });
      kd.textContent = P >= 0.74 ? 'Day 0' : 'Day ' + Math.round(day);
      ko.textContent = open; kn.textContent = done;
      el.classList.toggle('fn-end', P >= 0.97);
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
    /* drag the playhead (or click the timeline) to scrub: it moves the page scroll, so scrolling and dragging stay in step */
    var drag = false;
    function scrub(e) {
      var m = svg.getScreenCTM(); if (!m || !sc) return;
      var x = (e.clientX - m.e) / m.a, target = x <= X1 ? Math.max(0, (x - X0) / (X1 - X0)) * 0.74 : Math.min(1, 0.74 + (x - X1) / (XE - X1) * 0.26), range = run.offsetHeight - pin.offsetHeight;
      sc.style.scrollBehavior = 'auto'; sc.scrollTop += (target - lastP) * range; upd();
    }
    svg.addEventListener('pointerdown', function (e) { if (!e.target.closest('.fn-hit,.fn-knob')) return; drag = true; try { svg.setPointerCapture(e.pointerId); } catch (x) {} el.classList.add('fn-drag'); scrub(e); e.preventDefault(); });
    svg.addEventListener('pointermove', function (e) { if (drag) scrub(e); });
    function end() {
      var was = drag; drag = false; el.classList.remove('fn-drag');
      /* let go at the far end and the page carries on into what comes next, like scrolling past it */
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
