// Scroll reveals. Content is fully visible if this script or IntersectionObserver is unavailable.
(function () {
  var items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    var shown = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      // stagger items that appear in the same moment, e.g. one row of photos
      entry.target.style.setProperty('--d', (shown * 0.14).toFixed(2) + 's');
      shown += 1;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  items.forEach(function (el) { observer.observe(el); });
})();
