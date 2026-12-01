/* Shared helpers, customer session checks and input validation. */
(() => {
  const read = (key, fallback = []) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  };
  const notice = (form, message, error = false) => {
    if (!form) return;
    let box = form.querySelector('.js-feedback');
    if (!box) {
      box = document.createElement('p');
      box.className = 'js-feedback';
      box.setAttribute('role', 'status');
      box.style.cssText = 'padding:12px;margin:12px 0;border-radius:8px;background:#eef6ff;color:#17365d;';
      form.appendChild(box);
    }
    box.textContent = message;
    box.style.background = error ? '#fff0f0' : '#eef6ff';
    box.style.color = error ? '#9b1c1c' : '#17365d';
  };
  const cleanName = value => /^[A-Za-z][A-Za-z .'-]{1,59}$/.test(value.trim());
  const validPhone = value => /^\d{10}$/.test(value.trim());

  // Expose a small set of shared functions to each page-specific script.
  window.VRMS = { read, write, notice, cleanName, validPhone };

  const setRules = (id, rules) => {
    const field = document.getElementById(id);
    if (field) Object.entries(rules).forEach(([name, value]) => field.setAttribute(name, value));
  };

  ['register-name', 'full-name', 'pre-name'].forEach(id => setRules(id, {
    pattern: "[A-Za-z][A-Za-z .'-]{1,59}", minlength: '2', maxlength: '60',
    title: 'Use letters, spaces, dots, apostrophes or hyphens.'
  }));
  ['register-phone', 'contact', 'pre-phone'].forEach(id => setRules(id, {
    pattern: '[0-9]{10}', minlength: '10', maxlength: '10', inputmode: 'numeric',
    title: 'Enter exactly 10 digits.'
  }));
  ['register-email', 'login-email', 'pre-email', 'email'].forEach(id => setRules(id, { type: 'email' }));
  ['register-password', 'register-confirm'].forEach(id => setRules(id, { minlength: '8', maxlength: '64' }));

  // Prevent pickup dates in the past and keep return dates on/after pickup.
  ['pickup-date', 'pre-pickup'].forEach(id => {
    const field = document.getElementById(id);
    if (field) field.min = new Date().toISOString().slice(0, 10);
  });
  [['pickup-date', 'return-date'], ['pre-pickup', 'pre-return']].forEach(([startId, endId]) => {
    const start = document.getElementById(startId);
    const end = document.getElementById(endId);
    if (!start || !end) return;
    const sync = () => { end.min = start.value || new Date().toISOString().slice(0, 10); };
    start.addEventListener('change', sync);
    sync();
    const checkDates = () => {
      if (start.value && end.value && end.value < start.value) {
        end.setCustomValidity('Return date must be on or after pickup date.');
      } else {
        end.setCustomValidity('');
      }
    };
    start.addEventListener('change', checkDates);
    end.addEventListener('change', checkDates);
  });

  // Validate name fields as the user types.
  ['register-name', 'full-name', 'pre-name'].forEach(id => {
    const field = document.getElementById(id);
    if (!field) return;
    field.addEventListener('input', () => {
      field.setCustomValidity(field.value && !cleanName(field.value)
        ? 'Please enter a valid name using letters, spaces, dots, apostrophes or hyphens.' : '');
    });
  });
  // Keep phone fields to digits only and at most 10 characters.
  ['register-phone', 'contact', 'pre-phone'].forEach(id => {
    const field = document.getElementById(id);
    if (!field) return;
    field.addEventListener('input', () => {
      field.value = field.value.replace(/\D/g, '').slice(0, 10);
      field.setCustomValidity(field.value && !validPhone(field.value) ? 'Enter exactly 10 digits.' : '');
    });
  });


  // Customer access control for booking flows.
  // Browsing vehicles/details stays public; reservation pages require a signed-in customer.
  const currentCustomer = () => {
    try { return JSON.parse(sessionStorage.getItem('vrms_current_user')) || null; }
    catch (_) { return null; }
  };
  const isCustomer = user => !!(user && typeof user.email === 'string' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(user.email));
  const protectedPages = new Set(['booking.html', 'pre-booking.html']);
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const requireCustomer = (destination = `${page}${location.search}${location.hash}`) => {
    const user = currentCustomer();
    if (isCustomer(user)) return true;
    try { sessionStorage.setItem('vrms_after_login', destination); } catch (_) {}
    const next = encodeURIComponent(destination);
    location.replace(`customer-login.html?next=${next}`);
    return false;
  };

  if (protectedPages.has(page)) {
    requireCustomer();
  }

  // Guard booking links before navigation, while keeping vehicle browsing public.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    let target;
    try { target = new URL(link.href, location.href); } catch (_) { return; }
    const targetPage = target.pathname.split('/').pop().toLowerCase();
    if (!protectedPages.has(targetPage) || isCustomer(currentCustomer())) return;
    event.preventDefault();
    const destination = `${targetPage}${target.search}${target.hash}`;
    try { sessionStorage.setItem('vrms_after_login', destination); } catch (_) {}
    location.href = `customer-login.html?next=${encodeURIComponent(destination)}`;
  });

  window.VRMS.requireCustomer = requireCustomer;
  window.VRMS.currentCustomer = currentCustomer;
})();
