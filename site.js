/* Shared by every page: menu, active link, theme, back to top. */
(function () {
  var root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };
  var top = $('.top'), btn = $('.menu-btn'), nav = $('#nav'), themeBtn = $('.theme-btn'), toTop = $('.to-top');
  window.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function setMenu(open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); }
  btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); } });
  document.addEventListener('click', function (e) { if (!top.contains(e.target)) setMenu(false); });
  top.addEventListener('focusout', function (e) { if (e.relatedTarget && !top.contains(e.relatedTarget)) setMenu(false); });

  function labelTheme() { themeBtn.setAttribute('aria-label', 'Switch to ' + (root.dataset.theme === 'dark' ? 'light' : 'dark') + ' theme'); }
  labelTheme();
  themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark', r = themeBtn.getBoundingClientRect();
    function apply() { root.dataset.theme = next; labelTheme(); try { localStorage.setItem('mb-theme', next); } catch (e) { /* not saved */ } }
    if (!document.startViewTransition || window.calm) return apply();
    root.style.setProperty('--tx', r.left + r.width / 2 + 'px'); root.style.setProperty('--ty', r.top + r.height / 2 + 'px');
    root.classList.add('theming');
    document.startViewTransition(apply).finished.finally(function () { root.classList.remove('theming'); });
  });

  function onScroll() { top.classList.toggle('stuck', scrollY > 10); toTop.classList.toggle('show', scrollY > 700); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', function (e) { e.preventDefault(); scrollTo({ top: 0, behavior: window.calm ? 'auto' : 'smooth' }); $('#main').focus({ preventScroll: true }); });

  /* Marks the link whose section crosses the upper part of the screen. */
  window.spy = function (links, value) {
    var map = {};
    links.forEach(function (a) { var el = document.getElementById(a.hash.slice(1)); if (el) map[el.id] = a; });
    var ids = Object.keys(map);
    function mark() {
      var cur = null;
      ids.forEach(function (id) { if (document.getElementById(id).getBoundingClientRect().top < innerHeight * .35) cur = id; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = ids[ids.length - 1];
      ids.forEach(function (id) { if (id === cur) map[id].setAttribute('aria-current', value); else map[id].removeAttribute('aria-current'); });
    }
    addEventListener('scroll', mark, { passive: true }); mark();
  };
  if (document.getElementById('home')) window.spy(Array.from(nav.querySelectorAll('a')), 'true');
  else if (document.body.classList.contains('case-page') && location.pathname.indexOf('case-study') > -1) nav.querySelector('[href$="#projects"]').setAttribute('aria-current', 'page');
})();
