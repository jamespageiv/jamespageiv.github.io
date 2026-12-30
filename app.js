(function () {
  /* placeholder: replace with the live address when the site goes live */
  var SITE_URL = 'https://your-site.example.com/';
  var sb = document.getElementById('share-btn'), sm = document.getElementById('share-msg'), stimer;
  if (sb) {
    function copyLink() {
      function done(ok) { sm.textContent = ok ? 'Link copied' : 'Could not copy'; sb.classList.add('copied'); clearTimeout(stimer); stimer = setTimeout(function () { sb.classList.remove('copied'); sm.textContent = 'Copy link'; }, 1800); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(SITE_URL).then(function () { done(true); }, function () { done(false); });
      else { var t = document.createElement('textarea'); t.value = SITE_URL; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); done(ok); }
    }
    sb.addEventListener('click', copyLink);
    sb.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); copyLink(); } });
  }
  var menus = [];
  function dropMenu(btnId, menuId) {
    var fb = document.getElementById(btnId), fm = document.getElementById(menuId);
    if (!fb || !fm) return;
    function set(open) {
      if (open) { menus.forEach(function (m) { if (m !== api) m.close(); }); var r = fb.getBoundingClientRect(); fm.hidden = false; var fp = window.fitPx || function (n) { return n; }; fm.style.top = fp(r.bottom + 4) + 'px'; fm.style.left = Math.max(8, Math.min(fp(r.left), fp(innerWidth) - fm.offsetWidth - 8)) + 'px'; }
      else fm.hidden = true;
      fb.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    var api = { close: function () { set(false); } };
    menus.push(api);
    fb.addEventListener('click', function (e) { e.stopPropagation(); set(fm.hidden); });
    fb.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(fm.hidden); } });
    document.addEventListener('click', function (e) { if (!fm.hidden && !fm.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !fm.hidden) set(false); });
    addEventListener('resize', function () { set(false); });
  }
  var ss = document.getElementById('slideshow-btn');
  if (ss) { ss.addEventListener('click', function () { location.hash = '#/' + (last || 1); }); ss.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ss.click(); } }); }
  dropMenu('file-btn', 'file-menu');
  dropMenu('arr-btn', 'arr-menu');
  dropMenu('tools-btn', 'tools-menu');

  /* calendar invite, pre-filled: next weekday, 10:00 to 10:30 local time */
  (function () {
    var g = document.getElementById('cal-google'), ics = document.getElementById('cal-ics');
    if (!g || !ics) return;
    var d = new Date(); d.setDate(d.getDate() + 1); while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    function stamp(h, m) { return d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + 'T' + p2(h) + p2(m) + '00'; }
    var start = stamp(10, 0), end = stamp(10, 30);
    var title = 'Meeting with James Page';
    var loc = 'St. Louis, MO (or video call)';
    var desc = 'James Page\nSr. Director, Strategy & Transformation Lead, Salesforce\nSt. Louis, MO\nPhone: 314-225-5138';
    g.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + start + '/' + end +
      '&details=' + encodeURIComponent(desc.replace(/\\n/g, '\n')) + '&location=' + encodeURIComponent(loc);
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Self-Portrait//EN', 'BEGIN:VEVENT', 'UID:' + start + '-james-page@self-portrait',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''), 'DTSTART:' + start, 'DTEND:' + end,
      'SUMMARY:' + title, 'LOCATION:' + loc, 'DESCRIPTION:' + desc.replace(/\n/g, '\\n'), 'END:VEVENT', 'END:VCALENDAR'];
    ics.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(lines.join('\r\n'));
  })();
  fetch('version.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(v){var a=document.getElementById('vnum'),b=null;if(a)a.textContent='Version v'+v.commit+'.'+v.changes;if(b)b.textContent='Commit '+v.commit+' \u00b7 '+v.changes+' change'+(v.changes===1?'':'s');}).catch(function(){});
  var data = window.CHAPTERS || [];
  var COLS = 6, grid = document.getElementById('grid');
  var XS = [59.7, 285.5, 507.2, 731.0, 954.8, 1176.5], YS = [124.1, 279.2, 434.3, 589.3];
  var root = document.getElementById('sheet-root');
  var sheet = null, current = 0, last = +(sessionStorage.getItem('sp-last') || 1) || 1;

  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }
  /* small repeatable "randomness" so every frame sits a touch off true, like a real contact sheet */
  function jit(n, k) { var x = Math.sin(n * 12.9898 + k * 78.233) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; }

  /* ---- frames: positions copied from the slide ---- */
  grid.innerHTML = data.map(function (c, i) {
    var n = i + 1, r = Math.floor(i / COLS), col = i % COLS;
    var cut = n === 1 ? '<img class="cut l" src="img/portrait.png" alt="Portrait" draggable="false">' :
              n === data.length ? '<img class="cut r" src="img/portrait-ext.png" alt="Portrait" draggable="false">' : '';
    return '<li style="--x:' + XS[col] + ';--y:' + YS[r] + '"><a class="card" href="#/' + n + '" data-n="' + n + '" aria-label="' + n + '. ' + esc(c.title) + '">' +
      '<span class="face' + ((c.img || c.split || (c.body || []).join('').indexOf('Replace this') === -1) ? ' has' : '') + '">' + (c.img ? '<img class="hov" src="' + esc(c.img) + '" alt="">' : '') + cut +
      '</span><span class="t">' + esc(c.title) + '</span><span class="num">' + n + '</span></a></li>';
  }).join('');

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
    setRect(sheet, r, 14);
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
    if (r) setRect(s, r, 14); else s.style.opacity = 0;
    setTimeout(function () { s.remove(); }, 520);
    var a = grid.querySelector('.card[data-n="' + current + '"]'); if (a) a.focus({ preventScroll: true });
  }

  /* ---- routing: #/N opens chapter N ---- */
  function route() {
    var m = /^#\/(\d+)$/.exec(location.hash), n = m ? +m[1] : 0;
    if (n >= 1 && n <= data.length) {
      last = n; try { sessionStorage.setItem('sp-last', n); } catch (e) {}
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

  /* ---- clicking the portrait shows or hides the slides menu bar ---- */
  grid.addEventListener('click', function (e) {
    if (!e.target.closest('.cut')) return;
    e.preventDefault();
    document.body.classList.toggle('bar-off');
  });
  route();
})();
