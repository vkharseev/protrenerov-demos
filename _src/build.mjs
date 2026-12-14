// Генератор статических демо-прототипов ПроТренеров.
// Запуск: node frontend/demos/_src/build.mjs
// Три набора: demo_1 «Каталог», demo_2 «Энергия», demo_3 «Премиум».
// Данные вымышленные, нужны только для демонстрации структуры и связей страниц.

import fs from 'node:fs';
import path from 'node:path';

const STATS = [
  { value: '1 240', label: 'заведений' },
  { value: '3 800', label: 'тренеров' },
  { value: '12 400', label: 'отзывов' },
  { value: '26', label: 'направлений' },
];

const CITIES = ['Москва', 'Санкт-Петербург', 'Казань', 'Екатеринбург', 'Новосибирск'];
const DIRECTIONS = ['Тренажёрный зал', 'Йога', 'Пилатес', 'Единоборства', 'Кроссфит', 'Плавание', 'Стретчинг'];

const FACILITIES = [
  {
    id: 1, name: 'Атлас', type: 'Тренажёрный зал', district: 'Хамовники',
    rating: 4.8, reviews: 312, price: 1900, format: 'группа инд', level: 'любой',
    tags: ['Тренажёрный зал', 'Кроссфит', 'Единоборства'],
    address: 'ул. Льва Толстого, 18', phone: '+7 495 120-45-70', hours: 'Пн–Вс 07:00–23:00',
    about: 'Просторный зал с зонами силовых и кардио, отдельная зона кроссфита и ринг. Работают с новичками: первая тренировка с инструктором входит в пробный визит.',
    features: ['Душ и раздевалки', 'Шкафчики', 'Парковка', 'Аренда полотенца'],
    hue: 200,
  },
  {
    id: 2, name: 'Форма', type: 'Студия', district: 'Патриаршие пруды',
    rating: 4.9, reviews: 208, price: 2400, format: 'группа', level: 'новичок средний',
    tags: ['Йога', 'Пилатес', 'Стретчинг'],
    address: 'Малая Бронная, 4', phone: '+7 495 120-45-71', hours: 'Пн–Вс 08:00–22:00',
    about: 'Небольшая студия на 12 человек в зале: много воздуха, дерево, мягкий свет. Занятия ведут постоянные преподаватели, расписание не меняется из недели в неделю.',
    features: ['Коврики и инвентарь', 'Душ', 'Чай после занятия'],
    hue: 120,
  },
  {
    id: 3, name: 'Северный ветер', type: 'Клуб единоборств', district: 'Сокол',
    rating: 4.7, reviews: 156, price: 1600, format: 'группа инд', level: 'любой',
    tags: ['Единоборства', 'Бокс'],
    address: 'Ленинградский пр-т, 74', phone: '+7 495 120-45-72', hours: 'Пн–Сб 09:00–22:00',
    about: 'Клуб с двумя рингами и группой для начинающих. Взрослые и детские группы, отдельные занятия по боксу и ММА.',
    features: ['Ринг', 'Мешки и груши', 'Душ', 'Прокат перчаток'],
    hue: 20,
  },
  {
    id: 4, name: 'Аква-Спорт', type: 'Бассейн', district: 'Коньково',
    rating: 4.6, reviews: 421, price: 1200, format: 'группа инд', level: 'новичок средний',
    tags: ['Плавание', 'Стретчинг'],
    address: 'ул. Профсоюзная, 126', phone: '+7 495 120-45-73', hours: 'Пн–Вс 07:00–22:30',
    about: 'Бассейн 25 метров, пять дорожек, отдельная ванна для детей. Группы по уровню: от «не умею плавать» до подготовки к соревнованиям.',
    features: ['Фен и душ', 'Шкафчики', 'Парковка', 'Медпункт'],
    hue: 190,
  },
  {
    id: 5, name: 'Титан', type: 'Тренажёрный зал', district: 'Басманный',
    rating: 4.5, reviews: 98, price: 1400, format: 'инд', level: 'средний продвинутый',
    tags: ['Тренажёрный зал', 'Кроссфит'],
    address: 'Спартаковская, 19', phone: '+7 495 120-45-74', hours: 'Пн–Вс 06:00–24:00',
    about: 'Зал для тех, кто уже тренируется: свободные веса, платформы, гребные тренажёры. Круглосуточный доступ по абонементу.',
    features: ['Круглосуточно', 'Свободные веса', 'Душ'],
    hue: 260,
  },
  {
    id: 6, name: 'Прана', type: 'Студия', district: 'Чистые пруды',
    rating: 4.9, reviews: 167, price: 2000, format: 'группа', level: 'новичок любой',
    tags: ['Йога', 'Стретчинг'],
    address: 'Чистопрудный бул., 12', phone: '+7 495 120-45-75', hours: 'Пн–Вс 08:00–21:00',
    about: 'Студия йоги с двумя залами: динамичные практики утром, восстановительные вечером. Первое занятие — бесплатно.',
    features: ['Первый визит бесплатно', 'Инвентарь', 'Душ'],
    hue: 90,
  },
];

const TRAINERS = [
  {
    id: 1, name: 'Игорь Соколов', role: 'Тренер по боксу', district: 'Хамовники',
    rating: 4.9, reviews: 87, experience: 12, price: 3500, verified: true,
    formats: ['инд', 'группа'], tags: ['Бокс', 'Единоборства'],
    about: 'Мастер спорта, 12 лет тренерского стажа. Ставит технику с нуля, работает с взрослыми и подростками. Ведёт группы начинающих и индивидуальные занятия.',
    quals: [
      { name: 'Мастер спорта России по боксу', type: 'звание', verified: true },
      { name: 'Инструктор по функциональному тренингу, 2019', type: 'сертификат', verified: true },
    ],
    facilities: [1, 3],
    hue: 20,
  },
  {
    id: 2, name: 'Анна Морозова', role: 'Преподаватель йоги', district: 'Патриаршие пруды',
    rating: 4.9, reviews: 124, experience: 8, price: 2800, verified: true,
    formats: ['группа', 'инд', 'онлайн'], tags: ['Йога', 'Стретчинг'],
    about: 'Хатха и виньяса, работает с новичками и с теми, кто возвращается после перерыва. Отдельные занятия для беременных.',
    quals: [
      { name: 'Сертификация по хатха-йоге, 300 часов', type: 'сертификат', verified: true },
      { name: 'Курс «Йога для беременных»', type: 'сертификат', verified: false },
    ],
    facilities: [2, 6],
    hue: 120,
  },
  {
    id: 3, name: 'Дмитрий Крылов', role: 'Тренер по кроссфиту', district: 'Басманный',
    rating: 4.7, reviews: 56, experience: 6, price: 3000, verified: false,
    formats: ['группа', 'инд'], tags: ['Кроссфит', 'Тренажёрный зал'],
    about: 'Функциональный тренинг и подготовка к соревнованиям. Много работы с техникой базовых движений.',
    quals: [{ name: 'Сертификат CrossFit Level 1', type: 'сертификат', verified: false }],
    facilities: [5],
    hue: 260,
  },
  {
    id: 4, name: 'Елена Ветрова', role: 'Инструктор по пилатесу', district: 'Чистые пруды',
    rating: 4.8, reviews: 93, experience: 10, price: 3200, verified: true,
    formats: ['группа', 'инд', 'онлайн'], tags: ['Пилатес', 'Стретчинг'],
    about: 'Пилатес на мате и реформере, восстановление после травм вместе с врачом. Работает с осанкой и дыханием.',
    quals: [
      { name: 'Сертифицированный инструктор Polestar Pilates', type: 'сертификат', verified: true },
      { name: 'Высшее физкультурное образование', type: 'образование', verified: true },
    ],
    facilities: [2],
    hue: 300,
  },
];

const SERVICES = [
  {
    id: 1, name: 'Персональная тренировка', unit: 'занятие', price: 2500, duration: '60 минут',
    short: 'Занятие один на один с тренером: техника, нагрузка и план под вашу цель.',
    whoFor: ['Новичкам — поставить технику', 'Тем, кто возвращается после перерыва', 'Подготовка к соревнованиям'],
    steps: ['Разминка и оценка подвижности — 10 минут', 'Основная часть по плану тренера — 40 минут', 'Заминка и растяжка — 10 минут', 'Короткий разбор: что получилось и что дальше'],
    facilities: [1, 3, 5], trainers: [1, 3],
    posts: [1, 4],
  },
  {
    id: 2, name: 'Групповое занятие', unit: 'занятие', price: 900, duration: '55 минут',
    short: 'Занятие в группе до 12 человек: одно направление, один уровень, постоянное расписание.',
    whoFor: ['Тем, кому нужен ритм и компания', 'Начинающим в йоге и пилатесе', 'Тем, кто хочет дешевле, чем персонально'],
    steps: ['Приход за 10 минут до начала', 'Разминка вместе с группой', 'Основная часть по уровню', 'Растяжка и восстановление'],
    facilities: [2, 6, 4], trainers: [2, 4],
    posts: [3, 4],
  },
  {
    id: 3, name: 'Абонемент на месяц', unit: 'месяц', price: 6900, duration: '8 занятий',
    short: 'Фиксированное число занятий в месяц по расписанию зала — дешевле разовых визитов.',
    whoFor: ['Тем, кто ходит регулярно', 'Тем, кто хочет зафиксировать цену', 'Парам и друзьям — есть семейные условия'],
    steps: ['Выбрать зал и расписание', 'Оформить абонемент в панели зала', 'Записываться на занятия заранее', 'Заморозка до 14 дней по болезни'],
    facilities: [1, 2, 5], trainers: [2, 3],
    posts: [3],
  },
];

const POSTS = [
  {
    id: 1, topic: 'Как выбрать', title: 'Как выбрать зал для первого раза',
    excerpt: 'На что смотреть, кроме цены: расположение, расписание, загрузка в вечерние часы и пробный визит.',
    date: '12 декабря 2026', reading: '7 минут', author: 'Редакция ПроТренеров',
    body: [
      { h: 'Начните с дороги', p: 'Зал, до которого ехать сорок минут, перестаёт работать примерно на третьей неделе. Считайте не километры, а время в обе стороны и смотрите на реальный маршрут в час, когда вы планируете тренироваться.' },
      { h: 'Посмотрите расписание, а не только интерьер', p: 'Удобное время в расписании важнее красивых фотографий. Если в зале только два групповых занятия в неделю и оба утром, а вы можете вечером — это не ваш зал.' },
      { h: 'Сходите на пробный визит', p: 'Половина залов предлагает первое занятие бесплатно или за небольшую сумму. За час видно: чисто ли в раздевалке, хватает ли тренажёров, как тренер разговаривает с новичками.' },
      { h: 'Что спросить на ресепшене', p: 'Сколько человек одновременно занимается в вечерний час, есть ли аренда полотенца и шкафчики с замками, можно ли заморозить абонемент и на сколько.' },
    ],
    relatedServices: [1, 3], relatedFacilities: [1, 2],
  },
  {
    id: 2, topic: 'Направления', title: 'Йога или пилатес: в чём разница',
    excerpt: 'Похожие на вид занятия решают разные задачи. Разбираем, кому и что подходит.',
    date: '9 декабря 2026', reading: '6 минут', author: 'Анна Морозова',
    body: [
      { h: 'Йога — про подвижность и внимание', p: 'В основе — последовательности асан и работа с дыханием. Задача не «прокачать», а научить тело двигаться свободно и удерживать положение осознанно.' },
      { h: 'Пилатес — про контроль и центр', p: 'Меньше статики, больше точных движений с включением глубоких мышц. Хорошо работает при слабой спине и после травм, вместе с рекомендациями врача.' },
      { h: 'Кому что', p: 'Если хочется мягче и с дыханием — йога. Если нужна управляемость и работа с осанкой — пилатес. Многие совмещают: одно занятие в неделю каждое.' },
    ],
    relatedServices: [2], relatedFacilities: [2, 6],
  },
  {
    id: 3, topic: 'Цены', title: 'Сколько стоит заниматься в Москве',
    excerpt: 'Разброс цен на персональные, групповые занятия и абонементы — и за что вы платите сверху.',
    date: '5 декабря 2026', reading: '5 минут', author: 'Редакция ПроТренеров',
    body: [
      { h: 'Групповое занятие', p: 'От 900 до 1 800 ₽ за занятие в студии и от 700 ₽ в зале. Абонемент на 8 занятий обычно дешевле разовых примерно на 20–30%.' },
      { h: 'Персональное занятие', p: 'От 2 500 до 5 000 ₽ в час. Цена зависит от опыта тренера и того, работает ли он только с вами или в паре.' },
      { h: 'За что платят сверху', p: 'Парковка, аренда полотенца, заморозка абонемента, индивидуальные планы. Уточняйте это до оплаты — разница в итоге бывает заметной.' },
    ],
    relatedServices: [1, 3], relatedFacilities: [1, 4],
  },
  {
    id: 4, topic: 'Привычки', title: 'Как не бросить тренировки через месяц',
    excerpt: 'Три простые опоры: расписание в календаре, минимальная планка и понятная цель на месяц.',
    date: '1 декабря 2026', reading: '8 минут', author: 'Редакция ПроТренеров',
    body: [
      { h: 'Поставьте тренировку в календарь', p: 'Не «схожу на неделе», а конкретный слот с напоминанием. Тренировка, у которой есть время, происходит чаще, чем та, которую нужно вписать.' },
      { h: 'Снизьте планку до минимума', p: 'Двадцать минут — тоже тренировка. Лучше прийти и сделать половину, чем пропустить и расстроиться.' },
      { h: 'Держите одну измеримую цель', p: 'Не «стать сильнее», а «присесть 60 кг к концу месяца» или «ходить два раза в неделю четыре недели подряд».' },
    ],
    relatedServices: [1, 2], relatedFacilities: [1, 5],
  },
];

const TOPICS = ['Все темы', 'Как выбрать', 'Направления', 'Цены', 'Привычки'];

// ——— утилиты ———————————————————————————————————————————————

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const stars = (r) => `★ ${r.toFixed(1)}`;
const money = (n) => n.toLocaleString('ru-RU').replace(/\u00A0/g, ' ') + ' ₽';
const districtOf = (id) => FACILITIES.find((f) => f.id === id)?.district || '';
const fById = (id) => FACILITIES.find((f) => f.id === id);
const tById = (id) => TRAINERS.find((t) => t.id === id);
const sById = (id) => SERVICES.find((s) => s.id === id);
const pById = (id) => POSTS.find((p) => p.id === id);

const ph = (hue, label, extra = '') => `<div class="ph ${extra}" style="--h:${hue}"><span>${esc(label)}</span></div>`;

const cardFacility = (f) => `
  <a class="card card-facility" href="facility-${f.id}.html" data-card
     data-district="${esc(f.district)}" data-type="${esc(f.type)}"
     data-format="${f.format}" data-level="${f.level}" data-price="${f.price}" data-rating="${f.rating}" data-tag="${f.tags.join(' ')}">
    ${ph(f.hue, f.name)}
    <div class="card-body">
      <div class="card-top">
        <span class="type">${esc(f.type)}</span>
        <span class="rating">${stars(f.rating)} <em>${f.reviews}</em></span>
      </div>
      <h3>${esc(f.name)}</h3>
      <p class="muted">${esc(f.district)} · ${esc(f.address)}</p>
      <div class="tags">${f.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join('')}</div>
      <div class="card-foot">
        <span class="price">от ${money(f.price)}</span>
        <span class="go">Смотреть →</span>
      </div>
    </div>
  </a>`;

const cardTrainer = (t) => `
  <a class="card card-trainer" href="trainer-${t.id}.html" data-card
     data-district="${esc(t.district)}" data-format="${t.formats.join(' ')}"
     data-exp="${t.experience}" data-price="${t.price}" data-rating="${t.rating}" data-tag="${t.tags.join(' ')}">
    ${ph(t.hue, t.name)}
    <div class="card-body">
      <div class="card-top">
        <span class="type">${esc(t.role)}</span>
        <span class="rating">${stars(t.rating)} <em>${t.reviews}</em></span>
      </div>
      <h3>${esc(t.name)}</h3>
      <p class="muted">${esc(t.district)} · опыт ${t.experience} лет</p>
      <div class="tags">${t.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join('')}</div>
      <div class="card-foot">
        <span class="price">${money(t.price)} / занятие</span>
        <span class="go">Профиль →</span>
      </div>
    </div>
  </a>`;

const cardService = (s) => `
  <a class="card card-service" href="service-${s.id}.html" data-card data-price="${s.price}">
    <div class="card-body">
      <div class="card-top"><span class="type">Услуга</span><span class="price">от ${money(s.price)}</span></div>
      <h3>${esc(s.name)}</h3>
      <p class="muted">${esc(s.short)}</p>
      <div class="tags"><span class="tag">${esc(s.duration)}</span><span class="tag">${esc(s.unit)}</span></div>
      <div class="card-foot"><span class="go">Что это за услуга →</span></div>
    </div>
  </a>`;

const cardPost = (p) => `
  <a class="card card-post" href="post-${p.id}.html" data-card data-topic="${esc(p.topic)}">
    <div class="card-body">
      <div class="card-top"><span class="type">${esc(p.topic)}</span><span class="muted small">${esc(p.reading)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p class="muted">${esc(p.excerpt)}</p>
      <div class="card-foot"><span class="muted small">${esc(p.date)}</span><span class="go">Читать →</span></div>
    </div>
  </a>`;

// ——— оболочка страницы ———————————————————————————————————————

function shell(SITE, { title, active, body }) {
  const nav = [
    ['index.html', 'Главная', 'home'],
    ['trainings.html', 'Тренировки', 'trainings'],
    ['specialists.html', 'Специалисты', 'specialists'],
    ['blog.html', 'Полезно знать', 'blog'],
  ];
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — ПроТренеров</title>
<meta name="description" content="ПроТренеров — каталог спортивных заведений, услуг и тренеров.">
<link rel="stylesheet" href="style.css">
</head>
<body class="theme-${SITE.n}">
<header class="site-header">
  <div class="wrap header-inner">
    <a class="logo" href="index.html"><span class="logo-mark"></span>ПроТренеров</a>
    <nav class="nav">
      ${nav.map(([href, label, key]) => `<a href="${href}" class="${active === key ? 'active' : ''}">${label}</a>`).join('\n      ')}
    </nav>
    <div class="header-tools">
      <label class="city"><span class="visually-hidden">Город</span>
        <select>${CITIES.map((c) => `<option${c === 'Москва' ? ' selected' : ''}>${c}</option>`).join('')}</select>
      </label>
      <a class="btn btn-ghost" href="for-owners.html">Для владельцев</a>
    </div>
  </div>
</header>
<main>
${body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <div class="logo logo-footer"><span class="logo-mark"></span>ПроТренеров</div>
      <p class="muted small">Каталог заведений, услуг и тренеров. Демонстрационная версия интерфейса, данные вымышленные.</p>
    </div>
    <div>
      <h4>Разделы</h4>
      <a href="trainings.html">Тренировки</a>
      <a href="specialists.html">Специалисты</a>
      <a href="blog.html">Полезно знать</a>
    </div>
    <div>
      <h4>Заведениям</h4>
      <a href="for-owners.html">Добавить заведение</a>
      <a href="for-owners.html">Условия размещения</a>
    </div>
    <div>
      <h4>Документы</h4>
      <a href="#">Правила и политика данных</a>
      <a href="#">О проекте</a>
    </div>
  </div>
  <div class="wrap footer-bottom muted small">© 2026 ПроТренеров · демо-прототип</div>
</footer>
<script src="app.js"></script>
</body>
</html>`;
}

// ——— страницы ———————————————————————————————————————————————

function pageIndex(SITE) {
  const body = `
<section class="hero">
  <div class="wrap hero-inner">
    <div class="hero-copy">
      <div class="eyebrow">${SITE.eyebrow}</div>
      <h1>${SITE.h1}</h1>
      <p class="lead">${SITE.lead}</p>
      <form class="search-big" action="trainings.html">
        <input type="search" name="q" placeholder="Зал, студия, тренер или направление">
        <button class="btn btn-primary" type="submit">Найти</button>
      </form>
      <div class="chips">
        ${DIRECTIONS.slice(0, 5).map((d) => `<a class="chip" href="trainings.html">${d}</a>`).join('')}
      </div>
    </div>
    <div class="hero-media">${ph(210, 'Фото зала', 'ph-hero')}</div>
  </div>
</section>

<section class="stats">
  <div class="wrap stats-grid">
    ${STATS.map((s) => `<div class="stat"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('')}
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2>Лучшие залы и студии</h2>
      <a class="link" href="trainings.html">Все заведения →</a>
    </div>
    <div class="grid grid-3">${FACILITIES.slice(0, 3).map(cardFacility).join('')}</div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head"><h2>Направления</h2><a class="link" href="trainings.html">Все направления →</a></div>
    <div class="chips chips-large">${DIRECTIONS.map((d) => `<a class="chip" href="trainings.html">${d}</a>`).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>Популярные услуги</h2><a class="link" href="service-1.html">Как устроены услуги →</a></div>
    <div class="grid grid-3">${SERVICES.map(cardService).join('')}</div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head"><h2>Тренеры</h2><a class="link" href="specialists.html">Все специалисты →</a></div>
    <div class="grid grid-4">${TRAINERS.map(cardTrainer).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>Полезно знать</h2><a class="link" href="blog.html">Все статьи →</a></div>
    <div class="grid grid-3">${POSTS.slice(0, 3).map(cardPost).join('')}</div>
  </div>
</section>

<section class="cta">
  <div class="wrap cta-inner">
    <div>
      <h2>Управляете залом, студией или тренируете сами?</h2>
      <p>Разместите карточку: мы проверим данные и покажем вас тем, кто ищет занятия в вашем районе.</p>
    </div>
    <a class="btn btn-primary" href="for-owners.html">Добавить заведение</a>
  </div>
</section>`;
  return shell(SITE, { title: 'Главная', active: 'home', body });
}

function filtersForm(SITE, kind) {
  if (kind === 'facility') {
    return `
    <form class="filters" data-filter-form>
      <div class="filter-search"><input type="search" name="q" placeholder="Поиск по названию"></div>
      <fieldset><legend>Район</legend>
        ${['Хамовники', 'Патриаршие пруды', 'Сокол', 'Коньково', 'Басманный', 'Чистые пруды'].map((d) => `<label class="check"><input type="checkbox" name="district" value="${d}"><span>${d}</span></label>`).join('')}
      </fieldset>
      <fieldset><legend>Направление</legend>
        ${['Тренажёрный зал', 'Йога', 'Пилатес', 'Единоборства', 'Кроссфит', 'Плавание', 'Стретчинг'].map((d) => `<label class="check"><input type="checkbox" name="tag" value="${d}"><span>${d}</span></label>`).join('')}
      </fieldset>
      <fieldset><legend>Цена за занятие</legend>
        <select name="price">
          <option value="">Любая</option>
          <option value="1500">до 1 500 ₽</option>
          <option value="2000">до 2 000 ₽</option>
          <option value="2500">до 2 500 ₽</option>
        </select>
      </fieldset>
      <fieldset><legend>Формат</legend>
        ${[['группа', 'Групповые'], ['инд', 'Индивидуальные']].map(([v, l]) => `<label class="check"><input type="checkbox" name="format" value="${v}"><span>${l}</span></label>`).join('')}
      </fieldset>
    </form>`;
  }
  if (kind === 'trainer') {
    return `
    <form class="filters" data-filter-form>
      <div class="filter-search"><input type="search" name="q" placeholder="Имя или направление"></div>
      <fieldset><legend>Направление</legend>
        ${['Бокс', 'Йога', 'Кроссфит', 'Пилатес', 'Единоборства', 'Стретчинг'].map((d) => `<label class="check"><input type="checkbox" name="tag" value="${d}"><span>${d}</span></label>`).join('')}
      </fieldset>
      <fieldset><legend>Район</legend>
        ${['Хамовники', 'Патриаршие пруды', 'Басманный', 'Чистые пруды'].map((d) => `<label class="check"><input type="checkbox" name="district" value="${d}"><span>${d}</span></label>`).join('')}
      </fieldset>
      <fieldset><legend>Опыт</legend>
        <select name="exp">
          <option value="">Любой</option>
          <option value="5">от 5 лет</option>
          <option value="8">от 8 лет</option>
          <option value="10">от 10 лет</option>
        </select>
      </fieldset>
      <fieldset><legend>Формат</legend>
        ${[['инд', 'Индивидуально'], ['группа', 'Группы'], ['онлайн', 'Онлайн']].map(([v, l]) => `<label class="check"><input type="checkbox" name="format" value="${v}"><span>${l}</span></label>`).join('')}
      </fieldset>
    </form>`;
  }
  return `
    <form class="filters filters-row" data-filter-form>
      <div class="filter-search"><input type="search" name="q" placeholder="Поиск по статьям"></div>
      <fieldset><legend>Тема</legend>
        ${TOPICS.slice(1).map((d) => `<label class="check"><input type="checkbox" name="topic" value="${d}"><span>${d}</span></label>`).join('')}
      </fieldset>
    </form>`;
}

function pageTrainings(SITE) {
  const body = `
<section class="page-head">
  <div class="wrap">
    <nav class="crumbs"><a href="index.html">Главная</a> / Тренировки</nav>
    <h1>Спортивные заведения в Москве</h1>
    <p class="muted">${FACILITIES.length} заведений в демо · фильтры по району, направлению и цене</p>
  </div>
</section>
<section class="wrap layout">
  <aside class="sidebar">${filtersForm(SITE, 'facility')}</aside>
  <div class="content">
    <div class="list-toolbar">
      <span>Найдено: <strong data-count>${FACILITIES.length}</strong></span>
      <label class="sort">Сортировка
        <select name="sort" data-sort>
          <option value="rating">по рейтингу</option>
          <option value="price">по цене</option>
        </select>
      </label>
    </div>
    <div class="grid grid-2" data-list>
      ${FACILITIES.map(cardFacility).join('')}
    </div>
    <p class="empty" data-empty hidden>Ничего не нашлось. Сбросьте фильтры или выберите другой район.</p>
    <div class="pagination"><span class="page active">1</span><span class="page">2</span><span class="page">3</span><span class="page">…</span></div>
  </div>
</section>`;
  return shell(SITE, { title: 'Тренировки', active: 'trainings', body });
}

function pageSpecialists(SITE) {
  const body = `
<section class="page-head">
  <div class="wrap">
    <nav class="crumbs"><a href="index.html">Главная</a> / Специалисты</nav>
    <h1>Тренеры и инструкторы</h1>
    <p class="muted">Тренер может работать в зале или самостоятельно — оба варианта в каталоге</p>
  </div>
</section>
<section class="wrap layout">
  <aside class="sidebar">${filtersForm(SITE, 'trainer')}</aside>
  <div class="content">
    <div class="list-toolbar">
      <span>Найдено: <strong data-count>${TRAINERS.length}</strong></span>
      <label class="sort">Сортировка
        <select name="sort" data-sort>
          <option value="rating">по рейтингу</option>
          <option value="price">по цене</option>
        </select>
      </label>
    </div>
    <div class="grid grid-2" data-list>${TRAINERS.map(cardTrainer).join('')}</div>
    <p class="empty" data-empty hidden>Ничего не нашлось. Попробуйте другой район или направление.</p>
  </div>
</section>`;
  return shell(SITE, { title: 'Специалисты', active: 'specialists', body });
}

function pageBlog(SITE) {
  const body = `
<section class="page-head">
  <div class="wrap">
    <nav class="crumbs"><a href="index.html">Главная</a> / Полезно знать</nav>
    <h1>Полезно знать</h1>
    <p class="muted">Статьи о том, как выбрать зал, направление и не бросить занятия</p>
  </div>
</section>
<section class="wrap">
  ${filtersForm(SITE, 'blog')}
  <div class="list-toolbar"><span>Найдено: <strong data-count>${POSTS.length}</strong></span></div>
  <div class="grid grid-2" data-list>${POSTS.map(cardPost).join('')}</div>
  <p class="empty" data-empty hidden>По этому запросу статей нет.</p>
</section>`;
  return shell(SITE, { title: 'Полезно знать', active: 'blog', body });
}

function pageFacility(SITE, f) {
  const body = `
<section class="page-head">
  <div class="wrap">
    <nav class="crumbs"><a href="index.html">Главная</a> / <a href="trainings.html">Тренировки</a> / ${esc(f.name)}</nav>
    <div class="title-row">
      <div>
        <span class="type">${esc(f.type)}</span>
        <h1>${esc(f.name)}</h1>
        <p class="muted">${esc(f.district)} · ${esc(f.address)} · <span class="rating">${stars(f.rating)} <em>${f.reviews} отзывов</em></span></p>
      </div>
      <a class="btn btn-primary" href="#booking">Записаться</a>
    </div>
  </div>
</section>
<section class="wrap detail">
  <div class="detail-main">
    <div class="gallery">${ph(f.hue, 'Главное фото', 'ph-wide')}<div class="thumbs">${ph(f.hue + 15, 'Фото 2', 'ph-thumb')}${ph(f.hue + 30, 'Фото 3', 'ph-thumb')}${ph(f.hue + 45, 'Фото 4', 'ph-thumb')}</div></div>

    <h2>О заведении</h2>
    <p>${esc(f.about)}</p>
    <div class="tags">${f.features.map((x) => `<span class="tag">${esc(x)}</span>`).join('')}</div>

    <h2>Услуги и цены</h2>
    <table class="prices">
      <thead><tr><th>Услуга</th><th>Длительность</th><th>Цена</th></tr></thead>
      <tbody>
        ${SERVICES.slice(0, 3).map((s) => `<tr><td><a href="service-${s.id}.html">${esc(s.name)}</a></td><td>${esc(s.duration)}</td><td>от ${money(s.price)}</td></tr>`).join('')}
      </tbody>
    </table>
    <p class="muted small">Услуга открывается отдельной страницей: что это, как проходит и кто её оказывает.</p>

    <h2>Расписание на неделю</h2>
    <table class="schedule">
      <thead><tr><th>Время</th><th>Пн</th><th>Вт</th><th>Ср</th><th>Чт</th><th>Пт</th><th>Сб</th></tr></thead>
      <tbody>
        <tr><td>08:00</td><td>Йога</td><td>—</td><td>Йога</td><td>—</td><td>Йога</td><td>Стретчинг</td></tr>
        <tr><td>19:00</td><td>Кроссфит</td><td>Бокс</td><td>Кроссфит</td><td>Бокс</td><td>Кроссфит</td><td>—</td></tr>
        <tr><td>21:00</td><td>—</td><td>Пилатес</td><td>—</td><td>Пилатес</td><td>—</td><td>—</td></tr>
      </tbody>
    </table>

    <h2>Тренеры</h2>
    <div class="grid grid-3">${TRAINERS.slice(0, 3).map(cardTrainer).join('')}</div>

    <h2>Отзывы</h2>
    <div class="reviews">
      <article class="review"><div class="review-head"><strong>Мария К.</strong><span class="rating">★★★★★</span></div><p>Хожу третий месяц, нравится, что в вечерние часы не толпа и тренеры помогают новичкам.</p></article>
      <article class="review"><div class="review-head"><strong>Алексей П.</strong><span class="rating">★★★★☆</span></div><p>Оборудование в порядке, раздевалка чистая. Минус — парковка по утрам занята.</p></article>
      <article class="review"><div class="review-head"><strong>Ирина С.</strong><span class="rating">★★★★★</span></div><p>Пришла на пробное, осталась. Отдельное спасибо за группу для начинающих.</p></article>
    </div>
    <p class="muted small">Все отзывы проходят модерацию перед публикацией.</p>

    <div class="booking" id="booking">
      <h2>Оставить заявку</h2>
      <p class="muted">Заявка уходит администратору заведения. Это не подтверждение записи — с вами свяжутся.</p>
      <form class="form" onsubmit="return false">
        <div class="form-row"><label>Имя<input type="text" placeholder="Как к вам обращаться"></label><label>Телефон<input type="tel" placeholder="+7 ___ ___-__-__"></label></div>
        <label>Услуга<select>${SERVICES.map((s) => `<option>${esc(s.name)}</option>`).join('')}</select></label>
        <label>Комментарий<textarea rows="3" placeholder="Удобное время, уровень подготовки"></textarea></label>
        <button class="btn btn-primary" type="submit">Отправить заявку</button>
      </form>
    </div>
  </div>

  <aside class="detail-side">
    <div class="side-card">
      <h3>Контакты</h3>
      <p>${esc(f.address)}</p>
      <p><a href="tel:+74951204570">${esc(f.phone)}</a></p>
      <p class="muted">${esc(f.hours)}</p>
      <div class="map">${ph(f.hue, 'Карта района')}</div>
    </div>
    <div class="side-card">
      <h3>Похожие заведения</h3>
      ${FACILITIES.filter((x) => x.id !== f.id).slice(0, 2).map((x) => `<a class="mini" href="facility-${x.id}.html">${esc(x.name)}<span class="muted small">${esc(x.district)}</span></a>`).join('')}
    </div>
  </aside>
</section>`;
  return shell(SITE, { title: f.name, active: 'trainings', body });
}

function pageService(SITE, s) {
  const body = `
<section class="page-head">
  <div class="wrap">
    <nav class="crumbs"><a href="index.html">Главная</a> / <a href="trainings.html">Тренировки</a> / Услуга</nav>
    <span class="type">Услуга</span>
    <h1>${esc(s.name)}</h1>
    <p class="muted">${esc(s.duration)} · от ${money(s.price)} ${esc(s.unit)}</p>
  </div>
</section>
<section class="wrap detail">
  <div class="detail-main">
    <p class="lead">${esc(s.short)}</p>

    <h2>Как проходит</h2>
    <ol class="steps">${s.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>

    <h2>Кому подходит</h2>
    <ul class="list">${s.whoFor.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>

    <h2>Кто оказывает</h2>
    <div class="grid grid-2">
      ${s.facilities.slice(0, 2).map((id) => cardFacility(fById(id))).join('')}
    </div>
    <div class="grid grid-2">${s.trainers.slice(0, 2).map((id) => cardTrainer(tById(id))).join('')}</div>

    <h2>Похожие услуги</h2>
    <div class="grid grid-3">${SERVICES.filter((x) => x.id !== s.id).map(cardService).join('')}</div>

    <h2>Почитать перед записью</h2>
    <div class="grid grid-2">${s.posts.map((id) => cardPost(pById(id))).join('')}</div>
  </div>
  <aside class="detail-side">
    <div class="side-card">
      <h3>Цены у заведений</h3>
      <ul class="price-list">
        ${s.facilities.map((id) => { const f = fById(id); return `<li><a href="facility-${f.id}.html">${esc(f.name)}</a><span>от ${money(Math.round(s.price * (0.9 + f.id * 0.05)))}</span></li>`; }).join('')}
      </ul>
      <a class="btn btn-primary btn-block" href="#booking">Записаться</a>
    </div>
    <div class="side-card" id="booking">
      <h3>Заявка на услугу</h3>
      <form class="form" onsubmit="return false">
        <label>Имя<input type="text" placeholder="Имя"></label>
        <label>Телефон<input type="tel" placeholder="+7 ___ ___-__-__"></label>
        <button class="btn btn-primary" type="submit">Отправить</button>
      </form>
    </div>
  </aside>
</section>`;
  return shell(SITE, { title: s.name, active: 'trainings', body });
}

function pageTrainer(SITE, t) {
  const body = `
<section class="page-head">
  <div class="wrap">
    <nav class="crumbs"><a href="index.html">Главная</a> / <a href="specialists.html">Специалисты</a> / ${esc(t.name)}</nav>
    <div class="title-row">
      <div>
        <span class="type">${esc(t.role)}</span>
        <h1>${esc(t.name)}</h1>
        <p class="muted">${esc(t.district)} · опыт ${t.experience} лет · <span class="rating">${stars(t.rating)} <em>${t.reviews} отзывов</em></span></p>
      </div>
      <a class="btn btn-primary" href="#booking">Записаться</a>
    </div>
  </div>
</section>
<section class="wrap detail">
  <div class="detail-main">
    <div class="trainer-hero">${ph(t.hue, t.name, 'ph-wide')}
      <div class="trainer-facts">
        <div><span class="muted small">Цена занятия</span><strong>${money(t.price)}</strong></div>
        <div><span class="muted small">Опыт</span><strong>${t.experience} лет</strong></div>
        <div><span class="muted small">Формат</span><strong>${t.formats.map((x) => x === 'инд' ? 'индивидуально' : x === 'группа' ? 'группы' : 'онлайн').join(', ')}</strong></div>
      </div>
    </div>

    <h2>О тренере</h2>
    <p>${esc(t.about)}</p>

    <h2>Квалификация</h2>
    <ul class="quals">
      ${t.quals.map((q) => `<li><span>${esc(q.name)}</span><span class="badge ${q.verified ? 'ok' : 'warn'}">${q.verified ? 'подтверждено' : 'не подтверждено'}</span></li>`).join('')}
    </ul>
    <p class="muted small">Неподтверждённые сведения помечаются отдельно — так требует политика каталога.</p>

    <h2>Услуги</h2>
    <div class="grid grid-3">${SERVICES.slice(0, 3).map(cardService).join('')}</div>

    <h2>Где тренирует</h2>
    <div class="grid grid-2">${t.facilities.map((id) => cardFacility(fById(id))).join('')}</div>

    <h2>Отзывы</h2>
    <div class="reviews">
      <article class="review"><div class="review-head"><strong>Павел Д.</strong><span class="rating">★★★★★</span></div><p>За три месяца поставил технику с нуля. Объясняет спокойно и по делу.</p></article>
      <article class="review"><div class="review-head"><strong>Ольга Н.</strong><span class="rating">★★★★★</span></div><p>Занимаемся онлайн, формат удобный, план присылает заранее.</p></article>
    </div>

    <div class="booking" id="booking">
      <h2>Записаться к тренеру</h2>
      <form class="form" onsubmit="return false">
        <div class="form-row"><label>Имя<input type="text" placeholder="Имя"></label><label>Телефон<input type="tel" placeholder="+7 ___ ___-__-__"></label></div>
        <label>Комментарий<textarea rows="3" placeholder="Цель, опыт, удобное время"></textarea></label>
        <button class="btn btn-primary" type="submit">Отправить</button>
      </form>
    </div>
  </div>
  <aside class="detail-side">
    <div class="side-card">
      <h3>Форматы</h3>
      <ul class="list">${t.formats.map((x) => `<li>${x === 'инд' ? 'Индивидуальные занятия' : x === 'группа' ? 'Групповые занятия' : 'Онлайн-тренировки'}</li>`).join('')}</ul>
    </div>
    <div class="side-card">
      <h3>Другие тренеры</h3>
      ${TRAINERS.filter((x) => x.id !== t.id).slice(0, 2).map((x) => `<a class="mini" href="trainer-${x.id}.html">${esc(x.name)}<span class="muted small">${esc(x.role)}</span></a>`).join('')}
    </div>
  </aside>
</section>`;
  return shell(SITE, { title: t.name, active: 'specialists', body });
}

function pagePost(SITE, p) {
  const body = `
<section class="page-head">
  <div class="wrap">
    <nav class="crumbs"><a href="index.html">Главная</a> / <a href="blog.html">Полезно знать</a> / ${esc(p.topic)}</nav>
    <span class="type">${esc(p.topic)}</span>
    <h1>${esc(p.title)}</h1>
    <p class="muted">${esc(p.date)} · ${esc(p.reading)} · ${esc(p.author)}</p>
  </div>
</section>
<section class="wrap article-layout">
  <article class="article">
    ${ph(150, 'Иллюстрация к статье', 'ph-wide')}
    <p class="lead">${esc(p.excerpt)}</p>
    ${p.body.map((b) => `<h2>${esc(b.h)}</h2><p>${esc(b.p)}</p>`).join('')}

    <div class="article-related">
      <h3>По теме</h3>
      <div class="grid grid-2">${p.relatedServices.map((id) => cardService(sById(id))).join('')}</div>
      <div class="grid grid-2">${p.relatedFacilities.map((id) => cardFacility(fById(id))).join('')}</div>
    </div>
  </article>
  <aside class="detail-side">
    <div class="side-card">
      <h3>Другие статьи</h3>
      ${POSTS.filter((x) => x.id !== p.id).slice(0, 3).map((x) => `<a class="mini" href="post-${x.id}.html">${esc(x.title)}<span class="muted small">${esc(x.reading)}</span></a>`).join('')}
    </div>
  </aside>
</section>`;
  return shell(SITE, { title: p.title, active: 'blog', body });
}

function pageOwners(SITE) {
  const body = `
<section class="page-head">
  <div class="wrap">
    <nav class="crumbs"><a href="index.html">Главная</a> / Для владельцев</nav>
    <h1>Разместите заведение или профиль тренера</h1>
    <p class="muted">Карточку проверяет редакция. Публикация в каталоге бесплатна на старте.</p>
  </div>
</section>
<section class="wrap layout">
  <div class="content">
    <h2>Как это работает</h2>
    <ol class="steps">
      <li>Оставляете заявку и контакты.</li>
      <li>Редакция связывается и уточняет данные: адрес, расписание, цены.</li>
      <li>Карточка заполняется в панели и публикуется после проверки.</li>
      <li>Вы можете запросить изменения — они также проходят проверку.</li>
    </ol>
    <h2>Что попадёт в карточку</h2>
    <ul class="list">
      <li>Название, тип заведения и адрес.</li>
      <li>Направления и виды занятий.</li>
      <li>Услуги с ценами и длительностью.</li>
      <li>Фотографии, расписание и контакты.</li>
    </ul>
    <div class="booking">
      <h2>Заявка на размещение</h2>
      <form class="form" onsubmit="return false">
        <div class="form-row"><label>Название<input type="text" placeholder="Название заведения"></label><label>Телефон<input type="tel" placeholder="+7 ___ ___-__-__"></label></div>
        <label>Ссылка на сайт или соцсеть<input type="url" placeholder="https://"></label>
        <button class="btn btn-primary" type="submit">Отправить заявку</button>
      </form>
    </div>
  </div>
  <aside class="detail-side">
    <div class="side-card"><h3>Частые вопросы</h3>
      <p><strong>Это платно?</strong><br>Размещение на старте бесплатное.</p>
      <p><strong>Сколько ждать?</strong><br>Обычно два рабочих дня.</p>
      <p><strong>Можно ли изменить карточку?</strong><br>Да, через заявку на изменения.</p>
    </div>
  </aside>
</section>`;
  return shell(SITE, { title: 'Для владельцев', active: '', body });
}

// ——— темы ———————————————————————————————————————————————

const THEMES = {
  1: {
    n: 1, dir: 'demo_1', name: 'Каталог',
    note: 'Спокойный каталог в духе Zocdoc и ПроДокторов: плотные карточки, фильтры слева, акцент на данных.',
    eyebrow: 'Каталог в Москве',
    h1: 'Найдите зал, студию или тренера рядом',
    lead: 'Сравните заведения по району, цене и направлениям. Смотрите расписание, услуги и отзывы — и оставляйте заявку напрямую.',
  },
  2: {
    n: 2, dir: 'demo_2', name: 'Энергия',
    note: 'Динамичный вариант в духе ClassPass: тёмный первый экран, крупные карточки, фильтры-пилюли.',
    eyebrow: 'Движение начинается здесь',
    h1: 'Тренировка в городе — за пару минут',
    lead: 'Направления, залы и тренеры в одном месте. Выберите формат, посмотрите цены и запишитесь на первое занятие.',
  },
  3: {
    n: 3, dir: 'demo_3', name: 'Премиум',
    note: 'Спокойный «журнальный» вариант в духе Mindbody: много воздуха, крупные фото, серифные заголовки.',
    eyebrow: 'Гид по тренировкам',
    h1: 'Место, тренер и практика под ваш ритм',
    lead: 'Подборка заведений и специалистов с понятными ценами и расписанием. Без рекламы в выдаче и без накрученных рейтингов.',
  },
};

const CSS_1 = `/* demo_1 «Каталог» — чистый, плотный, информативный */
:root{--bg:#fff;--ink:#111827;--muted:#6b7280;--line:#e5e7eb;--accent:#0f766e;--accent-2:#115e59;--soft:#f6f7f9;--radius:4px}
*{box-sizing:border-box}
body{margin:0;font:15px/1.55 -apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--bg)}
h1,h2,h3{margin:0;line-height:1.2;font-weight:650}
h1{font-size:32px;letter-spacing:-.4px}
h2{font-size:21px}
h3{font-size:16px}
a{color:inherit;text-decoration:none}
p{margin:0 0 12px}
.wrap{max-width:1160px;margin:0 auto;padding:0 20px}
.muted{color:var(--muted)}
.small{font-size:13px}
.visually-hidden{position:absolute;clip:rect(0 0 0 0);width:1px;height:1px;overflow:hidden}
.site-header{position:sticky;top:0;z-index:20;background:#fff;border-bottom:1px solid var(--line)}
.header-inner{display:flex;align-items:center;gap:24px;height:64px}
.logo{display:flex;align-items:center;gap:8px;font-weight:700;font-size:16px}
.logo-mark{width:20px;height:20px;border-radius:3px;background:linear-gradient(135deg,var(--accent),#22c55e)}
.nav{display:flex;gap:20px;margin-left:8px}
.nav a{color:var(--muted);font-size:14px;padding:6px 0;border-bottom:2px solid transparent}
.nav a.active,.nav a:hover{color:var(--ink);border-color:var(--accent)}
.header-tools{margin-left:auto;display:flex;gap:10px;align-items:center}
.city select{border:1px solid var(--line);border-radius:var(--radius);padding:7px 10px;background:#fff;font:inherit;font-size:13px}
.btn{display:inline-block;border:1px solid var(--line);border-radius:var(--radius);padding:10px 16px;font:inherit;font-size:14px;background:#fff;cursor:pointer}
.btn-primary{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}
.btn-primary:hover{background:var(--accent-2)}
.btn-ghost{color:var(--accent);border-color:var(--accent)}
.btn-block{display:block;text-align:center;margin-top:12px}
.hero{padding:56px 0 40px;background:var(--soft);border-bottom:1px solid var(--line)}
.hero-inner{display:grid;grid-template-columns:1.15fr .85fr;gap:40px;align-items:center}
.eyebrow{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:10px}
.lead{font-size:17px;color:#374151;max-width:52ch}
.search-big{display:flex;gap:8px;margin:20px 0 14px;max-width:560px}
.search-big input{flex:1;padding:12px 14px;border:1px solid var(--line);border-radius:var(--radius);font:inherit}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{border:1px solid var(--line);border-radius:999px;padding:7px 13px;font-size:13px;color:#374151;background:#fff}
.chip:hover{border-color:var(--accent);color:var(--accent)}
.chips-large .chip{padding:10px 16px;font-size:14px}
.ph{position:relative;height:170px;border-radius:var(--radius);background:linear-gradient(135deg,hsl(var(--h) 40% 92%),hsl(var(--h) 45% 78%));display:flex;align-items:center;justify-content:center;color:hsl(var(--h) 40% 30%);font-size:13px;overflow:hidden}
.ph span{opacity:.75}
.ph-hero{height:320px}
.ph-wide{height:300px}
.ph-thumb{height:90px}
.stats{background:#fff;border-bottom:1px solid var(--line)}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:22px 20px}
.stat strong{display:block;font-size:24px;color:var(--accent-2)}
.stat span{font-size:13px;color:var(--muted)}
.section{padding:44px 0}
.section-alt{background:var(--soft)}
.section-head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:18px}
.link{font-size:14px;color:var(--accent)}
.grid{display:grid;gap:18px}
.grid-2{grid-template-columns:repeat(2,1fr)}
.grid-3{grid-template-columns:repeat(3,1fr)}
.grid-4{grid-template-columns:repeat(4,1fr)}
.card{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:var(--radius);background:#fff;overflow:hidden;transition:box-shadow .15s,border-color .15s}
.card:hover{box-shadow:0 4px 18px rgba(15,23,42,.08);border-color:#d1d5db}
.card .ph{border-radius:0}
.card-body{padding:14px 16px 16px;display:flex;flex-direction:column;gap:8px}
.card-top{display:flex;justify-content:space-between;align-items:center;font-size:12px}
.type{color:var(--accent);font-weight:700;text-transform:uppercase;letter-spacing:.06em;font-size:11px}
.rating{color:#b45309;font-size:13px;font-weight:600}
.rating em{color:var(--muted);font-style:normal;font-weight:400;font-size:12px}
.tags{display:flex;flex-wrap:wrap;gap:6px}
.tag{background:var(--soft);border-radius:3px;padding:3px 8px;font-size:12px;color:#374151}
.card-foot{display:flex;justify-content:space-between;align-items:center;margin-top:4px;font-size:13px}
.price{font-weight:650}
.go{color:var(--accent)}
.page-head{padding:28px 0 20px;border-bottom:1px solid var(--line);background:#fff}
.crumbs{font-size:13px;color:var(--muted);margin-bottom:10px}
.crumbs a{color:var(--muted)}
.title-row{display:flex;justify-content:space-between;align-items:flex-end;gap:20px}
.layout{display:grid;grid-template-columns:260px 1fr;gap:28px;padding:26px 20px 56px}
.sidebar{align-self:start;position:sticky;top:80px}
.filters{border:1px solid var(--line);border-radius:var(--radius);padding:16px;background:#fff}
.filters fieldset{border:0;border-top:1px solid var(--line);margin:14px 0 0;padding:12px 0 0}
.filters legend{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:700;padding:0}
.filter-search input{width:100%;padding:9px 11px;border:1px solid var(--line);border-radius:var(--radius);font:inherit}
.filters-row{display:flex;flex-wrap:wrap;gap:18px;margin-bottom:18px}
.filters-row fieldset{border:0;padding:0;margin:0}
.check{display:flex;align-items:center;gap:8px;font-size:13px;padding:4px 0;color:#374151;cursor:pointer}
.filters select{width:100%;padding:8px;border:1px solid var(--line);border-radius:var(--radius);font:inherit}
.list-toolbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font-size:13px;color:var(--muted)}
.sort select{margin-left:8px;border:1px solid var(--line);border-radius:var(--radius);padding:6px 8px;font:inherit}
.pagination{display:flex;gap:6px;margin-top:24px}
.page{border:1px solid var(--line);border-radius:var(--radius);padding:6px 11px;font-size:13px}
.page.active{background:var(--accent);border-color:var(--accent);color:#fff}
.empty{border:1px dashed var(--line);border-radius:var(--radius);padding:28px;text-align:center;color:var(--muted)}
.detail{display:grid;grid-template-columns:1fr 320px;gap:32px;padding:26px 20px 60px}
.detail-side{display:flex;flex-direction:column;gap:16px;align-self:start;position:sticky;top:80px}
.side-card{border:1px solid var(--line);border-radius:var(--radius);padding:16px;background:#fff}
.side-card h3{font-size:14px;margin-bottom:10px}
.mini{display:flex;flex-direction:column;gap:2px;padding:9px 0;border-top:1px solid var(--line);font-size:14px}
.mini:first-of-type{border-top:0}
.gallery{display:flex;flex-direction:column;gap:8px;margin-bottom:24px}
.thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.detail h2{margin:28px 0 12px}
.prices,.schedule{width:100%;border-collapse:collapse;font-size:14px;margin-bottom:8px}
.prices th,.schedule th{text-align:left;background:var(--soft);padding:9px 12px;font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}
.prices td,.schedule td{border-top:1px solid var(--line);padding:9px 12px}
.reviews{display:flex;flex-direction:column;gap:12px}
.review{border:1px solid var(--line);border-radius:var(--radius);padding:14px}
.review-head{display:flex;justify-content:space-between;margin-bottom:6px}
.booking{margin-top:28px;border:1px solid var(--line);border-radius:var(--radius);padding:20px;background:var(--soft)}
.form{display:flex;flex-direction:column;gap:12px;margin-top:12px}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.form label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:#374151}
.form input,.form select,.form textarea{padding:9px 11px;border:1px solid var(--line);border-radius:var(--radius);font:inherit;background:#fff}
.map{margin-top:12px}
.cta{background:var(--accent-2);color:#fff;padding:40px 0}
.cta-inner{display:flex;justify-content:space-between;align-items:center;gap:24px}
.cta h2{color:#fff}
.cta p{color:#d1fae5;margin:6px 0 0}
.cta .btn-primary{background:#fff;color:var(--accent-2);border-color:#fff}
.steps,.list{padding-left:20px;margin:0 0 12px}
.steps li,.list li{margin-bottom:8px}
.quals{list-style:none;padding:0;margin:0}
.quals li{display:flex;justify-content:space-between;align-items:center;gap:12px;border-top:1px solid var(--line);padding:10px 0;font-size:14px}
.badge{font-size:11px;border-radius:3px;padding:3px 8px;text-transform:uppercase;letter-spacing:.05em;font-weight:700}
.badge.ok{background:#dcfce7;color:#166534}
.badge.warn{background:#fef3c7;color:#92400e}
.trainer-hero{display:grid;grid-template-columns:1fr 260px;gap:16px;align-items:start}
.trainer-facts{display:flex;flex-direction:column;gap:10px;border:1px solid var(--line);border-radius:var(--radius);padding:14px}
.trainer-facts strong{display:block;font-size:15px}
.article-layout{display:grid;grid-template-columns:1fr 300px;gap:32px;padding:26px 20px 60px}
.article p{font-size:16px;color:#1f2937}
.article h2{margin:26px 0 10px}
.article-related{margin-top:32px;border-top:1px solid var(--line);padding-top:20px}
.price-list{list-style:none;padding:0;margin:0}
.price-list li{display:flex;justify-content:space-between;border-top:1px solid var(--line);padding:9px 0;font-size:14px}
.site-footer{border-top:1px solid var(--line);background:#fff;padding:32px 0 20px;font-size:14px}
.footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:24px}
.footer-grid h4{font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:0 0 10px}
.footer-grid a{display:block;padding:3px 0;color:#374151}
.footer-bottom{margin-top:24px;padding-top:16px;border-top:1px solid var(--line)}
[hidden]{display:none!important}
@media(max-width:900px){.hero-inner,.layout,.detail,.article-layout,.grid-3,.grid-4,.footer-grid,.stats-grid{grid-template-columns:1fr}.grid-2{grid-template-columns:1fr}.sidebar,.detail-side{position:static}}
`;

const CSS_2 = `/* demo_2 «Энергия» — тёмный первый экран, крупные карточки, пилюли */
:root{--bg:#f8fafc;--ink:#0f172a;--muted:#64748b;--line:#e2e8f0;--accent:#f97316;--accent-2:#ea580c;--lime:#a3e635;--dark:#0b1220;--radius:18px}
*{box-sizing:border-box}
body{margin:0;font:15px/1.6 ui-sans-serif,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:var(--ink);background:var(--bg)}
h1,h2,h3{margin:0;line-height:1.12;font-weight:800;letter-spacing:-.02em}
h1{font-size:44px}
h2{font-size:26px}
h3{font-size:17px}
a{color:inherit;text-decoration:none}
p{margin:0 0 12px}
.wrap{max-width:1180px;margin:0 auto;padding:0 22px}
.muted{color:var(--muted)}
.small{font-size:13px}
.visually-hidden{position:absolute;clip:rect(0 0 0 0);width:1px;height:1px;overflow:hidden}
.site-header{background:var(--dark);color:#fff}
.header-inner{display:flex;align-items:center;gap:26px;height:70px}
.logo{display:flex;align-items:center;gap:9px;font-weight:800;font-size:17px}
.logo-mark{width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--lime))}
.nav{display:flex;gap:22px;margin-left:10px}
.nav a{color:#cbd5e1;font-size:14px;font-weight:600}
.nav a.active,.nav a:hover{color:#fff}
.header-tools{margin-left:auto;display:flex;gap:10px;align-items:center}
.city select{background:#1e293b;color:#fff;border:1px solid #334155;border-radius:999px;padding:8px 12px;font:inherit;font-size:13px}
.btn{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:11px 20px;font:inherit;font-weight:700;font-size:14px;background:#fff;cursor:pointer}
.btn-primary{background:var(--accent);border-color:var(--accent);color:#fff}
.btn-primary:hover{background:var(--accent-2)}
.btn-ghost{border-color:#334155;background:transparent;color:#fff}
.btn-block{display:block;text-align:center;margin-top:12px}
.hero{background:radial-gradient(1200px 600px at 80% -10%,rgba(249,115,22,.35),transparent 60%),linear-gradient(160deg,#0b1220,#111c33);color:#fff;padding:64px 0 56px}
.hero-inner{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center}
.eyebrow{display:inline-block;background:rgba(163,230,53,.16);color:var(--lime);font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;padding:6px 12px;border-radius:999px;margin-bottom:16px}
.hero .lead{color:#cbd5e1;font-size:17px;max-width:50ch}
.search-big{display:flex;gap:8px;margin:24px 0 16px;max-width:560px;background:#fff;padding:6px;border-radius:999px}
.search-big input{flex:1;border:0;padding:10px 16px;border-radius:999px;font:inherit}
.search-big .btn{border-radius:999px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-size:13px;font-weight:600;background:#fff;color:#334155}
.hero .chip{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#e2e8f0}
.chip:hover{border-color:var(--accent);color:var(--accent)}
.chips-large .chip{padding:11px 18px;font-size:14px}
.ph{position:relative;height:200px;border-radius:var(--radius);background:linear-gradient(135deg,hsl(var(--h) 70% 88%),hsl(var(--h) 70% 66%));display:flex;align-items:center;justify-content:center;color:hsl(var(--h) 60% 24%);font-weight:700;font-size:13px}
.ph-hero{height:360px;border-radius:26px;box-shadow:0 30px 60px rgba(0,0,0,.35)}
.ph-wide{height:320px}
.ph-thumb{height:96px}
.stats{background:#fff;margin-top:-28px;position:relative;border-radius:22px;box-shadow:0 20px 40px rgba(15,23,42,.08);width:min(1180px,calc(100% - 44px));margin-left:auto;margin-right:auto}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:22px 24px}
.stat strong{display:block;font-size:26px;color:var(--accent-2)}
.stat span{font-size:13px;color:var(--muted)}
.section{padding:56px 0}
.section-alt{background:#fff}
.section-head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:20px}
.link{font-size:14px;font-weight:700;color:var(--accent-2)}
.grid{display:grid;gap:20px}
.grid-2{grid-template-columns:repeat(2,1fr)}
.grid-3{grid-template-columns:repeat(3,1fr)}
.grid-4{grid-template-columns:repeat(4,1fr)}
.card{display:flex;flex-direction:column;border-radius:var(--radius);background:#fff;overflow:hidden;box-shadow:0 2px 10px rgba(15,23,42,.06);transition:transform .16s,box-shadow .16s}
.card:hover{transform:translateY(-3px);box-shadow:0 16px 32px rgba(15,23,42,.12)}
.card .ph{border-radius:0}
.card-body{padding:16px 18px 18px;display:flex;flex-direction:column;gap:10px}
.card-top{display:flex;justify-content:space-between;align-items:center;font-size:12px}
.type{color:var(--accent-2);font-weight:800;text-transform:uppercase;letter-spacing:.08em;font-size:11px}
.rating{color:#b45309;font-size:13px;font-weight:700}
.rating em{color:var(--muted);font-style:normal;font-weight:500;font-size:12px}
.tags{display:flex;flex-wrap:wrap;gap:6px}
.tag{background:#fff7ed;border-radius:999px;padding:4px 10px;font-size:12px;color:#9a3412;font-weight:600}
.card-foot{display:flex;justify-content:space-between;align-items:center;margin-top:4px;font-size:13px}
.price{font-weight:800}
.go{color:var(--accent-2);font-weight:700}
.page-head{background:var(--dark);color:#fff;padding:34px 0 30px}
.page-head .muted{color:#94a3b8}
.crumbs{font-size:13px;color:#94a3b8;margin-bottom:12px}
.crumbs a{color:#94a3b8}
.title-row{display:flex;justify-content:space-between;align-items:flex-end;gap:20px}
.layout{display:grid;grid-template-columns:280px 1fr;gap:28px;padding:30px 22px 60px}
.sidebar{align-self:start;position:sticky;top:20px}
.filters{background:#fff;border-radius:var(--radius);padding:18px;box-shadow:0 2px 10px rgba(15,23,42,.06)}
.filters fieldset{border:0;margin:14px 0 0;padding:0}
.filters legend{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);font-weight:800;margin-bottom:6px}
.filter-search input{width:100%;padding:11px 14px;border:1px solid var(--line);border-radius:999px;font:inherit}
.filters-row{display:flex;flex-wrap:wrap;gap:18px;margin-bottom:20px;background:#fff;border-radius:var(--radius);padding:16px;box-shadow:0 2px 10px rgba(15,23,42,.06)}
.filters-row fieldset{flex:1;min-width:220px;margin:0}
.check{display:flex;align-items:center;gap:8px;font-size:13px;padding:4px 0;color:#334155;cursor:pointer}
.filters select{width:100%;padding:9px 12px;border:1px solid var(--line);border-radius:10px;font:inherit}
.list-toolbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;font-size:13px;color:var(--muted)}
.sort select{margin-left:8px;border:1px solid var(--line);border-radius:10px;padding:7px 10px;font:inherit}
.pagination{display:flex;gap:6px;margin-top:26px}
.page{border:1px solid var(--line);border-radius:999px;padding:7px 13px;font-size:13px;background:#fff}
.page.active{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:800}
.empty{border:2px dashed var(--line);border-radius:var(--radius);padding:30px;text-align:center;color:var(--muted)}
.detail{display:grid;grid-template-columns:1fr 320px;gap:32px;padding:30px 22px 64px}
.detail-side{display:flex;flex-direction:column;gap:16px;align-self:start;position:sticky;top:20px}
.side-card{background:#fff;border-radius:var(--radius);padding:18px;box-shadow:0 2px 10px rgba(15,23,42,.06)}
.side-card h3{font-size:15px;margin-bottom:10px}
.mini{display:flex;flex-direction:column;gap:2px;padding:10px 0;border-top:1px solid var(--line);font-size:14px}
.mini:first-of-type{border-top:0}
.gallery{display:flex;flex-direction:column;gap:10px;margin-bottom:26px}
.thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.detail h2{margin:30px 0 12px;font-size:22px}
.prices,.schedule{width:100%;border-collapse:collapse;font-size:14px;margin-bottom:8px;background:#fff;border-radius:14px;overflow:hidden}
.prices th,.schedule th{text-align:left;background:#f1f5f9;padding:10px 14px;font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}
.prices td,.schedule td{border-top:1px solid var(--line);padding:10px 14px}
.reviews{display:flex;flex-direction:column;gap:12px}
.review{background:#fff;border-radius:var(--radius);padding:16px;box-shadow:0 2px 10px rgba(15,23,42,.06)}
.review-head{display:flex;justify-content:space-between;margin-bottom:6px}
.booking{margin-top:30px;background:#fff;border-radius:var(--radius);padding:22px;box-shadow:0 2px 10px rgba(15,23,42,.06)}
.form{display:flex;flex-direction:column;gap:12px;margin-top:12px}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.form label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:#334155;font-weight:600}
.form input,.form select,.form textarea{padding:10px 13px;border:1px solid var(--line);border-radius:12px;font:inherit}
.map{margin-top:12px}
.cta{background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;padding:44px 0;margin-top:20px}
.cta-inner{display:flex;justify-content:space-between;align-items:center;gap:24px}
.cta h2{color:#fff}
.cta p{color:#ffedd5;margin:6px 0 0}
.cta .btn-primary{background:#fff;color:var(--accent-2);border-color:#fff}
.steps,.list{padding-left:20px;margin:0 0 12px}
.steps li,.list li{margin-bottom:8px}
.quals{list-style:none;padding:0;margin:0}
.quals li{display:flex;justify-content:space-between;align-items:center;gap:12px;border-top:1px solid var(--line);padding:11px 0;font-size:14px}
.badge{font-size:11px;border-radius:999px;padding:4px 10px;text-transform:uppercase;letter-spacing:.06em;font-weight:800}
.badge.ok{background:#dcfce7;color:#166534}
.badge.warn{background:#fef3c7;color:#92400e}
.trainer-hero{display:grid;grid-template-columns:1fr 260px;gap:16px;align-items:start}
.trainer-facts{display:flex;flex-direction:column;gap:12px;background:#fff;border-radius:var(--radius);padding:16px;box-shadow:0 2px 10px rgba(15,23,42,.06)}
.trainer-facts strong{display:block;font-size:15px}
.article-layout{display:grid;grid-template-columns:1fr 300px;gap:32px;padding:30px 22px 64px}
.article p{font-size:16px}
.article h2{margin:28px 0 10px;font-size:22px}
.article-related{margin-top:34px;border-top:1px solid var(--line);padding-top:22px}
.price-list{list-style:none;padding:0;margin:0}
.price-list li{display:flex;justify-content:space-between;border-top:1px solid var(--line);padding:10px 0;font-size:14px}
.site-footer{background:var(--dark);color:#cbd5e1;padding:36px 0 22px;font-size:14px;margin-top:20px}
.footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:24px}
.footer-grid h4{font-size:13px;text-transform:uppercase;letter-spacing:.08em;color:#94a3b8;margin:0 0 10px}
.footer-grid a{display:block;padding:3px 0;color:#cbd5e1}
.footer-bottom{margin-top:26px;padding-top:16px;border-top:1px solid #1e293b;color:#94a3b8}
[hidden]{display:none!important}
@media(max-width:900px){.hero-inner,.layout,.detail,.article-layout,.grid-3,.grid-4,.footer-grid,.stats-grid,.form-row{grid-template-columns:1fr}.grid-2{grid-template-columns:1fr}.sidebar,.detail-side{position:static}}
`;

const CSS_3 = `/* demo_3 «Премиум» — журнальная сетка, серифные заголовки, много воздуха */
:root{--bg:#faf7f2;--ink:#171412;--muted:#7b736a;--line:#e6dfd4;--accent:#2f4f3f;--accent-2:#243d31;--gold:#a3763f;--radius:6px}
*{box-sizing:border-box}
body{margin:0;font:15.5px/1.7 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;color:var(--ink);background:var(--bg)}
h1,h2,h3{margin:0;line-height:1.18;font-weight:400;letter-spacing:-.01em}
h1{font-size:40px}
h2{font-size:26px}
h3{font-size:18px}
.sans{font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
a{color:inherit;text-decoration:none}
p{margin:0 0 12px}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.muted{color:var(--muted)}
.small{font-size:13px}
.visually-hidden{position:absolute;clip:rect(0 0 0 0);width:1px;height:1px;overflow:hidden}
.site-header{background:rgba(250,247,242,.92);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:20;backdrop-filter:blur(6px)}
.header-inner{display:flex;align-items:center;gap:30px;height:76px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.logo{display:flex;align-items:center;gap:10px;font-size:17px;letter-spacing:.02em}
.logo-mark{width:18px;height:18px;border-radius:50%;border:1.5px solid var(--accent);position:relative}
.logo-mark:after{content:"";position:absolute;inset:4px;border-radius:50%;background:var(--accent)}
.nav{display:flex;gap:26px;margin-left:12px;font-size:13.5px;text-transform:uppercase;letter-spacing:.09em}
.nav a{color:var(--muted);padding:6px 0;border-bottom:1px solid transparent}
.nav a.active,.nav a:hover{color:var(--ink);border-color:var(--ink)}
.header-tools{margin-left:auto;display:flex;gap:12px;align-items:center;font-size:13px}
.city select{border:1px solid var(--line);background:transparent;border-radius:0;padding:7px 9px;font:inherit}
.btn{display:inline-block;border:1px solid var(--ink);border-radius:0;padding:12px 20px;font:inherit;font-size:13px;letter-spacing:.06em;text-transform:uppercase;background:transparent;cursor:pointer}
.btn-primary{background:var(--accent);border-color:var(--accent);color:#fff}
.btn-primary:hover{background:var(--accent-2)}
.btn-ghost{border-color:var(--line);color:var(--muted)}
.btn-block{display:block;text-align:center;margin-top:12px}
.hero{padding:76px 0 56px;border-bottom:1px solid var(--line)}
.hero-inner{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
.eyebrow{font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);margin-bottom:18px}
.lead{font-size:18px;color:#4a443d;max-width:48ch}
.search-big{display:flex;gap:0;margin:26px 0 18px;max-width:560px;border-bottom:1px solid var(--ink)}
.search-big input{flex:1;border:0;background:transparent;padding:12px 4px;font:inherit;font-size:16px;outline:none}
.search-big .btn{border:0;border-left:1px solid var(--line);background:transparent;color:var(--ink);padding:12px 18px}
.search-big .btn:hover{color:var(--accent)}
.chips{display:flex;flex-wrap:wrap;gap:0 22px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:13px}
.chip{color:var(--muted);border-bottom:1px solid var(--line);padding:4px 0}
.chip:hover{color:var(--ink);border-color:var(--ink)}
.chips-large{gap:12px 28px;font-size:14px}
.ph{position:relative;height:220px;border-radius:var(--radius);background:linear-gradient(150deg,hsl(var(--h) 22% 90%),hsl(var(--h) 26% 74%));display:flex;align-items:center;justify-content:center;color:hsl(var(--h) 20% 36%);font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:12px;letter-spacing:.1em;text-transform:uppercase}
.ph-hero{height:420px}
.ph-wide{height:380px}
.ph-thumb{height:100px}
.stats{border-bottom:1px solid var(--line);background:#fff}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:26px 24px}
.stat strong{display:block;font-size:26px;font-weight:400}
.stat span{font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted)}
.section{padding:64px 0;border-bottom:1px solid var(--line)}
.section-alt{background:#fff}
.section-head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:26px;border-bottom:1px solid var(--line);padding-bottom:12px}
.link{font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:var(--accent)}
.grid{display:grid;gap:26px}
.grid-2{grid-template-columns:repeat(2,1fr)}
.grid-3{grid-template-columns:repeat(3,1fr)}
.grid-4{grid-template-columns:repeat(4,1fr)}
.card{display:flex;flex-direction:column;background:transparent;border-bottom:1px solid var(--line);padding-bottom:16px;transition:opacity .15s}
.card:hover{opacity:.82}
.card .ph{margin-bottom:14px}
.card-body{display:flex;flex-direction:column;gap:8px}
.card-top{display:flex;justify-content:space-between;align-items:center;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:11px;letter-spacing:.1em;text-transform:uppercase}
.type{color:var(--gold)}
.rating{color:var(--muted);font-size:12px;letter-spacing:.04em}
.rating em{font-style:normal;color:var(--muted)}
.tags{display:flex;flex-wrap:wrap;gap:10px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:12px;color:var(--muted)}
.tag:before{content:"— "}
.card-foot{display:flex;justify-content:space-between;align-items:baseline;margin-top:6px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:13px}
.price{font-weight:600}
.go{color:var(--accent);text-transform:uppercase;letter-spacing:.08em;font-size:11px}
.page-head{padding:44px 0 26px;border-bottom:1px solid var(--line)}
.crumbs{font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:16px}
.title-row{display:flex;justify-content:space-between;align-items:flex-end;gap:20px}
.layout{display:grid;grid-template-columns:250px 1fr;gap:40px;padding:36px 24px 64px}
.sidebar{align-self:start;position:sticky;top:96px}
.filters{border-top:1px solid var(--ink);padding-top:14px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:13px}
.filters fieldset{border:0;border-top:1px solid var(--line);margin:16px 0 0;padding:12px 0 0}
.filters legend{font-size:10px;text-transform:uppercase;letter-spacing:.14em;color:var(--muted);padding:0}
.filter-search input{width:100%;border:0;border-bottom:1px solid var(--line);background:transparent;padding:8px 0;font:inherit;outline:none}
.filters-row{display:flex;flex-wrap:wrap;gap:26px;margin-bottom:24px;border-top:1px solid var(--ink);padding-top:14px}
.filters-row fieldset{border:0;margin:0;padding:0;flex:1;min-width:200px}
.check{display:flex;align-items:center;gap:8px;padding:5px 0;color:#4a443d;cursor:pointer}
.filters select{width:100%;border:0;border-bottom:1px solid var(--line);background:transparent;padding:6px 0;font:inherit}
.list-toolbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;font-size:13px;color:var(--muted);font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.sort select{margin-left:8px;border:1px solid var(--line);background:transparent;padding:6px 8px;font:inherit}
.pagination{display:flex;gap:10px;margin-top:30px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:13px}
.page{border-bottom:1px solid transparent;padding:4px 2px}
.page.active{border-color:var(--ink);color:var(--ink)}
.empty{border-top:1px solid var(--line);padding:30px 0;color:var(--muted)}
.detail{display:grid;grid-template-columns:1fr 300px;gap:44px;padding:36px 24px 64px}
.detail-side{display:flex;flex-direction:column;gap:26px;align-self:start;position:sticky;top:96px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:14px}
.side-card{border-top:1px solid var(--ink);padding-top:14px}
.side-card h3{font-size:11px;text-transform:uppercase;letter-spacing:.14em;color:var(--muted);margin-bottom:12px}
.mini{display:flex;flex-direction:column;gap:2px;padding:10px 0;border-bottom:1px solid var(--line)}
.gallery{display:flex;flex-direction:column;gap:12px;margin-bottom:30px}
.thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.detail h2{margin:34px 0 12px}
.prices,.schedule{width:100%;border-collapse:collapse;font-size:14px;margin-bottom:8px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.prices th,.schedule th{text-align:left;border-bottom:1px solid var(--ink);padding:9px 8px;font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--muted)}
.prices td,.schedule td{border-bottom:1px solid var(--line);padding:10px 8px}
.reviews{display:flex;flex-direction:column;gap:0}
.review{border-bottom:1px solid var(--line);padding:16px 0}
.review-head{display:flex;justify-content:space-between;margin-bottom:6px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:13px}
.booking{margin-top:34px;border-top:1px solid var(--ink);padding-top:16px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.form{display:flex;flex-direction:column;gap:14px;margin-top:14px}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.form label{display:flex;flex-direction:column;gap:5px;font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}
.form input,.form select,.form textarea{border:0;border-bottom:1px solid var(--line);background:transparent;padding:8px 0;font:inherit;font-size:14px;outline:none}
.map{margin-top:14px}
.cta{background:var(--accent-2);color:#f4efe7;padding:56px 0;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.cta-inner{display:flex;justify-content:space-between;align-items:center;gap:24px}
.cta h2{color:#fff}
.cta p{color:#cfd8d2;margin:6px 0 0}
.cta .btn-primary{background:#fff;color:var(--accent-2);border-color:#fff}
.steps,.list{padding-left:20px;margin:0 0 12px}
.steps li,.list li{margin-bottom:8px}
.quals{list-style:none;padding:0;margin:0;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:14px}
.quals li{display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid var(--line);padding:12px 0}
.badge{font-size:10px;border-radius:0;padding:3px 8px;text-transform:uppercase;letter-spacing:.1em}
.badge.ok{background:#e6efe9;color:#2f4f3f}
.badge.warn{background:#f6e7cf;color:#7a5217}
.trainer-hero{display:grid;grid-template-columns:1fr 240px;gap:18px;align-items:start}
.trainer-facts{display:flex;flex-direction:column;gap:14px;border-top:1px solid var(--ink);padding-top:14px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.trainer-facts strong{display:block;font-size:16px;font-weight:500}
.article-layout{display:grid;grid-template-columns:1fr 280px;gap:44px;padding:36px 24px 64px}
.article p{font-size:17px;color:#2a2622}
.article h2{margin:30px 0 10px}
.article-related{margin-top:38px;border-top:1px solid var(--ink);padding-top:20px}
.price-list{list-style:none;padding:0;margin:0}
.price-list li{display:flex;justify-content:space-between;border-bottom:1px solid var(--line);padding:10px 0}
.site-footer{background:#fff;border-top:1px solid var(--line);padding:40px 0 22px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:13px}
.footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:26px}
.footer-grid h4{font-size:10px;text-transform:uppercase;letter-spacing:.14em;color:var(--muted);margin:0 0 10px}
.footer-grid a{display:block;padding:3px 0;color:#4a443d}
.footer-bottom{margin-top:28px;padding-top:16px;border-top:1px solid var(--line)}
[hidden]{display:none!important}
@media(max-width:900px){.hero-inner,.layout,.detail,.article-layout,.grid-3,.grid-4,.footer-grid,.stats-grid,.form-row{grid-template-columns:1fr}.grid-2{grid-template-columns:1fr}.sidebar,.detail-side{position:static}}
`;

const JS = `// Клиентская фильтрация демо: работает на статических данных, без сервера.
document.querySelectorAll('[data-filter-form]').forEach((form) => {
  const list = document.querySelector('[data-list]');
  if (!list) return;
  const cards = [...list.querySelectorAll('[data-card]')];
  const countEl = document.querySelector('[data-count]');
  const emptyEl = document.querySelector('[data-empty]');

  function apply() {
    const q = (form.querySelector('[name=q]')?.value || '').trim().toLowerCase();
    const checks = {};
    form.querySelectorAll('input[type=checkbox]:checked').forEach((i) => {
      (checks[i.name] = checks[i.name] || []).push(i.value);
    });
    const selects = {};
    form.querySelectorAll('select').forEach((s) => { if (s.value) selects[s.name] = s.value; });

    let shown = 0;
    cards.forEach((card) => {
      let ok = true;
      for (const [name, values] of Object.entries(checks)) {
        const field = (card.dataset[name] || '').split(' ');
        if (!values.some((v) => field.includes(v))) ok = false;
      }
      for (const [name, value] of Object.entries(selects)) {
        if (name === 'price') ok = ok && Number(card.dataset.price) <= Number(value);
        else if (name === 'exp') ok = ok && Number(card.dataset.exp) >= Number(value);
        else {
          const field = (card.dataset[name] || '').split(' ');
          if (!field.includes(value)) ok = false;
        }
      }
      if (q && !card.textContent.toLowerCase().includes(q)) ok = false;
      card.hidden = !ok;
      if (ok) shown += 1;
    });

    if (countEl) countEl.textContent = String(shown);
    if (emptyEl) emptyEl.hidden = shown > 0;
  }

  form.addEventListener('input', apply);
  form.addEventListener('change', apply);
  apply();
});

// Сортировка карточек
document.querySelectorAll('[data-sort]').forEach((sel) => {
  sel.addEventListener('change', () => {
    const list = document.querySelector('[data-list]');
    if (!list) return;
    const cards = [...list.querySelectorAll('[data-card]')];
    const key = sel.value === 'price' ? 'price' : 'rating';
    cards.sort((a, b) => (Number(b.dataset[key]) || 0) - (Number(a.dataset[key]) || 0));
    cards.forEach((c) => list.appendChild(c));
  });
});
`;

// ——— сборка ———————————————————————————————————————————————

const root = path.resolve('frontend/demos');
fs.mkdirSync(path.join(root, '_src'), { recursive: true });

for (const [key, SITE] of Object.entries(THEMES)) {
  const dir = path.join(root, SITE.dir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'style.css'), { 1: CSS_1, 2: CSS_2, 3: CSS_3 }[key]);

  const write = (name, html) => fs.writeFileSync(path.join(dir, name), html);

  write('index.html', pageIndex(SITE));
  write('trainings.html', pageTrainings(SITE));
  write('specialists.html', pageSpecialists(SITE));
  write('blog.html', pageBlog(SITE));
  write('for-owners.html', pageOwners(SITE));
  for (const f of FACILITIES) write(`facility-${f.id}.html`, pageFacility(SITE, f));
  for (const t of TRAINERS) write(`trainer-${t.id}.html`, pageTrainer(SITE, t));
  for (const s of SERVICES) write(`service-${s.id}.html`, pageService(SITE, s));
  for (const p of POSTS) write(`post-${p.id}.html`, pagePost(SITE, p));
  fs.writeFileSync(path.join(dir, 'app.js'), JS);
}

fs.writeFileSync(path.join(root, '_src', 'build.mjs'), fs.readFileSync(new URL(import.meta.url), 'utf8'));

console.log('Готово:', Object.values(THEMES).map((t) => t.dir).join(', '));
