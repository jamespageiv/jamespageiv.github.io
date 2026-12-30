/* Customer context loop: two lifecycle rings of customer moments, with the attributes captured at each stage.
   Illustrative. Persona, moment and attribute names are generic stand-ins. */
(function () {
  var STAGES = {
    discover:  { n: 'Discovery and Fit', a: ['Email/Phone/Web ID', 'Consent', 'Training/Fit Profile', 'Intent Signals', 'Run Frequency'] },
    choose:    { n: 'Choose and Buy', a: ['Cart and PDP Behavior', 'Order ID', 'Model/Color/Promo/Location', 'First time vs. repeat', 'Replacement Window'] },
    onboard:   { n: 'Onboard', a: ['Account Completion', 'Product Registration', 'Fit Feedback', '1st Week Miles', 'Training Intent'] },
    train:     { n: 'Train and Improve', a: ['Activity Captured', 'Club/Brand Affinity', 'Q&A Engagement', 'Product Review', 'QR Code Scans'] },
    service:   { n: 'Service and Retain', a: ['Case Reasons', 'Refund/Exchange Details', 'VIP/High Risk Profile', 'Product Affinity', 'Loyalty Tier', 'Rewards Balance'] },
    community: { n: 'Community and Advocacy', a: ['Social Media Connection', 'Event RSVP', 'Race Registration', 'Referral Code Usage'] }
  };
  /* journey order: left ring counter-clockwise, then right ring clockwise */
  var LEFT = [['Finds a Running Club', 'discover'], ['Joins Loyalty', 'discover'], ['Exchanges Online', 'service'], ['Earns Loyalty Points w/ Review', 'service'], ['Connects Fitness App', 'onboard'], ['Begins a Training Plan', 'onboard'], ['Buys Race Day Shoes In-Store', 'choose'], ['Logs First 100 Miles', 'train'], ['Buys Daily Trainer Online', 'choose']];
  var RIGHT = [['Uses Fit Finder via SMS', 'discover'], ['Upcycles Worn Shoes for Points', 'service'], ['Buys New Colorway w/ First Access', 'choose'], ['Donates Miles for Charity', 'community'], ['Tags the Brand on Social', 'community'], ['Levels Up in Loyalty', 'service'], ['Provides Feedback on Shoes', 'train'], ['Checks In at City Pop-Up', 'community'], ['Joins Ambassador Program', 'community']];
  var CY = 430, LX = 500, RX = 1000, R = 180, BW = 124;
  /* callout: heading anchor, list start, connector */
  var CALL = {
    discover:  { x: 640, y: -5, an: 'start', line: 'M624 -11H600V182' },
    choose:    { x: 185, y: 240, an: 'end', line: 'M195 234H317' },
    onboard:   { x: 185, y: 620, an: 'end', line: 'M195 614H305' },
    train:     { x: 1315, y: 620, an: 'start', line: 'M1305 614H1195' },
    service:   { x: 1315, y: 240, an: 'start', line: 'M1305 234H1183' },
    community: { x: 1040, y: 5, an: 'start', line: 'M1032 -1H1010V163' }
  };
  var ORDER = ['discover', 'choose', 'onboard', 'community', 'service', 'train'];
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function wrap(s, max) {
    var out = [], cur = '';
    s.split(' ').forEach(function (w) { if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; });
    if (cur) out.push(cur);
    return out;
  }
  function pt(cx, a, r) { var t = a * Math.PI / 180; return [cx + r * Math.cos(t), CY + r * Math.sin(t)]; }
  /* a moment: dot above its words, the whole block centred on (x,y) so it sits in the middle of the band */
  function mo(label, stage, x, y) {
    var ls = wrap(label, 12), n = ls.length, h = 15, bh = 30 + n * h, top = y - bh / 2;
    var tx = ls.map(function (l, i) { return '<tspan x="' + x.toFixed(1) + '" dy="' + (i ? h : 0) + '">' + esc(l) + '</tspan>'; }).join('');
    return '<g class="mo" data-s="' + stage + '" data-m="' + esc(label) + '" tabindex="0"><circle class="mdot" cx="' + x.toFixed(1) + '" cy="' + (top + 12).toFixed(1) + '" r="12"/><text class="mt" x="' + x.toFixed(1) + '" y="' + (top + 30 + h * 0.8).toFixed(1) + '" text-anchor="middle">' + tx + '</text></g>';
  }
  function moments(list, cx, start, step) {
    return list.map(function (m, k) { var t = pt(cx, start + k * step, R); return mo(m[0], m[1], t[0], t[1]); }).join('');
  }
  function ticks(cx, other) {
    var s = '';
    for (var a = 0; a < 360; a += 3) {
      var p = pt(cx, a, 254), q = pt(cx, a, 268);
      if (Math.hypot(p[0] - other, p[1] - CY) < 292) continue;
      s += 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'L' + q[0].toFixed(1) + ' ' + q[1].toFixed(1);
    }
    return s;
  }
  /* one continuous band: two circles joined by crossing internal tangents, so it reads as an infinity loop */
  function infinity() {
    var d = RX - LX, h = d / 2, th = Math.acos(R / h), cs = Math.cos(th), sn = Math.sin(th);
    var lt = [LX + R * cs, CY - R * sn], lb = [LX + R * cs, CY + R * sn], rt = [RX - R * cs, CY - R * sn], rb = [RX - R * cs, CY + R * sn];
    function f(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
    var loop = 'M' + f(lt) + 'A' + R + ' ' + R + ' 0 1 0 ' + f(lb) + 'L' + f(rt) + 'A' + R + ' ' + R + ' 0 1 1 ' + f(rb) + 'Z';
    var over = 'M' + f(lb) + 'L' + f(rt);
    return '<path d="' + loop + '" fill="none" stroke="url(#lpA)" stroke-width="' + BW + '" stroke-linejoin="miter"/>' +
      '<path d="' + over + '" fill="none" stroke="rgba(10,16,70,.3)" stroke-width="' + BW + '" filter="url(#lpBlur)" transform="translate(0 3)"/><path d="' + over + '" fill="none" stroke="url(#lpA)" stroke-width="' + BW + '"/>';
  }
  /* milestones across the crossing: dot on the band, label in the open space above or below */
  var MIDA = [['Opts In to Text Alerts', 'discover', 704, 484], ['Redeems First Offer', 'choose', 796, 376]];
  var MIDB = [['Refers a Friend', 'community', 796, 484], ['Renews Membership', 'service', 704, 376]];
  function mid(list) { return list.map(function (m) { return mo(m[0], m[1], m[2], m[3]); }).join(''); }
  /* mile markers around the outside of the rings, set along the curve like the original slide */
  var MILES = [[LX, 239, 40], [LX, 302, 8], [LX, 199, 89], [LX, 158, 136], [LX, 119, 240], [LX, 66, 300], [RX, 262, 378], [RX, 305, 415], [RX, 52, 525], [RX, 118, 614]];
  function miles() {
    return MILES.map(function (m) {
      var p = pt(m[0], m[1], 292), rot = m[1] > 180 ? m[1] + 90 : m[1] - 90;
      return '<text class="mi" transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ') rotate(' + rot + ')" text-anchor="middle" dominant-baseline="middle">Mile ' + m[2] + '</text>';
    }).join('');
  }
  /* reverse a simple M/H/V connector so a mask can draw it outward from the ring */
  function rev(d) {
    var t = d.match(/[MHV]-?[\d.]+(?: -?[\d.]+)?/g), x = 0, y = 0, pts = [];
    t.forEach(function (c) { var n = c.slice(1).split(' ').map(Number); if (c[0] === 'M') { x = n[0]; y = n[1]; } else if (c[0] === 'H') x = n[0]; else y = n[0]; pts.push([x, y]); });
    return 'M' + pts.reverse().map(function (p) { return p[0] + ' ' + p[1]; }).join('L');
  }
  function callouts() {
    return Object.keys(CALL).map(function (k) {
      var c = CALL[k], st = STAGES[k], dx = c.an === 'end' ? -14 : 14;
      var items = st.a.map(function (t, i) {
        var y = c.y + 30 + i * 23, bx = c.an === 'end' ? c.x : c.x + 4;
        return '<circle class="bu" style="transition-delay:' + (.25 + i * .08).toFixed(2) + 's" cx="' + (c.an === 'end' ? c.x + 8 : c.x - 6) + '" cy="' + (y - 5) + '" r="3.2"/><text class="it" style="transition-delay:' + (.25 + i * .08).toFixed(2) + 's" x="' + (c.an === 'end' ? c.x - 8 : c.x + 8) + '" y="' + y + '" text-anchor="' + c.an + '">' + esc(t) + '</text>';
      }).join('');
      return '<g class="cg" data-s="' + k + '" tabindex="0"><mask id="lpm_' + k + '" maskUnits="userSpaceOnUse" x="-200" y="-100" width="1900" height="1000"><path class="lpg" d="' + rev(c.line) + '" pathLength="1" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="1" stroke-dashoffset="0"/></mask><path class="cl" mask="url(#lpm_' + k + ')" d="' + c.line + '"/><text class="ch" x="' + c.x + '" y="' + c.y + '" text-anchor="' + c.an + '">' + esc(st.n) + '</text>' + items + '</g>';
    }).join('');
  }
  /* the hole of a lobe: the inner circle plus the point that runs into the crossing */
  function hull(cx, dir) {
    var h = (RX - LX) / 2, th = Math.acos(R / h), sa = Math.sin(Math.atan2(2 * R * Math.sin(th), RX - LX - 2 * R * Math.cos(th)));
    var ri = R - BW / 2, ap = (LX + RX) / 2 - dir * (BW / 2) / sa, d = Math.abs(ap - cx), psi = Math.acos(ri / d);
    var x = cx + dir * ri * Math.cos(psi), y1 = CY - ri * Math.sin(psi), y2 = CY + ri * Math.sin(psi);
    return 'M' + ap.toFixed(1) + ' ' + CY + 'L' + x.toFixed(1) + ' ' + y1.toFixed(1) + 'A' + ri + ' ' + ri + ' 0 1 ' + (dir > 0 ? 0 : 1) + ' ' + x.toFixed(1) + ' ' + y2.toFixed(1) + 'Z';
  }
  window.buildLoop = function () {
    var def = '<defs><filter id="lpBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter><linearGradient id="lpA" gradientUnits="userSpaceOnUse" x1="258" y1="0" x2="1242" y2="0"><stop offset="0" stop-color="#3b7bff"/><stop offset=".42" stop-color="#2447c4"/><stop offset=".58" stop-color="#3a2fb8"/><stop offset="1" stop-color="#4a36c8"/></linearGradient><linearGradient id="lpP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b6bff" stop-opacity=".92"/><stop offset="1" stop-color="#2c2bb5" stop-opacity=".95"/></linearGradient>' +
      '<clipPath id="lpCa"><path d="' + hull(LX, 1) + '"/></clipPath><clipPath id="lpCb"><path d="' + hull(RX, -1) + '"/></clipPath>'+'</defs>';
    /* photo fills the whole hole of the band, zoomed on the runner */
    function persona(cx, id, dir, img, name, w, h, ix, iy) {
      var d = hull(cx, dir), ap = parseFloat(d.slice(1)), ri = R - BW / 2, x0 = Math.min(cx - ri, ap, cx + ri) - 6, x1 = Math.max(cx - ri, ap, cx + ri) + 6;
      return '<path d="' + d + '" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><image href="' + img + '" x="' + x0.toFixed(1) + '" y="' + (CY - ri - 6) + '" width="' + (x1 - x0).toFixed(1) + '" height="' + (2 * ri + 12) + '" preserveAspectRatio="' + ix + ' slice" clip-path="url(#' + id + ')"/>' +
        '<g clip-path="url(#' + id + ')"><rect x="' + (cx - 200) + '" y="' + (CY + 58) + '" width="400" height="70" fill="url(#lpP)"/></g><text class="pn" x="' + cx + '" y="' + (CY + 92) + '" text-anchor="middle">' + name + '</text>';
    }
    return '<div class="lp"><div class="lp-run"><div class="lp-pin">' +
      '<div class="lp-stage"><svg viewBox="-80 -40 1660 840" role="img" aria-label="Customer lifecycle as an infinity loop, with the attributes captured at each of six stages">' + def +
      '<path class="tk" d="' + ticks(LX, RX) + ticks(RX, LX) + '"/>' +
      infinity() +
      persona(LX, 'lpCa', 1, 'img/loop-mover.jpg', 'Everyday Mover', 300, 300, 'xMidYMid', 0) + persona(RX, 'lpCb', -1, 'img/runner-woman.jpg', 'Dedicated Performer', 300, 300, 'xMidYMin', 0) +
      moments(LEFT, LX, 310, -32.5) + mid(MIDA) + moments(RIGHT, RX, -130, 32.5) + mid(MIDB) + miles() + callouts() + '</svg></div>' +
      '<div class="lp-cue" aria-hidden="true"><span>Scroll to see data in action</span><svg viewBox="0 0 20 28" width="20" height="28"><path d="M10 2v22M3 17l7 8 7-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
      '</div>' + '<div class="lp-top"><div><h4 class="lp-h">Collecting Data that Matters</h4><p class="lp-sub">Two runners, one continuous loop through the same lifecycle. Every moment is a chance to learn something worth keeping.</p></div></div></div></div>';
  };
  window.initLoop = function (root) {
    var facts = root.querySelector('.fh-facts');
    if (facts) { var sf = function () { root.style.setProperty('--fh-fh', facts.offsetHeight + 'px'); }; sf(); if (window.ResizeObserver) new ResizeObserver(sf).observe(facts); window.addEventListener('resize', sf); setTimeout(sf, 600); }
    var wrapEl = root.querySelector('.lp'); if (!wrapEl || wrapEl._on) return; wrapEl._on = 1;
    var svg = wrapEl.querySelector('svg'), cap = null, lock = null, base = '';
    function show(s, m) {
      svg.classList.toggle('dim', !!s);
      wrapEl.querySelectorAll('.mo,.cg,.lp-chip').forEach(function (e) { e.classList.toggle('hot', !!s && e.getAttribute('data-s') === s); });
      if (cap) cap.textContent = s ? (m ? m + ': ' : '') + STAGES[s].n + ' captures ' + STAGES[s].a.join(', ') + '.' : base;
    }
    function cur() { return lock; }
    /* scroll: the loop pins to the screen; scrolling lights the moments from the Everyday Mover round to the Dedicated Performer,
       and each stage's dashed line and attributes appear in journey order */
    var sc = root.closest('.inner') || root.closest('.sheet'), run = wrapEl.querySelector('.lp-run'), pin = wrapEl.querySelector('.lp-pin');
    if (sc && run && pin) {
      var full = !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
      var mos = wrapEl.querySelectorAll('.mo'), cgs = ORDER.map(function (k) { return wrapEl.querySelector('.cg[data-s="' + k + '"]'); }), vh = 0;
      var upd = function () {
        var h = sc.clientHeight || window.innerHeight;
        if (h !== vh) { vh = h; wrapEl.style.setProperty('--lph', (h - 170) + 'px'); run.style.height = full ? (h - 170 + 110 + 78 + h * 2.6) + 'px' : ''; }
        if (!full) return;
        var top = (window.fitPx || function (n) { return n; })(run.getBoundingClientRect().top - sc.getBoundingClientRect().top) - 92 + 110;
        var p = Math.max(0, Math.min(1, -top / Math.max(1, run.offsetHeight - pin.offsetHeight - 110 - 78)));
        wrapEl.classList.toggle('lp-end', p >= 0.985); if (p < 0.985 && lock) { lock = null; show(null); }
        for (var i = 0; i < mos.length; i++) mos[i].classList.toggle('seen', p >= 0.02 + 0.74 * i / mos.length);
        cgs.forEach(function (g, i) {
          if (!g) return; var st = 0.05 + i * 0.14, t = Math.max(0, Math.min(1, (p - st) / 0.1));
          g.querySelector('.lpg').style.strokeDashoffset = (1 - t).toFixed(3);
          g.classList.toggle('on', t >= 0.85);
        });
      };
      if (full) wrapEl.classList.add('lp-anim');
      upd(); if (window.ResizeObserver) new ResizeObserver(upd).observe(sc); sc.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); setTimeout(upd, 400); setTimeout(upd, 1200);
    }
    function wait() { return wrapEl.classList.contains('lp-anim') && !wrapEl.classList.contains('lp-end'); }
    wrapEl.addEventListener('mouseover', function (e) { if (wait()) return; var t = e.target.closest('.mo,.cg,.lp-chip'); if (t) show(t.getAttribute('data-s'), t.getAttribute('data-m')); });
    wrapEl.addEventListener('mouseout', function (e) { if (e.target.closest('.mo,.cg,.lp-chip')) show(cur()); });
    wrapEl.addEventListener('focusin', function (e) { if (wait()) return; var t = e.target.closest('.mo,.cg,.lp-chip'); if (t) show(t.getAttribute('data-s'), t.getAttribute('data-m')); });
    wrapEl.addEventListener('focusout', function () { show(cur()); });
    wrapEl.addEventListener('click', function (e) { if (wait()) return;
      var t = e.target.closest('.mo,.cg,.lp-chip'); if (!t) { lock = null; show(null); return; }
      var s = t.getAttribute('data-s'); lock = lock === s ? null : s; show(lock);
    });
  };
})();
