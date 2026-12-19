const modal = document.getElementById('requestModal');
const form = document.getElementById('requestForm');
const statusBox = document.getElementById('formStatus');
const orderField = document.getElementById('orderField');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

document.getElementById('year').textContent = new Date().getFullYear();
function openModal(value = '') {
  if (value) orderField.value = value;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => orderField.focus(), 80);
}
function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-open="requestModal"]').forEach(el => el.addEventListener('click', () => openModal()));
document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
document.querySelectorAll('.category-card').forEach(el => el.addEventListener('click', () => openModal(el.dataset.category)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
menuToggle.addEventListener('click', () => nav.classList.toggle('is-open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

form.addEventListener('submit', async event => {
  event.preventDefault();
  statusBox.className = 'form-status';
  statusBox.textContent = '';
  const submit = form.querySelector('button[type="submit"]');
  const data = Object.fromEntries(new FormData(form).entries());
  data.order = String(data.order || '').trim();
  data.quantity = String(data.quantity || '').trim();
  data.phone = String(data.phone || '').trim();
  data.comment = String(data.comment || '').trim();
  if (!data.order || !data.phone) {
    statusBox.textContent = 'Заполните, пожалуйста, задачу и телефон.';
    statusBox.classList.add('error');
    return;
  }
  submit.disabled = true;
  submit.textContent = 'Отправляем…';
  try {
    const response = await fetch('/api/request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'Не удалось отправить заявку. Попробуйте позже.');
    statusBox.textContent = 'Заявка отправлена. Спасибо! Мы свяжемся с вами.';
    statusBox.classList.add('success');
    form.reset();
  } catch (error) {
    statusBox.textContent = error.message || 'Ошибка отправки. Попробуйте ещё раз.';
    statusBox.classList.add('error');
  } finally {
    submit.disabled = false;
    submit.innerHTML = 'Отправить заявку <span>↗</span>';
  }
});
