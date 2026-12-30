/* Inspiration chapter: a lead section (image and a short piece of writing) and a running list of books.
   Edit the data in content.js (the Inspiration entry: lead and books). */
(function () {
  window.buildInspo = function (lead, esc) {
    return '<section class="ins"><figure class="ins-f"><img src="' + esc(lead.img) + '" alt="' + esc(lead.alt || '') + '"><figcaption>' + esc(lead.credit || '') + '</figcaption></figure>' +
      '<div class="ins-t"><h3>' + esc(lead.label || 'Inspiration') + '</h3>' + (lead.text || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></section>';
  };
  window.buildBooks = function (list, esc) {
    var PH = 'img/books/placeholder.svg', want = 26;
    list = list.slice(); while (list.length < want) list.push({ t: 'Title to come', a: 'Author', y: 'Year', img: PH });
    var rows = list.map(function (b, i) {
      b = { t: b.t, a: b.a, y: b.y, img: b.img || PH, gr: b.gr || '' };
      return '<li class="bk-r' + (i === 0 ? ' now' : '') + (b.t === 'Title to come' ? ' ph' : '') + '" tabindex="0" data-img="' + esc(b.img) + '" data-gr="' + esc(b.gr) + '" data-t="' + esc(b.t) + '" style="--d:' + (i * 25) + 'ms">' +
        '<span class="bk-n">' + (i === 0 ? '<i></i>Reading now' : String(i).padStart(2, '0')) + '</span>' +
        '<div class="bk-m"><h4 class="bk-t">' + esc(b.t) + '<sup>(' + esc(b.y) + ')</sup></h4><p class="bk-a">' + esc(b.a) + '</p></div></li>';
    }).join('');
    return '<section class="bk"><div class="bk-side"><div class="bk-big"><b>2026</b><span>reading<br>list</span></div><p class="bk-note">Everything I have read this year, most recent first. I add to it as I go.</p><a class="bk-cv' + (list[0].gr ? '' : ' nolink') + '" href="' + esc(list[0].gr || '') + '" target="_blank" rel="noopener" title="View on Goodreads"><img class="bk-pv" src="' + esc(list[0].img || PH) + '" alt=""><span class="bk-gr">View on Goodreads</span></a></div><div class="bk-wrap"><ol class="bk-l">' + rows + '</ol></div></section>';
  };
  window.initBooks = function (root) {
    var bk = root.querySelector('.bk'); if (!bk) return;
    var pv = bk.querySelector('.bk-pv'), cv = bk.querySelector('.bk-cv'), rows = bk.querySelectorAll('.bk-r'), home = rows[0], t = 0;
    function swap(li) {
      var src = li.getAttribute('data-img'), gr = li.getAttribute('data-gr');
      if (gr) { cv.setAttribute('href', gr); cv.classList.remove('nolink'); } else { cv.removeAttribute('href'); cv.classList.add('nolink'); }
      if (pv.getAttribute('src') === src) return;
      clearTimeout(t); pv.classList.add('out');
      t = setTimeout(function () { pv.src = src; pv.classList.remove('out'); }, 140);
    }
    [].forEach.call(rows, function (li) {
      li.addEventListener('mouseenter', function () { swap(li); });
      li.addEventListener('focus', function () { swap(li); });
      li.addEventListener('click', function () { home = li; swap(li); });
    });
    bk.querySelector('.bk-l').addEventListener('mouseleave', function () { swap(home); });
  };
})();
