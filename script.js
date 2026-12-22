/* =========================================================
   GRANDBUILD — Client-side logic
   Адаптирован под существующий server.js:
   поля формы: order / quantity / phone / comment
   ========================================================= */

(function () {
  'use strict';

  /* ---------- ДАННЫЕ КАТАЛОГА ---------- */
  const CATALOG = [
    {
      title: 'Керамогранит и плитка',
      desc: 'Крупноформатные поверхности, натуральные текстуры, решения для пола и стен.',
      img: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1400&auto=format&fit=crop'
    },
    {
      title: 'Ламинат и напольные покрытия',
      desc: 'Фактуры дерева, каменные серии, стабильность под нагрузкой.',
      img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=1400&auto=format&fit=crop'
    },
    {
      title: 'Обои и краски',
      desc: 'Матовые и фактурные финиши, интерьерные покрытия под любой стиль.',
      img: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1400&auto=format&fit=crop'
    },
    {
      title: 'Сухие строительные смеси',
      desc: 'Основания, выравнивание, кладка, гидроизоляция — под задачу и условия.',
      img: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=1400&auto=format&fit=crop'
    },
    {
      title: 'Двери и фурнитура',
      desc: 'Полотна, скрытые коробки, механика — аккуратные и долговечные решения.',
      img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1400&auto=format&fit=crop'
    },
    {
      title: 'Сантехника',
      desc: 'Смесители, душевые системы, инсталляции — лаконичные формы и надёжность.',
      img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1400&auto=format&fit=crop'
    },
    {
      title: 'Электрика и освещение',
      desc: 'Скрытые механизмы, сценарии света, аккуратные решения под интерьер.',
      img: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=1400&auto=format&fit=crop'
    },
    {
      title: 'Инструменты и расходные материалы',
      desc: 'Профессиональный инструмент и расходники для точной реализации.',
      img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=1400&auto=format&fit=crop'
    }
  ];

  /* ---------- РЕНДЕР КАТАЛОГА ---------- */
  const catalogGrid = document.getElementById('catalogGrid');

  if (catalogGrid) {
    catalogGrid.innerHTML = CATALOG.map((item, i) => `
      <article class="catalog-card" data-reveal>
        <div class="catalog-media">
          <img src="${item.img}" alt="${item.title}" loading="lazy" />
          <span class="catalog-index">${String(i + 1).padStart(2, '0')}</span>
        </div>
        <div class="catalog-body">
          <h3 class="catalog-title">${item.title}</h3>
          <p class="catalog-desc">${item.desc}</p>
          <div class="catalog-footer">
            <span class="catalog-price">Уточнить стоимость</span>
            <button class="catalog-link" data-category="${item.title}">Оставить запрос</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* ---------- HEADER SCROLL ---------- */
  const header = document.getElementById('siteHeader');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 20);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- МОБИЛЬНОЕ МЕНЮ ---------- */
  const burger = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  function toggleMobileMenu(force) {
    if (!burger || !mobileMenu) return;
    const open = typeof force === 'boolean' ? force : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
  }

  if (burger) {
    burger.addEventListener('click', () => toggleMobileMenu());
  }

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  /* ---------- МОДАЛЬНОЕ ОКНО ---------- */
  const modal = document.getElementById('requestModal');
  const modalClose = document.getElementById('modalClose');
  const categorySelect = document.getElementById('fCategory');
  const form = document.getElementById('requestForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  function openModal(preselectCategory) {
    if (!modal) return;
    if (preselectCategory && categorySelect) {
      const opt = Array.from(categorySelect.options)
        .find(o => o.value === preselectCategory || o.textContent === preselectCategory);
      if (opt) categorySelect.value = opt.value;
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(() => {
      const first = document.getElementById('fName');
      if (first) first.focus();
    }, 350);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    resetFormStatus();
  }

  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      toggleMobileMenu(false);
      openModal();
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.matches('[data-close-modal]')) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('open')) closeModal();
      if (mobileMenu && mobileMenu.classList.contains('open')) toggleMobileMenu(false);
    }
  });

  /* ---------- КНОПКИ В КАРТОЧКАХ КАТАЛОГА ---------- */
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.catalog-link');
    if (!trigger) return;
    openModal(trigger.dataset.category);
  });

  /* ---------- ВАЛИДАЦИЯ ФОРМЫ ---------- */
  function setError(name, message) {
    const input = form.querySelector(`[name="${name}"]`);
    const errorEl = form.querySelector(`[data-error-for="${name}"]`);
    if (input) input.classList.toggle('invalid', Boolean(message));
    if (errorEl) errorEl.textContent = message || '';
  }

  function clearErrors() {
    ['name', 'contact', 'category'].forEach(n => setError(n, ''));
  }

  function validateForm(data) {
    const errors = {};
    if (!data.name || data.name.trim().length < 2) {
      errors.name = 'Укажите имя (минимум 2 символа)';
    }
    if (!data.contact || data.contact.trim().length < 4) {
      errors.contact = 'Укажите телефон или Telegram';
    }
    return errors;
  }

  function resetFormStatus() {
    if (!formStatus) return;
    formStatus.className = 'form-status';
    formStatus.textContent = '';
  }

  function showStatus(type, message) {
    if (!formStatus) return;
    formStatus.className = `form-status show ${type}`;
    formStatus.textContent = message;
  }

  /* ---------- ОТПРАВКА ФОРМЫ ----------
     ВАЖНО: сервер (server.js) ждёт поля:
       order    — что интересует (мапим на "name" из формы)
       quantity — объём/категория (мапим на "category")
       phone    — телефон (мапим на "contact")
       comment  — комментарий
     Маршрут: POST /api/request
     Успех:  { ok: true }
     Ошибка: { error: "..." }
  ----------------------------------- */
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();
      resetFormStatus();

      const fd = new FormData(form);
      const name = (fd.get('name') || '').toString().trim();
      const contact = (fd.get('contact') || '').toString().trim();
      const category = (fd.get('category') || '').toString().trim();
      const comment = (fd.get('comment') || '').toString().trim();

      const data = { name, contact, category, comment };
      const errors = validateForm(data);
      const errorKeys = Object.keys(errors);
      if (errorKeys.length) {
        errorKeys.forEach(k => setError(k, errors[k]));
        showStatus('error', 'Проверьте, пожалуйста, выделенные поля.');
        return;
      }

      // Маппинг под существующий server.js
      const payload = {
        order: name,
        quantity: category,
        phone: contact,
        comment: comment
      };

      submitBtn.disabled = true;
      const originalLabel = submitBtn.textContent;
      submitBtn.textContent = 'Отправляем…';

      try {
        const res = await fetch('/api/request', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const result = await res.json().catch(() => ({}));

        // Сервер возвращает 200 + { ok: true } при успехе,
        // 400/502/503 + { error: "..." } при ошибке.
        if (!res.ok) {
          throw new Error(result.error || 'Не удалось отправить заявку');
        }

        showStatus('success', 'Заявка отправлена. Свяжемся с вами удобным способом.');
        form.reset();
        clearErrors();

        setTimeout(() => {
          closeModal();
        }, 2600);
      } catch (err) {
        showStatus(
          'error',
          err.message
            ? `Ошибка: ${err.message}. Попробуйте ещё раз или свяжитесь с нами позже.`
            : 'Ошибка соединения. Попробуйте ещё раз.'
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  }

  /* ---------- REVEAL ПРИ СКРОЛЛЕ ---------- */
  function initReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window) || !els.length) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const delay = Math.min(i * 60, 240);
          setTimeout(() => entry.target.classList.add('visible'), delay);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    els.forEach(el => io.observe(el));
  }

  /* ---------- ДОБАВИТЬ REVEAL К СЕКЦИЯМ ---------- */
  document.querySelectorAll('.section-head, .about-lead, .about-list li, .process-item, .contacts-inner > *')
    .forEach(el => el.setAttribute('data-reveal', ''));

  /* ---------- ГОД В ФУТЕРЕ ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- ИНИЦИАЛИЗАЦИЯ ---------- */
  initReveal();
})();