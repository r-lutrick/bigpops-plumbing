{
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const header = document.querySelector('.site-header');
  if (header) addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 40), {passive:true});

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
      const body = `Name: ${d.name}\nPhone: ${d.phone}\nJob: ${d.job}\nZIP: ${d.zip}\nPage: ${document.title}`;
      location.href = 'mailto:Richard@BigPopsUSA.net?subject=' + encodeURIComponent('Free estimate request') + '&body=' + encodeURIComponent(body);
      document.getElementById('form-done').hidden = false;
    });
  }
}
