/* The hero search. Four real steps, no AI model:
   1 read the question, 2 keep the key words, 3 score passages, 4 refuse weak matches. */
(function () {
  var form = document.getElementById('ask-form'), input = document.getElementById('ask-input'), out = document.getElementById('answer');
  var stack = document.querySelector('.stack'), stage = document.querySelector('.stage'), run = 0;
  var STOP = 'a an the is are was were be do does did you your he his him i me my we it of in on at to for with and or have has had any some what which how when where can could would will about tell show give please know use used most best good ever built build made make'.split(' ');
  var THRESHOLD = 1;
  function stem(w) { return w.length > 4 ? w.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '') : w.replace(/s$/, ''); }
  function words(t) { return (t.toLowerCase().match(/[a-z0-9]+/g) || []); }
  var docs = window.PASSAGES.map(function (p) { return { p: p, set: new Set(words(p.k).map(stem)) }; });
  function keywords(q) { return Array.from(new Set(words(q).filter(function (w) { return STOP.indexOf(w) < 0; }))); }
  function search(keys) {
    return docs.map(function (d) {
      var hits = keys.filter(function (k) { return d.set.has(stem(k)); }).length;
      return { p: d.p, score: hits, share: keys.length ? hits / keys.length : 0 };
    }).filter(function (r) { return r.score > 0; }).sort(function (a, b) { return b.score - a.score; });
  }
  window.askPortfolio = function (q) { var k = keywords(q), r = search(k); return { keys: k, results: r, ok: !!r[0] && r[0].score >= THRESHOLD && r[0].share >= .34 }; };

  function step(name, text, bad) {
    var li = document.querySelector('[data-s=' + name + ']');
    li.classList.add('on'); li.querySelector('span').textContent = text;
    stack.querySelectorAll('.sheet').forEach(function (s) { s.classList.remove('on'); });
    var sheet = stack.querySelector('.s-' + name); sheet.classList.add('on'); sheet.classList.toggle('no', !!bad);
  }
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, window.calm ? 0 : ms); }); };

  async function ask(q) {
    q = q.trim();
    if (!q) { out.textContent = 'Type a question first, or pick one of the examples.'; input.focus(); return; }
    var id = ++run, a = window.askPortfolio(q), n = a.results.length;
    document.querySelectorAll('.trace li').forEach(function (l) { l.classList.remove('on'); l.querySelector('span').textContent = '…'; });
    stack.querySelectorAll('.sheet').forEach(function (s) { s.classList.remove('no', 'on'); });
    stack.classList.add('running');
    var steps = [
      ['ui', 'Question received'],
      ['plan', a.keys.length ? 'Key words: ' + a.keys.slice(0, 4).join(', ') : 'No key words found'],
      ['find', n + ' of ' + docs.length + ' passages match'],
      ['check', a.ok ? 'Match is strong enough' : 'Not enough evidence', !a.ok]
    ];
    var dots = stack.querySelectorAll('.dots circle'); dots.forEach(function (d) { d.classList.remove('hit'); });
    for (var i = 0; i < 4; i++) {
      if (id !== run) return;
      step.apply(null, steps[i]);
      if (i === 2) a.results.forEach(function (r) { var d = dots[(window.PASSAGES.indexOf(r.p) * 7) % 25]; if (d) d.classList.add('hit'); });
      await wait(520);
    }
    if (id !== run) return;
    if (a.ok) { var p = a.results[0].p; out.innerHTML = window.esc(p.t) + ' <a href="' + p.href + '">Read the source: ' + window.esc(p.from) + '</a>'; }
    else out.innerHTML = 'I can’t find anything about that on this site, so I won’t guess. <a href="#contact">Ask Burhan directly</a>';
    out.classList.remove('pop'); void out.offsetWidth; out.classList.add('pop');
    await wait(900); if (id === run) { stack.classList.remove('running'); stack.querySelectorAll('.on').forEach(function (s) { s.classList.remove('on'); }); }
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
  document.querySelector('.chips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { input.value = b.textContent; ask(b.textContent); } });

  if (!window.calm && matchMedia('(hover: hover)').matches) {
    var hero = document.querySelector('.hero');
    hero.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      stack.style.setProperty('--rx', ((e.clientX - r.left - r.width / 2) / innerWidth * -26).toFixed(1));
      stack.style.setProperty('--ry', ((e.clientY - r.top - r.height / 2) / innerHeight * -14).toFixed(1));
    });
    hero.addEventListener('pointerleave', function () { stack.style.setProperty('--rx', 0); stack.style.setProperty('--ry', 0); });
  }
})();
