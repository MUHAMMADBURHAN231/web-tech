/* Renders one project from js/data/projects.js, chosen by ?p=<id>. */
(function () {
  var esc = window.esc, main = document.getElementById('main'), id = new URLSearchParams(location.search).get('p');
  var list = window.PROJECTS, i = list.findIndex(function (x) { return x.id === id; }), p = list[i];
  if (!p) {
    document.title = 'Case study not found | Muhammad Burhan';
    main.innerHTML = '<div class="wrap plain"><h1>That case study isn’t here</h1><p>The link may be old or mistyped. These are the ones available:</p><ul>' + list.map(function (x) { return '<li><a href="case-study.html?p=' + x.id + '">' + x.title + '</a></li>'; }).join('') + '</ul><p><a href="index.html#projects">Back to projects</a></p></div>';
    return;
  }
  document.title = p.title + ' case study | Muhammad Burhan';
  document.querySelector('meta[name=description]').content = p.tagline;
  var ul = function (a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }, P = function (t) { return '<p>' + t + '</p>'; };
  var secs = [
    ['overview', 'Overview', P(p.overview)], ['problem', 'Problem', P(p.problem)], ['users', 'Who it’s for', P(p.users)], ['objectives', 'Objectives and scope', ul(p.objectives)],
    ['tools', 'Tools', P(p.tech.join(', '))], ['approach', 'Approach', ul(p.approach)], ['features', 'Main features', ul(p.features)],
    ['evidence', 'Evidence', p.evidence.map(function (e) { return '<figure><img src="' + e.src + '" width="' + e.w + '" height="' + e.h + '" loading="lazy" alt="' + esc(e.alt) + '"><figcaption>' + e.cap + '</figcaption></figure>'; }).join('')],
    ['challenges', 'Challenges', p.challenges.map(function (c) { return '<div class="pair"><p><strong>' + c.c + '</strong></p><p>' + c.s + '</p></div>'; }).join('')],
    ['testing', 'Testing', ul(p.testing)], ['results', 'Results and limits', '<h3>Results</h3>' + ul(p.results) + '<h3>Known limits</h3>' + ul(p.limits)],
    ['lessons', 'Lessons and next steps', '<h3>What I learned</h3>' + ul(p.lessons) + '<h3>What’s next</h3>' + ul(p.next)],
    ['links', 'Links and AI use', '<ul class="plainlist">' + p.links.map(function (l) { return '<li><a href="' + l.url + '"' + (/^http/.test(l.url) ? ' target="_blank" rel="noopener"' : '') + '>' + l.label + (/^http/.test(l.url) ? '<span class="sr"> (opens in a new tab)</span>' : '') + '</a></li>'; }).join('') + '</ul><p class="ai">' + p.ai + '</p>']
  ];
  var prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
  main.innerHTML = '<article class="wrap c-' + p.color + '"><header class="ch"><p><a href="index.html#projects">All projects</a></p><h1>' + p.title + '</h1><p>' + p.tagline + '</p></header>' +
    '<div class="hero-shot" style="view-transition-name:card-' + p.id + '"><img src="' + p.cover.src + '" width="' + p.cover.w + '" height="' + p.cover.h + '" alt="' + esc(p.cover.alt) + '"></div>' +
    '<dl class="meta"><div><dt>My role</dt><dd>' + p.role + '</dd></div><div><dt>Status</dt><dd>' + p.status + '</dd></div><div><dt>Team</dt><dd>' + p.team + '</dd></div><div><dt>Dates</dt><dd>' + p.dates + '</dd></div></dl>' +
    '<div class="cg"><nav class="toc" aria-label="On this page"><ul>' + secs.map(function (s) { return '<li><a href="#' + s[0] + '">' + s[1] + '</a></li>'; }).join('') + '</ul></nav><div class="cb">' +
    secs.map(function (s) { return '<section id="' + s[0] + '" aria-labelledby="h-' + s[0] + '"><h2 id="h-' + s[0] + '">' + s[1] + '</h2>' + s[2] + '</section>'; }).join('') + '</div></div>' +
    '<nav class="pn" aria-label="More case studies"><a href="case-study.html?p=' + prev.id + '">Previous: ' + prev.title + '</a><a href="case-study.html?p=' + next.id + '">Next: ' + next.title + '</a></nav></article>';
  window.spy(Array.from(document.querySelectorAll('.toc a')), 'true');
})();
