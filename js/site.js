{
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const header = document.querySelector('.site-header');
  if (header) addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 40), {passive:true});

  // Paste the form service's endpoint here (e.g. https://formspree.io/f/xxxxxxx).
  // While it's empty, the form falls back to opening the visitor's email app.
  const FORM_ENDPOINT = '';

  const form = document.getElementById('quote-form');
  if (form) {
    const err = document.getElementById('form-error');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      const missing = [];
      if (!d.name.trim()) missing.push('your name');
      if (d.phone.replace(/\D/g, '').length < 10) missing.push('a 10-digit phone number');
      if (!d.job.trim() || /:\s*$/.test(d.job.trim())) missing.push('what you need done');
      if (!/^\d{5}$/.test(d.zip)) missing.push('a 5-digit ZIP code');
      if (missing.length) { err.textContent = 'Please add ' + missing.join(', ') + '.'; err.hidden = false; return; }
      err.hidden = true;
      const done = document.getElementById('form-done');
      const body = `Name: ${d.name}\nPhone: ${d.phone}\nJob: ${d.job}\nZIP: ${d.zip}\nPage: ${document.title}`;
      if (!FORM_ENDPOINT) {
        location.href = 'mailto:Richard@bigpopsusa.net?subject=' + encodeURIComponent('Free estimate request') + '&body=' + encodeURIComponent(body);
        done.hidden = false;
        return;
      }
      const btn = form.querySelector('[type=submit]');
      btn.disabled = true;
      fetch(FORM_ENDPOINT, {method:'POST', headers:{Accept:'application/json'}, body:new FormData(form)})
        .then(r => { if (!r.ok) throw 0;
          done.innerHTML = '<strong>Got it! Big Pops will call you back soon.</strong> In a hurry? Call <a href="tel:+14794907667">479-490-7667</a>.';
          done.hidden = false; form.reset(); })
        .catch(() => { err.innerHTML = 'That didn\'t go through. Please call <a href="tel:+14794907667">479-490-7667</a>.'; err.hidden = false; })
        .finally(() => { btn.disabled = false; });
    });
  }
}
