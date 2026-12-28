// The contact form: messages beside each field, sending without leaving the page.
import { contact } from '../data/site';
import { definePlace, goTo } from './chrome';

type Field = HTMLInputElement | HTMLTextAreaElement;
const form = document.querySelector<HTMLFormElement>('#contact form')!;
form.noValidate = true; // these messages replace the browser's
form.dataset.ready = '';
const status = form.querySelector('[role=status]')!;
const button = form.querySelector('[data-send]')!, send = button.textContent;
const talk = form.parentElement!, sent = talk.querySelector<HTMLElement>('[data-sent]')!, title = sent.querySelector('h3')!;
const fields = [...form.querySelectorAll<Field>('[data-ask]')];
const ok = (f: Field) => !!f.value.trim() && f.checkValidity();

const setError = (field: Field, message = '') => {
  let note = field.parentElement!.querySelector('.error');
  if (!message) { note?.remove(); field.removeAttribute('aria-invalid'); field.removeAttribute('aria-describedby'); return; }
  if (!note) { note = document.createElement('span'); note.className = 'error'; note.id = `${field.id}-error`; field.after(note); }
  note.textContent = message;
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', note.id);
};

// Tell the tiles which parts of the form are answered.
const announce = (sent = false) => {
  const [name, email, message] = fields.map(ok);
  dispatchEvent(new CustomEvent('filled', { detail: { parts: [name, email, new FormData(form).has('service'), message], sent } }));
};
form.addEventListener('input', (e) => {
  if (talk.classList.contains('done')) swap(false); // a service was chosen elsewhere on the page
  const field = fields.find((f) => f === e.target);
  if (field) setError(field);
  announce();
});
// A wrong address is pointed out on leaving the field, not at the end.
form.addEventListener('focusout', (e) => {
  const field = fields.find((f) => f === e.target);
  if (field?.value.trim() && !ok(field)) setError(field, field.dataset.ask);
});
announce(); // anything typed before this arrived

/* The form gives its place to the thank-you, and back. */
const swap = (done: boolean) => {
  talk.classList.toggle('done', done); sent.classList.toggle('in', done);
  announce(done);
};
// Something that was hidden a moment ago can't take focus yet.
const focus = (el: HTMLElement) => setTimeout(() => el.focus({ preventScroll: true }), 50);
const middle = () => { const r = sent.getBoundingClientRect(); return r.top + scrollY + r.height / 2 - innerHeight / 2; };
definePlace('contact-sent', middle);
const thank = (name: string, email: string) => {
  const called = name.length <= 24 ? name : name.split(/\s/)[0].slice(0, 24);
  sent.querySelector('[data-sent-name]')!.textContent = `${called}.`;
  sent.querySelector('[data-sent-email]')!.textContent = email;
  swap(true);
  focus(title);
  const r = sent.getBoundingClientRect();
  if (r.top < 90 || r.bottom > innerHeight) goTo('contact-sent');
};
sent.querySelector('[data-again]')!.addEventListener('click', () => {
  swap(false);
  focus(fields[0]);
  if (fields[0].getBoundingClientRect().top < 120) goTo('contact');
});
const say = (text: string, bad = false) => { status.textContent = text; status.classList.toggle('bad', bad); };
const calm = status.textContent!;
let busy = false;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (busy) return;
  const missing = fields.filter((f) => !ok(f));
  fields.forEach((f) => setError(f, missing.includes(f) ? f.dataset.ask : ''));
  if (missing.length) return missing[0].focus();

  const data = new FormData(form), name = String(data.get('name')).trim(), email = String(data.get('email')).trim();
  data.set('_subject', `New message from ${name}`);
  busy = true; form.setAttribute('aria-busy', 'true');
  button.textContent = 'Sending'; say('Sending your message…');
  try {
    const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`Form returned ${res.status}`);
    form.reset();
    say(calm);
    thank(name, email);
  } catch {
    say(`The message didn’t send, but it’s still here. Try again, or email ${contact.email}.`, true);
  }
  busy = false; form.removeAttribute('aria-busy');
  button.textContent = send;
});
