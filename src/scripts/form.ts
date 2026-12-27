// The contact form: messages beside each field, sending without leaving the page.
import { contact } from '../data/site';

type Field = HTMLInputElement | HTMLTextAreaElement;
const form = document.querySelector<HTMLFormElement>('#contact form')!;
form.noValidate = true; // these messages replace the browser's
form.dataset.ready = '';
const status = form.querySelector('[role=status]')!;
const button = form.querySelector('button')!;
const fields = [...form.querySelectorAll<Field>('[data-ask]')];
const ok = (f: Field) => !!f.value.trim() && f.checkValidity();

const setError = (field: Field, message = '') => {
  let note = field.parentElement!.querySelector('.error');
  if (!message) { note?.remove(); field.removeAttribute('aria-invalid'); field.removeAttribute('aria-describedby'); return; }
  if (!note) { note = document.createElement('span'); note.className = 'error'; note.id = `${field.name}-error`; field.after(note); }
  note.textContent = message;
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', note.id);
};

// Tell the tiles which parts of the form are answered.
const announce = (sent = false) => {
  const [name, email, message] = fields.map(ok);
  dispatchEvent(new CustomEvent('filled', { detail: { parts: [name, email, new FormData(form).has('subject'), message], sent } }));
};
form.addEventListener('input', (e) => {
  const field = fields.find((f) => f === e.target);
  if (field) setError(field);
  announce();
});
announce(); // anything typed before this arrived

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const missing = fields.filter((f) => !ok(f));
  fields.forEach((f) => setError(f, missing.includes(f) ? f.dataset.ask : ''));
  if (missing.length) return missing[0].focus();

  const data = new FormData(form);
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`Form returned ${res.status}`);
    form.reset();
    announce(true);
    status.textContent = `Message sent. We’ll reply to ${data.get('email')} within one working day.`;
  } catch {
    status.textContent = `The message didn’t send, but it’s still here. Try again, or email ${contact.email}.`;
  }
  button.disabled = false;
});
