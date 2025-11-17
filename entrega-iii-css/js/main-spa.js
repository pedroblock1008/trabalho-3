import { router } from './spa/router.js';
import Home from './spa/templates/home.js';
import Projetos from './spa/templates/projetos.js';
import Contato from './spa/templates/contato.js';
import { validateField } from './components/validator.js';
import { showToast } from './components/toast.js';
import { storage } from './storage/local.js';

const routes = {
  home: Home,
  projetos: Projetos,
  contato: Contato,
  '404': () => `<section class="card"><h2>Página não encontrada</h2></section>`
};

function mountNavHandlers(){
  // handle anchor links to change hash without reloading
  document.body.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if(!a) return;
    const href = a.getAttribute('href') || '';
    if(href.startsWith('#')){
      e.preventDefault();
      window.location.hash = href;
    }
  });

  // hamburger (works with existing markup)
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  if(hamburger){
    hamburger.addEventListener('click', ()=>{
      const open = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', open);
    });
  }
}

async function mount(){
  mountNavHandlers();
  await router(routes, 'app');
  // after initial render, attach form handlers if present
  attachFormBehavior();
}

// re-render on hash change
window.addEventListener('hashchange', async () => {
  await router(routes, 'app');
  attachFormBehavior();
});

// attach behavior for forms (validation + localStorage + toast)
function attachFormBehavior(){
  const form = document.getElementById('spa-contact-form') || document.getElementById('contact-form') || document.getElementById('contact-form-2');
  if(!form) return;

  // populate saved data
  const saved = storage.load('contact-draft');
  if(saved){
    Object.keys(saved).forEach(k=>{
      const el = form.querySelector(`[name="${k}"]`);
      if(el) el.value = saved[k];
    });
  }

  // live validation
  form.querySelectorAll('input, textarea').forEach(field=>{
    field.addEventListener('input', ()=> validateField(field));
    field.addEventListener('blur', ()=> validateField(field));
  });

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('input, textarea').forEach(f=>{
      if(!validateField(f)) valid = false;
    });
    if(!valid){
      showToast('Corrija os erros do formulário.');
      return;
    }
    // simulate saving and success
    const data = {};
    new FormData(form).forEach((v,k)=> data[k]=v);
    storage.save('last-contact', data);
    storage.remove('contact-draft');
    form.reset();
    showToast('Mensagem enviada com sucesso!');
  });

  // auto-save draft to localStorage
  form.addEventListener('input', ()=>{
    const data = {};
    new FormData(form).forEach((v,k)=> data[k]=v);
    storage.save('contact-draft', data);
  });
}

// initial mount
mount();
