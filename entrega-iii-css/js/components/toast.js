export function showToast(message, timeout=3000){
  let toast = document.getElementById('toast');
  if(!toast){
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.setAttribute('role','status');
    toast.setAttribute('aria-live','polite');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.hidden = false;
  toast.style.opacity = '1';
  setTimeout(()=>{ toast.hidden = true; toast.style.opacity='0' }, timeout);
}
