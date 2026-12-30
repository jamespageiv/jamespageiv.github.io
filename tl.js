/* Horizontal photo timeline used by chapters that set c.timeline (see content.js).
   buildTimeline() returns the HTML; initTimeline() wires scrolling and the progress line. */
(function () {
  var COLORS = ['pk', 'bl', 'pu', 'or'];
  function pad(n) { return String(n).padStart(2, '0'); }

  window.buildTimeline = function (c, n, total, esc) {
    var t = c.timeline, steps = t.steps || [];
    var intro = '<li class="tl-i"><div class="tl-top"><p class="no">' + pad(n) + ' / ' + total + '</p><h2>' + esc(c.title) + '</h2></div>' +
      '<div class="tl-bot"><p class="kick">' + esc(c.kicker) + '</p>' + (t.intro || []).map(function (p) { return '<p class="b">' + esc(p) + '</p>'; }).join('') +
      '<button type="button" class="tl-hint" data-tl="next" aria-label="Scroll the timeline">&raquo;</button></div></li>';
    var items = steps.map(function (s, i) {
      var up = i % 2 === 1;                       /* odd steps: card above the line, photo below */
      var photo = '<figure class="tl-photo' + (s.wide ? ' wide' : '') + '">' + (s.img ? '<img src="' + esc(s.img) + '" alt="' + esc(s.title) + '">' : '<span>Photo ' + (i + 1) + '</span>') + '</figure>';
      var card = '<div class="tl-card ' + COLORS[i % 4] + '"><p class="tl-n"><b>' + pad(i + 1) + '</b> <i>' + esc(s.label) + '</i></p><h3>' + esc(s.title) + '</h3><p>' + esc(s.body) + '</p></div>';
      return '<li class="tl-s' + (s.wide ? ' wide' : '') + '"><div class="tl-top">' + (up ? card : photo) + '</div><span class="tl-dot"></span><div class="tl-bot">' + (up ? photo : card) + '</div></li>';
    }).join('');
    return '<div class="tl"><ol class="tl-row"><span class="tl-line"></span><span class="tl-prog"></span>' + intro + items + '</ol></div>';
  };

  /* Full-screen hero chapter (c.hero): big image, huge title, scroll down into the content. */
  window.buildHero = function (c, n, total, esc) {
    var words = String(c.title).split(' '), last = words.pop();
    var title = words.map(function (w) { return '<span class="w"><i>' + esc(w) + '</i></span>'; }).join(' ') + (words.length ? ' ' : '') + '<span class="w two"><i>' + (last.indexOf('/') > -1 ? esc(last.slice(0, last.indexOf('/') + 1)) + '<span class="wh">' + esc(last.slice(last.indexOf('/') + 1)) + '.</span>' : esc(last) + '.') + '</i></span>';
    return '<div class="fh' + (c.still ? ' fh-still' : '') + '"><div class="fh-bar"></div><div class="fh-top"><div class="fh-txt"><p class="no">' + pad(n) + ' / ' + total + '</p><h2>' + title + '</h2><p class="kick">' + esc(c.kicker) + '</p></div></div><section class="fh-hero"><div class="fh-img"><img src="' + esc(c.img) + '" alt=""></div><div class="fh-shade"></div>' +
            '<button type="button" class="fh-cue" data-fh="down" aria-label="Scroll to the content"><span>Scroll</span><svg viewBox="0 0 20 28" width="20" height="28" aria-hidden="true"><path d="M10 2v22M3 17l7 8 7-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></section>' +
      '<section class="fh-body">' + (c.facts ? '<dl class="fh-facts">' + c.facts.map(function (f) { return '<div class="rv"><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' : '') + (c.sections ? (function () { var num = 0; return c.sections.map(function (sec) {
        if (sec.curtain) return window.buildCurtain ? window.buildCurtain(sec.curtain, esc) : '';
        if (sec.full) return '<article class="fh-sec fh-full rv">' + (sec.embed && window.buildEmbed ? window.buildEmbed(sec.embed, esc) : sec.map && window.buildMap ? window.buildMap() : sec.loop && window.buildLoop ? window.buildLoop() : sec.acts && window.buildActs ? window.buildActs() : '') + '</article>';
        if (sec.workflows && window.buildWorkflows) { num++; return window.buildWorkflows(sec, esc, pad(num)); }
        if (sec.presets && window.buildPresets) { num++; return window.buildPresets(sec, esc, pad(num)); }
        if (sec.funnel && window.buildFunnel) { num++; return window.buildFunnel(sec, esc, pad(num)); }
        if (sec.logos) { num++; return '<article class="fh-sec fh-logos rv"><h3><span>' + pad(num) + '</span>' + esc(sec.h) + '</h3><div class="col">' + (sec.p || []).map(function (p) { return '<p class="b">' + esc(p) + '</p>'; }).join('') + '<div class="logo-band"><img src="' + esc(sec.logos) + '" alt="Logos of the companies I have presented this to"></div></div></article>'; }
        if (sec.reel) { num++; return '<article class="fh-sec fh-reel rv"><h3><span>' + pad(num) + '</span>' + esc(sec.h) + '</h3><p class="reel-hint">Scroll sideways</p><div class="reel" tabindex="0" aria-label="' + esc(sec.h) + '">' + sec.reel.map(function (r) { return '<figure class="reel-c"><div class="reel-ph"><img src="' + esc(r.img) + '" alt="" onerror="this.parentNode.classList.add(\'nopic\');this.remove()"></div><figcaption><b>' + esc(r.when) + '</b><h4>' + esc(r.t) + '</h4><p>' + esc(r.p) + '</p></figcaption></figure>'; }).join('') + '</div></article>'; }
        var txt = (sec.p || []).map(function (p) { return '<p class="b">' + esc(p) + '</p>'; }).join('') +
          (sec.bullets ? '<ol class="fh-bul">' + sec.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ol>' : '');
        var inner = sec.photo ? '<div class="fh-prob"><div class="fh-ptxt">' + txt + '</div><figure class="fh-fig"><img src="' + esc(sec.photo) + '" alt="" onerror="this.parentNode.classList.add(\'nopic\');this.remove()"></figure></div>' : txt;
        num++;
        if (sec.fold) return '<article class="fh-sec fh-fold rv"><details><summary><h3><span>' + pad(num) + '</span>' + esc(sec.h) + '</h3><i class="fh-chev" aria-hidden="true"></i></summary><div class="col">' + inner + '</div></details></article>';
        return '<article class="fh-sec rv' + (sec.photo ? ' fh-tall' : '') + '"><h3><span>' + pad(num) + '</span>' + esc(sec.h) + '</h3><div class="col">' + inner + '</div></article>';
      }); })().join('') : '<div class="wrap">' + (c.body || []).map(function (p) { return '<p class="b rv">' + esc(p) + '</p>'; }).join('') + '</div>') + '</section></div>';
  };

  /* an embedded tool in a framed card, scaled to 80% so a 1400px page fits, with an expand button */
  window.buildEmbed = function (e, esc) {
    return '<div class="emb-card' + (e.tall ? ' tall' : '') + '">' +
      '<div class="emb-frame"><iframe src="' + esc(e.src) + '" title="' + esc(e.title) + '" loading="lazy"></iframe></div></div>';
  };
  /* an embedded page never scrolls on its own: wheel and touch go to the chapter, so it moves like the rest of the page */
  window.initEmbeds = function (fh, inner) {
    [].forEach.call(fh.querySelectorAll('.emb-card iframe'), function (fr) {
      function hook() {
        var doc; try { doc = fr.contentDocument; doc.documentElement.style.overflow = 'hidden'; } catch (x) { return; }
        doc.addEventListener('wheel', function (e) { e.preventDefault(); inner.scrollTop += e.deltaY * (e.deltaMode === 1 ? 16 : 1); }, { passive: false });
        var ty = 0;
        doc.addEventListener('touchstart', function (e) { ty = e.touches[0].clientY; }, { passive: true });
        doc.addEventListener('touchmove', function (e) { var y = e.touches[0].clientY; inner.scrollTop += ty - y; ty = y; e.preventDefault(); }, { passive: false });
      }
      fr.setAttribute('scrolling', 'no');
      fr.addEventListener('load', hook);
      try { if (fr.contentDocument && fr.contentDocument.readyState === 'complete') hook(); } catch (x) {}
    });
  };

  /* Curtain: a separate page that slides up over the pinned section above it, with no frame around it.
     The outer scroll drives the inner page's scroll, so the page keeps its own pinned sections. */
  window.buildCurtain = function (e, esc) {
    return '<div class="cur" data-src="' + esc(e.src) + '"><div class="cur-st"><iframe title="' + esc(e.title || '') + '" tabindex="-1"></iframe></div></div>';
  };
  window.initCurtain = function (fh, inner) {
    var cur = fh.querySelector('.cur'); if (!cur || cur._on) return; cur._on = 1;
    var body = cur.parentNode, pin = document.createElement('div'); pin.className = 'fh-pin';
    var before = []; for (var k = 0; k < body.children.length && body.children[k] !== cur; k++) before.push(body.children[k]);
    body.insertBefore(pin, cur); before.forEach(function (n) { if (n.className.indexOf('fh-sec') > -1) pin.appendChild(n); });
    var fr = cur.querySelector('iframe'), st = cur.firstChild, doc = null, H = 0, S = 0, last = 0;
    function size() {
      H = inner.clientHeight; st.style.height = H + 'px';
      pin.style.top = Math.min(72, H - pin.offsetHeight) + 'px';
      S = doc ? Math.max(H, doc.documentElement.scrollHeight) : H * 3; cur.style.height = S + 'px';
    }
    function sync() {
      if (inner.clientHeight !== H) size();
      var r = (window.fitPx || function (n) { return n; })(cur.getBoundingClientRect().top - inner.getBoundingClientRect().top);
      var rel = Math.max(0, Math.min(S - H, -r));
      if (doc && doc.scrollingElement && Math.abs(doc.scrollingElement.scrollTop - rel) > 0.5) { doc.scrollingElement.scrollTop = rel; }
      last = rel;
      var p = r > 0 ? Math.max(0, Math.min(1, (H - r) / H)) : 1;
      pin.style.transform = 'translateY(' + (-p * 70).toFixed(1) + 'px)'; pin.style.opacity = (1 - p * .55).toFixed(2);
      fh.classList.toggle('fh-edu', r <= 0 && r + S > 72);
    }
    fr.addEventListener('load', function () {
      try { doc = fr.contentDocument; doc.documentElement.style.overflow = 'hidden'; doc.documentElement.style.scrollBehavior = 'auto'; } catch (x) { doc = null; return; }
      /* a pane inside the page (a tall image on a flip card, a chat) scrolls itself while it has room in that direction; otherwise the outer scroll takes over */
      function paneFor(t, dy) {
        for (var n = t && t.nodeType === 1 ? t : t && t.parentNode; n && n !== doc.documentElement; n = n.parentNode) {
          if (n.nodeType !== 1) continue;
          var oy = fr.contentWindow.getComputedStyle(n).overflowY;
          if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) {
            if (dy > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0) return n;
          }
        }
        return null;
      }
      doc.addEventListener('wheel', function (e) {
        var dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
        if (paneFor(e.target, dy)) return;
        e.preventDefault(); inner.scrollTop += dy;
      }, { passive: false });
      var ty = 0, tp = null;
      doc.addEventListener('touchstart', function (e) { ty = e.touches[0].clientY; tp = e.target; }, { passive: true });
      doc.addEventListener('touchmove', function (e) { var y = e.touches[0].clientY; if (paneFor(tp, ty - y)) { ty = y; return; } inner.scrollTop += ty - y; ty = y; e.preventDefault(); }, { passive: false });
      fr.contentWindow.addEventListener('scroll', function () { var t = doc.scrollingElement.scrollTop; if (Math.abs(t - last) > 3) inner.scrollTop += t - last; }, { passive: true });
      if (window.ResizeObserver) new ResizeObserver(function () { size(); sync(); }).observe(doc.documentElement);
      size(); sync();
    });
    fr.src = cur.getAttribute('data-src');
    inner.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', function () { size(); sync(); });
    size(); sync();
  };

  window.initHero = function (inner) {
    var fh = inner.querySelector('.fh'); if (!fh) return;
    var BAR = 72, top = fh.querySelector('.fh-top'), h2 = fh.querySelector('.fh-txt h2'), geo = null;
    /* the title travels up and left, shrinking, and lands in the top left of a light header bar */
    function measure() {
      if (!top || !h2) return;
      var keep = h2.style.transform; h2.style.transform = 'none';
      var tr = top.getBoundingClientRect(), r = h2.getBoundingClientRect();
      var fp = window.fitPx || function (n) { return n; }, s = Math.min(1, 30 / Math.max(1, fp(r.height))), x0 = fp(r.left - tr.left), y0 = fp(r.top - tr.top), fy = (BAR - 30) / 2;
      geo = { w: inner.clientWidth, h: inner.clientHeight, s: s, dx: 96 - x0, dy: fy - y0, S1: Math.max(1, (inner.clientHeight - BAR) * 0.92) };
      h2.style.transform = keep;
    }
    function onScroll() {
      var p = Math.min(1.2, inner.scrollTop / Math.max(1, inner.clientHeight));
      fh.style.setProperty('--p', p.toFixed(3));
      if (!geo || geo.w !== inner.clientWidth || geo.h !== inner.clientHeight) measure(); if (!geo) return;
      var q = Math.max(0, Math.min(1, inner.scrollTop / geo.S1)), e = q;
      fh.style.setProperty('--q', e.toFixed(3));
      h2.style.transform = 'translate(' + (geo.dx * e).toFixed(1) + 'px,' + (geo.dy * e).toFixed(1) + 'px) scale(' + (1 + (geo.s - 1) * e).toFixed(4) + ')';
      fh.classList.toggle('fh-docked', e > 0.92);
    }
    window.addEventListener('resize', function () { geo = null; onScroll(); });
    setTimeout(function () { geo = null; onScroll(); }, 1500);
    inner.addEventListener('scroll', onScroll, { passive: true });
    inner.addEventListener('click', function (e) {
      if (e.target.closest('[data-fh]')) inner.scrollTo({ top: inner.clientHeight, behavior: 'smooth' });
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { root: inner, threshold: 0.15 });
      fh.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
    } else fh.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
    if (window.initMap) window.initMap(fh);
    if (window.initLoop) window.initLoop(fh);
    if (window.initFunnel) window.initFunnel(fh);
    if (window.initFunnelLines) window.initFunnelLines(fh);
    if (window.initPresets) window.initPresets(fh);
    if (window.initWorkflows) window.initWorkflows(fh);
    if (window.initActs) window.initActs(fh);
    if (window.initEmbeds) window.initEmbeds(fh, inner);
    if (window.initCurtain) window.initCurtain(fh, inner);
    onScroll();
  };

  window.initTimeline = function (inner) {
    var tl = inner.querySelector('.tl'); if (!tl) return;
    var row = tl.querySelector('.tl-row'), dots = tl.querySelectorAll('.tl-s');
    function update() {
      var atEnd = tl.scrollLeft + tl.clientWidth >= tl.scrollWidth - 4;
      var edge = atEnd ? 1e9 : tl.scrollLeft + tl.clientWidth * 0.72, last = 0;
      dots.forEach(function (d) { var on = d.offsetLeft + d.offsetWidth / 2 <= edge; d.classList.toggle('on', on); if (on) last = d.offsetLeft + d.offsetWidth / 2; });
      row.style.setProperty('--prog', last + 'px');
    }
    tl.addEventListener('scroll', update, { passive: true });
    /* a vertical wheel or trackpad swipe scrolls sideways */
    /* ...and at the very end, a bit more scrolling carries on into the next chapter */
    var over = 0, overT = null, leaving = false;
    function atEnd() { return tl.scrollLeft + tl.clientWidth >= tl.scrollWidth - 4; }
    function nextChapter() {
      if (leaving) return; leaving = true;
      var m = /#\/(\d+)/.exec(location.hash), n = m ? +m[1] : 0;
      if (n) location.hash = '#/' + (n + 1);
    }
    tl.addEventListener('wheel', function (e) {
      var d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { tl.scrollLeft += e.deltaY; e.preventDefault(); }
      if (d > 0 && atEnd()) {
        over += d; clearTimeout(overT); overT = setTimeout(function () { over = 0; }, 500);
        if (over > 180) nextChapter();
      } else { over = 0; }
    }, { passive: false });
    inner.addEventListener('click', function (e) { if (e.target.closest('[data-tl]')) tl.scrollBy({ left: tl.clientWidth * 0.6, behavior: 'smooth' }); });
    window.tlScroll = function (dir) { if (dir > 0 && atEnd()) { nextChapter(); return; } tl.scrollBy({ left: dir * tl.clientWidth * 0.4, behavior: 'smooth' }); };
    window.addEventListener('resize', update);
    setTimeout(update, 700);   /* the sheet is still growing out of its card when this first runs */
    update();
  };
})();
