/* Builds the data-driven sections of the home page. */
(function () {
  var $ = function (id) { return document.getElementById(id); }, esc = window.esc;
  var ext = function (l) { var out = /^https?:/.test(l.url || l[1]); return out ? ' target="_blank" rel="noopener"' : ''; };
  var newTab = '<span class="sr"> (opens in a new tab)</span>';

  /* Skills */
  function kite(n) {
    var parts = ['M20 3 37 20H20zM20 3 3 20h17z', 'M3 20l17 17V20z', 'M37 20 20 37V20z'], col = ['var(--magenta)', 'var(--saffron)', 'var(--teal)'];
    return '<svg class="kite" viewBox="0 0 40 40" aria-hidden="true">' + parts.slice(0, n).map(function (d, i) { return '<path class="f" style="--n:' + i + '" d="' + d + '" fill="' + col[i] + '"/>'; }).join('') + '<path d="M20 3 37 20 20 37 3 20z"/></svg>';
  }
  $('level-key').innerHTML = [1, 2, 3].map(function (n) { return '<li>' + kite(n) + window.LEVELS[n] + '</li>'; }).join('');
  $('skill-groups').innerHTML = window.SKILLS.map(function (g) {
    return '<div class="sk-group"><h3>' + g.group + '</h3><ul>' + g.items.map(function (s) {
      return '<li>' + kite(s.level) + '<div><b>' + s.name + '</b> <span class="lv">' + window.LEVELS[s.level] + '</span></div><p>' + s.note + (s.proof ? ' <a href="case-study.html?p=' + s.proof[0] + '">See it in ' + s.proof[1] + '</a>' : '') + '</p></li>';
    }).join('') + '</ul></div>';
  }).join('');
  $('learning').innerHTML = window.LEARNING.map(function (l) { return '<li>' + l + '</li>'; }).join('');
  $('gaps').innerHTML = window.GAPS.map(function (g) { return '<div><dt>' + g[0] + '</dt><dd>' + g[1] + '</dd></div>'; }).join('');
  if ('IntersectionObserver' in window && !window.calm) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target); } }); }, { threshold: .2 });
    document.querySelectorAll('.sk-group').forEach(function (g) { g.classList.add('pre'); io.observe(g); });
  }

  $('courses').innerHTML = window.COURSES.map(function (c) { return '<details><summary><b>' + c[0] + '</b></summary><div><p>' + c[1] + '</p></div></details>'; }).join('');

  /* Projects */
  var state = { cat: 'all', q: '' }, gal = $('gallery');
  $('filters').innerHTML = window.PROJECT_FILTERS.map(function (f) { return '<button type="button" data-c="' + f[0] + '" aria-pressed="' + (f[0] === 'all') + '">' + f[1] + '</button>'; }).join('');
  gal.innerHTML = window.PROJECTS.map(function (p) {
    return '<article class="card c-' + p.color + '" data-id="' + p.id + '" style="view-transition-name:card-' + p.id + '"><div class="shot"><img src="' + p.cover.src + '" width="' + p.cover.w + '" height="' + p.cover.h + '" loading="lazy" alt="' + esc(p.cover.alt) + '"></div>' +
      '<div class="card-b"><h3><a href="case-study.html?p=' + p.id + '">' + p.title + '<span class="sr"> case study</span></a></h3><p>' + p.tagline + '</p><p class="st">' + p.status + ', ' + p.team.toLowerCase() + '</p><p class="tech">' + p.tech.slice(0, 4).join(', ') + '</p>' +
      '<div class="card-l">' + p.links.filter(function (l) { return /^http/.test(l.url); }).map(function (l) { return '<a href="' + l.url + '"' + ext(l) + '>' + (l.url.indexOf('github') > 0 ? 'Source code' : 'Live app') + '<span class="sr"> for ' + p.title + '</span>' + newTab + '</a>'; }).join('') + '</div></div></article>';
  }).join('');
  function filter() {
    var n = 0, q = state.q.trim().toLowerCase();
    window.PROJECTS.forEach(function (p, i) {
      var ok = (state.cat === 'all' || p.categories.indexOf(state.cat) > -1) && (!q || (p.title + ' ' + p.tagline + ' ' + p.tech.join(' ')).toLowerCase().indexOf(q) > -1);
      gal.children[i].hidden = !ok; if (ok) n++;
    });
    gal.classList.toggle('filtered', n < window.PROJECTS.length);
    $('empty').hidden = n > 0;
    $('proj-count').textContent = 'Showing ' + n + ' of ' + window.PROJECTS.length + ' projects';
    document.querySelectorAll('#filters button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === state.cat); });
  }
  function update() { if (document.startViewTransition && !window.calm) document.startViewTransition(filter); else filter(); }
  $('filters').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { state.cat = b.dataset.c; update(); } });
  $('proj-search').addEventListener('input', function (e) { state.q = e.target.value; filter(); });
  $('reset').addEventListener('click', function () { state = { cat: 'all', q: '' }; $('proj-search').value = ''; filter(); $('filters').firstChild.focus(); });
  filter();

  /* Roadmap */
  var ST = { done: 'Completed', now: 'In progress', planned: 'Planned' };
  $('stages').innerHTML = window.ROADMAP.map(function (r) {
    return '<li class="' + r.status + '"><span class="node" aria-hidden="true"></span><p class="when">' + r.when + ' <span class="badge">' + ST[r.status] + '</span></p><h3>' + r.title + '</h3><dl><div><dt>Output</dt><dd>' + r.output + '</dd></div><div><dt>Finished when</dt><dd>' + r.done + '</dd></div><div><dt>Resources</dt>' +
      r.learn.map(function (l) { return '<dd><a href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + newTab + '</a></dd>'; }).join('') + '</div></dl></li>';
  }).join('');
  var road = document.querySelector('.road'), fg = document.querySelector('.s-fg-clip');
  function pull() { var r = road.getBoundingClientRect(); fg.style.setProperty('--p', window.calm ? 1 : Math.max(0, Math.min(1, (innerHeight * .65 - r.top) / r.height)).toFixed(3)); }
  addEventListener('scroll', pull, { passive: true }); addEventListener('resize', pull); pull();

  /* Journal */
  $('entries').innerHTML = window.JOURNAL.map(function (j, i) {
    var b = function (h, t) { return '<div><h4>' + h + '</h4><p>' + t + '</p></div>'; };
    return '<details' + (i ? '' : ' open') + '><summary><div><h3>' + j.title + '</h3><span><time datetime="' + j.date + '">' + j.show + '</time>, ' + j.topic + '</span></div></summary><div>' + b('What happened', j.challenge) + b('What I tried', j.solved) + b('What I learned', j.learned) + b('What I’d do better', j.better) +
      (j.code ? '<pre tabindex="0"><code>' + esc(j.code) + '</code></pre>' : '') + '<p><a href="' + j.ref[1] + '" target="_blank" rel="noopener">' + j.ref[0] + newTab + '</a></p></div></details>';
  }).join('');

  /* Pathway tabs */
  var lens = document.querySelector('.lens'), tabs = Array.from(lens.querySelectorAll('[role=tab]'));
  function pick(t, focus) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $(x.getAttribute('aria-controls')).hidden = !on; });
    lens.dataset.view = t.dataset.v; if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(tabs[(i + d + 3) % 3], true); } });
  });

  /* Sections above were just filled in, so re-apply a #link from another page. */
  if (location.hash.length > 1) { var target = $(location.hash.slice(1)); if (target) target.scrollIntoView({ behavior: 'instant' }); }
})();
