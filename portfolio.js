'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
document.addEventListener('click', e => { if (!nav.contains(e.target) && !menu.contains(e.target)) closeMenu(); });
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(other => { const active = other === button; other.classList.toggle('selected', active); other.setAttribute('aria-pressed', String(active)); });
  let count = 0;
  document.querySelectorAll('[data-category]').forEach(card => { card.hidden = button.dataset.filter !== 'todos' && card.dataset.category !== button.dataset.filter; if (!card.hidden) count++; });
  document.querySelector('#filter-status').textContent = `${count} ${count === 1 ? 'projeto exibido' : 'projetos exibidos'}`;
}));
document.querySelector('#year').textContent = new Date().getFullYear();
// Reutiliza a configuração EmailJS já presente no portfólio original.
let emailClient;
function loadEmailClient() {
  if (!emailClient) emailClient = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    script.onload = () => { if (!window.emailjs) { emailClient = null; reject(new Error('Cliente indisponível')); return; } resolve(window.emailjs); };
    script.onerror = () => { script.remove(); emailClient = null; reject(new Error('Falha ao conectar')); };
    document.head.appendChild(script);
  });
  return emailClient;
}
document.querySelector('#contact-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button');
  const status = form.querySelector('.form-status');
  const fields = new FormData(form);
  const values = Object.fromEntries([...fields].map(([key, value]) => [key, value.trim()]));
  if (!values.name || !values.email || !values.message) { status.textContent = 'Preencha os campos com seu nome, e-mail e mensagem.'; return; }
  button.disabled = true; status.textContent = 'Enviando sua mensagem…';
  try {
    const emailjs = await loadEmailClient();
    await emailjs.send('service_5bfas1e', 'template_ixzz21s', { from_name: values.name, from_email: values.email, message: values.message, to_name: 'Samuel Carvalho' }, { publicKey: 'Ho7nIoj3L5JODbvZo' });
    form.reset(); status.textContent = 'Mensagem enviada. Obrigado pelo contato!';
  } catch { status.textContent = 'Não foi possível enviar. Tente novamente mais tarde ou encontre meu perfil pelo link do GitHub.'; }
  finally { button.disabled = false; }
});
