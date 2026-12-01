(() => {
 const $=id=>document.getElementById(id), body=$('booking-rows');if(!body||!window.VRMSApi)return;
 let bookings=[],vehicles=[];
 const safe=x=>String(x??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 async function load(){
  body.innerHTML='<tr><td colspan="6">Loading records…</td></tr>';
  try{
   [bookings,vehicles]=await Promise.all([VRMSApi.list('bookings'),VRMSApi.list('vehicles')]);
   $('total-vehicles').textContent=vehicles.length;$('available-vehicles').textContent=vehicles.filter(v=>v.status==='Available').length;
   $('total-bookings').textContent=bookings.length;$('pending-bookings').textContent=bookings.filter(b=>(b.status||'Pending')==='Pending').length;
   body.innerHTML=bookings.length?bookings.slice().reverse().map(b=>`<tr><td>${safe(b['full-name']||b.name)}</td><td>${safe(b.vehicle||b['vehicle-selection'])}</td><td>${safe(b['pickup-date']||b.pickup)}</td><td>${safe(b['return-date']||b.return)}</td><td><select data-status="${safe(b.id)}"><option ${b.status==='Pending'?'selected':''}>Pending</option><option ${b.status==='Approved'?'selected':''}>Approved</option><option ${b.status==='Cancelled'?'selected':''}>Cancelled</option></select></td><td><button class="button danger" type="button" data-delete="${safe(b.id)}">Delete</button></td></tr>`).join(''):'<tr><td colspan="6">No booking requests yet.</td></tr>';
  }catch(e){body.innerHTML=`<tr><td colspan="6">Unable to load: ${safe(e.message)}</td></tr>`;}
 }
 body.addEventListener('change',async e=>{const s=e.target.closest('[data-status]');if(!s)return;try{await VRMSApi.update('bookings',s.dataset.status,{status:s.value});$('dashboard-feedback').textContent='Booking status updated.';await load();}catch(err){$('dashboard-feedback').textContent=err.message;}});
 body.addEventListener('click',async e=>{const d=e.target.closest('[data-delete]');if(!d||!confirm('Delete this booking?'))return;try{await VRMSApi.remove('bookings',d.dataset.delete);$('dashboard-feedback').textContent='Booking deleted.';await load();}catch(err){$('dashboard-feedback').textContent=err.message;}});
 $('refresh-data').addEventListener('click',load);load();
})();