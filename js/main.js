/* ── Helpers ── */
const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ── Prefill from "So können wir helfen" ── */
(() => {
  const themaSelect = qs('#f-thema');
  if (!themaSelect) return;

  qsa('.help-cta[data-prefill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.getAttribute('data-prefill') || '';
      if (!v) return;

      // select matching option if it exists
      const opt = Array.from(themaSelect.options).find(o => (o.value || o.textContent) === v);
      if (opt) {
        themaSelect.value = opt.value || opt.textContent;
      } else {
        // last-resort: inject option (should not happen if HTML options are kept in sync)
        const o = document.createElement('option');
        o.textContent = v;
        o.value = v;
        themaSelect.appendChild(o);
        themaSelect.value = v;
      }
    });
  });
})();

/* ── Contact form ── */
const kontaktForm = qs('#kontakt-form');
if (kontaktForm) {
  kontaktForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = qs('#f-name');
    const email   = qs('#f-email');
    const message = qs('#f-nachricht');
    const consent = qs('#consent-check');
    const errorEl = qs('#form-error');
    const btn     = qs('#form-submit');

    // Validation
    let err = '';
    if (!name?.value.trim()) err = 'Bitte geben Sie Ihren Namen ein.';
    else if (!email?.value.trim()) err = 'Bitte geben Sie Ihre E-Mail-Adresse ein.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) err = 'Bitte geben Sie eine g&uuml;ltige E-Mail-Adresse ein.';
    else if (!message?.value.trim()) err = 'Bitte geben Sie Ihre Nachricht ein.';
    else if (!consent?.checked) err = 'Bitte stimmen Sie der Datenschutzerkl&auml;rung zu.';

    // Honeypot (Spam-Schutz): Feld muss leer bleiben
    const hp = kontaktForm.querySelector('input[name="_gotcha"]');
    if (!err && hp && hp.value.trim()) err = 'Senden fehlgeschlagen.';

    if (err) {
      errorEl.innerHTML = err;
      errorEl.hidden = false;
      return;
    }

    errorEl.hidden = true;
    btn.disabled = true;
    const oldBtnText = btn.textContent;
    btn.textContent = 'Wird gesendet\u2026';

    try {
      const res = await fetch(kontaktForm.action, {
        method: 'POST',
        body: new FormData(kontaktForm),
        headers: { Accept: 'application/json' }
      });

      let data = null;
      try { data = await res.json(); } catch { data = null; }

      if (res.ok && data && data.ok) {
        kontaktForm.hidden = true;
        const okEl = qs('#form-success');
        if (okEl) okEl.hidden = false;
      } else {
        const msg = (data && (data.error || data.message))
          ? (data.error || data.message)
          : 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder schreiben Sie an info@bayerwald-it.com.';
        errorEl.textContent = msg;
        errorEl.hidden = false;
        btn.disabled = false;
        btn.textContent = oldBtnText;
      }
    } catch {
      errorEl.textContent = 'Verbindungsfehler. Bitte versuchen Sie es sp\u00e4ter erneut oder schreiben Sie an info@bayerwald-it.com.';
      errorEl.hidden = false;
      btn.disabled = false;
      btn.textContent = oldBtnText;
    }
  });
}

/* ── Sticky nav ── */
const nav = qs('#nav');
let ticking = false;
const staticNav = document.body.classList.contains('static-nav');

if (nav && staticNav) {
  nav.classList.add('solid');
} else {
  window.addEventListener('scroll', () => {
    if (!nav) return;
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('solid', scrollY > 60);
        ticking = false;
      });
      ticking = true;
    }
  });
}

/* ── Smooth scroll for anchor links ── */
qsa('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const el = qs(id);
    if (!el) return;
    e.preventDefault();
    window.scrollTo({
      top: el.getBoundingClientRect().top + scrollY - 72,
      behavior: 'smooth'
    });
    qs('.mob-nav')?.classList.remove('open');
  });
});

/* ── Footer: aktuelles Jahr setzen ───────────────────────────── */
document.querySelectorAll('.ft-year').forEach(el => {
  el.textContent = new Date().getFullYear();
});
