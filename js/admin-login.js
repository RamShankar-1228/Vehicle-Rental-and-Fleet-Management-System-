// Academic demo gate only; server-side authentication is required in production.
const adminForm=document.getElementById('admin-id')?.closest('form');
if(adminForm)adminForm.addEventListener('submit',event=>{
 event.preventDefault();const id=document.getElementById('admin-id').value.trim();
 const password=document.getElementById('login-password').value;
 if(id.length<3||password.length<8)return VRMS.notice(adminForm,'Enter an admin ID (at least 3 characters) and password (at least 8 characters).',true);
 sessionStorage.setItem('vrms_admin_demo','1');VRMS.notice(adminForm,'Demo login accepted. Opening dashboard…');
 window.location.href='admin-dashboard.html';
});