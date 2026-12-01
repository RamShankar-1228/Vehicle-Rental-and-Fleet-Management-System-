// Payment page: safe UI demonstration only; no real payment is processed.
const paymentForm = document.getElementById('payment-method')?.closest('form');
if (paymentForm) {
  paymentForm.addEventListener('submit', event => {
    event.preventDefault();
    VRMS.notice(paymentForm, 'Payment preview only. No transaction was made. Do not enter real card or banking details.');
  });
}
