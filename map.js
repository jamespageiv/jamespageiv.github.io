/* Rollout planner for Universal Design: every release is a mountain on a timeline.
   Width is months to launch, height is a priority score (value to the company divided by complexity),
   jaggedness is complexity. Similar countries are grouped into one release. Picking an approach or changing
   the number of launch teams re-sequences the plan and the mountains morph into the new shape.
   ALL FIGURES ARE PLACEHOLDERS: crop value is a rough estimate, complexity is a 1 to 5 judgement,
   revenue is illustrative (1 $M per $1B of crop value) and the groupings are a first pass. Replace with real data. */
(function () {
  var REGIONS = [
    { n: 'North America', c: '#b3171b' }, { n: 'Latin America & Caribbean', c: '#e8870f' }, { n: 'Europe', c: '#d4bb00' },
    { n: 'Asia-Pacific', c: '#e0245e' }, { n: 'Middle East & Africa', c: '#5b2a86' }
  ];
  /* [name, region, crop value $B (approx), complexity 1 to 5] */
  var LIST = [
    ['Canada',0,40,2],['Mexico',0,45,3],['United States',0,220,4],
    ['Argentina',1,45,4],['Bolivia',1,6,3],['Brazil',1,160,5],['Chile',1,14,3],['Colombia',1,18,3],['Costa Rica',1,5,2],['Dominican Republic',1,4,3],['Ecuador',1,8,3],['El Salvador',1,2,3],
    ['Belgium',2,5,2],['Bosnia & Herzegovina',2,1.5,3],['Bulgaria',2,4,3],['Croatia',2,2,3],['Cyprus',2,0.7,2],['Czech Republic',2,4,2],['Denmark',2,5,2],['Estonia',2,0.8,2],['Finland',2,3,2],['France',2,55,3],['Germany',2,35,3],['Iceland',2,0.2,1],['Norway',2,2.5,2],['Spain',2,40,3],['Sweden',2,4,2],
    ['Australia',3,28,2],['Bangladesh',3,40,4],['China',3,600,5],['India',3,330,5],['New Zealand',3,10,2],['South Korea',3,15,3],['Thailand',3,40,3],
    ['Algeria',4,18,4],['Burkina Faso',4,4,4],["Côte d'Ivoire",4,12,4],['Egypt',4,28,4],['Ethiopia',4,18,5]
  ];
  var APPROACH = {
    big:   { name: 'Biggest first', desc: 'Start where the value is. The largest economies go first, each as its own release.', trade: 'Fastest revenue, but the hardest markets go first.',          sort: function (a, b) { return b.val - a.val; }, cut: [0.25, 0.60] },
    small: { name: 'Start small, scale fast', desc: 'Design for everyone, prove it in the smaller, simpler markets, then scale to the big ones.', trade: 'Lower risk, but the biggest markets wait longest and may expose late surprises.', sort: function (a, b) { return a.cx - b.cx || b.val - a.val; }, cut: [0.31, 0.67] },
    gbd:   { name: 'Global by design', desc: 'Design the core for the hardest markets first, so everything after it needs only small local changes.', trade: 'Slowest start, but the least rework later.',        sort: function (a, b) { return b.cx - a.cx || b.val - a.val; }, cut: [0.20, 0.58] }
  };
  /* groups: similar countries launch together as one release. Basis: GDP per head, culture and language, agricultural exports, growing season */
  var GROUPS = [
    ['United States', ['United States'], 'Largest single market. Its own scale and regulation, so it runs alone.'],
    ['China', ['China'], 'Biggest crop value in the plan and a distinct regulatory and platform landscape.'],
    ['India', ['India'], 'Very large, smallholder-heavy, with monsoon and winter growing seasons.'],
    ['Brazil', ['Brazil'], 'Southern-hemisphere seasons (two crops a year) and a large export economy.'],
    ['Germany', ['Germany'], 'Largest European economy, so it runs alone.'],
    ['France & Spain', ['France', 'Spain'], 'Western and Mediterranean Europe: similar income, EU farm policy and growing seasons.'],
    ['Canada, Australia & New Zealand', ['Canada', 'Australia', 'New Zealand'], 'High-income English-speaking grain, dairy and meat exporters.'],
    ['Mexico & Central America', ['Mexico', 'Costa Rica', 'El Salvador', 'Dominican Republic'], 'Spanish-speaking, warm-climate, shared export routes into North America.'],
    ['Argentina & Chile', ['Argentina', 'Chile'], 'Southern Cone: Spanish-speaking, temperate, opposite seasons to the north.'],
    ['Andean region', ['Colombia', 'Ecuador', 'Bolivia'], 'Spanish-speaking, highland and tropical mix, coffee, flowers and bananas.'],
    ['Nordics & Baltics', ['Denmark', 'Sweden', 'Finland', 'Norway', 'Iceland', 'Estonia'], 'High income, short northern growing season and strong digital adoption.'],
    ['Benelux & Czechia', ['Belgium', 'Czech Republic'], 'Central European, mid-sized and similar EU arable and horticulture.'],
    ['Southeast Europe', ['Bulgaria', 'Croatia', 'Bosnia & Herzegovina', 'Cyprus'], 'Lower income than the EU core, Balkan and Mediterranean seasons, smaller farms.'],
    ['Rice belt: Thailand, Bangladesh & South Korea', ['Thailand', 'Bangladesh', 'South Korea'], 'Monsoon and paddy rice systems with similar seasonal rhythms.'],
    ['North Africa', ['Egypt', 'Algeria'], 'Arabic-speaking, irrigated Nile and Mediterranean-coast farming.'],
    ['Sub-Saharan Africa', ["Côte d'Ivoire", 'Burkina Faso', 'Ethiopia'], 'Lower income, smallholder-led, tropical and savanna seasons.']
  ];
  var BYNAME = {}; LIST.forEach(function (r) { BYNAME[r[0]] = r; });
  function makeC() { return GROUPS.map(function (g, i) {
    var mem = g[1].map(function (n) { return BYNAME[n]; }), val = 0, mx = 0, big = mem[0];
    mem.forEach(function (m) { val += m[2]; mx = Math.max(mx, m[3]); if (m[2] > big[2]) big = m; });
    var cx = Math.min(5, Math.round((mx + 0.25 * (mem.length - 1)) * 10) / 10);
    var seed = (i + 1) * 9301, prof = [], n = 10 + Math.round(cx * 3), peak = 0.38 + ((i * 37) % 25) / 100;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var k = 0; k <= n; k++) {
      var t = k / n, bell = t < peak ? Math.pow(Math.sin(t / peak * Math.PI / 2), 1.1) : Math.pow(Math.cos((t - peak) / (1 - peak) * Math.PI / 2), 1.5);
      var jag = 1 - (0.1 + cx * 0.07) * rnd();
      prof.push(k === 0 || k === n ? 0 : bell * jag);
    }
    var pm = Math.max.apply(null, prof); prof = prof.map(function (q) { return q / pm; });
    return { id: i, name: g[0], members: g[1], why: g[2], region: big[1], val: Math.round(val * 10) / 10, cx: cx, dur: Math.round((2 + 1.6 * cx) * 10) / 10, score: Math.round(val / cx * 10) / 10, prof: prof, s: 0, ts: 0, on: true };
  }); }

  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  window.buildMap = function () {
    var tabs = Object.keys(APPROACH).map(function (k) { return '<button type="button" role="tab" data-ap="' + k + '">' + APPROACH[k].name + '</button>'; }).join('');
    return '<div class="wm"><div class="wm-top"><div><h4 class="wm-h">Delivering Value Globally</h4>' +
      '</div>' +
      '<div class="wm-ctl"><div><label>Approach</label><div class="wm-tabs" role="tablist">' + tabs + '</div></div>' +
      '<div><label for="wm-t">Parallel launch teams</label><div class="wm-teams"><input id="wm-t" type="range" min="2" max="16" value="3"><output>3</output></div></div></div></div>' +
      '<div class="wm-stats"></div>' +
      '<div class="wm-stage"><svg viewBox="0 0 1400 545" role="img" aria-label="Rollout timeline: one mountain per group of countries"></svg><div class="wm-tip" hidden></div></div>' +
      '<div class="wm-legend"></div>' +
      '<p class="wm-foot">Based on publicly available GDP, farming culture, agricultural exports and growing seasons. All crop values, complexity scores and durations are grouped by the sum of its revenue in $M divided by complexity. Color is the region of a group\'s largest country.</p></div>';
  };

  window.initMap = function (root) {
    var wm = root.querySelector('.wm'); if (!wm) return;
    var C = makeC();
    var statsEl = wm.querySelector('.wm-stats'), stage = wm.querySelector('.wm-stage');
  var state = { approach: 'big', teams: 3, off: {}, xmax: 36, txmax: 36, bands: [0, 12, 24, 36], tbands: [0, 12, 24, 36] };
  var W = 1400, H = 520, L = 78, R = 30, BASE = 400, MAXH = 330, MAXV = 120; /* top of the score axis */
  var svg = wm.querySelector('svg'), tip = wm.querySelector('.wm-tip');

  function schedule() {
    var act = C.filter(function (c) { return !state.off[c.region]; });
    C.forEach(function (c) { c.on = !state.off[c.region]; });
    var A = APPROACH[state.approach], list = act.slice().sort(A.sort), n = list.length;
    var c1 = Math.max(1, Math.round(n * A.cut[0])), c2 = Math.max(c1, Math.round(n * A.cut[1]));
    var phases = [list.slice(0, c1), list.slice(c1, c2), list.slice(c2)], t0 = 0, bands = [0];
    phases.forEach(function (ph) {
      var free = []; for (var i = 0; i < state.teams; i++) free.push(t0);
      var end = t0;
      ph.forEach(function (c) {
        var j = free.indexOf(Math.min.apply(null, free)); c.ts = free[j]; free[j] = c.ts + c.dur; end = Math.max(end, free[j]); c.phase = phases.indexOf(ph) + 1;
      });
      t0 = ph.length ? end : t0; bands.push(t0);
    });
    state.tbands = bands;
    state.txmax = Math.min(60, Math.max(36, Math.ceil(t0 / 12 - 0.001) * 12));
    C.forEach(function (c) { if (!c.on) c.ts = c.sc === undefined ? c.ts : c.sc; });
    /* snapshot the shapes on screen now as the "from" state, the new plan as the "to" state */
    C.forEach(function (c) {
      c.s0 = c.sc === undefined ? c.ts : c.sc; c.a0 = c.ac === undefined ? (c.on ? 1 : 0) : c.ac;
      c.s1 = c.ts; c.a1 = c.on ? 1 : 0; c.e = 0;
    });
    state.x0 = state.xmax; state.xt = state.txmax; state.b0 = state.bands.slice(); state.P = 0;
  }

  function x(m) { return L + (W - L - R) * m / state.xmax; }
  function build() {
    var h = '';
    /* phase bands */
    for (var p = 0; p < 3; p++) {
      var a = x(state.bands[p]), b = x(state.bands[p + 1]);
      if (b - a > 2) h += '<rect class="band" x="' + a + '" y="40" width="' + (b - a) + '" height="' + (BASE - 40 + 54) + '" ' + (p % 2 ? '' : '') + '/>' + '<text class="bandlab" x="' + (a + 8) + '" y="30">Phase ' + (p + 1) + '</text>';
    }
    /* axis */
    h += '<g class="axis"><line x1="' + L + '" x2="' + (W - R) + '" y1="' + (BASE + 54) + '" y2="' + (BASE + 54) + '"/>';
    for (var m = 0; m <= state.xmax; m += 12) {
      h += '<line x1="' + x(m) + '" x2="' + x(m) + '" y1="' + (BASE + 54) + '" y2="' + (BASE + 66) + '"/>';
      if (m < state.xmax) h += '<text x="' + (x(m) + (x(m + 12) - x(m)) / 2) + '" y="' + (BASE + 100) + '" text-anchor="middle" class="yr">Year ' + (m / 12 + 1) + '</text>';
    }
    for (var q = 0; q <= state.xmax + 0.01; q += 3) h += '<line x1="' + x(q) + '" x2="' + x(q) + '" y1="' + (BASE + 54) + '" y2="' + (BASE + (q % 12 ? 60 : 66)) + '"/>' + (q % 12 ? '<text x="' + x(q) + '" y="' + (BASE + 78) + '" text-anchor="middle" class="mn">' + q + '</text>' : '');
    h += '</g><text class="cap" x="' + (L + (W - L - R) / 2) + '" y="' + (BASE + 128) + '" text-anchor="middle" class="cs">Country\'s time to launch</text>';
    /* y axis: peak height = crop value ($B), square-root scale so small countries stay visible */
    [1, 5, 15, 40, 75, 120].forEach(function (v) {
      var y = BASE - (10 + (MAXH - 10) * Math.sqrt(v / MAXV));
      h += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" class="gl"/>' +
           '<text x="' + (L - 10) + '" y="' + (y + 4) + '" text-anchor="end" class="yl">' + v + '</text>';
    });
    h += '<line x1="' + L + '" x2="' + L + '" y1="' + (BASE - MAXH - 6) + '" y2="' + BASE + '" class="ax"/>';
    h += '<text class="cap" transform="translate(16 ' + (BASE - MAXH / 2) + ') rotate(-90)" text-anchor="middle">Priority score = value to the company / by complexity</text>';
    if (state.xmax > 36.5) h += '<line x1="' + x(36) + '" x2="' + x(36) + '" y1="40" y2="' + (BASE + 54) + '" class="tg"/><text class="bandlab" x="' + (x(36) + 8) + '" y="52">3 year target</text>';
    h += '<clipPath id="win"><rect x="' + L + '" y="0" width="' + (W - R - L) + '" height="' + (H + 40) + '"/></clipPath><g clip-path="url(#win)">';
    /* mountains: each height curve is a blend of its old shape and its new shape, so peaks melt and rise in place */
    var vis = C.filter(function (c) { return Math.max(c.a0, c.a1) > 0.01; }).sort(function (a, b) { return b.val - a.val; });
    vis.forEach(function (c) {
      var ht = 10 + (MAXH - 10) * Math.sqrt(c.score / MAXV), n = c.prof.length - 1;
      function H(st, al, t) {
        var u = (t - st) / c.dur; if (u <= 0 || u >= 1) return 0;
        var f = u * n, i = Math.floor(f), r = f - i; return ht * al * (c.prof[i] * (1 - r) + c.prof[Math.min(n, i + 1)] * r);
      }
      var lo = Math.min(c.s0, c.s1) - 0.01, hi = Math.max(c.s0, c.s1) + c.dur + 0.01, step = 0.2, pts = [], peak = 0, i;
      pts.push(x(lo).toFixed(1) + ',' + BASE);
      for (var t = lo; t <= hi; t += step) {
        var v = (1 - c.e) * H(c.s0, c.a0, t) + c.e * H(c.s1, c.a1, t); if (v > peak) peak = v;
        pts.push(x(t).toFixed(1) + ',' + (BASE - v).toFixed(1));
      }
      pts.push(x(hi).toFixed(1) + ',' + BASE);
      c.ht = ht * c.ac;
      h += '<polygon class="mt" data-i="' + c.id + '" fill="' + REGIONS[c.region].c + '" fill-opacity=".94" points="' + pts.join(' ') + '"/>';
    });
    /* callouts for the biggest peaks */
    vis.filter(function (c) { return c.a1 > 0.5; }).slice(0, 5).forEach(function (c) {
      var px = x(c.sc + c.dur * 0.42), py = BASE - c.ht - 6;
      h += '<text class="cap" x="' + px + '" y="' + py + '" text-anchor="middle" style="opacity:' + c.e.toFixed(2) + '">"' + c.name + ': ' + c.dur + ' months"</text>';
    });
    h += '</g>';
    svg.innerHTML = h;
  }

  var raf = null, last = 0, DUR = 2.2; /* seconds for a full morph: higher is slower */
  function sm(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function tick(now) {
    var dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now;
    state.P = Math.min(1, state.P + dt / DUR);
    var P = state.P, g = sm(P);
    C.forEach(function (c) {
      var d = ((c.id * 37) % 100) / 100 * 0.3; /* staggered, so the landscape ripples instead of moving as one block */
      c.e = sm((P - d) / 0.7);
      c.sc = c.s0 + (c.s1 - c.s0) * c.e; c.ac = c.a0 + (c.a1 - c.a0) * c.e;
    });
    state.xmax = state.x0 + (state.xt - state.x0) * g;
    state.bands = state.b0.map(function (b, i) { return b + (state.tbands[i] - b) * g; });
    build();
    if (P < 1) raf = requestAnimationFrame(tick); else { raf = null; last = 0; }
  }
  function go() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }

  function stats() {
    var act = C.filter(function (c) { return c.on; }), end = state.tbands[3] || 0;
    function live(m) { var r = 0; act.forEach(function (c) { if (c.ts + c.dur <= m + 0.001) r += c.val; }); return r; }
    function money(v) { return v >= 1000 ? '$' + (v / 1000).toFixed(1) + 'B' : '$' + Math.round(v) + 'M'; }
    var tot = act.reduce(function (a, c) { return a + c.val; }, 0);
    statsEl.innerHTML =
      '<div class="stat"' + (end > 60.01 ? ' class="bad"' : end > 36.01 ? ' class="warn"' : '') + '><b>' + Math.round(end) + ' months</b><span>' + (end > 60.01 ? 'beyond 5 years: add teams' : end > 36.01 ? 'past the 3 year target: add teams to pull it in' : act.length + ' releases, ' + act.reduce(function (n, c) { return n + c.members.length; }, 0) + ' countries, inside the 3 year target') + '</span></div>' +
      '<div class="stat"><b>' + money(live(12)) + '</b><span>revenue live by month 12</span></div>' +
      '<div class="stat"><b>' + money(live(24)) + '</b><span>revenue live by month 24</span></div>' +
      '<div class="stat"><b>' + money(live(36)) + '</b><span>revenue live by month 36</span></div>' +
      '<div class="stat"><b>' + money(tot) + '</b><span>at full rollout</span></div>';
  }
  function update() { schedule(); stats(); go(); }


  /* controls */
  var tabsEl = wm.querySelector('.wm-tabs');
  function paintTabs() {
    tabsEl.querySelectorAll('button').forEach(function (b) { var on = b.getAttribute('data-ap') === state.approach; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  }
  tabsEl.addEventListener('click', function (e) { var b = e.target.closest('[data-ap]'); if (!b) return; state.approach = b.getAttribute('data-ap'); paintTabs(); update(); });
  var rng = wm.querySelector('input[type=range]'), tv = wm.querySelector('output');
  rng.addEventListener('input', function () { state.teams = +rng.value; tv.textContent = rng.value; update(); });
  var lg = wm.querySelector('.wm-legend');
  function legend() {
    lg.innerHTML = '<h5>Region (estimated value)</h5>' + REGIONS.map(function (r, i) {
      var v = C.filter(function (c) { return c.region === i; }).reduce(function (a, c) { return a + c.val; }, 0);
      return '<button type="button" data-r="' + i + '" style="--c:' + r.c + '"' + (state.off[i] ? ' class="off"' : '') + '><i></i>' + esc(r.n) + ' ($' + Math.round(v) + 'B)</button>';
    }).join('');
  }
  lg.addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (!b) return; var r = +b.getAttribute('data-r'); state.off[r] = !state.off[r]; legend(); update(); });

  /* hover */
  svg.addEventListener('mousemove', function (e) {
    var p = e.target.closest('.mt'); svg.classList.toggle('dim', !!p);
    svg.querySelectorAll('.mt.hot').forEach(function (x) { x.classList.remove('hot'); });
    if (!p) { tip.hidden = true; return; }
    p.classList.add('hot');
    var c = C[+p.getAttribute('data-i')], r = stage.getBoundingClientRect();
    tip.innerHTML = '<b>' + esc(c.name) + '</b>' + (c.members.length > 1 ? '<span>' + esc(c.members.join(', ')) + '</span>' : '') +
      '<span>Phase ' + c.phase + ' · months ' + Math.round(c.ts) + ' to ' + Math.round(c.ts + c.dur) + ' (' + c.dur + ' months)</span>' +
      '<span>Complexity ' + c.cx + ' of 5 · $' + c.val + 'M revenue · Score ' + c.score + '</span>' +
      '<span class="why">' + esc(c.why) + '</span>';
    tip.hidden = false;
    var fp = window.fitPx || function (n) { return n; }, tw = tip.offsetWidth, left = fp(e.clientX - r.left) + 14;
    tip.style.left = Math.max(6, Math.min(left, fp(r.width) - tw - 6)) + 'px'; tip.style.top = (fp(e.clientY - r.top) + 14) + 'px';
  });
  svg.addEventListener('mouseleave', function () { tip.hidden = true; svg.classList.remove('dim'); });

  paintTabs(); legend(); schedule();
  C.forEach(function (c) { c.s0 = c.s1 = c.sc = c.ts; c.a0 = c.a1 = c.ac = c.on ? 1 : 0; c.e = 1; });
  state.P = 1; state.x0 = state.xt = state.txmax; state.b0 = state.tbands.slice(); state.xmax = state.txmax; state.bands = state.tbands.slice(); build(); stats();
  };
})();
