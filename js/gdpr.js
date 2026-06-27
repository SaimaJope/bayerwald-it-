/* ══════════════════════════════════════════════
   GDPR - Cookie banner (technical cookies only)
   ══════════════════════════════════════════════ */

(function () {
  const banner = document.getElementById('cookie-banner');
  const btn = document.getElementById('cookie-accept');
  if (!banner || !btn) return;

  // show if not yet acknowledged
  if (!localStorage.getItem('cookie-ok')) {
    banner.removeAttribute('hidden');
  }

  btn.addEventListener('click', () => {
    localStorage.setItem('cookie-ok', '1');
    banner.setAttribute('hidden', '');
  });
})();
