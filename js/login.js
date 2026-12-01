// Login selection page navigation helpers.
(() => {
  const links = [...document.querySelectorAll('a[href="customer-login.html"], a[href="admin-login.html"]')];
  links.forEach(link => {
    link.addEventListener('click', () => {
      // Record which demo flow the visitor selected; this is navigation state, not authentication.
      try { sessionStorage.setItem('vrms_login_flow', link.href.includes('admin-login.html') ? 'admin' : 'customer'); } catch (_) { /* storage is optional */ }
    });
  });
})();
