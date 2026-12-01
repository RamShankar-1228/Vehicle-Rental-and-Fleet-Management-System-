// Pre-booking requests are available to signed-in customers only.
const preNameInput = document.getElementById('pre-name');
const preBookingForm = preNameInput?.closest('form');
if (preBookingForm) {
  const customer = VRMS.currentCustomer?.();
  if (!customer || !customer.email) {
    VRMS.requireCustomer?.('pre-booking.html');
  } else {
    const emailField = document.getElementById('pre-email');
    if (preNameInput && !preNameInput.value) preNameInput.value = customer.name || '';
    if (emailField && !emailField.value) emailField.value = customer.email || '';
  }

  preBookingForm.addEventListener('submit', event => {
    event.preventDefault();
    const activeCustomer = VRMS.currentCustomer?.();
    if (!activeCustomer?.email) {
      VRMS.requireCustomer?.('pre-booking.html');
      return;
    }
    const name = document.getElementById('pre-name').value.trim();
    const phone = document.getElementById('pre-phone')?.value.trim() || '';
    if (!VRMS.cleanName(name)) return VRMS.notice(preBookingForm, 'Please enter a valid name.', true);
    if (!VRMS.validPhone(phone)) return VRMS.notice(preBookingForm, 'Mobile number must contain exactly 10 digits.', true);
    const pickup = document.getElementById('pre-pickup')?.value || '';
    const returned = document.getElementById('pre-return')?.value || '';
    if (pickup && returned && returned < pickup) return VRMS.notice(preBookingForm, 'Return date must be on or after pickup date.', true);
    const data = {};
    preBookingForm.querySelectorAll('input, select, textarea').forEach(field => {
      if (field.type !== 'file') data[field.name || field.id || field.type] = field.value;
    });
    data.createdAt = new Date().toISOString();
    data.customerEmail = activeCustomer.email;
    data.customerName = activeCustomer.name;
    const requests = VRMS.read('vrms_prebookings', []);
    requests.push(data);
    if (!VRMS.write('vrms_prebookings', requests)) return VRMS.notice(preBookingForm, 'Your request could not be saved. Please check browser storage and try again.', true);
    VRMS.notice(preBookingForm, 'Your advance rental request has been saved successfully.');
    preBookingForm.reset();
  });
}
