/**
 * validator.js
 * Exports functions to validate form fields and show inline errors.
 */
export function validateField(field) {
  const validity = field.validity;
  field.classList.remove('invalid');
  let message = '';
  if(validity.valueMissing) message = 'Campo obrigatório';
  else if(validity.typeMismatch) message = 'Formato inválido';
  else if(validity.tooShort) message = `Muito curto (mínimo ${field.getAttribute('minlength')})`;
  if(message) {
    field.classList.add('invalid');
    field.setAttribute('aria-invalid', 'true');
    showInlineError(field, message);
    return false;
  } else {
    clearInlineError(field);
    field.setAttribute('aria-invalid', 'false');
    return true;
  }
}

function showInlineError(field, message){
  let id = field.id + '-error';
  let el = document.getElementById(id);
  if(!el){
    el = document.createElement('div');
    el.id = id;
    el.className = 'inline-error small';
    field.insertAdjacentElement('afterend', el);
  }
  el.textContent = message;
}

function clearInlineError(field){
  let id = field.id + '-error';
  let el = document.getElementById(id);
  if(el) el.remove();
}
