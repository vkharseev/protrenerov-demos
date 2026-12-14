// Клиентская фильтрация демо: работает на статических данных, без сервера.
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
