/* CRUD UI; async functions use Promises and async/await with explicit error handling. */
(() => {
 const $=id=>document.getElementById(id), form=$('vehicle-form'), tbody=$('vehicle-rows');
 if(!form || !window.VRMSApi) return;
 let vehicles=[];
 const feedback=(msg,error=false)=>{ $('vehicle-feedback').textContent=msg; $('vehicle-feedback').style.color=error?'#a11':'#17633a'; };
 const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 async function load(){
  tbody.innerHTML='<tr><td colspan="5">Loading…</td></tr>';
  try{
   vehicles=await VRMSApi.list('vehicles');
   $('api-status').textContent='API / offline storage ready';
   render();
  }catch(err){tbody.innerHTML='<tr><td colspan="5">Could not load records.</td></tr>';feedback(err.message,true);}
 }
 function render(){
  const q=$('vehicle-search').value.toLowerCase();
  const rows=vehicles.filter(v=>`${v.name} ${v.category} ${v.status}`.toLowerCase().includes(q));
  tbody.innerHTML=rows.length?rows.map(v=>`<tr>
   <td><strong>${escapeHTML(v.name)}</strong><br><small>${escapeHTML(v.description||'')}</small></td>
   <td>${escapeHTML(v.category)}</td><td>₹${Number(v.rate).toLocaleString('en-IN')}</td>
   <td>${escapeHTML(v.status)}</td><td><button class="button secondary" data-edit="${escapeHTML(v.id)}" type="button">Edit</button>
   <button class="button danger" data-delete="${escapeHTML(v.id)}" type="button">Delete</button></td></tr>`).join(''):'<tr><td colspan="5">No vehicles found.</td></tr>';
 }
 function clearForm(){form.reset();$('vehicle-id').value='';$('vehicle-form-title').textContent='Add a vehicle';$('save-vehicle').textContent='Save vehicle';}
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  const id=$('vehicle-id').value;
  const item={name:$('vehicle-name').value.trim(),category:$('vehicle-category').value,rate:Number($('vehicle-rate').value),status:$('vehicle-status').value,image:$('vehicle-image').value.trim()||'images/rental-logo.svg',description:$('vehicle-description').value.trim()};
  if(!item.name||!Number.isFinite(item.rate)||item.rate<=0){feedback('Enter a valid vehicle name and positive daily rate.',true);return;}
  try{
   if(id){await VRMSApi.update('vehicles',id,item);feedback('Vehicle updated successfully.');}
   else {await VRMSApi.create('vehicles',item);feedback('Vehicle created successfully.');}
   clearForm();await load();
  }catch(err){feedback(`Save failed: ${err.message}`,true);}
 });
 tbody.addEventListener('click',async e=>{
  const edit=e.target.closest('[data-edit]'), del=e.target.closest('[data-delete]');
  if(edit){const v=vehicles.find(x=>String(x.id)===edit.dataset.edit);if(!v)return;
   $('vehicle-id').value=v.id;$('vehicle-name').value=v.name;$('vehicle-category').value=v.category;
   $('vehicle-rate').value=v.rate;$('vehicle-status').value=v.status;$('vehicle-image').value=v.image||'';
   $('vehicle-description').value=v.description||'';$('vehicle-form-title').textContent='Update vehicle';$('save-vehicle').textContent='Update vehicle';form.scrollIntoView({behavior:'smooth'});}
  if(del && confirm('Delete this vehicle record?')){try{await VRMSApi.remove('vehicles',del.dataset.delete);feedback('Vehicle deleted.');await load();}catch(err){feedback(err.message,true);}}
 });
 $('cancel-edit').addEventListener('click',clearForm);
 $('vehicle-search').addEventListener('input',render);
 load();
})();