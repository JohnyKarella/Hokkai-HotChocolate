/* =============================================================
   HOKKAI — enquiry, in three gentle steps
   1 · what brings you here (cards)   2 · how to reach you
   3 · a few details + message        → thank-you screen
   Sending still goes through main.js (it opens the visitor's
   mail app with everything filled in); this file adds the
   steps, live validation, suggestions and the WhatsApp option.
============================================================= */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const C = window.HOKKAI;
  const panel = $('#enquiry');
  const form = $('#enquiryForm');
  if (!panel || !form) return;
  const panes = $$('.enq__pane', form);
  const steps = $$('.enq__steps li', panel);
  const bar = $('.enq__progress span', panel);
  const sel = $('#enqInterest');
  const msg = $('#enqMessage');
  const count = $('.field__count', form);
  const sugg = $('.sugg', form);
  const extra = $('.enq__extra', form);
  const q3 = $('.js-q3', form);
  const guests = form.querySelector('output[name="guests"]');
  const F = (n) => form.elements.namedItem(n);
  let step = 0, lastName = '', lastWa = '';

  const IDEAS = {
    'Ice Cream': ['A pint of pistachio', 'Weekly delivery', 'Custom flavour', 'Allergy question'],
    'Hot Chocolate': ['A table for two', 'Drinking chocolate at home', 'Gift tin', 'Dairy-free?'],
    'Events & Catering': ['Wedding dessert bar', 'Office treat day', 'Birthday party', 'Live gelato cart'],
    'Corporate Gifting': ['Festive hampers', '50+ gift tins', 'Branded boxes', 'Client thank-yous'],
    Franchise: ['Investment details', 'Site requirements', 'Training & support', 'Timeline'],
    'Something else': ['Collaboration', 'Press', 'Careers', 'Feedback'],
  };
  const Q3 = {
    'Events & Catering': 'When is the celebration?',
    'Corporate Gifting': 'When do you need them?',
    Franchise: 'Where would you like to open?',
  };

  function interest() { const r = form.querySelector('input[name="pick"]:checked'); return r ? r.value : ''; }

  function go(n) {
    step = Math.max(0, Math.min(2, n));
    panes.forEach((p, i) => { p.classList.toggle('is-on', i === step); p.classList.toggle('is-past', i < step); p.disabled = false; });
    steps.forEach((s, i) => { s.classList.toggle('is-on', i <= step); s.classList.toggle('is-cur', i === step); });
    bar.style.transform = `scaleX(${(step + 1) / 3})`;
    form.dataset.step = step;
    if (step === 2) shapeStep3();
    const focusEl = panes[step].querySelector(step === 0 ? 'input:checked, input' : 'input:not([type=radio]), textarea');
    if (focusEl && step > 0) setTimeout(() => focusEl.focus({ preventScroll: true }), 420);
    form.querySelector('.enquiry__ok').textContent = '';
  }

  function shapeStep3() {
    const it = interest();
    q3.textContent = Q3[it] || 'Tell us a little more';
    extra.dataset.kind = it === 'Events & Catering' ? 'event' : it === 'Corporate Gifting' ? 'gift' : it === 'Franchise' ? 'franchise' : 'none';
    sugg.innerHTML = (IDEAS[it] || IDEAS['Something else']).map((t) => `<button type="button" class="sugg__btn">+ ${t}</button>`).join('');
  }

  /* ---------- validation ---------- */
  const rules = {
    name: (v) => v.trim().length >= 2,
    phone: (v) => v.replace(/[^0-9]/g, '').length >= 10,
    email: (v) => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  };
  function check(input, show) {
    const ok = rules[input.name] ? rules[input.name](input.value) : true;
    const f = input.closest('.field');
    f.classList.toggle('is-valid', ok && input.value.trim() !== '');
    if (show) f.classList.toggle('is-invalid', !ok);
    else if (ok) f.classList.remove('is-invalid');
    return ok;
  }
  $$('.field input', form).forEach((inp) => {
    inp.addEventListener('input', () => check(inp, false));
    inp.addEventListener('blur', () => { if (inp.value) check(inp, true); });
  });
  function stepValid(show) {
    if (step === 0) {
      if (!interest()) { if (show) { const c = $('.chips', form); c.classList.remove('is-shake'); void c.offsetWidth; c.classList.add('is-shake'); } return false; }
      return true;
    }
    if (step === 1) {
      const a = check(F('name'), show), b = check(F('phone'), show), c = check(F('email'), show);
      return a && b && c;
    }
    return true;
  }

  /* ---------- interactions ---------- */
  form.addEventListener('change', (e) => {
    if (e.target.name === 'pick') {
      sel.value = e.target.value;
      // a choice moves you on, softly
      setTimeout(() => { if (step === 0) go(1); }, 380);
    }
  });
  $('[data-next]', form).addEventListener('click', () => { if (stepValid(true)) go(step + 1); });
  $('[data-back]', form).addEventListener('click', () => go(step - 1));
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && step < 2) { e.preventDefault(); if (stepValid(true)) go(step + 1); }
  });
  steps.forEach((s, i) => s.addEventListener('click', () => { if (i < step) go(i); }));

  sugg.addEventListener('click', (e) => {
    const b = e.target.closest('.sugg__btn'); if (!b) return;
    const t = b.textContent.replace(/^\+\s*/, '');
    msg.value = (msg.value.trim() ? msg.value.trim() + '\n' : '') + t + ' — ';
    b.classList.add('is-used');
    msg.dispatchEvent(new Event('input'));
    msg.focus({ preventScroll: true });
  });
  msg.addEventListener('input', () => { count.textContent = `${msg.value.length} / 600`; msg.closest('.field').classList.toggle('has-value', !!msg.value); });

  let n = 40;
  const setGuests = (v) => { n = Math.max(10, Math.min(1000, v)); guests.value = n; guests.textContent = n; };
  $('[data-step-dn]', form).addEventListener('click', () => setGuests(n - 10));
  $('[data-step-up]', form).addEventListener('click', () => setGuests(n + 10));
  const today = new Date(); today.setDate(today.getDate() + 1);
  F('date').min = today.toISOString().slice(0, 10);

  /* ---------- opening: sync with what main.js pre-filled ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open="enquiry"]'); if (!b) return;
    panel.classList.remove('is-done');
    const v = sel.value;
    const r = [...form.querySelectorAll('input[name="pick"]')].find((x) => x.value === v);
    form.querySelectorAll('input[name="pick"]').forEach((x) => (x.checked = false));
    if (r) r.checked = true;
    msg.dispatchEvent(new Event('input'));
    // ordering a product: interest is known, start at the contact step
    go(b.dataset.product ? 1 : 0);
  });

  /* ---------- submit (capture: runs before main.js sends) ---------- */
  form.addEventListener('submit', (e) => {
    if (step < 2) { e.preventDefault(); e.stopImmediatePropagation(); if (stepValid(true)) go(step + 1); return; }
    const okContact = [check(F('name'), true), check(F('phone'), true), check(F('email'), true)].every(Boolean);
    if (!okContact) { e.preventDefault(); e.stopImmediatePropagation(); go(1); return; }
    const it = interest() || sel.value;
    sel.value = it;
    const lines = [];
    const via = (form.querySelector('input[name="via"]:checked') || {}).value;
    if (via) lines.push(`Best way to reach me: ${via}`);
    const kind = extra.dataset.kind;
    if ((kind === 'event' || kind === 'gift') && F('date').value) lines.push(`Date: ${F('date').value}`);
    if (kind === 'event') lines.push(`Guests: about ${n}`);
    if (kind === 'franchise' && F('city').value.trim()) lines.push(`City: ${F('city').value.trim()}`);
    if (lines.length) msg.value = (msg.value.trim() ? msg.value.trim() + '\n\n' : '') + lines.join('\n');
    lastName = F('name').value.trim().split(' ')[0];
    const waText = `Hello HOKKAI! I'm ${F('name').value.trim()} — enquiring about ${it}.\n${msg.value}`;
    lastWa = `https://wa.me/${C.contact.tel.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(waText)}`;
    form.classList.add('is-sending');
  }, true);

  // after main.js has opened the mail app: thank-you screen
  form.addEventListener('submit', () => {
    const ok = form.querySelector('.enquiry__ok');
    form.classList.remove('is-sending');
    if (ok.classList.contains('is-error')) return;
    $('.js-done-name', panel).textContent = lastName ? `, ${lastName}` : '';
    $('.js-wa', panel).href = lastWa;
    panel.classList.add('is-done');
    $$('.field', form).forEach((f) => f.classList.remove('is-valid', 'is-invalid', 'has-value'));
    setGuests(40);
    setTimeout(() => go(0), 300);
  });

  go(0);
})();

/* v2.7: a closed panel cannot be focused or clicked (inert) */
(function () {
  const sync = (p) => { if (p.classList.contains('is-open')) p.removeAttribute('inert'); else p.setAttribute('inert', ''); };
  document.querySelectorAll('.panel').forEach((p) => { sync(p); new MutationObserver(() => sync(p)).observe(p, { attributes: true, attributeFilter: ['class'] }); });
})();
