// Navegação hamburguer
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
if(hamburger){
  hamburger.addEventListener('click', ()=>{
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });
}

// Submenu toggle for touch devices
document.querySelectorAll('.has-submenu > button').forEach(btn=>{
  btn.addEventListener('click',(e)=>{
    const submenu = btn.nextElementSibling;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', !expanded);
    submenu.style.display = expanded ? 'none' : 'block';
  })
});

// Simple toast helper
function showToast(message, timeout=3000){
  const toast = document.getElementById('toast'); 
  toast.textContent = message; toast.hidden = false;
  setTimeout(()=>toast.hidden=true, timeout);
}

// Formulario fake — exibe feedback
const form = document.getElementById('contact-form') || document.getElementById('contact-form-2');
if(form){
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    showToast('Mensagem enviada — obrigado!');
    form.reset();
  })
}

// Atualiza ano no footer
document.getElementById('year')?.textContent = new Date().getFullYear();
document.getElementById('year2')?.textContent = new Date().getFullYear();
