// Customer sign-in and safe return to the requested page.
(() => {
  const form = document.getElementById('login-email')?.closest('form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;
    const user = VRMS.read('vrms_users', []).find(
      (item) => item.email?.toLowerCase() === email && item.password === password
    );

    if (!user) {
      VRMS.notice(form, 'Email or password is incorrect. Please register if you do not have an account.', true);
      return;
    }

    try {
      sessionStorage.setItem('vrms_current_user', JSON.stringify({
        name: user.name,
        email: user.email,
        phone: user.phone || ''
      }));
    } catch (_) {
      VRMS.notice(form, 'Your browser could not start a secure session. Please enable browser storage and try again.', true);
      return;
    }

    let destination = new URLSearchParams(window.location.search).get('next') || '';

if (!destination) {
  try {
    destination = sessionStorage.getItem('vrms_after_login') || '';
  } catch (_) {
    // Session storage is optional.
  }
}
    // Only allow known, same-site customer destinations.
    const allowed = new Set(['booking.html', 'pre-booking.html']);
    const cleanDestination = destination.split(/[?#]/)[0];
    if (!allowed.has(cleanDestination) || destination.startsWith('//') || /^[a-z]+:/i.test(destination)) {
      destination = 'vehicles.html';
    }
  try {
  sessionStorage.removeItem('vrms_after_login');
} catch (_) {
  // Session storage is optional.
}
    window.location.replace(destination);
  });
})();
