// Customer registration page
const registerForm = document.getElementById('register-name')?.closest('form');
if (registerForm) {
  registerForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim().toLowerCase();
    const phone = document.getElementById('register-phone').value.trim();
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;
    if (!VRMS.cleanName(name)) return VRMS.notice(registerForm, 'Please enter a valid name.', true);
    if (!VRMS.validPhone(phone)) return VRMS.notice(registerForm, 'Mobile number must contain exactly 10 digits.', true);
    if (password.length < 8) return VRMS.notice(registerForm, 'Password must be at least 8 characters.', true);
    if (password !== confirm) return VRMS.notice(registerForm, 'Passwords do not match.', true);
    const users = VRMS.read('vrms_users', []);
    if (users.some(user => user.email === email)) return VRMS.notice(registerForm, 'An account with this email already exists.', true);
    users.push({ name, email, phone, password });
    const saved = VRMS.write('vrms_users', users);
    if (!saved) return VRMS.notice(registerForm, 'Browser storage is unavailable. Registration was not saved.', true);
    VRMS.notice(registerForm, 'Your account has been created successfully. You can now sign in.');
    registerForm.reset();
  });
}

