(function () {
  var data = window.CHAPTERS || [];
  var COLS = 6, grid = document.getElementById('grid');
  var root = document.getElementById('sheet-root');
  var sheet = null, current = 0;

  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }
  /* small repeatable "randomness" so every frame sits a touch off true, like a real contact sheet */
  function jit(n, k) { var x = Math.sin(n * 12.9898 + k * 78.233) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; }

  function jit(n, k) { var x = Math.sin(n * 12.9898 + k * 78.233) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; }
  var edges = document.getElementById('edges');
  grid.innerHTML = data.map(function (c, i) {
    var n = i + 1, r = Math.floor(i / COLS), col = i % COLS;
    var cut = n === 1 ? '<img class="cut l" src="img/portrait.png" alt="Portrait" draggable="false">' :
              n === data.length ? '<img class="cut r" src="img/portrait-ext.png" alt="Portrait" draggable="false">' : '';
    var style = '--c:' + col + ';--r:' + r + ';--dx:' + (jit(n, 1) * 1.8).toFixed(2) + ';--dy:' + (jit(n, 2) * 1.8).toFixed(2) + ';--rot:' + (jit(n, 3) * .35).toFixed(2);
    return '<li style="' + style + '"><a class="card" href="#/' + n + '" data-n="' + n + '" aria-label="' + n + '. ' + esc(c.title) + '">' +
      '<span class="face' + ((c.img || c.split || (c.body || []).join('').indexOf('Replace this') === -1) ? ' has' : '') + '">' + (c.img ? '<img class="hov" src="' + esc(c.img) + '" alt="">' : '') + cut +
      '</span><span class="t">' + esc(c.title) + '</span><span class="tag">' + n + '</span></a></li>';
  }).join('');
  var LINES = ['SAFETY FILM', 'PLUS X PAN FILM', 'SAFETY FILM', 'PLUS X PAN FILM', 'SAFETY FILM'], h = '';
  for (var bd = 0; bd < 5; bd++) {
    var y = bd === 0 ? 46 : 70 + (bd - 1) * 149 + 93 + 24, up = (bd % 2) === 1;
    var xs = [180 + jit(bd, 5) * 40, 560 + jit(bd, 6) * 60, 880 + jit(bd, 7) * 40];
    for (var k = 0; k < 3; k++) {
      var t = (k + bd) % 2 === 0 ? LINES[bd] : LINES[(bd + 1) % 5];
      h += '<span class="' + (up ? 'f' : '') + '" style="left:calc(' + xs[k].toFixed(1) + ' * var(--u));top:calc(' + (y + jit(bd * 3 + k, 8) * 3).toFixed(1) + ' * var(--u))">' + t + '</span>';
    }
    for (var d = 0; d < 14; d++) h += '<i style="left:calc(' + (Math.abs(jit(bd * 20 + d, 9)) * 1060 + 20).toFixed(1) + ' * var(--u));top:calc(' + (y + 6 + jit(bd * 20 + d, 10) * 8).toFixed(1) + ' * var(--u))"></i>';
  }
  edges.innerHTML = h;

  function cardFace(n) { var a = grid.querySelector('.card[data-n="' + n + '"]'); return a && a.querySelector('.face'); }
  function setRect(el, r, radius) {
    var p = window.fitPx || function (n) { return n; };
    el.style.left = p(r.left) + 'px'; el.style.top = p(r.top) + 'px';
    el.style.width = p(r.width) + 'px'; el.style.height = p(r.height) + 'px';
    el.style.borderRadius = radius + 'px';
  }

  /* ---- chapter content ---- */
  function fill(n) {
    var c = data[n - 1];
    var html = c.timeline ? window.buildTimeline(c, n, data.length, esc) : c.hero ? window.buildHero(c, n, data.length, esc) : c.split ? '<div class="wrap twocol"><figure class="who"><img src="' + esc(c.split) + '" alt="Headshot"></figure><div class="vis"><p class="no">' + String(n).padStart(2, '0') + ' / ' + data.length + '</p><h2>' + esc(c.title) + '</h2>' +
      (c.vision || []).map(function (p) { return '<p class="b vtxt">' + esc(p) + '</p>'; }).join('') + '</div></div>' :
      '<div class="wrap"><p class="no">' + String(n).padStart(2, '0') + ' / ' + data.length + '</p>' +
      (c.img ? '<img class="hero" src="' + esc(c.img) + '" alt="">' : '') +
      '<h2>' + esc(c.title) + '</h2><p class="kick">' + esc(c.kicker) + '</p>' +
      (c.body || []).map(function (p) { return '<p class="b">' + esc(p) + '</p>'; }).join('') + (c.embed && window.buildEmbed ? window.buildEmbed(c.embed, esc) : '') + (c.lead && window.buildInspo ? window.buildInspo(c.lead, esc) : '') + (c.books && window.buildBooks ? window.buildBooks(c.books, esc) : '') + '</div>';
    sheet.querySelector('.inner').innerHTML = html;
    var inn = sheet.querySelector('.inner');
    inn.classList.toggle('tlmode', !!c.timeline);
    inn.classList.toggle('fhmode', !!c.hero);
    inn.classList.toggle('embmode', !!c.embed);
    inn.classList.toggle('inspomode', !!c.books);
    if (c.books && window.initBooks) window.initBooks(inn);
    if (c.timeline) window.initTimeline(inn); else window.tlScroll = null;
    if (c.hero) window.initHero(inn);
    inn.scrollTop = 0;
    sheet.setAttribute('aria-label', n + '. ' + c.title);
  }

  function openSheet(n) {
    var face = cardFace(n), reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sheet = document.createElement('div');
    sheet.className = 'sheet';
    sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true');
    sheet.innerHTML = '<div class="bar"><button type="button" class="gridbtn" data-a="close" aria-label="Back to all slides" title="All slides"><svg viewBox="0 0 28 21" width="28" height="21" aria-hidden="true"><rect x="0.0" y="0.0" width="5.5" height="5.5" rx="1" fill="currentColor"/><rect x="7.5" y="0.0" width="5.5" height="5.5" rx="1" fill="currentColor"/><rect x="15.0" y="0.0" width="5.5" height="5.5" rx="1" fill="currentColor"/><rect x="22.5" y="0.0" width="5.5" height="5.5" rx="1" fill="currentColor"/><rect x="0.0" y="7.5" width="5.5" height="5.5" rx="1" fill="currentColor"/><rect x="7.5" y="7.5" width="5.5" height="5.5" rx="1" fill="currentColor"/><rect x="15.0" y="7.5" width="5.5" height="5.5" rx="1" fill="currentColor"/><rect x="22.5" y="7.5" width="5.5" height="5.5" rx="1" fill="currentColor"/><rect x="0.0" y="15.0" width="5.5" height="5.5" rx="1" fill="currentColor"/><rect x="7.5" y="15.0" width="5.5" height="5.5" rx="1" fill="currentColor"/><rect x="15.0" y="15.0" width="5.5" height="5.5" rx="1" fill="currentColor"/><rect x="22.5" y="15.0" width="5.5" height="5.5" rx="1" fill="currentColor"/></svg></button>' +
      '<span class="pn"><button type="button" data-a="prev">Prev</button><button type="button" data-a="next">Next</button></span></div><div class="inner"></div>';
    var r = face ? face.getBoundingClientRect() : { left: innerWidth / 2 - 60, top: innerHeight / 2 - 35, width: 120, height: 70 };
    setRect(sheet, r, 2);
    root.appendChild(sheet);
    fill(n);
    document.body.classList.add('locked');
    void sheet.offsetWidth;
    sheet.classList.add('open');
    sheet.querySelector('[data-a="close"]').focus();
    if (reduce) sheet.querySelector('.inner').style.opacity = 1;
  }

  function swap(n) {
    var inner = sheet.querySelector('.inner');
    inner.classList.add('swap');
    setTimeout(function () { fill(n); inner.classList.remove('swap'); }, 160);
  }

  function closeSheet() {
    if (!sheet) return;
    var s = sheet, face = cardFace(current), r = face && face.getBoundingClientRect();
    sheet = null;
    document.body.classList.remove('locked');
    s.classList.remove('open');
    s.querySelector('.inner').style.opacity = 0;
    if (r) setRect(s, r, 2); else s.style.opacity = 0;
    setTimeout(function () { s.remove(); }, 520);
    var a = grid.querySelector('.card[data-n="' + current + '"]'); if (a) a.focus({ preventScroll: true });
  }

  /* ---- routing: #/N opens chapter N ---- */
  function route() {
    var m = /^#\/(\d+)$/.exec(location.hash), n = m ? +m[1] : 0;
    if (n >= 1 && n <= data.length) {
      if (!sheet) { current = n; openSheet(n); } else if (n !== current) { current = n; swap(n); }
    } else { closeSheet(); }
  }
  function go(n) { location.hash = '#/' + (((n - 1 + data.length) % data.length) + 1); }

  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', function (e) {
    if (!sheet) return;
    if (e.key === 'Escape') { location.hash = ''; }
    else if (e.key === 'ArrowRight') { if (window.tlScroll) window.tlScroll(1); else go(current + 1); }
    else if (e.key === 'ArrowLeft') { if (window.tlScroll) window.tlScroll(-1); else go(current - 1); }
  });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-a]'); if (!b) return;
    var a = b.dataset.a;
    if (a === 'close') location.hash = ''; else if (a === 'next') go(current + 1); else go(current - 1);
  });

  route();
})();
