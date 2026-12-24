/* Contact form. Nothing typed is cleared unless a connected service confirms delivery. */
(function () {
  var f = document.getElementById('contact-form'), out = document.getElementById('form-out'), send = document.getElementById('c-send'), S = window.SITE, live = !!S.FORM_ENDPOINT;
  send.textContent = live ? 'Send message' : 'Prepare email';
  document.getElementById('form-mode').textContent = live
    ? 'Your name, email address and message go to a form service that forwards them to me. I use them only to reply.'
    : 'This is a demonstration form. It checks your message, then opens it in your own email app. This site does not send or store anything.';
  var rules = {
    name: function (v) { return v ? '' : 'Enter your name.'; },
    email: function (v) { return !v ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter an email address like name@example.com.'; },
    subject: function (v) { return v ? '' : 'Enter a subject.'; },
    message: function (v) { return !v ? 'Enter a message.' : v.length < 10 ? 'Write at least 10 characters.' : ''; }
  };
  function check(n) { var el = f.elements[n], m = rules[n](el.value.trim()); document.getElementById('e-' + n).textContent = m; if (m) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); return !m; }
  Object.keys(rules).forEach(function (n) {
    f.elements[n].addEventListener('blur', function () { if (this.value) check(n); });
    f.elements[n].addEventListener('input', function () { if (this.getAttribute('aria-invalid')) check(n); });
  });
  function say(html, bad) { out.classList.toggle('bad', !!bad); out.innerHTML = html; }
  f.addEventListener('submit', async function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (n) { return !check(n); });
    if (bad.length) { say('<p>' + (bad.length === 1 ? 'One field needs' : bad.length + ' fields need') + ' attention. Your text is still here.</p>', true); f.elements[bad[0]].focus(); return; }
    var v = {}; Object.keys(rules).forEach(function (n) { v[n] = f.elements[n].value.trim(); });
    var body = v.message + '\n\n' + v.name + '\n' + v.email, mail = 'mailto:' + S.email + '?subject=' + encodeURIComponent(v.subject) + '&body=' + encodeURIComponent(body);
    if (!live) {
      say('<p><strong>Nothing has been sent yet.</strong> Your message is ready. Open it in your email app and press send there.</p><a class="btn solid" href="' + window.esc(mail) + '">Open in email app</a><button class="btn" type="button" id="copy">Copy message</button>');
      document.getElementById('copy').addEventListener('click', async function () { try { await navigator.clipboard.writeText('To: ' + S.email + '\nSubject: ' + v.subject + '\n\n' + body); this.textContent = 'Message copied'; } catch (err) { this.textContent = 'Copy failed, select the text instead'; } });
      return;
    }
    send.disabled = true; send.textContent = 'Sending…';
    try {
      var r = await fetch(S.FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) });
      if (!r.ok) throw new Error(r.status);
      say('<p><strong>The form service accepted your message.</strong> I’ll reply by email.</p>'); f.reset();
    } catch (err) { say('<p><strong>Your message was not sent.</strong> Your text is still here. You can try again or use email.</p><a class="btn" href="' + window.esc(mail) + '">Open in email app</a>', true); }
    send.disabled = false; send.textContent = 'Send message';
  });
})();
