/* Fit to screen: on smaller laptop screens the whole site is scaled down a little so a section of a chapter fits without scrolling.
   Reference size is 1760 x 960; larger screens are left at full size and the scale never goes below 0.7.
   Viewport units are re-based so 100vh still means the visible screen. Rect values from getBoundingClientRect are in screen pixels, so
   window.fitPx(n) turns them into the page's own pixels. */
(function () {
  var root = document.documentElement;
  window.__z = 1;
  window.fitPx = function (n) { return n / (window.__z || 1); };
  if (window !== window.top) return; /* an embedded page is scaled with the page around it */
  var REF_W = 1760, REF_H = 960, MIN = 0.7;
  function apply() {
    root.style.zoom = ''; /* measure the real window, not the scaled one */
    var w = window.innerWidth, h = window.innerHeight;
    var z = Math.max(MIN, Math.min(1, w / REF_W, h / REF_H));
    z = Math.round(z * 100) / 100; if (z > 0.97) z = 1;
    window.__z = z;
    if (z !== 1) root.style.zoom = z;
    root.style.setProperty('--z', z);
    root.style.setProperty('--vh', (h / 100 / z) + 'px');
    root.style.setProperty('--vw', (w / 100 / z) + 'px');
  }
  apply();
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(apply, 60); });
})();
