/* =========================================================
   GRANDBUILD — Client-side logic
   + Второй уровень каталога (подкатегории)
   + Исправлен скролл: не улетает на hero
   ========================================================= */

(function () {
  'use strict';

  /* ---------- ДАННЫЕ КАТАЛОГА (УРОВЕНЬ 1) ---------- */
  const CATALOG = [
    {
      id: 'tile',
      title: 'Керамогранит и плитка',
      desc: 'Крупноформатные поверхности, натуральные текстуры, решения для пола и стен.',
      img: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1400&auto=format&fit=crop'
    },
    {
      id: 'floor',
      title: 'Ламинат и напольные покрытия',
      desc: 'Фактуры дерева, каменные серии, стабильность под нагрузкой.',
      img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=1400&auto=format&fit=crop'
    },
    {
      id: 'wall',
      title: 'Обои и краски',
      desc: 'Матовые и фактурные финиши, интерьерные покрытия под любой стиль.',
      img: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1400&auto=format&fit=crop'
    },
    {
      id: 'mix',
      title: 'Сухие строительные смеси',
      desc: 'Основания, выравнивание, кладка, гидроизоляция — под задачу и условия.',
      img: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=1400&auto=format&fit=crop'
    },
    {
      id: 'door',
      title: 'Двери и фурнитура',
      desc: 'Полотна, скрытые коробки, механика — аккуратные и долговечные решения.',
      img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1400&auto=format&fit=crop'
    },
    {
      id: 'bath',
      title: 'Сантехника',
      desc: 'Смесители, душевые системы, инсталляции — лаконичные формы и надёжность.',
      img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1400&auto=format&fit=crop'
    },
    {
      id: 'light',
      title: 'Электрика и освещение',
      desc: 'Скрытые механизмы, сценарии света, аккуратные решения под интерьер.',
      img: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=1400&auto=format&fit=crop'
    },
    {
      id: 'tools',
      title: 'Инструменты и расходные материалы',
      desc: 'Профессиональный инструмент и расходники для точной реализации.',
      img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=1400&auto=format&fit=crop'
    }
  ];

  /* ---------- ПОДКАТЕГОРИИ (УРОВЕНЬ 2) ---------- */
  const SUBCATEGORIES = {
    tile: {
      title: 'Керамогранит и плитка',
      desc: 'Поверхности для пола и стен — от крупного формата до декоративных решений.',
      items: [
        { title: 'Керамогранит', desc: 'Крупный формат, каменные и бетонные текстуры, высокая износостойкость.', img: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?q=80&w=900&auto=format&fit=crop' },
        { title: 'Плитка для пола', desc: 'Износостойкие серии для прихожих, кухонь и ванных комнат.', img: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=900&auto=format&fit=crop' },
        { title: 'Плитка для стен', desc: 'Матовые и глянцевые поверхности, декоры, мозаика.', img: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=900&auto=format&fit=crop' },
        { title: 'Мозаика и декоры', desc: 'Акцентные решения для ванных, кухонь и зон отдыха.', img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=900&auto=format&fit=crop' },
        { title: 'Клинкер и ступени', desc: 'Для входных групп, террас и лестниц — морозостойкие серии.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop' },
        { title: 'Затирки и профили', desc: 'Расходники для аккуратной укладки и долговечных швов.', img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=900&auto=format&fit=crop' }
      ]
    },

    floor: {
      title: 'Ламинат и напольные покрытия',
      desc: 'Покрытия для жилых и коммерческих пространств — от классики до инженерных решений.',
      items: [
        { title: 'Ламинат', desc: 'Классы 31–34, фактуры дерева и камня, замковые системы.', img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=900&auto=format&fit=crop' },
        { title: 'Паркетная доска', desc: 'Натуральный шпон, стабильная геометрия, премиальный вид.', img: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=900&auto=format&fit=crop' },
        { title: 'Инженерная доска', desc: 'Многослойная конструкция, возможность шлифовки, тёплый пол.', img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=900&auto=format&fit=crop' },
        { title: 'Кварцвинил', desc: 'Влагостойкость, тонкий профиль, подходит для кухонь и прихожих.', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=900&auto=format&fit=crop' },
        { title: 'Линолеум', desc: 'Практичные покрытия для больших площадей и коммерческих объектов.', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=900&auto=format&fit=crop' },
        { title: 'Подложка и плинтусы', desc: 'Расходники для монтажа и аккуратной стыковки покрытий.', img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=900&auto=format&fit=crop' }
      ]
    },

    wall: {
      title: 'Обои и краски',
      desc: 'Финишные покрытия для стен — от минималистичных до выразительных.',
      items: [
        { title: 'Обои', desc: 'Флизелиновые, виниловые, бумажные — под любой стиль интерьера.', img: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=900&auto=format&fit=crop' },
        { title: 'Краски', desc: 'Интерьерные и фасадные, матовые и полуматовые, колеровка.', img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=900&auto=format&fit=crop' },
        { title: 'Декоративная штукатурка', desc: 'Фактурные покрытия — бетон, камень, микроцемент.', img: 'https://images.unsplash.com/photo-1604709177225-055f99402ea3?q=80&w=900&auto=format&fit=crop' },
        { title: 'Грунты и пропитки', desc: 'Подготовка основания — адгезия и долговечность финиша.', img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=900&auto=format&fit=crop' },
        { title: 'Стеновые панели', desc: 'Современные решения для акцентных зон и общественных пространств.', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=900&auto=format&fit=crop' },
        { title: 'Жидкие обои и покрытия', desc: 'Бесшовные финиши, экологичные составы.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop' }
      ]
    },

    mix: {
      title: 'Сухие строительные смеси',
      desc: 'Основания и растворы — от выравнивания до гидроизоляции.',
      items: [
        { title: 'Штукатурки', desc: 'Гипсовые и цементные — для ручного и машинного нанесения.', img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=900&auto=format&fit=crop' },
        { title: 'Шпатлёвки', desc: 'Стартовые и финишные — под покраску и обои.', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=900&auto=format&fit=crop' },
        { title: 'Наливные полы', desc: 'Самовыравнивающиеся составы для ровного основания.', img: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=900&auto=format&fit=crop' },
        { title: 'Клеи для плитки', desc: 'Для керамогранита, плитки и крупного формата.', img: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=900&auto=format&fit=crop' },
        { title: 'Гидроизоляция', desc: 'Обмазочная и рулонная — для ванных, санузлов, балконов.', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=900&auto=format&fit=crop' },
        { title: 'Кладочные растворы', desc: 'Для кирпича, блоков и газобетона.', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=900&auto=format&fit=crop' }
      ]
    },

    door: {
      title: 'Двери и фурнитура',
      desc: 'Полотна, коробки и механика — аккуратные и долговечные решения.',
      items: [
        { title: 'Межкомнатные двери', desc: 'Эмаль, шпон, экошпон — под любой интерьер.', img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=900&auto=format&fit=crop' },
        { title: 'Скрытые двери', desc: 'Решения invisible — полотно вровень со стеной.', img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=900&auto=format&fit=crop' },
        { title: 'Входные двери', desc: 'С защитой, утеплением и современным дизайном.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop' },
        { title: 'Фурнитура', desc: 'Ручки, петли, замки — надёжная механика.', img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=900&auto=format&fit=crop' },
        { title: 'Дверные коробки', desc: 'Телескопические и обычные — под разные типы проёмов.', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=900&auto=format&fit=crop' },
        { title: 'Автоматика и доводчики', desc: 'Для коммерческих объектов и больших дверей.', img: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=900&auto=format&fit=crop' }
      ]
    },

    bath: {
      title: 'Сантехника',
      desc: 'Смесители, душевые системы и инсталляции — лаконичные формы и надёжность.',
      items: [
        { title: 'Смесители', desc: 'Для раковины, ванны, душа — латунь и нержавеющая сталь.', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=900&auto=format&fit=crop' },
        { title: 'Душевые системы', desc: 'Тропический душ, стойки, наборы — от классики до минимализма.', img: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=900&auto=format&fit=crop' },
        { title: 'Инсталляции', desc: 'Скрытые бачки, кнопки, рамы — аккуратный монтаж.', img: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=900&auto=format&fit=crop' },
        { title: 'Унитазы и раковины', desc: 'Подвесные, напольные, накладные — под любую планировку.', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=900&auto=format&fit=crop' },
        { title: 'Ванны и душевые', desc: 'Акрил, сталь, поддон, душевая кабина — под площадь.', img: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=900&auto=format&fit=crop' },
        { title: 'Полотенцесушители', desc: 'Водяные и электрические — дизайн и функциональность.', img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=900&auto=format&fit=crop' }
      ]
    },

    light: {
      title: 'Электрика и освещение',
      desc: 'Скрытые механизмы и сценарии света — аккуратные решения под интерьер.',
      items: [
        { title: 'Розетки и выключатели', desc: 'Скрытой установки, рамки, механизмы — под стиль.', img: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=900&auto=format&fit=crop' },
        { title: 'Кабель и провод', desc: 'ВВГнг, NYM, слаботочка — под задачу и нагрузку.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop' },
        { title: 'Щиты и автоматы', desc: 'Модульная защита, УЗО, дифавтоматы.', img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=900&auto=format&fit=crop' },
        { title: 'Освещение', desc: 'Встраиваемые, трековые, подвесные — сценарии света.', img: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=900&auto=format&fit=crop' },
        { title: 'Умный дом', desc: 'Реле, датчики, контроллеры — автоматизация сценариев.', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=900&auto=format&fit=crop' },
        { title: 'Монтажные коробки', desc: 'Подрозетники, гофра, кабель-каналы.', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=900&auto=format&fit=crop' }
      ]
    },

    tools: {
      title: 'Инструменты и расходные материалы',
      desc: 'Профессиональный инструмент и расходники для точной реализации.',
      items: [
        { title: 'Ручной инструмент', desc: 'Уровни, шпатели, кельмы, правило — базовый набор.', img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=900&auto=format&fit=crop' },
        { title: 'Электроинструмент', desc: 'Перфораторы, шуруповёрты, штроборезы.', img: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=900&auto=format&fit=crop' },
        { title: 'Измерительный инструмент', desc: 'Лазерные уровни, рулетки, угломеры.', img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=900&auto=format&fit=crop' },
        { title: 'Расходники', desc: 'Диски, свёрла, коронки, крепёж.', img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=900&auto=format&fit=crop' },
        { title: 'Средства защиты', desc: 'Перчатки, очки, респираторы, спецодежда.', img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=900&auto=format&fit=crop' },
        { title: 'Упаковка и логистика', desc: 'Плёнка, скотч, стрейч, крепёж для перевозки.', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=900&auto=format&fit=crop' }
      ]
    }
  };

  /* ---------- РЕНДЕР КАТАЛОГА (УРОВЕНЬ 1) ---------- */
  const catalogGrid = document.getElementById('catalogGrid');

  if (catalogGrid) {
    catalogGrid.innerHTML = CATALOG.map((item, i) => `
      <article class="catalog-card" data-reveal data-category-id="${item.id}">
        <div class="catalog-media">
          <img src="${item.img}" alt="${item.title}" loading="lazy" />
          <span class="catalog-index">${String(i + 1).padStart(2, '0')}</span>
        </div>
        <div class="catalog-body">
          <h3 class="catalog-title">${item.title}</h3>
          <p class="catalog-desc">${item.desc}</p>
          <div class="catalog-footer">
            <span class="catalog-price">Уточнить стоимость</span>
            <button class="catalog-link" data-category="${item.title}" data-category-id="${item.id}">
              Смотреть
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* ---------- ПЕРЕХОД НА УРОВЕНЬ 2 ---------- */
  const catalogSection = document.getElementById('catalog');
  const subcategorySection = document.getElementById('subcategory');
  const subcategoryGrid = document.getElementById('subcategoryGrid');
  const subTitle = document.getElementById('subTitle');
  const subDesc = document.getElementById('subDesc');
  const subLabel = document.getElementById('subLabel');
  const backBtn = document.getElementById('backToCatalog');

  function showSubcategory(categoryId) {
    const data = SUBCATEGORIES[categoryId];
    if (!data) return;

    subTitle.textContent = data.title;
    subDesc.textContent = data.desc;
    subLabel.textContent = 'Категория';

    subcategoryGrid.innerHTML = data.items.map((item) => `
      <article class="subcard" data-reveal>
        <div class="subcard-media">
          <img src="${item.img}" alt="${item.title}" loading="lazy" />
        </div>
        <div class="subcard-body">
          <h3 class="subcard-title">${item.title}</h3>
          <p class="subcard-desc">${item.desc}</p>
          <div class="subcard-footer">
            <span class="catalog-price">Уточнить стоимость</span>
            <button class="subcard-link" data-category="${item.title}">
              Оставить запрос
            </button>
          </div>
        </div>
      </article>
    `).join('');

    // Скрыть уровень 1, показать уровень 2
    if (catalogSection) catalogSection.hidden = true;
    if (subcategorySection) subcategorySection.hidden = false;

    // Остаёмся в области каталога — прокручиваем к началу subcategory,
    // а не к hero. Учитываем высоту фиксированного хедера.
    const headerOffset = 90;
    const subTop = subcategorySection.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: subTop, behavior: 'smooth' });

    // Reveal для новых карточек
    requestAnimationFrame(() => {
      document.querySelectorAll('#subcategory .subcard').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 60);
      });
    });
  }

  function showCatalog() {
    if (subcategorySection) subcategorySection.hidden = true;
    if (catalogSection) catalogSection.hidden = false;

    // Плавно к началу каталога (не к hero)
    const headerOffset = 90;
    const catalogTop = catalogSection.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: catalogTop, behavior: 'smooth' });
  }

  if (backBtn) {
    backBtn.addEventListener('click', showCatalog);
  }

  /* ---------- КЛИК ПО КАРТОЧКЕ КАТЕГОРИИ → УРОВЕНЬ 2 ---------- */
  document.addEventListener('click', (e) => {
    // Кнопка "Смотреть" в карточке
    const linkBtn = e.target.closest('.catalog-link');
    if (linkBtn) {
      const id = linkBtn.dataset.categoryId;
      if (id && SUBCATEGORIES[id]) {
        e.preventDefault();
        showSubcategory(id);
        return;
      }
    }

    // Клик по всей карточке категории (кроме кнопки)
    const card = e.target.closest('.catalog-card');
    if (card) {
      const id = card.dataset.categoryId;
      if (id && SUBCATEGORIES[id]) {
        showSubcategory(id);
      }
    }
  });

  /* ---------- КЛИК ПО ПОДКАТЕГОРИИ → МОДАЛКА ---------- */
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.subcard-link');
    if (!trigger) return;
    openModal(trigger.dataset.category);
  });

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
      if (opt) {
        categorySelect.value = opt.value;
      } else {
        // Если подкатегории нет в списке — добавим её опцию динамически
        const newOpt = document.createElement('option');
        newOpt.textContent = preselectCategory;
        newOpt.value = preselectCategory;
        categorySelect.appendChild(newOpt);
        categorySelect.value = preselectCategory;
      }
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

  /* ---------- ОТПРАВКА ФОРМЫ ---------- */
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
