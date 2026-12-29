(function () {
  var path = window.location.pathname;
  if (/^\/(waitlist|privacy|terms)(\/|$)/.test(path)) return;
  try {
    if (window.sessionStorage.getItem('jemvala-sticky-cta-dismissed') === '1') return;
  } catch (e) {}
  var bar = document.createElement('div');
  bar.className = 'sticky-cta';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Join the Jemvala Care waitlist');
  bar.innerHTML = '<a class="sticky-cta__link" href="/waitlist/"><span>Join nationwide waitlist</span><small>Free \u00b7 No card today</small></a>' +
    '<button class="sticky-cta__dismiss" type="button" aria-label="Dismiss waitlist bar">&times;</button>';
  function add() {
    document.body.appendChild(bar);
    // Reveal only after the first screen: once the hero CTA has scrolled
    // out of view (fallback: 80% of viewport height scrolled).
    function reveal() {
      bar.classList.add('is-visible');
      document.body.classList.add('has-sticky-cta');
    }
    var heroCta = document.querySelector('.jv-hero-join');
    if (heroCta && 'IntersectionObserver' in window) {
      var seen = false;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) seen = true;
          else if (seen && e.boundingClientRect.top < 0) { reveal(); io.disconnect(); }
        });
      }, { threshold: 0 });
      io.observe(heroCta);
    } else {
      var onScroll = function () {
        if (window.scrollY > window.innerHeight * 0.8) {
          reveal(); window.removeEventListener('scroll', onScroll);
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    bar.querySelector('button').addEventListener('click', function () {
      try { window.sessionStorage.setItem('jemvala-sticky-cta-dismissed', '1'); } catch (e) {}
      bar.remove();
      document.body.classList.remove('has-sticky-cta');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add);
  else add();
})();
