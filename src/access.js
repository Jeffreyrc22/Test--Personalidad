import { accessConfig, startTest } from './config.js';
import { fields, validateField, localDateString } from './validation.js';

document.querySelector('#access-title').textContent = accessConfig.title;
document.querySelector('#access-description').textContent = accessConfig.description;
if (accessConfig.logoUrl) {
  const logo = new Image();
  logo.alt = '38° Lab — Innovación y desarrollo';
  logo.onload = () => {
    const brand = document.querySelector('#brand');
    const logoFrame = document.createElement('div');
    logoFrame.className = 'brand-logo';
    logoFrame.append(logo);
    brand.replaceChildren(logoFrame);
    brand.classList.add('brand--image');
    brand.removeAttribute('aria-label');
  };
  logo.src = accessConfig.logoUrl;
}
const form = document.querySelector('#access-form');
const fieldContainer = document.querySelector('#fields');
for (const field of fields) {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `<label for="${field.name}">${field.label} <span class="required" aria-hidden="true">*</span></label><input id="${field.name}" name="${field.name}" type="${field.type || 'text'}" autocomplete="${field.autocomplete}" placeholder="${field.placeholder}" maxlength="150" required aria-describedby="${field.name}-error"><p class="error" id="${field.name}-error"></p>`;
  fieldContainer.append(wrapper);
  const input = wrapper.querySelector('input');
  if (field.type === 'date') {
    input.max = localDateString();
    input.addEventListener('focus', () => { input.max = localDateString(); });
  }
  input.addEventListener('blur', () => showError(input));
  input.addEventListener('input', () => {
    if (input.hasAttribute('aria-invalid')) showError(input);
    document.querySelector('#form-status').textContent = '';
  });
}
function showError(input) {
  const error = validateField(input.name, input.value);
  input.setAttribute('aria-invalid', String(Boolean(error)));
  document.getElementById(`${input.name}-error`).textContent = error;
  return error;
}
form.addEventListener('submit', async event => {
  event.preventDefault();
  const button = document.querySelector('#submit-button');
  if (button.disabled) return;
  const inputs = fields.map(field => form.elements.namedItem(field.name));
  const invalid = inputs.filter(input => showError(input));
  const status = document.querySelector('#form-status');
  if (invalid.length) {
    status.textContent = 'Revisa los campos indicados para continuar.';
    invalid[0].focus();
    return;
  }
  if (typeof startTest !== 'function') {
    status.textContent = 'Tus datos son válidos. No es posible comenzar todavía: falta integrar el test de personalidad. No se ha guardado ni enviado información.';
    return;
  }
  button.disabled = true;
  form.setAttribute('aria-busy', 'true');
  document.querySelector('.spinner').hidden = false;
  document.querySelector('#button-label').textContent = 'Preparando tu test…';
  status.textContent = '';
  try {
    await startTest(Object.fromEntries(inputs.map(input => [input.name, input.value.trim()])));
  } catch {
    status.textContent = 'No pudimos iniciar el test. Inténtalo de nuevo.';
  } finally {
    button.disabled = false;
    form.removeAttribute('aria-busy');
    document.querySelector('.spinner').hidden = true;
    document.querySelector('#button-label').textContent = 'Comenzar test →';
  }
});
