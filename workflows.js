/* Workflows: a quick assessment, then the five agentic workflows between the two human gates. Scroll reveals each step in turn. */
(function () {
  var STEPS = [['Map the process', 'About 140 tasks across seven functions in one launch window'], ['Find the bottleneck', 'The last 15 to 30 days of manual production'], ['Group the work', 'A few launch shapes and five repeatable workflows'], ['Build with what we had', 'Agentic builds, tested code, working prototype']];
  var WF = [
    { k: 'W1', n: 'Asset Match', c: '#6c7ae0', i: 'Input: a shoot link', b: ['Tags the master images', 'Offers 3 ranked, product-locked options per slot', 'Never alters the product itself', 'Flags any extended backgrounds'], o: 'Output: image options per slot' },
    { k: 'W2', n: 'Brief-to-Matrix', c: '#6c7ae0', i: 'Input: the single brief', b: ['Turns the brief into about 40 modular content rows', 'Replaces 128 separate full-combination emails (prototype figure)'], o: 'Output: a modular content matrix' },
    { k: 'W3', n: 'Launch-in-a-Box', c: '#6c7ae0', i: 'Input: the same brief', b: ['Access list and unique codes', 'Signup links and confirmation send', 'Draft journeys and texts'], o: 'Output: launch assets ready for review' },
    { k: 'W4', n: 'Readiness Check', c: '#f0a24b', i: 'Scores every asset for:', b: ['Broken links and alt text', 'Character limits and contrast', 'Rights and visible AI disclosures'], o: 'Blocks approval if anything fails' },
    { k: 'W5', n: 'Closed-Loop Learning', c: '#9a9a9a', next: 1, i: 'Next', b: ['Feeds results back into presets and rules', 'Scope still to be defined'], o: 'Not built yet' }
  ];
  /* value stream map: the launch process in order, with a kaizen burst wherever a workflow agent goes in */
  var VS = [['Brief and plan', 'Briefs arrive ad hoc'], ['Images and shoot', 'Sized by hand'], ['Copy and content', 'Variants built by hand'], ['Build and stage', 'One at a time, in tools'], ['Check and legal', 'Reviewed at the end'], ['Approve', 'Dates re-planned'], ['Launch day', 'All hands'], ['Results', 'Manual, lagging reports']];
  var BURST = [[1, 'W1', 'Asset Match'], [2, 'W2', 'Brief-to-Matrix'], [3, 'W3', 'Launch-in-a-Box'], [4, 'W4', 'Readiness Check'], [7, 'W5', 'Closed-Loop Learning']];
  function star(cx, cy, R, r, n) { var pts = []; for (var i = 0; i < n * 2; i++) { var a = Math.PI * i / n - Math.PI / 2, d = i % 2 ? r : R; pts.push((cx + d * Math.cos(a)).toFixed(1) + ',' + (cy + d * Math.sin(a)).toFixed(1)); } return pts.join(' '); }
  function vsm(esc) {
    var BW = 150, G = 20, X0 = 20, Y = 92, H = 56, h = '<svg viewBox="0 0 1400 214" role="img" aria-label="Value stream map of a product launch, with kaizen bursts where a workflow agent is added">';
    VS.forEach(function (v, i) {
      var x = X0 + i * (BW + G);
      h += '<g class="vsm-box" style="--d:' + (i * 0.05) + 's"><rect x="' + x + '" y="' + Y + '" width="' + BW + '" height="' + H + '" rx="6" class="vsm-p"/><text x="' + (x + BW / 2) + '" y="' + (Y + 33) + '" text-anchor="middle" class="vsm-t">' + esc(v[0]) + '</text>' +
        '<rect x="' + x + '" y="' + (Y + H) + '" width="' + BW + '" height="30" rx="0" class="vsm-d"/><text x="' + (x + BW / 2) + '" y="' + (Y + H + 19) + '" text-anchor="middle" class="vsm-s">' + esc(v[1]) + '</text>';
      if (i < VS.length - 1) h += '<path d="M' + (x + BW + 3) + ' ' + (Y + H / 2) + 'h' + (G - 6) + 'm-5 -4l5 4l-5 4" class="vsm-a"/>';
      h += '</g>';
    });
    BURST.forEach(function (b, k) {
      var cx = X0 + b[0] * (BW + G) + BW - 34, cy = 66;
      h += '<g class="vsm-burst' + (b[1] === 'W5' ? ' next' : '') + '" data-k="' + k + '"><polygon points="' + star(cx, cy, 40, 27, 11) + '" class="vsm-star"/><text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" class="vsm-w">' + b[1] + '</text><text x="' + (cx - 20) + '" y="14" text-anchor="middle" class="vsm-n">' + esc(b[2]) + '</text></g>';
    });
    return h + '</svg>';
  }
  window.buildWorkflows = function (sec, esc, num) {
    var txt = (sec.p || []).map(function (p) { return '<p class="b">' + esc(p) + '</p>'; }).join('');
    return '<article class="fh-sec fh-fun fh-wf rv"><div class="fn-run"><div class="fn-pin"><div class="fn-head"><h3><span>' + num + '</span>' + esc(sec.h) + '</h3><div class="fn-txt">' + txt + '</div></div>' +
      '<div class="wf-stage"><ol class="wf-steps">' + STEPS.map(function (s, i) { return '<li class="wf-step"><b>' + (i + 1) + '</b><h4>' + esc(s[0]) + '</h4><p>' + esc(s[1]) + '</p></li>'; }).join('') + '</ol>' +
      '<div class="wf-vsm">' + vsm(esc) + '</div>' +
      '<div class="wf-gate g1"><b>Human gate 1</b> Pick a preset, enter six structured inputs, approve the plan. The workflows then take over.</div>' +
      '<div class="wf-cards">' + WF.map(function (w) {
        return '<div class="wf-card' + (w.next ? ' next' : '') + '" style="--wc:' + w.c + '"><div class="wf-ch"><span>' + w.k + '</span>' + esc(w.n) + '</div><div class="wf-cb"><p class="wf-in">' + esc(w.i) + '</p><ul>' + w.b.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p class="wf-out">' + esc(w.o) + '</p></div></div>';
      }).join('') + '</div>' +
      '<div class="wf-gate g2"><b>Human gate 2</b> Approve the final result. The readiness check must pass before a launch can be approved.</div></div>' +
      '<p class="fn-note">Built and tested as a prototype on sample data. W5 is planned, not built.</p></div></div></article>';
  };
  window.initWorkflows = function (root) {
    var el = root.querySelector('.fh-wf'); if (!el || el._on) return; el._on = 1;
    var run = el.querySelector('.fn-run'), pin = el.querySelector('.fn-pin'), sc = root.closest('.inner') || root.closest('.sheet');
    var steps = el.querySelectorAll('.wf-step'), g1 = el.querySelector('.g1'), g2 = el.querySelector('.g2'), cards = el.querySelectorAll('.wf-card'), vs = el.querySelector('.wf-vsm'), bursts = el.querySelectorAll('.vsm-burst');
    var anim = !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) && !(window.matchMedia && matchMedia('(max-width:900px)').matches);
    function draw(p) {
      [].forEach.call(steps, function (s, i) { s.classList.toggle('on', p >= 0.02 + i * 0.05); });
      vs.classList.toggle('on', p >= 0.22);
      [].forEach.call(bursts, function (b, i) { b.classList.toggle('on', p >= 0.38 + i * 0.05); });
      g1.classList.toggle('on', p >= 0.66);
      [].forEach.call(cards, function (c, i) { c.classList.toggle('on', p >= 0.7 + i * 0.045); });
      g2.classList.toggle('on', p >= 0.92);
    }
    if (!anim) { draw(1); el.classList.add('wf-static'); return; }
    var vh = 0;
    function upd() {
      var h = (sc && sc.clientHeight) || window.innerHeight;
      if (h !== vh) { vh = h; el.style.setProperty('--fnh', (h - 72) + 'px'); run.style.height = ((h - 72) + h * 2.2) + 'px'; }
      var t = (window.fitPx || function (n) { return n; })(run.getBoundingClientRect().top - (sc ? sc.getBoundingClientRect().top : 0)) - 72;
      draw(Math.max(0, Math.min(1, -t / Math.max(1, run.offsetHeight - pin.offsetHeight))));
    }
    upd(); if (sc) { sc.addEventListener('scroll', upd, { passive: true }); if (window.ResizeObserver) new ResizeObserver(upd).observe(sc); }
    window.addEventListener('resize', upd); setTimeout(upd, 400); setTimeout(upd, 1200);
  };
})();
