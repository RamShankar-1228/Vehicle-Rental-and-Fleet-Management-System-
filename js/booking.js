/* Booking form: asynchronous REST create with offline fallback. */
const bookingForm = document.getElementById('booking-form');
try {
 const requestedVehicle=new URLSearchParams(location.search).get('vehicle');
 const select=document.getElementById('vehicle');
 if(requestedVehicle&&select){const match=[...select.options].find(o=>o.value.toLowerCase()===requestedVehicle.toLowerCase()||o.textContent.toLowerCase().includes(requestedVehicle.toLowerCase()));if(match)select.value=match.value;}
}catch(error){console.warn('Vehicle preselection unavailable',error);}
if(bookingForm){
 const signedInCustomer = VRMS.currentCustomer?.();
 if (signedInCustomer) {
  const nameField = document.getElementById('full-name');
  const emailField = document.getElementById('email');
  const phoneField = document.getElementById('contact');
  if (phoneField && !phoneField.value) phoneField.value = signedInCustomer.phone || '';
  if (nameField && !nameField.value) nameField.value = signedInCustomer.name || '';
  if (emailField && !emailField.value) emailField.value = signedInCustomer.email || '';
 }
 bookingForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const customer = VRMS.currentCustomer?.();
  if (!customer || !customer.email) {
   VRMS.requireCustomer?.('booking.html#booking-form');
   return;
  }
  const name=document.getElementById('full-name')?.value.trim()||'';
  const phone=document.getElementById('contact')?.value.trim()||'';
  if(!VRMS.cleanName(name))return VRMS.notice(bookingForm,'Please enter a valid name.',true);
  if(!VRMS.validPhone(phone))return VRMS.notice(bookingForm,'Mobile number must contain exactly 10 digits.',true);
  const pickup=document.getElementById('pickup-date')?.value||'', returned=document.getElementById('return-date')?.value||'';
  if(!pickup||!returned||returned<pickup)return VRMS.notice(bookingForm,'Select valid pickup and return dates.',true);
  const data={};bookingForm.querySelectorAll('input,select,textarea').forEach(f=>{if(f.type!=='file')data[f.name||f.id||f.type]=f.value;});
  data.status='Pending';data.createdAt=new Date().toISOString();data.customerEmail=customer.email;data.customerName=customer.name;
  const submit=bookingForm.querySelector('[type="submit"]');if(submit)submit.disabled=true;
  try{await VRMSApi.create('bookings',data);VRMS.notice(bookingForm,'Booking request saved successfully. Admin can review it in the dashboard.');bookingForm.reset();}
  catch(error){VRMS.notice(bookingForm,`Could not save booking: ${error.message}`,true);}
  finally{if(submit)submit.disabled=false;}
 });
}
