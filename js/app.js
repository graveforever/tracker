/* Лимит — Основная логика приложения */
(function () {
  const DB = window.LIMIT_DB;
  const CHARTS = window.LIMIT_CHARTS;

  // ---------- SVG Icons ----------
  const ICONS = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>',
    utensils: '<svg viewBox="0 0 24 24"><path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3v18M17 3c2.5 0 4 2.5 4 6s-1.5 5-4 5"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    sliders: '<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8M14 4v6M8 14v6"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
    wallet: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M16 13h2M3 10h18"/></svg>',
    steps: '<svg viewBox="0 0 24 24"><path d="M7 17c-1.5 0-2.5-1.5-2.5-3.5S6 9 7.5 9s2 1.5 2 3.5S8.5 17 7 17ZM16.5 15c-1.5 0-2.5-1.5-2.5-3.5S15.5 7 17 7s2 1.5 2 3.5S18 15 16.5 15Z"/><path d="M7 20v-1M16.5 18v-1"/></svg>',
    water: '<svg viewBox="0 0 24 24"><path d="M12 2.8s6.5 7 6.5 11.7a6.5 6.5 0 0 1-13 0C5.5 9.8 12 2.8 12 2.8Z"/></svg>',
    flame: '<svg viewBox="0 0 24 24"><path d="M12 3s5 4.2 5 9a5 5 0 0 1-10 0c0-2.1 1-4.1 2-5.4 0 1.4.8 2.4 2 2.4-.5-2 0-4.2 1-6Z"/></svg>',
    camera: '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-2.5h6L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8Z"/><circle cx="12" cy="14" r="3.5"/></svg>',
    image: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 16-5-5-9 9"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4l10.5-10.5a2 2 0 0 0-4-4L4 16v4Z"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 1 1 8 0v3"/></svg>',
    unlock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 7.6-1.7"/></svg>',
    download: '<svg viewBox="0 0 24 24"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 18v2h16v-2"/></svg>',
    upload: '<svg viewBox="0 0 24 24"><path d="M12 15V3m0 0-4 4m4-4 4 4M4 18v2h16v-2"/></svg>',
    spark: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-3Z"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-9"/></svg>',
    nodrink: '<svg viewBox="0 0 24 24"><path d="M8 21h8M12 14v7M6 3h12l-1.5 6.5a4.5 4.5 0 0 1-9 0L6 3Z"/><path d="M4 4l16 16"/></svg>',
    nosmoke: '<svg viewBox="0 0 24 24"><path d="M2 16h14v3H2zM19 16h3v3h-3z"/><path d="M18 12c0-2 2-2 2-4M21 12c0-1.5 1-1.5 1-3"/><path d="M4 4l16 16"/></svg>',
    refresh: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/></svg>',
    layout: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
    palette: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1 0-4h4.5A4.5 4.5 0 0 0 12 3Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 14.5-4 16 0"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || '';
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.getAttribute('data-icon');
      if (ICONS[name]) el.innerHTML = ICONS[name];
    });
  }

  // ---------- Helpers ----------
  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmt(n, decimals = 0) {
    const val = Number(n) || 0;
    return val.toLocaleString('ru-RU', {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals
    });
  }

  function plural(n, one, few, many) {
    const abs = Math.abs(Math.round(n)) % 100;
    const n1 = abs % 10;
    if (abs > 10 && abs < 20) return many;
    if (n1 > 1 && n1 < 5) return few;
    if (n1 === 1) return one;
    return many;
  }

  const MONTHS_SHORT = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
  const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const DAYS_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

  function formatDateRu(dateStr) {
    const today = DB.todayStr();
    if (dateStr === today) {
      const d = DB.parseDateStr(dateStr);
      return `Сегодня, ${d.getDate()} ${MONTHS_GEN[d.getMonth()]}`;
    }
    if (dateStr === DB.addDays(today, -1)) return 'Вчера';
    if (dateStr === DB.addDays(today, 1)) return 'Завтра';
    const d = DB.parseDateStr(dateStr);
    return `${DAYS_SHORT[d.getDay()]}, ${d.getDate()} ${MONTHS_GEN[d.getMonth()]}`;
  }

  function formatShortDay(dateStr) {
    const d = DB.parseDateStr(dateStr);
    return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  const MEAL_TYPES = [
    { id: 'breakfast', label: 'Завтрак', emoji: '☀️' },
    { id: 'lunch', label: 'Обед', emoji: '🍽️' },
    { id: 'dinner', label: 'Ужин', emoji: '🌙' },
    { id: 'snack', label: 'Перекус', emoji: '⚡' }
  ];

  const I18N = window.LIMIT_I18N;
  const t = (k, fb) => (I18N ? I18N.t(k, fb) : (fb || k));

  const BASE_EXPENSE_CATS = [
    { id: 'food', labelKey: 'cat_food', label: 'Еда' },
    { id: 'drinks', labelKey: 'cat_drinks', label: 'Напитки / Кофе' },
    { id: 'digital', labelKey: 'cat_digital', label: 'Цифровые товары' },
    { id: 'transport', labelKey: 'cat_transport', label: 'Транспорт' },
    { id: 'home', labelKey: 'cat_home', label: 'Дом' },
    { id: 'fun', labelKey: 'cat_fun', label: 'Отдых' },
    { id: 'other', labelKey: 'cat_other', label: 'Разное' }
  ];

  function getAllExpenseCats() {
    const custom = Array.isArray(DB.state.settings.customExpenseCats) ? DB.state.settings.customExpenseCats : [];
    const base = BASE_EXPENSE_CATS.map((c) => ({ id: c.id, label: t(c.labelKey, c.label), custom: false }));
    return [...base, ...custom.map((c) => ({ id: c.id, label: c.label, custom: true }))];
  }

  function getMealMeta(id) {
    return MEAL_TYPES.find((m) => m.id === id) || MEAL_TYPES[3];
  }

  function getExpCatLabel(id) {
    const c = getAllExpenseCats().find((x) => x.id === id);
    return c ? c.label : t('cat_other', 'Разное');
  }

  function applyStaticTranslations() {
    const sideBtns = document.querySelectorAll('.side-nav-btn');
    const sideMap = { today: 'nav_today', food: 'nav_food', stats: 'nav_stats', profile: 'nav_profile', settings: 'nav_settings' };
    sideBtns.forEach((b) => {
      const k = sideMap[b.dataset.tab];
      const sp = b.querySelector('span:last-child');
      if (k && sp) sp.textContent = t(k);
    });
    const dockBtns = document.querySelectorAll('.dock-btn');
    const dockMap = { today: 'nav_today', food: 'nav_food_short', stats: 'nav_stats_short', settings: 'nav_settings_short' };
    dockBtns.forEach((b) => {
      const k = dockMap[b.dataset.tab];
      const sp = b.querySelector('span:last-child');
      if (k && sp) sp.textContent = t(k);
    });
    const saf = document.querySelector('#sideAddFoodBtn span:last-child');
    if (saf) saf.textContent = t('btn_add_food');
    const sae = document.querySelector('#sideAddExpenseBtn span:last-child');
    if (sae) sae.textContent = `${t('btn_expense')} ${DB.state.settings.currency || '₽'}`;
    const sh = document.querySelector('.side-hint');
    if (sh) sh.innerHTML = t('sidebar_hint');
    const jt = document.getElementById('jumpTodayBtn');
    if (jt) jt.textContent = t('today');
    document.documentElement.setAttribute('lang', I18N ? I18N.getLang() : 'ru');
  }

  function guessMealType() {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return 'breakfast';
    if (h >= 12 && h < 17) return 'lunch';
    if (h >= 17 && h < 23) return 'dinner';
    return 'snack';
  }

  // ---------- App State ----------
  const appState = {
    tab: 'today',
    date: DB.todayStr(),
    statsPeriod: 'week', // 'week' | 'month' | 'year' | 'all'
    statsChartMetric: 'kcal', // 'kcal' | 'macros' | 'money' | 'steps' | 'water'
    foodFilterMeal: 'all',
    deferredInstallPrompt: null,
    activeModalType: null,
    activePhotoCallback: null,
    cryptoCache: { data: [], updatedAt: 0, status: 'idle', error: '', currency: 'usd', coinsKey: '' },
    cryptoTimer: null,
    profileSearchResults: null
  };

  // ---------- Toasts ----------
  function toast(msg, type = 'ok') {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px) scale(0.95)';
      el.style.transition = '0.22s ease';
      setTimeout(() => el.remove(), 240);
    }, 2800);
  }

  // ---------- Telegram Mini App Integration ----------
  let tgInitialized = false;
  function getTG() {
    const wa = window.Telegram && window.Telegram.WebApp;
    if (!wa) return null;
    const isReal = (wa.initData && wa.initData.length > 0) || (wa.platform && wa.platform !== 'unknown');
    return isReal ? wa : null;
  }

  function haptic(type = 'light') {
    const tg = getTG();
    if (!tg || !tg.HapticFeedback) return;
    try {
      if (type === 'success' || type === 'error' || type === 'warning') {
        tg.HapticFeedback.notificationOccurred(type);
      } else {
        tg.HapticFeedback.impactOccurred(type);
      }
    } catch (_) {}
  }

  function syncTgBackButton() {
    const tg = getTG();
    if (!tg || !tg.BackButton) return;
    const hasModal = Boolean(appState.activeModalType) || !document.getElementById('lightbox').classList.contains('hidden');
    if (hasModal || appState.tab !== 'today') {
      try { tg.BackButton.show(); } catch (_) {}
    } else {
      try { tg.BackButton.hide(); } catch (_) {}
    }
  }

  function reportBotEvent(action) {
    try {
      const cfg = window.LIMIT_BOT_CONFIG || {};
      let base = String(cfg.apiUrl || '').trim().replace(/\/+$/, '');
      if (base === 'self') base = location.protocol.startsWith('http') ? location.origin : '';
      if (!base) return;
      const tg = getTG();
      const initData = tg && tg.initData ? String(tg.initData) : '';
      if (!initData) return;
      fetch(`${base}/api/log`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ initData, action: String(action || '').slice(0, 140) }),
        keepalive: true
      }).catch(() => {});
    } catch (_) {}
  }

  async function initTelegramApp() {
    const tg = getTG();
    if (!tg || tgInitialized) return;
    tgInitialized = true;
    document.body.classList.add('tg-app');
    try {
      tg.ready();
      tg.expand();
      if (typeof tg.setHeaderColor === 'function') tg.setHeaderColor('#060910');
      if (typeof tg.setBackgroundColor === 'function') tg.setBackgroundColor('#05070c');
      if (typeof tg.disableVerticalSwipes === 'function') tg.disableVerticalSwipes();
      if (tg.BackButton) {
        tg.BackButton.onClick(() => {
          if (!document.getElementById('lightbox').classList.contains('hidden')) closeLightbox();
          else if (appState.activeModalType) closeModal();
          else if (appState.tab !== 'today') setTab('today');
        });
      }
      syncTgBackButton();
    } catch (_) {}
    reportBotEvent('открыл приложение');
    await DB.initTelegramCloud();
    updateHeaderProfile();
  }

  window.LIMIT_ON_TG_LOAD = () => {
    initTelegramApp();
  };

  // ---------- Sync Badge ----------
  function updateSyncBadge(status) {
    const pill = document.getElementById('syncPill');
    const text = document.getElementById('syncPillText');
    const side = document.getElementById('sidebarSyncStatus');
    if (!pill || !text) return;
    pill.classList.remove('synced', 'error', 'tg-cloud');
    if (status === 'tg-cloud') {
      pill.classList.add('tg-cloud');
      text.textContent = 'Облако Telegram (ПК↔Android)';
      if (side) side.textContent = 'Облако Telegram';
    } else if (status === 'synced') {
      pill.classList.add('synced');
      text.textContent = 'Синхронизация ПК↔Android';
      if (side) side.textContent = 'Wi-Fi синхронизация';
    } else if (status === 'syncing') {
      text.textContent = 'Синхронизация...';
      if (side) side.textContent = 'Обновление...';
    } else if (status === 'error') {
      pill.classList.add('error');
      text.textContent = 'Нет связи, сохранено локально';
      if (side) side.textContent = 'Оффлайн-кеш';
    } else {
      text.textContent = 'Автономно (IndexedDB)';
      if (side) side.textContent = 'Локальное хранилище';
    }
  }

  // ---------- Modal & Lightbox ----------
  function openModal(title, html, type = 'generic') {
    appState.activeModalType = type;
    document.getElementById('modalTitle').textContent = title;
    const body = document.getElementById('modalBody');
    body.innerHTML = html;
    hydrateIcons(body);
    document.getElementById('modalBackdrop').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    syncTgBackButton();
  }

  function closeModal() {
    appState.activeModalType = null;
    appState.activePhotoCallback = null;
    document.getElementById('modalBackdrop').classList.add('hidden');
    document.getElementById('modalBody').innerHTML = '';
    document.body.style.overflow = '';
    syncTgBackButton();
  }

  function openLightbox(src, caption = '') {
    document.getElementById('lightboxImg').src = src;
    document.getElementById('lightboxCaption').textContent = caption;
    document.getElementById('lightbox').classList.remove('hidden');
    syncTgBackButton();
  }

  function closeLightbox() {
    document.getElementById('lightbox').classList.add('hidden');
    document.getElementById('lightboxImg').src = '';
    syncTgBackButton();
  }

  // ---------- Image Compression ----------
  function compressImageFile(file, maxSide = 960, quality = 0.72) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Не удалось прочитать файл'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Неподдерживаемый формат изображения'));
        img.onload = () => {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxSide || h > maxSide) {
            if (w >= h) {
              h = Math.round((h * maxSide) / w);
              w = maxSide;
            } else {
              w = Math.round((w * maxSide) / h);
              h = maxSide;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve({ dataUrl, width: w, height: h });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function hydrateEntryPhotos(root) {
    const imgs = root.querySelectorAll('img[data-photo-id]');
    for (const img of imgs) {
      const id = img.getAttribute('data-photo-id');
      const url = await DB.getPhotoUrl(id);
      if (url) {
        img.src = url;
        img.onclick = () => openLightbox(url, img.getAttribute('data-caption') || '');
      }
    }
  }

  function openValueInputModal({ title, label, value, type = 'number', min = 0, max = 1000000, step = 'any', unit = '', presets = [], extraCheckbox = null, onSave }) {
    const isNum = type === 'number';
    openModal(title, `
      <form class="form-stack" id="valInpForm">
        <div class="field">
          <label for="valInpField">${esc(label)}${unit ? ` (${esc(unit)})` : ''}</label>
          <input class="input ${isNum ? 'tabular' : ''}" id="valInpField" type="${isNum ? 'number' : 'text'}"
            ${isNum ? `min="${min}" max="${max}" step="${step}" inputmode="decimal"` : ''}
            value="${esc(value)}" required style="font-size:18px;font-weight:700" />
        </div>
        ${presets && presets.length ? `
          <div class="chips-wrap">
            ${presets.map((p) => `<button type="button" class="btn-chip accent" data-val-preset="${esc(p)}">${isNum ? fmt(p) : esc(p)}${unit ? ` ${esc(unit)}` : ''}</button>`).join('')}
          </div>` : ''}
        ${extraCheckbox ? `
          <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text-dim);cursor:pointer">
            <input type="checkbox" id="valInpExtra" ${extraCheckbox.checked ? 'checked' : ''} />
            ${esc(extraCheckbox.label)}
          </label>` : ''}
        <div style="display:flex;gap:8px">
          <button type="button" class="btn btn-glass" id="valInpCancel">${t('btn_cancel')}</button>
          <button type="submit" class="btn btn-primary btn-glow" style="flex:1">${t('btn_save')}</button>
        </div>
      </form>
    `, 'value');

    const inp = document.getElementById('valInpField');
    document.getElementById('valInpCancel').onclick = closeModal;
    document.querySelectorAll('[data-val-preset]').forEach((b) => {
      b.onclick = () => { inp.value = b.dataset.valPreset; };
    });
    document.getElementById('valInpForm').onsubmit = async (e) => {
      e.preventDefault();
      const extraChecked = extraCheckbox ? document.getElementById('valInpExtra').checked : false;
      const out = isNum ? Number(String(inp.value).replace(',', '.')) : inp.value;
      closeModal();
      await onSave(out, extraChecked);
    };
    setTimeout(() => { inp.focus(); inp.select(); }, 60);
  }

  function openKcalLimitModal() {
    const s = DB.state.settings;
    openValueInputModal({
      title: I18N.getLang() === 'en' ? 'Daily calorie norm' : 'Своя норма калорий',
      label: I18N.getLang() === 'en' ? 'Calories per day' : 'Сколько калорий в день',
      value: s.kcalLimit || 1600,
      type: 'number',
      min: 1,
      max: 25000,
      step: 1,
      unit: 'ккал',
      presets: [1200, 1400, 1600, 1800, 2000, 2200, 2500, 3000],
      extraCheckbox: {
        label: I18N.getLang() === 'en' ? 'Also auto-recalculate Protein/Fat/Carbs (30/30/40%)' : 'Заодно пересчитать норму Б/Ж/У (30/30/40%)',
        checked: false
      },
      onSave: async (val, recalcMacros) => {
        const v = Math.max(1, Math.round(Number(val) || 1600));
        const patch = { kcalLimit: v };
        if (recalcMacros) {
          patch.proteinTarget = Math.round((v * 0.30) / 4);
          patch.fatTarget = Math.round((v * 0.30) / 9);
          patch.carbTarget = Math.round((v * 0.40) / 4);
        }
        await DB.saveSettings(patch);
        haptic('success');
        toast(`Норма калорий: ${fmt(v)} ккал/день`);
        renderActiveView();
      }
    });
  }

  // ---------- Navigation & Header ----------
  // ---------- 9 Основных + 20 ДОП. ТЕМ + Dynamic Liquid Glass Controls ----------
  const THEMES = I18N.ALL_THEMES;

  // ---------- Универсальные ИИ-провайдеры (Gemini, DeepSeek, OpenAI, OpenRouter, Groq, Custom) ----------
  const AI_PROVIDERS = {
    gemini: {
      name: 'Gemini (Google)',
      vision: true,
      defaultModel: 'gemini-2.0-flash',
      placeholder: 'AIza...',
      hint: 'Поддерживает фото и текст. Ключ бесплатно в Google AI Studio.'
    },
    deepseek: {
      name: 'DeepSeek',
      vision: false,
      defaultModel: 'deepseek-chat',
      url: 'https://api.deepseek.com/chat/completions',
      placeholder: 'sk-...',
      hint: 'Очень дёшево и точно считает КБЖУ по названию/составу (обычный deepseek-chat — только текст, без фото).'
    },
    openai: {
      name: 'OpenAI (ChatGPT)',
      vision: true,
      defaultModel: 'gpt-4o-mini',
      url: 'https://api.openai.com/v1/chat/completions',
      placeholder: 'sk-proj-...',
      hint: 'Поддерживает фото блюд и текстовый расчёт КБЖУ.'
    },
    openrouter: {
      name: 'OpenRouter (все ИИ сразу)',
      vision: true,
      defaultModel: 'google/gemini-2.0-flash-exp:free',
      url: 'https://openrouter.ai/api/v1/chat/completions',
      placeholder: 'sk-or-v1-...',
      hint: '1 ключ для Gemini, Claude, DeepSeek, Llama, Qwen (много бесплатных моделей с :free!).'
    },
    groq: {
      name: 'Groq (сверхбыстрый)',
      vision: true,
      defaultModel: 'meta-llama/llama-4-scout-17b-16e-instruct',
      url: 'https://api.groq.com/openai/v1/chat/completions',
      placeholder: 'gsk_...',
      hint: 'Быстрый бесплатный тариф. Llama 4 Scout умеет фото + текст.'
    },
    custom: {
      name: 'Свой OpenAI-совместимый API',
      vision: true,
      defaultModel: 'llama3.2',
      url: 'http://localhost:11434/v1/chat/completions',
      placeholder: 'API ключ (или пусто для Ollama)',
      hint: 'Подходит для Ollama / LM Studio на ПК (0 ₽), Qwen, Mistral, Together, любого прокси.'
    }
  };

  function getAiConfig() {
    const s = DB.state.settings;
    const raw = s.aiConfig || {};
    const keys = { gemini: '', deepseek: '', openai: '', openrouter: '', groq: '', custom: '', ...(raw.keys || {}) };
    if (!keys.gemini && s.geminiKey) keys.gemini = s.geminiKey;
    const models = {};
    for (const [id, meta] of Object.entries(AI_PROVIDERS)) {
      models[id] = (raw.models && raw.models[id]) ? raw.models[id] : meta.defaultModel;
    }
    return {
      provider: AI_PROVIDERS[raw.provider] ? raw.provider : 'gemini',
      keys,
      models,
      customUrl: raw.customUrl || AI_PROVIDERS.custom.url
    };
  }

  function hasActiveAiKey() {
    const cfg = getAiConfig();
    if (cfg.provider === 'custom') return Boolean((cfg.customUrl || '').trim());
    return Boolean((cfg.keys[cfg.provider] || '').trim());
  }

  function extractJsonObject(rawText) {
    const cleaned = String(rawText || '').replace(/```json|```/gi, '').trim();
    const match = cleaned.match(/\{[\s\S]*\}/);
    return JSON.parse(match ? match[0] : cleaned);
  }

  async function callFoodAi({ mode = 'text', foodName = '', imageDataUrl = null }) {
    const cfg = getAiConfig();
    const prov = cfg.provider;
    const meta = AI_PROVIDERS[prov];
    const key = (cfg.keys[prov] || '').trim();
    const model = (cfg.models[prov] || meta.defaultModel).trim();

    if (prov !== 'custom' && !key) {
      throw new Error(`Сначала добавь API-ключ для ${meta.name} в Настройках`);
    }
    if (mode === 'photo' && !meta.vision) {
      throw new Error(`${meta.name} не поддерживает фото — нажми «КБЖУ по названию» или выбери Gemini / OpenRouter / OpenAI`);
    }

    const prompt = mode === 'photo'
      ? 'Определи еду на фото. Верни ТОЛЬКО валидный JSON без пояснений и без markdown: {"name":"название на русском","grams":число,"kcal100":число,"p100":число,"f100":число,"c100":число}'
      : `Оцени примерное КБЖУ на 100 г для еды: "${foodName}". Верни ТОЛЬКО валидный JSON без пояснений и без markdown: {"name":"точное название на русском","grams":типичная_порция_в_граммах,"kcal100":число,"p100":число,"f100":число,"c100":число}`;

    if (prov === 'gemini') {
      const parts = [{ text: prompt }];
      if (mode === 'photo' && imageDataUrl) {
        parts.push({ inline_data: { mime_type: 'image/jpeg', data: imageDataUrl.split(',')[1] } });
      }
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model || 'gemini-2.0-flash')}:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts }] })
        }
      );
      if (!resp.ok) throw new Error(`Gemini HTTP ${resp.status}`);
      const data = await resp.json();
      return extractJsonObject(data.candidates?.[0]?.content?.parts?.[0]?.text || '');
    }

    // OpenAI-совместимый формат: DeepSeek, OpenAI, OpenRouter, Groq, Custom (Ollama/LM Studio/Qwen/Mistral...)
    const endpoint = prov === 'custom' ? (cfg.customUrl || '').trim() : meta.url;
    const headers = { 'Content-Type': 'application/json' };
    if (key) headers.Authorization = `Bearer ${key}`;
    if (prov === 'openrouter') headers['X-Title'] = 'Limit Tracker';

    const content = mode === 'photo' && imageDataUrl
      ? [
          { type: 'text', text: prompt },
          { type: 'image_url', image_url: { url: imageDataUrl } }
        ]
      : prompt;

    const resp = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content }],
        temperature: 0.2
      })
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw new Error(`${meta.name} HTTP ${resp.status}${errText ? ': ' + errText.slice(0, 90) : ''}`);
    }
    const data = await resp.json();
    const txt = data.choices?.[0]?.message?.content || '';
    return extractJsonObject(txt);
  }

  function spawnThemeWave(color, ev) {
    if (DB.state.settings.animLevel === 'off') return;
    const wave = document.createElement('div');
    wave.className = 'theme-wave';
    wave.style.background = `radial-gradient(circle, ${color}, transparent 68%)`;
    const x = ev && ev.clientX ? ev.clientX : window.innerWidth / 2;
    const y = ev && ev.clientY ? ev.clientY : window.innerHeight / 3;
    wave.style.left = `${x}px`;
    wave.style.top = `${y}px`;
    document.body.appendChild(wave);
    setTimeout(() => wave.remove(), 660);
  }

  const TRACKER_COLORS = ['#5eead4', '#38bdf8', '#a855f7', '#ff3b5c', '#facc15', '#34d399', '#fb7185', '#fb923c'];

  const MOODS = [
    { id: 'fire', emo: '💪', label: 'Топ' },
    { id: 'happy', emo: '😄', label: 'Отлично' },
    { id: 'ok', emo: '😐', label: 'Норм' },
    { id: 'tired', emo: '😴', label: 'Устал' },
    { id: 'stress', emo: '🤯', label: 'Стресс' }
  ];

  const SLEEP_QUALITY = [
    { id: 'bad', label: 'Плохо' },
    { id: 'norm', label: 'Норм' },
    { id: 'good', label: 'Хорошо' },
    { id: 'top', label: 'Топ' }
  ];

  function applyVisualSettings(override) {
    const s = override || DB.state.settings;
    const root = document.documentElement;
    const themeMeta = I18N.findTheme(s.theme);
    const themeId = themeMeta.id;
    const isLight = themeMeta.mode === 'light';
    root.setAttribute('data-theme', themeId);
    root.setAttribute('data-mode', isLight ? 'light' : 'dark');
    root.setAttribute('data-anim', ['off', 'smooth', 'max'].includes(s.animLevel) ? s.animLevel : 'max');
    root.setAttribute('data-font', ['system', 'rounded', 'mono'].includes(s.fontStyle) ? s.fontStyle : 'system');
    root.setAttribute('data-density', ['compact', 'normal', 'spacious'].includes(s.density) ? s.density : 'normal');

    const gl = Math.max(0, Math.min(150, Number(s.glassLevel !== undefined ? s.glassLevel : 115)));
    const ratio = gl / 100;
    const orbLvl = Math.max(0, Math.min(150, Number(s.orbGlow !== undefined ? s.orbGlow : 105))) / 100;
    const radius = Math.max(14, Math.min(34, Number(s.cardRadius !== undefined ? s.cardRadius : 26)));

    root.style.setProperty('--glass-blur-px', `${Math.round(28 * ratio)}px`);
    root.style.setProperty('--glass-sat', `${Math.round(100 + 78 * ratio)}%`);
    root.style.setProperty('--glass-alpha', (0.04 + 0.085 * ratio).toFixed(3));
    root.style.setProperty('--glass-alpha-mid', (0.015 + 0.03 * ratio).toFixed(3));
    root.style.setProperty('--glass-alpha-bot', (0.025 + 0.055 * ratio).toFixed(3));
    root.style.setProperty('--glass-border-alpha', (0.06 + 0.115 * ratio).toFixed(3));
    root.style.setProperty('--glass-spec-alpha', (0.06 + 0.22 * ratio).toFixed(3));
    root.style.setProperty('--glass-sheen', (0.04 + 0.17 * ratio).toFixed(3));
    root.style.setProperty('--glass-orb-opacity', (0.58 * orbLvl).toFixed(2));
    root.style.setProperty('--r-xl', `${radius}px`);

    const acc = typeof s.customAccent === 'string' && /^#[0-9a-f]{6}$/i.test(s.customAccent) ? s.customAccent : '';
    if (acc) {
      const rHex = parseInt(acc.slice(1, 3), 16);
      const gHex = parseInt(acc.slice(3, 5), 16);
      const bHex = parseInt(acc.slice(5, 7), 16);
      const r2 = Math.min(255, Math.round(rHex * 0.72 + 255 * 0.28));
      const g2 = Math.min(255, Math.round(gHex * 0.72 + 255 * 0.28));
      const b2 = Math.min(255, Math.round(bHex * 0.72 + 255 * 0.28));
      root.style.setProperty('--accent', acc);
      root.style.setProperty('--accent-mint', acc);
      root.style.setProperty('--btn-grad', `linear-gradient(135deg, ${acc}, rgb(${r2},${g2},${b2}))`);
      root.style.setProperty('--nav-active-border', `rgba(${rHex},${gHex},${bHex},0.48)`);
      root.style.setProperty('--nav-active-bg', `rgba(${rHex},${gHex},${bHex},0.16)`);
    } else {
      ['--accent', '--accent-mint', '--btn-grad', '--nav-active-border', '--nav-active-bg'].forEach((k) => root.style.removeProperty(k));
    }

    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', themeMeta.meta);
    const cs = document.querySelector('meta[name="color-scheme"]');
    if (cs) cs.setAttribute('content', isLight ? 'light' : 'dark');

    const tg = getTG();
    if (tg) {
      try {
        if (typeof tg.setHeaderColor === 'function') tg.setHeaderColor(themeMeta.meta);
        if (typeof tg.setBackgroundColor === 'function') tg.setBackgroundColor(themeMeta.meta);
      } catch (_) {}
    }

    applyBackgroundPhoto(s);
  }

  async function applyBackgroundPhoto(override) {
    const s = override || DB.state.settings;
    const layer = document.getElementById('customBgLayer');
    const scrim = document.getElementById('customBgScrim');
    if (!layer || !scrim) return;
    if (!s.bgPhotoId) {
      layer.classList.remove('active');
      layer.style.backgroundImage = '';
      layer.style.opacity = '0';
      scrim.style.background = 'rgba(0,0,0,0)';
      return;
    }
    const url = await DB.getPhotoUrl(s.bgPhotoId);
    if (!url) {
      layer.classList.remove('active');
      layer.style.opacity = '0';
      scrim.style.background = 'rgba(0,0,0,0)';
      return;
    }
    const op = Math.max(0.05, Math.min(1, Number(s.bgOpacity !== undefined ? s.bgOpacity : 60) / 100));
    const bl = Math.max(0, Math.min(24, Number(s.bgBlur !== undefined ? s.bgBlur : 4)));
    const ov = Math.max(0, Math.min(0.85, Number(s.bgOverlay !== undefined ? s.bgOverlay : 42) / 100));
    const isLight = document.documentElement.getAttribute('data-mode') === 'light';
    layer.style.backgroundImage = `url("${url}")`;
    layer.style.filter = `blur(${bl}px)`;
    layer.style.opacity = String(op);
    layer.classList.add('active');
    scrim.style.background = isLight ? `rgba(255,255,255,${ov})` : `rgba(0,0,0,${ov})`;
  }

  function renderSwatchBtn(tObj, activeId) {
    return `
      <button type="button" class="theme-swatch ${activeId === tObj.id ? 'active' : ''}" data-pick-theme="${tObj.id}"
        style="background:${tObj.bg};color:${tObj.ink}">
        <div class="swatch-dots">
          ${tObj.dots.map((c) => `<span class="swatch-dot" style="background:${c}"></span>`).join('')}
        </div>
        <span class="swatch-name">${esc(I18N.themeName(tObj))}</span>
      </button>`;
  }

  function renderThemeControlsHtml(prefix = 'st') {
    const s = DB.state.settings;
    const lang = I18N.getLang();
    const gl = s.glassLevel !== undefined ? s.glassLevel : 115;
    const og = s.orbGlow !== undefined ? s.orbGlow : 105;
    const rad = s.cardRadius !== undefined ? s.cardRadius : 26;
    const anim = s.animLevel || 'max';
    const isExtraActive = I18N.EXTRA_THEMES.some((x) => x.id === s.theme);
    return `
      <div class="form-stack">
        <div class="field">
          <label>${t('set_lang')}</label>
          <div class="segmented" style="width:100%">
            <button type="button" class="seg-btn ${lang === 'ru' ? 'active' : ''}" style="flex:1" data-pick-lang="ru">🇷🇺 Русский</button>
            <button type="button" class="seg-btn ${lang === 'en' ? 'active' : ''}" style="flex:1" data-pick-lang="en">🇬🇧 English</button>
          </div>
        </div>

        <div class="theme-grid">
          ${I18N.MAIN_THEMES.map((x) => renderSwatchBtn(x, s.theme)).join('')}
        </div>

        <details class="extra-themes-details" ${isExtraActive ? 'open' : ''}>
          <summary class="extra-themes-summary">
            <span>${t('set_extra_themes')} (${I18N.EXTRA_THEMES.length})</span>
            <span>▾</span>
          </summary>
          <div class="theme-grid" style="margin-top:10px">
            ${I18N.EXTRA_THEMES.map((x) => renderSwatchBtn(x, s.theme)).join('')}
          </div>
        </details>

        <div class="divider"></div>

        <div class="range-row">
          <div class="range-meta"><span>${t('set_glass_lvl')}</span><strong id="${prefix}GlassVal" class="tabular">${gl}%</strong></div>
          <input type="range" class="range-slider" id="${prefix}GlassRange" min="0" max="150" step="5" value="${gl}" />
        </div>

        <div class="range-row">
          <div class="range-meta"><span>${t('set_orb_lvl')}</span><strong id="${prefix}OrbVal" class="tabular">${og}%</strong></div>
          <input type="range" class="range-slider" id="${prefix}OrbRange" min="0" max="150" step="5" value="${og}" />
        </div>

        <div class="range-row">
          <div class="range-meta"><span>${t('set_radius')}</span><strong id="${prefix}RadVal" class="tabular">${rad} px</strong></div>
          <input type="range" class="range-slider" id="${prefix}RadRange" min="14" max="34" step="1" value="${rad}" />
        </div>

        <div class="field">
          <label>${t('set_anim')}</label>
          <div class="segmented" style="width:100%">
            ${[['off', t('anim_off')], ['smooth', t('anim_smooth')], ['max', t('anim_max')]].map(([k, lbl]) => `
              <button type="button" class="seg-btn ${anim === k ? 'active' : ''}" style="flex:1" data-pick-anim="${k}">${lbl}</button>
            `).join('')}
          </div>
        </div>

        <div class="field">
          <label>${t('set_font')}</label>
          <div class="segmented" style="width:100%">
            ${[['system', lang === 'en' ? 'System' : 'Системный'], ['rounded', lang === 'en' ? 'Rounded' : 'Округлый'], ['mono', lang === 'en' ? 'Mono' : 'Моно']].map(([k, lbl]) => `
              <button type="button" class="seg-btn ${(s.fontStyle || 'system') === k ? 'active' : ''}" style="flex:1" data-pick-font="${k}">${lbl}</button>
            `).join('')}
          </div>
        </div>

        <div class="field">
          <label>${t('set_density')}</label>
          <div class="segmented" style="width:100%">
            ${[['compact', lang === 'en' ? 'Compact' : 'Компактно'], ['normal', lang === 'en' ? 'Normal' : 'Обычно'], ['spacious', lang === 'en' ? 'Spacious' : 'Просторно']].map(([k, lbl]) => `
              <button type="button" class="seg-btn ${(s.density || 'normal') === k ? 'active' : ''}" style="flex:1" data-pick-density="${k}">${lbl}</button>
            `).join('')}
          </div>
        </div>

        <div class="field">
          <label>${t('set_accent')}</label>
          <div class="accent-picker-row">
            <input type="color" class="accent-color-input" id="${prefix}AccentPicker" value="${/^#[0-9a-f]{6}$/i.test(s.customAccent || '') ? s.customAccent : '#5eead4'}" />
            <span class="tabular" id="${prefix}AccentHex" style="font-size:12.5px;color:var(--text-dim);flex:1">${s.customAccent ? esc(s.customAccent) : (lang === 'en' ? 'Theme auto' : 'Авто (от темы)')}</span>
            <button type="button" class="btn btn-glass btn-xs" id="${prefix}AccentReset">${lang === 'en' ? 'Auto' : 'Авто'}</button>
          </div>
        </div>

        <div class="toggle-row">
          <div class="toggle-text">
            <strong>${t('set_app_icon')}</strong>
            <span>${lang === 'en' ? 'Upload your own icon next to title & favicon' : 'Своя картинка рядом с «Лимит» / «Сегодня» и во вкладке'}</span>
          </div>
          <button type="button" class="btn btn-glass btn-xs" id="${prefix}AppIconBtn">${lang === 'en' ? 'Change' : 'Сменить'}</button>
        </div>

        <div class="toggle-row">
          <div class="toggle-text">
            <strong>${t('set_glare')}</strong>
            <span>${lang === 'en' ? 'Soft light reflection following mouse cursor' : 'Мягкий перелив света на стекле при наведении мыши'}</span>
          </div>
          <label class="switch">
            <input type="checkbox" id="${prefix}GlareToggle" ${s.glareEnabled !== false ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="divider"></div>

        <!-- Свой фон (картинка / обои) -->
        <div class="form-stack">
          <div style="font-size:13px;font-weight:700">${I18N.getLang() === 'en' ? 'Custom background image' : 'Свой фон (картинка / обои)'}</div>
          <div class="photo-box">
            <img id="${prefix}BgPrev" class="bg-upload-preview hidden" alt="Фон" />
            <div id="${prefix}BgPh" class="entry-thumb-placeholder" style="width:78px;height:52px">
              <span data-icon="image" style="width:22px;height:22px"></span>
            </div>
            <div class="photo-actions">
              <div class="photo-btns">
                <label class="btn btn-primary btn-xs" style="cursor:pointer">
                  <span>${I18N.getLang() === 'en' ? 'Upload image' : 'Загрузить фото'}</span>
                  <input type="file" id="${prefix}BgFileInp" accept="image/*" hidden />
                </label>
                <button type="button" class="btn btn-danger-soft btn-xs ${s.bgPhotoId ? '' : 'hidden'}" id="${prefix}BgRemoveBtn">${I18N.getLang() === 'en' ? 'Remove' : 'Удалить фон'}</button>
              </div>
              <div style="font-size:11px;color:var(--text-muted)">${I18N.getLang() === 'en' ? 'Shines through the liquid glass!' : 'Просвечивает сквозь жидкое стекло!'}</div>
            </div>
          </div>
          <div id="${prefix}BgSliders" class="${s.bgPhotoId ? 'form-stack' : 'hidden'}">
            <div class="range-row">
              <div class="range-meta"><span>Яркость фона</span><strong id="${prefix}BgOpVal" class="tabular">${s.bgOpacity !== undefined ? s.bgOpacity : 60}%</strong></div>
              <input type="range" class="range-slider" id="${prefix}BgOpRange" min="10" max="100" step="5" value="${s.bgOpacity !== undefined ? s.bgOpacity : 60}" />
            </div>
            <div class="range-row">
              <div class="range-meta"><span>Размытие фона</span><strong id="${prefix}BgBlurVal" class="tabular">${s.bgBlur !== undefined ? s.bgBlur : 4} px</strong></div>
              <input type="range" class="range-slider" id="${prefix}BgBlurRange" min="0" max="24" step="1" value="${s.bgBlur !== undefined ? s.bgBlur : 4}" />
            </div>
            <div class="range-row">
              <div class="range-meta"><span>Затемнение (читаемость)</span><strong id="${prefix}BgOvVal" class="tabular">${s.bgOverlay !== undefined ? s.bgOverlay : 42}%</strong></div>
              <input type="range" class="range-slider" id="${prefix}BgOvRange" min="0" max="85" step="5" value="${s.bgOverlay !== undefined ? s.bgOverlay : 42}" />
            </div>
          </div>
        </div>

        <button type="button" class="btn btn-glass btn-sm" id="${prefix}ResetLookBtn">${t('set_reset_look')}</button>
      </div>`;
  }

  function bindThemeControls(root, prefix = 'st', onResetOnly = null) {
    root.querySelectorAll('[data-pick-lang]').forEach((btn) => {
      btn.onclick = async () => {
        const lang = btn.dataset.pickLang;
        await DB.saveSettings({ lang });
        applyStaticTranslations();
        haptic('light');
        if (prefix === 'qt') openQuickThemeModal();
        renderActiveView();
        requestAnimationFrame(updateDockIndicator);
        toast(lang === 'en' ? 'Language switched to English' : 'Язык переключён на русский');
      };
    });

    root.querySelectorAll('[data-pick-theme]').forEach((btn) => {
      btn.onclick = (ev) => {
        const theme = btn.dataset.pickTheme;
        const meta = THEMES.find((t) => t.id === theme) || THEMES[0];
        // Обновляем класс БЕЗ перерисовки всего окна -> переключение плавное и мгновенное!
        document.querySelectorAll('[data-pick-theme]').forEach((b) => b.classList.toggle('active', b.dataset.pickTheme === theme));
        spawnThemeWave(meta.ripple, ev);
        applyVisualSettings({ ...DB.state.settings, theme });
        DB.saveSettings({ theme });
        haptic('light');
        if (appState.tab === 'stats') drawStatsChart(computeStats(appState.statsPeriod));
        updateDockIndicator();
      };
    });

    const gRange = root.querySelector(`#${prefix}GlassRange`);
    const gVal = root.querySelector(`#${prefix}GlassVal`);
    const oRange = root.querySelector(`#${prefix}OrbRange`);
    const oVal = root.querySelector(`#${prefix}OrbVal`);
    const rRange = root.querySelector(`#${prefix}RadRange`);
    const rVal = root.querySelector(`#${prefix}RadVal`);
    const glToggle = root.querySelector(`#${prefix}GlareToggle`);
    const resetBtn = root.querySelector(`#${prefix}ResetLookBtn`);

    // Custom Background Upload / Remove / Sliders
    const bgPrev = root.querySelector(`#${prefix}BgPrev`);
    const bgPh = root.querySelector(`#${prefix}BgPh`);
    const bgInp = root.querySelector(`#${prefix}BgFileInp`);
    const bgRem = root.querySelector(`#${prefix}BgRemoveBtn`);
    const bgSliders = root.querySelector(`#${prefix}BgSliders`);

    const syncBgPreview = async () => {
      const pid = DB.state.settings.bgPhotoId;
      if (!pid) {
        if (bgPrev) { bgPrev.classList.add('hidden'); bgPrev.src = ''; }
        if (bgPh) bgPh.classList.remove('hidden');
        if (bgRem) bgRem.classList.add('hidden');
        if (bgSliders) bgSliders.classList.add('hidden');
        return;
      }
      const url = await DB.getPhotoUrl(pid);
      if (url && bgPrev) {
        bgPrev.src = url;
        bgPrev.classList.remove('hidden');
        if (bgPh) bgPh.classList.add('hidden');
        if (bgRem) bgRem.classList.remove('hidden');
        if (bgSliders) bgSliders.classList.remove('hidden');
      }
    };
    syncBgPreview();

    if (bgInp) {
      bgInp.onchange = async (e) => {
        const file = e.target.files[0];
        if (!file || !file.type.startsWith('image/')) return;
        try {
          const oldId = DB.state.settings.bgPhotoId;
          const res = await compressImageFile(file, 1600, 0.78);
          const newId = await DB.savePhoto(res.dataUrl, res.width, res.height);
          if (oldId) await DB.deletePhoto(oldId);
          await DB.saveSettings({ bgPhotoId: newId });
          applyBackgroundPhoto();
          syncBgPreview();
          haptic('success');
          toast('Фон установлен!');
        } catch (err) {
          toast(err.message || 'Ошибка загрузки фона', 'danger');
        }
        e.target.value = '';
      };
    }

    if (bgRem) {
      bgRem.onclick = async () => {
        const oldId = DB.state.settings.bgPhotoId;
        await DB.saveSettings({ bgPhotoId: null });
        if (oldId) await DB.deletePhoto(oldId);
        applyBackgroundPhoto();
        syncBgPreview();
        haptic('warning');
        toast('Фон удалён', 'warn');
      };
    }

    const bindBgSlider = (id, valId, key, suf) => {
      const el = root.querySelector(`#${prefix}${id}`);
      const lbl = root.querySelector(`#${prefix}${valId}`);
      if (!el) return;
      el.oninput = () => {
        const v = Number(el.value);
        if (lbl) lbl.textContent = `${v}${suf}`;
        applyBackgroundPhoto({ ...DB.state.settings, [key]: v });
      };
      el.onchange = async () => {
        await DB.saveSettings({ [key]: Number(el.value) });
      };
    };
    bindBgSlider('BgOpRange', 'BgOpVal', 'bgOpacity', '%');
    bindBgSlider('BgBlurRange', 'BgBlurVal', 'bgBlur', ' px');
    bindBgSlider('BgOvRange', 'BgOvVal', 'bgOverlay', '%');

    const bindSlider = (inp, labelEl, key, suffix) => {
      if (!inp) return;
      inp.oninput = () => {
        const v = Number(inp.value);
        if (labelEl) labelEl.textContent = `${v}${suffix}`;
        applyVisualSettings({ ...DB.state.settings, [key]: v });
      };
      inp.onchange = async () => {
        await DB.saveSettings({ [key]: Number(inp.value) });
      };
    };
    bindSlider(gRange, gVal, 'glassLevel', '%');
    bindSlider(oRange, oVal, 'orbGlow', '%');
    bindSlider(rRange, rVal, 'cardRadius', ' px');

    root.querySelectorAll('[data-pick-anim]').forEach((b) => {
      b.onclick = () => {
        const animLevel = b.dataset.pickAnim;
        document.querySelectorAll('[data-pick-anim]').forEach((x) => x.classList.toggle('active', x.dataset.pickAnim === animLevel));
        applyVisualSettings({ ...DB.state.settings, animLevel });
        DB.saveSettings({ animLevel });
        haptic('light');
      };
    });

    root.querySelectorAll('[data-pick-font]').forEach((b) => {
      b.onclick = () => {
        const fontStyle = b.dataset.pickFont;
        document.querySelectorAll('[data-pick-font]').forEach((x) => x.classList.toggle('active', x.dataset.pickFont === fontStyle));
        applyVisualSettings({ ...DB.state.settings, fontStyle });
        DB.saveSettings({ fontStyle });
        haptic('light');
      };
    });

    root.querySelectorAll('[data-pick-density]').forEach((b) => {
      b.onclick = () => {
        const density = b.dataset.pickDensity;
        document.querySelectorAll('[data-pick-density]').forEach((x) => x.classList.toggle('active', x.dataset.pickDensity === density));
        applyVisualSettings({ ...DB.state.settings, density });
        DB.saveSettings({ density });
        haptic('light');
      };
    });

    const accPick = root.querySelector(`#${prefix}AccentPicker`);
    const accHex = root.querySelector(`#${prefix}AccentHex`);
    const accReset = root.querySelector(`#${prefix}AccentReset`);
    if (accPick) {
      accPick.oninput = () => {
        if (accHex) accHex.textContent = accPick.value;
        applyVisualSettings({ ...DB.state.settings, customAccent: accPick.value });
      };
      accPick.onchange = async () => {
        await DB.saveSettings({ customAccent: accPick.value });
        toast('Цвет акцента обновлён');
      };
    }
    if (accReset) {
      accReset.onclick = async () => {
        await DB.saveSettings({ customAccent: '' });
        if (accHex) accHex.textContent = I18N.getLang() === 'en' ? 'Theme auto' : 'Авто (от темы)';
        applyVisualSettings();
        toast('Цвет акцента сброшен на тему');
      };
    }

    const appIconBtn = root.querySelector(`#${prefix}AppIconBtn`);
    if (appIconBtn) appIconBtn.onclick = () => openAppIconModal();

    if (glToggle) {
      glToggle.onchange = () => {
        DB.saveSettings({ glareEnabled: glToggle.checked });
      };
    }

    if (resetBtn) {
      resetBtn.onclick = async () => {
        await DB.saveSettings({ glassLevel: 115, orbGlow: 105, cardRadius: 26, animLevel: 'max', glareEnabled: true, fontStyle: 'system', density: 'normal', customAccent: '' });
        applyVisualSettings();
        toast('Эффекты стекла сброшены');
        if (onResetOnly) onResetOnly();
      };
    }
  }

  function openQuickThemeModal() {
    openModal('Темы и жидкое стекло', renderThemeControlsHtml('qt'), 'theme');
    bindThemeControls(document.getElementById('modalBody'), 'qt', () => openQuickThemeModal());
  }

  // ---------- Скользящая капля-индикатор в нижнем доке ----------
  function updateDockIndicator() {
    const dock = document.getElementById('bottomDock');
    const indicator = document.getElementById('dockIndicator');
    if (!dock || !indicator) return;
    const activeBtn = dock.querySelector('.dock-btn.active');
    if (!activeBtn || dock.offsetWidth === 0) {
      indicator.style.opacity = '0';
      return;
    }
    const dockRect = dock.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const left = btnRect.left - dockRect.left;
    indicator.style.opacity = '1';
    indicator.style.width = `${Math.round(btnRect.width)}px`;
    indicator.style.transform = `translateX(${Math.round(left)}px)`;
  }

  // ---------- Tab Titles ----------
  const TAB_TITLES = {
    today: 'Сегодня',
    food: 'Еда и КБЖУ',
    stats: 'Статистика',
    profile: 'Мой профиль',
    settings: 'Настройки и лимиты'
  };

  function setTab(tab) {
    appState.tab = tab;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${tab}`).classList.add('active');
    document.querySelectorAll('[data-tab]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-tab') === tab);
    });
    const titleKeys = { today: 'nav_today', food: 'nav_food', stats: 'nav_stats', profile: 'nav_profile', settings: 'nav_settings' };
    document.getElementById('pageTitle').textContent = t(titleKeys[tab] || 'nav_today');
    document.getElementById('mobileHeaderTitle').textContent = tab === 'settings' ? t('nav_settings') : t(titleKeys[tab] || 'nav_today');
    const ds = document.getElementById('dateSwitcher');
    if (ds) ds.classList.toggle('hidden', tab === 'stats' || tab === 'settings' || tab === 'profile');
    haptic('light');
    requestAnimationFrame(updateDockIndicator);
    syncTgBackButton();
    if (tab === 'profile') reportBotEvent('открыл профиль');
    renderActiveView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateDateHeader() {
    const lbl = document.getElementById('currentDateLabel');
    const inp = document.getElementById('datePickerInput');
    const jump = document.getElementById('jumpTodayBtn');
    if (lbl) lbl.textContent = formatDateRu(appState.date);
    if (inp) inp.value = appState.date;
    if (jump) jump.classList.toggle('hidden', appState.date === DB.todayStr());
  }

  function renderActiveView() {
    updateDateHeader();
    if (appState.tab === 'today') renderTodayView();
    else if (appState.tab === 'food') renderFoodView();
    else if (appState.tab === 'stats') renderStatsView();
    else if (appState.tab === 'profile') renderProfileView();
    else if (appState.tab === 'settings') renderSettingsView();
  }

  // ---------- Combined Food Database Search ----------
  function getAllFoods() {
    const custom = DB.state.customFoods.map((f) => ({ ...f, custom: true }));
    const builtIn = (window.LIMIT_FOODS || []).map((f) => ({ ...f, custom: false }));
    return [...custom, ...builtIn];
  }

  function searchFoods(query) {
    const q = query.trim().toLowerCase();
    const all = getAllFoods();
    if (!q) {
      // Recent foods first
      const seen = new Set();
      const recent = [];
      [...DB.state.entries]
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
        .forEach((e) => {
          const key = e.name.toLowerCase();
          if (seen.has(key)) return;
          seen.add(key);
          recent.push({ name: e.name, category: 'Недавнее', kcal: e.kcal100, p: e.p100, f: e.f100, c: e.c100 });
        });
      return [...recent.slice(0, 6), ...DB.state.customFoods.slice(0, 6), ...all.slice(0, 12)].slice(0, 20);
    }

    const tokens = q.split(/\s+/).filter(Boolean);
    const scored = [];
    for (const f of all) {
      const hay = `${f.name} ${f.aliases || ''} ${f.category || ''}`.toLowerCase();
      if (!tokens.every((t) => hay.includes(t))) continue;
      const nameLow = f.name.toLowerCase();
      let score = 10;
      if (nameLow === q) score = 100;
      else if (nameLow.startsWith(q)) score = 70;
      else if (nameLow.includes(q)) score = 45;
      if (f.custom) score += 8;
      scored.push({ f, score });
    }
    scored.sort((a, b) => b.score - a.score || a.f.name.localeCompare(b.f.name, 'ru'));
    return scored.slice(0, 40).map((x) => x.f);
  }

  // ---------- Render: Entry Row ----------
  function renderEntryHtml(e) {
    const m = getMealMeta(e.mealType);
    const thumb = e.photoId
      ? `<img class="entry-thumb" data-photo-id="${esc(e.photoId)}" data-caption="${esc(e.name)} · ${e.grams} г · ${e.kcal} ккал" alt="${esc(e.name)}" />`
      : `<div class="entry-thumb-placeholder" title="${esc(m.label)}">${m.emoji}</div>`;
    const overBadge = e.overrideOverLimit
      ? '<span class="pill pill-danger" style="padding:1px 6px;font-size:10px">сверх</span>'
      : '';
    return `
      <div class="entry-item">
        ${thumb}
        <div class="entry-body">
          <div class="entry-name" title="${esc(e.name)}">
            <span>${esc(e.name)}</span>
            ${overBadge}
          </div>
          <div class="entry-sub tabular">
            <span>${e.grams} г</span>
            <span>·</span>
            <span class="macro-dot-p">Б ${fmt(e.p, 1)}</span>
            <span class="macro-dot-f">Ж ${fmt(e.f, 1)}</span>
            <span class="macro-dot-c">У ${fmt(e.c, 1)}</span>
            ${e.time ? `<span>· ${esc(e.time)}</span>` : ''}
          </div>
        </div>
        <div class="entry-right">
          <div class="entry-kcal tabular">${fmt(e.kcal)} <small style="color:var(--text-muted);font-weight:500">ккал</small></div>
          <div class="entry-actions">
            <button class="icon-btn" data-copy-entry="${esc(e.id)}" title="Повторить на сегодня" aria-label="Повторить">
              <span data-icon="copy"></span>
            </button>
            <button class="icon-btn" data-edit-entry="${esc(e.id)}" title="Изменить" aria-label="Изменить">
              <span data-icon="edit"></span>
            </button>
            <button class="icon-btn" data-del-entry="${esc(e.id)}" title="Удалить" aria-label="Удалить">
              <span data-icon="trash"></span>
            </button>
          </div>
        </div>
      </div>`;
  }

  function bindEntryActions(root) {
    root.querySelectorAll('[data-edit-entry]').forEach((btn) => {
      btn.onclick = () => {
        const entry = DB.state.entries.find((e) => e.id === btn.dataset.editEntry);
        if (entry) openFoodModal({ entry });
      };
    });
    root.querySelectorAll('[data-del-entry]').forEach((btn) => {
      btn.onclick = async () => {
        const id = btn.dataset.delEntry;
        await DB.deleteEntry(id);
        toast('Запись удалена', 'warn');
        renderActiveView();
      };
    });
    root.querySelectorAll('[data-copy-entry]').forEach((btn) => {
      btn.onclick = async () => {
        const entry = DB.state.entries.find((e) => e.id === btn.dataset.copyEntry);
        if (!entry) return;
        const targetDate = DB.todayStr();
        const s = DB.state.settings;
        const sum = DB.getDaySummary(targetDate);
        if (s.hardKcalBlock && sum.kcal + entry.kcal > s.kcalLimit) {
          toast(`Лимит ${fmt(s.kcalLimit)} ккал на сегодня: нужно ${fmt(sum.kcal + entry.kcal)}. Открой окно редактирования, чтобы урезать граммы.`, 'danger');
          openFoodModal({
            prefill: { ...entry, id: undefined, date: targetDate, overrideOverLimit: false },
            mealType: entry.mealType
          });
          return;
        }
        await DB.saveEntry({
          date: targetDate,
          time: DB.nowTimeStr(),
          mealType: entry.mealType,
          name: entry.name,
          grams: entry.grams,
          kcal100: entry.kcal100,
          p100: entry.p100,
          f100: entry.f100,
          c100: entry.c100,
          kcal: entry.kcal,
          p: entry.p,
          f: entry.f,
          c: entry.c,
          photoId: entry.photoId || null,
          overrideOverLimit: false
        });
        toast(`Скопировано в сегодня (+${entry.kcal} ккал)`);
        renderActiveView();
      };
    });
  }

  // ---------- View 1: Today Dashboard ----------
  function renderTodayView() {
    const view = document.getElementById('view-today');
    const s = DB.state.settings;
    const d = DB.getDaySummary(appState.date);
    const cur = s.currency || '₽';

    // Calorie ring math
    const limit = Math.max(1, Number(s.kcalLimit) || 1600);
    const pct = d.kcal / limit;
    const isOver = d.kcal > limit;
    const isWarn = !isOver && pct >= 0.85;
    const remain = limit - d.kcal;
    const r = 86;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - Math.min(1, pct));
    const gradId = isOver ? 'ringGradOver' : (isWarn ? 'ringGradWarn' : 'ringGradOk');

    const statusPill = isOver
      ? `<button type="button" class="pill pill-danger editable-meta" id="heroLimitPill" title="Нажми, чтобы изменить норму калорий"><span data-icon="lock" style="width:13px;height:13px"></span>Перебор +${fmt(Math.abs(remain))} ккал</button>`
      : isWarn
        ? `<button type="button" class="pill pill-warn editable-meta" id="heroLimitPill" title="Нажми, чтобы изменить норму калорий">Почти лимит · ${fmt(remain)} ост.</button>`
        : `<button type="button" class="pill pill-ok editable-meta" id="heroLimitPill" title="Нажми, чтобы изменить норму калорий"><span data-icon="shield" style="width:13px;height:13px"></span>Лимит ${fmt(limit)} ккал ✎</button>`;

    // Money
    const mLimit = Math.max(1, Number(s.moneyLimit) || 1500);
    const mOver = d.money > mLimit;
    const mPct = Math.min(100, (d.money / mLimit) * 100);

    // Steps
    const sGoal = Math.max(1, Number(s.stepsGoal) || 10000);
    const sPct = Math.min(100, (d.steps / sGoal) * 100);
    const estKm = (d.steps * 0.00075).toFixed(1);
    const estBurn = Math.round(d.steps * 0.04);

    // Water
    const wGoal = Math.max(1, Number(s.waterGoal) || 2000);
    const wPct = Math.min(100, (d.water / wGoal) * 100);

    // Sleep
    const slGoal = Math.max(1, Number(s.sleepGoal) || 8);
    const slVal = Number(d.sleep) || 0;
    const slPct = Math.min(100, (slVal / slGoal) * 100);
    const slStreak = DB.getSleepStreak(slGoal);

    const sc = { water: true, money: true, steps: true, sleep: true, health: true, tables: true, music: true, crypto: true, savings: true, plans: true, goals: true, habits: true, custom: true, mood: true, weekSummary: true, meals: true, ...(s.showCards || {}) };
    const recentMeals = [...d.entries].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    const recentExp = d.expenses.slice(0, 3);

    view.innerHTML = `
      <div class="today-top-bar">
        <span class="today-tip">${t('tip_inline')}</span>
        <button class="btn btn-glass btn-xs" id="customizeTodayBtn">
          <span data-icon="layout" style="width:14px;height:14px"></span>
          <span>${t('btn_customize')}</span>
        </button>
      </div>
      <div class="bento-today">
        <!-- Hero Calorie & Macros Card -->
        <article class="glass card hero-card ${isOver ? 'over-limit' : ''}">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge badge-food" data-icon="flame"></span>
              <span>${t('card_kcal')}</span>
            </h2>
            ${statusPill}
          </div>

          <div class="hero-layout">
            <div class="ring-wrap">
              <svg class="ring-svg" viewBox="0 0 200 200" aria-label="Прогресс калорий">
                <circle class="ring-track" cx="100" cy="100" r="${r}" />
                <circle class="ring-progress" cx="100" cy="100" r="${r}"
                  stroke="url(#${gradId})"
                  stroke-dasharray="${circ}"
                  stroke-dashoffset="${offset}" />
              </svg>
              <div class="ring-center tabular">
                <div class="ring-kicker">${isOver ? 'Сверх лимита' : 'Осталось'}</div>
                <div class="ring-value ${isOver ? 'over' : ''}">${isOver ? '+' : ''}${fmt(Math.abs(remain))}</div>
                <div class="ring-sub">ккал · ${Math.round(pct * 100)}% нормы</div>
              </div>
            </div>

            <div class="hero-side">
              <div class="hero-metrics-row tabular">
                <div class="mini-stat">
                  <div class="mini-stat-label">Съедено</div>
                  <div class="mini-stat-val">${fmt(d.kcal)}</div>
                </div>
                <div class="mini-stat editable-box" id="heroLimitBox" title="Нажми, чтобы изменить дневной лимит ккал">
                  <div class="mini-stat-label">Лимит ✎</div>
                  <div class="mini-stat-val">${fmt(limit)}</div>
                </div>
                <div class="mini-stat editable-box" id="heroGuardBox" title="Нажми, чтобы переключить жёсткую/мягкую защиту">
                  <div class="mini-stat-label">Защита ↻</div>
                  <div class="mini-stat-val" style="color:${s.hardKcalBlock ? 'var(--accent-mint)' : 'var(--text-muted)'};font-size:14px">${s.hardKcalBlock ? 'Жёсткая' : 'Мягкая'}</div>
                </div>
              </div>

              <div class="macros-list tabular">
                <div class="macro-row">
                  <span class="macro-label" style="color:#7dd3fc">${t('macro_p')}</span>
                  <div class="macro-bar"><div class="macro-fill p" style="width:${Math.min(100, (d.p / Math.max(1, s.proteinTarget)) * 100)}%"></div></div>
                  <button type="button" class="macro-val editable-meta" data-macro-edit="proteinTarget" title="Изменить норму белков"><strong>${fmt(d.p, 1)}</strong> / ${fmt(s.proteinTarget)} г</button>
                </div>
                <div class="macro-row">
                  <span class="macro-label" style="color:#fcd34d">${t('macro_f')}</span>
                  <div class="macro-bar"><div class="macro-fill f" style="width:${Math.min(100, (d.f / Math.max(1, s.fatTarget)) * 100)}%"></div></div>
                  <button type="button" class="macro-val editable-meta" data-macro-edit="fatTarget" title="Изменить норму жиров"><strong>${fmt(d.f, 1)}</strong> / ${fmt(s.fatTarget)} г</button>
                </div>
                <div class="macro-row">
                  <span class="macro-label" style="color:#6ee7b7">${t('macro_c')}</span>
                  <div class="macro-bar"><div class="macro-fill c" style="width:${Math.min(100, (d.c / Math.max(1, s.carbTarget)) * 100)}%"></div></div>
                  <button type="button" class="macro-val editable-meta" data-macro-edit="carbTarget" title="Изменить норму углеводов"><strong>${fmt(d.c, 1)}</strong> / ${fmt(s.carbTarget)} г</button>
                </div>
              </div>

              <div class="hero-actions">
                <button class="btn btn-primary btn-glow" id="heroAddFoodBtn">
                  <span class="nav-ico" data-icon="plus"></span>
                  <span>${t('btn_add_food')}</span>
                </button>
                <button class="btn btn-glass" id="heroPhotoFoodBtn" title="Загрузить фото блюда">
                  <span class="nav-ico" data-icon="camera"></span>
                  <span>${t('btn_photo')}</span>
                </button>
              </div>
            </div>
          </div>
        </article>

        <!-- Water Card -->
        ${sc.water ? `
        <article class="glass card water-card">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge badge-water" data-icon="water"></span>
              <span>${t('card_water')}</span>
            </h2>
            <span class="pill ${d.water >= wGoal ? 'pill-ok' : 'pill-neutral'} tabular">${Math.round((d.water / wGoal) * 100)}%</span>
          </div>
          <div class="water-visual">
            <div class="water-vessel" aria-hidden="true">
              <div class="water-liquid" style="height:${wPct}%"></div>
            </div>
            <div style="flex:1;min-width:0">
              <div id="waterValueSlot">
                <button type="button" class="big-number tabular editable-val" id="waterInlineTrigger" title="Нажми, чтобы ввести точный объём мл">
                  <span>${fmt(d.water)}</span><small>мл</small>
                  <span class="edit-pen" data-icon="edit"></span>
                </button>
              </div>
              <div class="card-meta tabular" style="margin-top:6px">
                <button type="button" class="editable-meta" id="waterGoalTrigger" title="Изменить цель воды">Цель: ${fmt(wGoal)} мл</button>
                <span>${d.water >= wGoal ? 'Выполнено' : `-${fmt(wGoal - d.water)} мл`}</span>
              </div>
            </div>
          </div>
          <div class="quick-row">
            <button class="btn-chip water" data-water-add="200">+200</button>
            <button class="btn-chip water" data-water-add="250">+250</button>
            <button class="btn-chip water" data-water-add="330">+330</button>
            <button class="btn-chip water" data-water-add="500">+500</button>
            <button class="btn-chip accent" id="waterCustomBtn">Ввести</button>
            ${d.water > 0 ? '<button class="btn-chip" data-water-add="-250" title="Убрать 250 мл">−250</button>' : ''}
          </div>
        </article>` : ''}

        <!-- Money Card -->
        ${sc.money ? `
        <article class="glass card money-card">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge badge-money" data-icon="wallet"></span>
              <span>${t('card_money')}</span>
            </h2>
            <span class="pill ${mOver ? 'pill-danger' : 'pill-ok'} tabular">${mOver ? `+${fmt(d.money - mLimit)} ${cur}` : `ост. ${fmt(mLimit - d.money)} ${cur}`}</span>
          </div>
          <div id="moneyValueSlot">
            <button type="button" class="big-number tabular editable-val" id="moneyInlineTrigger" title="Нажми, чтобы сразу вписать сумму за сегодня">
              <span>${fmt(d.money)}</span><small>${esc(cur)}</small>
              <span class="edit-pen" data-icon="edit"></span>
            </button>
          </div>
          <div class="progress-track">
            <div class="progress-fill money ${mOver ? 'over' : ''}" style="width:${mPct}%"></div>
          </div>
          <div class="card-meta tabular">
            <button type="button" class="editable-meta" id="moneyGoalTrigger" title="Изменить дневной лимит расходов">Лимит: ${fmt(mLimit)} ${esc(cur)}/день</button>
            <span>${d.expenses.length} ${plural(d.expenses.length, 'трата', 'траты', 'трат')}</span>
          </div>
          <div class="quick-row">
            <button class="btn-chip money" data-exp-quick="150">+150 ${esc(cur)}</button>
            <button class="btn-chip money" data-exp-quick="300">+300 ${esc(cur)}</button>
            <button class="btn-chip money" data-exp-quick="500">+500 ${esc(cur)}</button>
            <button class="btn-chip accent" id="addExpenseBtn">+ ${t('btn_expense')}</button>
            <button class="btn-chip" id="moneyAddGoalBtn" title="Финансовая цель с фото">🎯 ${I18N.getLang() === 'en' ? 'Goal' : 'Цель'}</button>
          </div>
          ${recentExp.length ? `
            <div class="mini-list">
              ${recentExp.map((x) => `
                <div class="mini-item">
                  <div class="mini-item-left">
                    <span class="cat-tag">${esc(getExpCatLabel(x.category))}</span>
                    <span class="mini-item-title">${esc(x.note || getExpCatLabel(x.category))}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:4px">
                    <strong class="tabular" style="color:var(--money)">${fmt(x.amount)} ${esc(cur)}</strong>
                    <button class="icon-btn" style="width:24px;height:24px" data-del-exp="${esc(x.id)}" title="Удалить трату">
                      <span data-icon="close" style="width:13px;height:13px"></span>
                    </button>
                  </div>
                </div>
              `).join('')}
              ${d.expenses.length > 3 ? `<button class="btn btn-glass btn-xs" id="showAllExpBtn">Все траты дня (${d.expenses.length})</button>` : ''}
            </div>
          ` : ''}
        </article>` : ''}

        <!-- Steps Card -->
        ${sc.steps ? `
        <article class="glass card steps-card">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge badge-steps" data-icon="steps"></span>
              <span>${t('card_steps')}</span>
            </h2>
            <span class="pill ${d.steps >= sGoal ? 'pill-ok' : 'pill-neutral'} tabular">${Math.round((d.steps / sGoal) * 100)}%</span>
          </div>
          <div id="stepsValueSlot">
            <button type="button" class="big-number tabular editable-val" id="stepsInlineTrigger" title="Нажми, чтобы сразу вписать точное число шагов">
              <span>${fmt(d.steps)}</span><small>шагов</small>
              <span class="edit-pen" data-icon="edit"></span>
            </button>
          </div>
          <div class="progress-track">
            <div class="progress-fill steps" style="width:${sPct}%"></div>
          </div>
          <div class="card-meta tabular">
            <button type="button" class="editable-meta" id="stepsGoalTrigger" title="Изменить цель шагов">Цель: ${fmt(sGoal)}</button>
            <span>≈ ${estKm} км · ~${fmt(estBurn)} ккал</span>
          </div>
          <div class="quick-row">
            <button class="btn-chip steps" data-steps-add="500">+500</button>
            <button class="btn-chip steps" data-steps-add="1000">+1 000</button>
            <button class="btn-chip steps" data-steps-add="2500">+2 500</button>
            <button class="btn-chip accent" id="stepsSetBtn">Точно</button>
          </div>
          <div style="font-size:11px;color:var(--text-muted);margin-top:8px">
            Оценка дистанции и расхода — приблизительная (лимит еды не увеличивает).
          </div>
        </article>` : ''}

        <!-- Quick Stats / Average Teaser Card -->
        ${sc.weekSummary ? `
        <article class="glass card quick-log-card">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge" data-icon="chart" style="color:var(--accent-indigo);background:rgba(129,140,248,0.14);border-color:rgba(129,140,248,0.28)"></span>
              <span>${t('card_week')}</span>
            </h2>
            <button class="btn btn-glass btn-xs" id="goStatsBtn">Подробнее</button>
          </div>
          ${renderQuickWeekSummaryHtml()}
        </article>` : ''}

        <!-- Финансовые цели (копилка) с фото прямо на главной -->
        ${sc.savings ? renderSavingsGoalsSectionHtml(cur) : ''}

        <!-- Здоровье: вес, сахар, давление, пульс, талия, ИМТ -->
        ${sc.health ? renderHealthCardHtml(d) : ''}

        <!-- Таблицы на неделю по дням + План тренировок в зале -->
        ${sc.tables ? renderWeeklyTablesSectionHtml() : ''}

        <!-- Музыка: свои треки + SoundCloud / Spotify / Яндекс Музыка / VK Музыка -->
        ${sc.music ? renderMusicSectionHtml() : ''}

        <!-- Plans & Goals for the Day (1. 2. 3.) -->
        ${sc.plans || sc.goals ? `
        <div class="plans-goals-grid">
          ${sc.plans ? renderChecklistCardHtml('plans', d) : ''}
          ${sc.goals ? renderChecklistCardHtml('goals', d) : ''}
        </div>` : ''}

        <!-- Sleep Card -->
        ${sc.sleep ? `
        <article class="glass card sleep-card" style="grid-column: 1 / -1">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge badge-sleep" data-icon="moon"></span>
              <span>${t('card_sleep')}</span>
              ${slStreak > 0 ? `<span class="pill pill-ok tabular" style="font-size:10.5px;padding:2px 8px">🔥 ${slStreak} дн.</span>` : ''}
            </h2>
            <div style="display:flex;align-items:center;gap:6px">
              <span class="pill ${slVal >= slGoal ? 'pill-ok' : 'pill-neutral'} tabular">${Math.round((slVal / slGoal) * 100)}%</span>
              <button class="btn btn-glass btn-xs" id="sleepCalcBtn">Лёг / Встал</button>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">
            <div style="min-width:160px;flex:1">
              <div id="sleepValueSlot">
                <button type="button" class="big-number tabular editable-val" id="sleepInlineTrigger" title="Нажми, чтобы ввести часы сна">
                  <span>${fmt(slVal, 2)}</span><small>ч</small>
                  <span class="edit-pen" data-icon="edit"></span>
                </button>
              </div>
              <div class="progress-track" style="margin:10px 0 6px">
                <div class="progress-fill sleep" style="width:${slPct}%"></div>
              </div>
              <div class="card-meta tabular">
                <button type="button" class="editable-meta" id="sleepGoalTrigger" title="Изменить цель сна">Цель: ${fmt(slGoal, 1)} ч</button>
                <span>${d.bedTime && d.wakeTime ? `${esc(d.bedTime)} → ${esc(d.wakeTime)}` : (slVal >= slGoal ? 'Выспался!' : `ещё ${fmt(slGoal - slVal, 1)} ч`)}</span>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;min-width:210px">
              <div class="quick-row" style="margin-top:0">
                <button class="btn-chip sleep" data-sleep-add="0.5">+0.5 ч</button>
                <button class="btn-chip sleep" data-sleep-add="1">+1 ч</button>
                <button class="btn-chip" data-sleep-set="6">6 ч</button>
                <button class="btn-chip" data-sleep-set="7">7 ч</button>
                <button class="btn-chip" data-sleep-set="8">8 ч</button>
                <button class="btn-chip" data-sleep-set="9">9 ч</button>
              </div>
              <div class="quick-row" style="margin-top:0">
                <span style="font-size:11.5px;color:var(--text-muted);align-self:center;margin-right:2px">Качество:</span>
                ${SLEEP_QUALITY.map((q) => `
                  <button class="btn-chip ${d.sleepQuality === q.id ? 'active' : ''}" style="min-height:28px;font-size:11.5px" data-sleep-q="${q.id}">${q.label}</button>
                `).join('')}
              </div>
            </div>
          </div>
        </article>` : ''}

        <!-- Custom Categories with Photos & Goals -->
        ${sc.custom ? renderCustomTrackersSectionHtml(d) : ''}

        <!-- Alcohol & Nicotine Free Counters -->
        ${sc.habits && (s.alcoholEnabled !== false || s.nicotineEnabled !== false) ? renderHabitsCardHtml() : ''}

        <!-- Mood & Day Note -->
        ${sc.mood ? `
        <article class="glass card mood-card">
          <div class="card-head" style="margin-bottom:10px">
            <h2 class="card-title">
              <span class="dot-badge" data-icon="spark" style="color:var(--accent-mint)"></span>
              <span>${t('card_mood')}</span>
            </h2>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px">
            <div class="mood-row">
              ${MOODS.map((m) => `
                <button type="button" class="mood-btn ${d.mood === m.id ? 'active' : ''}" data-mood-pick="${m.id}">
                  <span class="emo">${m.emo}</span>
                  <span>${m.label}</span>
                </button>
              `).join('')}
            </div>
            <div style="display:flex;gap:8px">
              <input class="input" id="dayNoteInput" placeholder="Коротко о дне: самочувствие, победы, мысли..." value="${esc(d.note || '')}" style="min-height:40px" />
              <button type="button" class="btn btn-glass btn-sm" id="saveDayNoteBtn" style="min-height:40px">Сохранить</button>
            </div>
          </div>
        </article>` : ''}

        <!-- Today's Meals Preview -->
        ${sc.meals ? `
        <article class="glass card today-meals-card">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge badge-food" data-icon="utensils"></span>
              <span>${t('card_meals')} (${d.entries.length})</span>
            </h2>
            <div style="display:flex;gap:8px">
              <button class="btn btn-glass btn-sm" id="openFoodTabBtn">Весь дневник</button>
              <button class="btn btn-primary btn-sm" id="mealsAddFoodBtn">
                <span data-icon="plus" style="width:15px;height:15px"></span>
                <span>Еда</span>
              </button>
            </div>
          </div>
          ${recentMeals.length ? `
            <div class="entry-list">
              ${recentMeals.map(renderEntryHtml).join('')}
            </div>
          ` : `
            <div class="empty-state">
              <div class="empty-state-ico" data-icon="utensils"></div>
              Пока ничего не записано. Нажми «Добавить еду», введи продукт и граммы — КБЖУ посчитается само, а защита не даст перескочить ${fmt(limit)} ккал.
            </div>
          `}
        </article>` : ''}
        ${sc.crypto ? renderCryptoSectionHtml() : ''}
      </div>`;

    hydrateIcons(view);
    bindEntryActions(view);
    hydrateEntryPhotos(view);

    document.getElementById('customizeTodayBtn').onclick = () => openCustomizeScreenModal();
    document.getElementById('heroAddFoodBtn').onclick = () => openFoodModal();
    document.getElementById('heroPhotoFoodBtn').onclick = () => openFoodModal({ openCamera: true });

    // Редактирование нормы калорий и БЖУ прямо на главной (и через пилюлю, и через плитку)
    const heroLimitPill = document.getElementById('heroLimitPill');
    if (heroLimitPill) heroLimitPill.onclick = () => openKcalLimitModal();
    document.getElementById('heroLimitBox').onclick = () => openKcalLimitModal();

    view.querySelectorAll('[data-macro-edit]').forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.macroEdit;
        const labels = { proteinTarget: ['Норма белков', 'г', [80, 100, 120, 140, 160, 180]], fatTarget: ['Норма жиров', 'г', [40, 50, 60, 70, 80, 90]], carbTarget: ['Норма углеводов', 'г', [100, 130, 160, 200, 250, 300]] };
        const [title, unit, presets] = labels[key];
        openValueInputModal({
          title,
          label: `${title} в день`,
          value: s[key] || 0,
          type: 'number',
          min: 0,
          max: 1500,
          step: 1,
          unit,
          presets,
          onSave: async (val) => {
            await DB.saveSettings({ [key]: Math.max(0, Math.round(Number(val) || 0)) });
            haptic('success');
            toast(`${title}: ${fmt(Math.round(Number(val) || 0))} ${unit}`);
            renderTodayView();
          }
        });
      };
    });

    document.getElementById('heroGuardBox').onclick = async () => {
      const next = !s.hardKcalBlock;
      await DB.saveSettings({ hardKcalBlock: next });
      haptic('light');
      toast(next ? 'Жёсткая защита лимита ВКЛ' : 'Мягкое предупреждение (без блокировки)', next ? 'ok' : 'warn');
      renderTodayView();
    };

    const bindInlineSlot = (triggerId, slotId, currentVal, placeholder, onSave) => {
      const trig = document.getElementById(triggerId);
      const slot = document.getElementById(slotId);
      if (!trig || !slot) return;
      trig.onclick = () => {
        slot.innerHTML = `
          <div class="inline-edit-wrap">
            <input class="inline-edit-input tabular" type="number" min="0" inputmode="numeric" value="${currentVal}" placeholder="${placeholder}" />
            <button type="button" class="inline-edit-btn ok" title="Сохранить">✓</button>
            <button type="button" class="inline-edit-btn cancel" title="Отмена">✕</button>
          </div>`;
        const inp = slot.querySelector('input');
        const okBtn = slot.querySelector('.ok');
        const cancelBtn = slot.querySelector('.cancel');
        let done = false;
        const finish = async (commit) => {
          if (done) return;
          done = true;
          if (commit) {
            await onSave(Math.max(0, Math.round(Number(inp.value) || 0)));
            haptic('success');
          }
          renderTodayView();
        };
        inp.focus();
        inp.select();
        okBtn.onclick = () => finish(true);
        cancelBtn.onclick = () => finish(false);
        inp.onkeydown = (e) => {
          if (e.key === 'Enter') finish(true);
          if (e.key === 'Escape') finish(false);
        };
      };
    };

    const bindInlineGoal = (btnId, label, currentVal, minVal, onSave, unit = '', presets = []) => {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.onclick = () => {
        openValueInputModal({
          title: label,
          label,
          value: currentVal,
          type: 'number',
          min: minVal,
          max: 10000000,
          step: 'any',
          unit,
          presets,
          onSave: async (num) => {
            if (Number.isNaN(num) || num < minVal) return;
            await onSave(unit === 'ч' ? Math.round(num * 100) / 100 : Math.round(num));
            haptic('success');
            renderTodayView();
          }
        });
      };
    };

    // Money inline edit
    bindInlineSlot('moneyInlineTrigger', 'moneyValueSlot', d.money, 'Сумма ₽', async (val) => {
      await DB.setExactMoneyForDate(appState.date, val, 'Введено вручную');
      toast(`Потрачено за день: ${fmt(val)} ${cur}`);
    });
    bindInlineGoal('moneyGoalTrigger', `Дневной лимит расходов`, mLimit, 0, async (val) => {
      await DB.saveSettings({ moneyLimit: val });
      toast(`Лимит расходов: ${fmt(val)} ${cur}/день`);
    }, cur, [500, 1000, 1500, 2000, 3000, 5000]);

    // Steps inline edit
    bindInlineSlot('stepsInlineTrigger', 'stepsValueSlot', d.steps, 'Шаги', async (val) => {
      await DB.saveDay(appState.date, { steps: val });
      toast(`Шаги обновлены: ${fmt(val)}`);
    });
    bindInlineGoal('stepsGoalTrigger', 'Цель шагов в день', sGoal, 1, async (val) => {
      await DB.saveSettings({ stepsGoal: val });
      toast(`Цель шагов: ${fmt(val)}`);
    }, 'шаг.', [5000, 7500, 10000, 12000, 15000]);

    // Water inline edit
    bindInlineSlot('waterInlineTrigger', 'waterValueSlot', d.water, 'Мл воды', async (val) => {
      await DB.saveDay(appState.date, { water: val });
      toast(`Вода: ${fmt(val)} мл`);
    });
    bindInlineGoal('waterGoalTrigger', 'Цель воды в день', wGoal, 1, async (val) => {
      await DB.saveSettings({ waterGoal: val });
      toast(`Цель воды: ${fmt(val)} мл`);
    }, 'мл', [1500, 2000, 2500, 3000, 3500]);

    // Sleep inline edit & controls (supports decimals like 7.5)
    const sleepTrig = document.getElementById('sleepInlineTrigger');
    const sleepSlot = document.getElementById('sleepValueSlot');
    if (sleepTrig && sleepSlot) {
      sleepTrig.onclick = () => {
        sleepSlot.innerHTML = `
          <div class="inline-edit-wrap">
            <input class="inline-edit-input tabular" type="number" min="0" max="24" step="0.25" inputmode="decimal" value="${slVal}" placeholder="Часы" />
            <button type="button" class="inline-edit-btn ok" title="Сохранить">✓</button>
            <button type="button" class="inline-edit-btn cancel" title="Отмена">✕</button>
          </div>`;
        const inp = sleepSlot.querySelector('input');
        let done = false;
        const finish = async (commit) => {
          if (done) return;
          done = true;
          if (commit) {
            const v = Math.max(0, Math.min(24, Number(inp.value) || 0));
            await DB.saveDay(appState.date, { sleep: v });
            haptic('success');
            toast(`Сон: ${fmt(v, 2)} ч`);
          }
          renderTodayView();
        };
        inp.focus(); inp.select();
        sleepSlot.querySelector('.ok').onclick = () => finish(true);
        sleepSlot.querySelector('.cancel').onclick = () => finish(false);
        inp.onkeydown = (e) => { if (e.key === 'Enter') finish(true); if (e.key === 'Escape') finish(false); };
      };
    }
    bindInlineGoal('sleepGoalTrigger', 'Цель сна в день', slGoal, 0.5, async (val) => {
      await DB.saveSettings({ sleepGoal: Math.min(24, val) });
      toast(`Цель сна: ${Math.min(24, val)} ч`);
    }, 'ч', [6, 7, 7.5, 8, 8.5, 9]);
    const sleepCalcBtn = document.getElementById('sleepCalcBtn');
    if (sleepCalcBtn) sleepCalcBtn.onclick = () => openSleepCalcModal();
    view.querySelectorAll('[data-sleep-add]').forEach((b) => {
      b.onclick = async () => {
        const curSleep = Number(DB.getDay(appState.date).sleep) || 0;
        const next = Math.min(24, Math.round((curSleep + Number(b.dataset.sleepAdd)) * 100) / 100);
        await DB.saveDay(appState.date, { sleep: next });
        haptic('light');
        toast(`Сон: ${fmt(next, 2)} ч`);
        renderTodayView();
      };
    });
    view.querySelectorAll('[data-sleep-set]').forEach((b) => {
      b.onclick = async () => {
        const next = Number(b.dataset.sleepSet);
        await DB.saveDay(appState.date, { sleep: next });
        haptic('light');
        toast(`Сон: ${fmt(next, 1)} ч`);
        renderTodayView();
      };
    });
    view.querySelectorAll('[data-sleep-q]').forEach((b) => {
      b.onclick = async () => {
        await DB.saveDay(appState.date, { sleepQuality: b.dataset.sleepQ });
        haptic('light');
        renderTodayView();
      };
    });

    // Custom trackers actions
    const addCtBtn = document.getElementById('addCustomTrackerBtn');
    if (addCtBtn) addCtBtn.onclick = () => openCustomTrackerModal();
    view.querySelectorAll('[data-ct-edit]').forEach((b) => {
      b.onclick = () => {
        const tr = DB.state.customTrackers.find((x) => x.id === b.dataset.ctEdit);
        if (tr) openCustomTrackerModal(tr);
      };
    });
    view.querySelectorAll('[data-ct-add]').forEach((b) => {
      b.onclick = async () => {
        const id = b.dataset.ctAdd;
        const delta = Number(b.dataset.ctDelta);
        await DB.addCustomValue(appState.date, id, delta);
        haptic('light');
        renderTodayView();
      };
    });
    view.querySelectorAll('[data-ct-val]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.ctVal;
        const slot = document.getElementById(`ctSlot_${id}`);
        const tr = DB.state.customTrackers.find((x) => x.id === id);
        if (!slot || !tr) return;
        const curVal = Number((DB.getDay(appState.date).custom || {})[id]) || 0;
        slot.innerHTML = `
          <div class="inline-edit-wrap">
            <input class="inline-edit-input tabular" type="number" min="0" step="any" inputmode="decimal" value="${curVal}" />
            <button type="button" class="inline-edit-btn ok">✓</button>
            <button type="button" class="inline-edit-btn cancel">✕</button>
          </div>`;
        const inp = slot.querySelector('input');
        let done = false;
        const finish = async (commit) => {
          if (done) return;
          done = true;
          if (commit) {
            await DB.setCustomValue(appState.date, id, Number(inp.value) || 0);
            haptic('success');
            toast(`${tr.name}: ${fmt(Number(inp.value) || 0, 2)} ${tr.unit}`);
          }
          renderTodayView();
        };
        inp.focus(); inp.select();
        slot.querySelector('.ok').onclick = () => finish(true);
        slot.querySelector('.cancel').onclick = () => finish(false);
        inp.onkeydown = (e) => { if (e.key === 'Enter') finish(true); if (e.key === 'Escape') finish(false); };
      };
    });
    // Hydrate atmospheric blurred photo backgrounds on custom tracker cards
    view.querySelectorAll('[data-ct-bg-photo]').forEach(async (bgEl) => {
      const url = await DB.getPhotoUrl(bgEl.dataset.ctBgPhoto);
      if (url) bgEl.style.backgroundImage = `url("${url}")`;
    });

    // Mood & Day Note
    view.querySelectorAll('[data-mood-pick]').forEach((b) => {
      b.onclick = async () => {
        await DB.saveDay(appState.date, { mood: b.dataset.moodPick });
        haptic('light');
        renderTodayView();
      };
    });
    const saveNoteBtn = document.getElementById('saveDayNoteBtn');
    if (saveNoteBtn) {
      saveNoteBtn.onclick = async () => {
        const note = document.getElementById('dayNoteInput').value.trim();
        await DB.saveDay(appState.date, { note });
        haptic('success');
        toast('Заметка дня сохранена!');
      };
    }

    // Plans & Goals numbered checklists
    bindChecklistCard(view, 'plans');
    bindChecklistCard(view, 'goals');

    // Health, Weekly Tables, Music & Live Crypto
    bindHealthCard(view, d);
    bindWeeklyTables(view);
    bindMusicSection(view);
    if (sc.crypto) bindCryptoSection(view);

    // Habit buttons
    view.querySelectorAll('[data-habit-edit]').forEach((b) => {
      b.onclick = () => openHabitModal(b.dataset.habitEdit);
    });
    view.querySelectorAll('[data-habit-reset]').forEach((b) => {
      b.onclick = async () => {
        const kind = b.dataset.habitReset;
        const label = kind === 'alcohol' ? 'без алкоголя' : 'без никотина';
        if (!confirm(`Сбросить счётчик дней ${label} на 0? Прошлый результат сохранится как рекорд.`)) return;
        await DB.resetHabit(kind);
        haptic('warning');
        toast(`Счётчик «${label}» сброшен на 0 — начнём заново!`, 'warn');
        renderTodayView();
      };
    });

    const mealsAddBtn = document.getElementById('mealsAddFoodBtn');
    if (mealsAddBtn) mealsAddBtn.onclick = () => openFoodModal();
    const openFoodTab = document.getElementById('openFoodTabBtn');
    if (openFoodTab) openFoodTab.onclick = () => setTab('food');
    const goStats = document.getElementById('goStatsBtn');
    if (goStats) goStats.onclick = () => setTab('stats');
    const addExpBtn = document.getElementById('addExpenseBtn');
    if (addExpBtn) addExpBtn.onclick = () => openExpenseModal();
    const moneyGoalBtn = document.getElementById('moneyAddGoalBtn');
    if (moneyGoalBtn) moneyGoalBtn.onclick = () => openSavingsGoalModal();
    const newSavBtn = document.getElementById('newSavingsGoalBtn');
    if (newSavBtn) newSavBtn.onclick = () => openSavingsGoalModal();
    const cfgSavBtn = document.getElementById('configSavingsBtn');
    if (cfgSavBtn) cfgSavBtn.onclick = () => openCustomizeScreenModal();
    view.querySelectorAll('[data-sg-edit]').forEach((b) => {
      b.onclick = () => {
        const g = (DB.state.savingsGoals || []).find((x) => x.id === b.dataset.sgEdit);
        if (g) openSavingsGoalModal(g);
      };
    });
    view.querySelectorAll('[data-sg-add]').forEach((b) => {
      b.onclick = async () => {
        await DB.addToSavingsGoal(b.dataset.sgAdd, Number(b.dataset.sgDelta));
        haptic('light');
        toast(`+${fmt(Number(b.dataset.sgDelta))} ${cur}`);
        renderTodayView();
      };
    });
    view.querySelectorAll('[data-sg-set]').forEach((b) => {
      b.onclick = () => {
        const g = (DB.state.savingsGoals || []).find((x) => x.id === b.dataset.sgSet);
        if (!g) return;
        openValueInputModal({
          title: g.name,
          label: `Сколько уже накоплено`,
          value: g.saved || 0,
          type: 'number',
          min: 0,
          max: 100000000,
          step: 100,
          unit: cur,
          presets: [0, 1000, 5000, 10000, g.target],
          onSave: async (val) => {
            await DB.saveSavingsGoal({ ...g, saved: Math.max(0, Math.round(Number(val) || 0)) });
            haptic('success');
            renderTodayView();
          }
        });
      };
    });
    const stepsSetBtn = document.getElementById('stepsSetBtn');
    if (stepsSetBtn) stepsSetBtn.onclick = () => document.getElementById('stepsInlineTrigger')?.click();
    const waterCustomBtn = document.getElementById('waterCustomBtn');
    if (waterCustomBtn) waterCustomBtn.onclick = () => document.getElementById('waterInlineTrigger')?.click();
    const showAllExp = document.getElementById('showAllExpBtn');
    if (showAllExp) showAllExp.onclick = () => openExpensesListModal();

    view.querySelectorAll('[data-water-add]').forEach((b) => {
      b.onclick = async () => {
        const delta = Number(b.dataset.waterAdd);
        await DB.addWater(appState.date, delta);
        reportBotEvent(`вода: ${delta > 0 ? '+' : ''}${delta} мл`);
        haptic('light');
        toast(delta > 0 ? `+${delta} мл воды` : `${delta} мл воды`);
        renderTodayView();
      };
    });

    view.querySelectorAll('[data-steps-add]').forEach((b) => {
      b.onclick = async () => {
        const delta = Number(b.dataset.stepsAdd);
        const curDay = DB.getDay(appState.date);
        await DB.saveDay(appState.date, { steps: (curDay.steps || 0) + delta });
        reportBotEvent(`шаги: +${delta}`);
        haptic('light');
        toast(`+${fmt(delta)} шагов`);
        renderTodayView();
      };
    });

    view.querySelectorAll('[data-exp-quick]').forEach((b) => {
      b.onclick = async () => {
        const amount = Number(b.dataset.expQuick);
        const s2 = DB.state.settings;
        const curSum = DB.getDaySummary(appState.date);
        if (s2.hardMoneyBlock && curSum.money + amount > s2.moneyLimit) {
          haptic('error');
          toast(`Лимит бюджета ${fmt(s2.moneyLimit)} ${cur}! Открой «+ Трата» для подробностей.`, 'danger');
          openExpenseModal({ amount });
          return;
        }
        await DB.saveExpense({
          date: appState.date,
          time: DB.nowTimeStr(),
          amount,
          category: 'food',
          note: 'Быстрая трата'
        });
        haptic('light');
        toast(`+${fmt(amount)} ${cur}`);
        renderTodayView();
      };
    });

    view.querySelectorAll('[data-del-exp]').forEach((b) => {
      b.onclick = async () => {
        await DB.deleteExpense(b.dataset.delExp);
        haptic('warning');
        toast('Трата удалена', 'warn');
        renderTodayView();
      };
    });
  }

  function nextMilestone(days) {
    const marks = [7, 14, 30, 60, 90, 180, 365, 730];
    return marks.find((m) => days < m) || Math.ceil((days + 1) / 365) * 365;
  }

  function renderChecklistCardHtml(field, d) {
    const isPlans = field === 'plans';
    const items = Array.isArray(d[field]) ? d[field] : [];
    const doneCount = items.filter((it) => it.done).length;
    const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;
    const prevDate = DB.addDays(appState.date, -1);
    const prevUndone = (DB.getDay(prevDate)[field] || []).filter((it) => !it.done).length;

    return `
      <article class="glass card" data-cl-card="${field}">
        <div class="card-head" style="margin-bottom:8px">
          <h2 class="card-title">
            <span class="dot-badge badge-${field}" data-icon="${isPlans ? 'check' : 'spark'}"></span>
            <span>${isPlans ? t('card_plans') : t('card_goals')}</span>
          </h2>
          <span class="pill ${items.length && doneCount === items.length ? 'pill-ok' : 'pill-neutral'} tabular">${doneCount} / ${items.length}</span>
        </div>
        ${items.length ? `
          <div class="progress-track" style="margin:4px 0 8px;height:7px">
            <div class="progress-fill ${isPlans ? 'steps' : 'money'}" style="width:${pct}%"></div>
          </div>` : ''}
        <div class="checklist-list">
          ${items.length ? items.map((it, idx) => `
            <div class="checklist-item ${it.done ? 'done' : ''}">
              <span class="checklist-num ${isPlans ? '' : 'goal'} tabular">${idx + 1}.</span>
              <button type="button" class="checklist-check" data-cl-toggle="${field}" data-cl-id="${esc(it.id)}" aria-label="Отметить">
                ${it.done ? '✓' : ''}
              </button>
              <span class="checklist-text" data-cl-edit="${field}" data-cl-id="${esc(it.id)}" title="Нажми, чтобы изменить">${esc(it.text)}</span>
              <button type="button" class="icon-btn" style="width:26px;height:26px" data-cl-del="${field}" data-cl-id="${esc(it.id)}" title="Удалить">
                <span data-icon="close" style="width:13px;height:13px"></span>
              </button>
            </div>
          `).join('') : `<div style="font-size:12.5px;color:var(--text-muted);padding:6px 2px">${isPlans ? 'Введи пункты на день (можно вставить сразу список с новой строки!).' : 'Запиши главные цели дня: 1, 2, 3...'}</div>`}
        </div>
        <div class="checklist-add-row">
          <input class="input" id="clInput_${field}" placeholder="${isPlans ? `${items.length + 1}. Что сделать...` : `${items.length + 1}. Цель на сегодня...`}" />
          <button type="button" class="btn btn-primary btn-sm" id="clAddBtn_${field}" style="min-height:40px;padding:0 14px">+</button>
        </div>
        ${prevUndone > 0 ? `
          <button type="button" class="btn btn-glass btn-xs" style="margin-top:8px" data-cl-carry="${field}">
            Перенести со вчера (${prevUndone})
          </button>` : ''}
      </article>`;
  }

  function bindChecklistCard(view, field) {
    const inp = document.getElementById(`clInput_${field}`);
    const addBtn = document.getElementById(`clAddBtn_${field}`);
    const doAdd = async () => {
      if (!inp) return;
      const val = inp.value.trim();
      if (!val) return;
      await DB.addChecklistItems(appState.date, field, val);
      haptic('light');
      renderTodayView();
      setTimeout(() => { document.getElementById(`clInput_${field}`)?.focus(); }, 20);
    };
    if (addBtn) addBtn.onclick = doAdd;
    if (inp) {
      inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); doAdd(); } };
      inp.onpaste = (e) => {
        const text = e.clipboardData?.getData('text') || '';
        if (text.includes('\n')) {
          e.preventDefault();
          DB.addChecklistItems(appState.date, field, text).then(() => {
            toast('Список добавлен по пунктам!');
            renderTodayView();
          });
        }
      };
    }
    view.querySelectorAll(`[data-cl-toggle="${field}"]`).forEach((b) => {
      b.onclick = async () => {
        await DB.toggleChecklistItem(appState.date, field, b.dataset.clId);
        haptic('success');
        renderTodayView();
      };
    });
    view.querySelectorAll(`[data-cl-del="${field}"]`).forEach((b) => {
      b.onclick = async () => {
        await DB.deleteChecklistItem(appState.date, field, b.dataset.clId);
        haptic('warning');
        renderTodayView();
      };
    });
    view.querySelectorAll(`[data-cl-edit="${field}"]`).forEach((el) => {
      el.onclick = () => {
        openValueInputModal({
          title: field === 'plans' ? t('card_plans') : t('card_goals'),
          label: 'Текст пункта',
          value: el.textContent,
          type: 'text',
          onSave: async (next) => {
            await DB.updateChecklistItem(appState.date, field, el.dataset.clId, next);
            renderTodayView();
          }
        });
      };
    });
    const carryBtn = view.querySelector(`[data-cl-carry="${field}"]`);
    if (carryBtn) {
      carryBtn.onclick = async () => {
        const added = await DB.carryOverChecklist(DB.addDays(appState.date, -1), appState.date, field);
        toast(added ? `Перенесено пунктов: ${added}` : 'Все эти пункты уже есть сегодня');
        renderTodayView();
      };
    }
  }

  function renderCustomTrackersSectionHtml(d) {
    const list = (DB.state.customTrackers || []).filter((t) => t.enabled !== false);
    const tilesHtml = list.map((t) => {
      const val = Number((d.custom && d.custom[t.id]) || 0);
      const goal = Number(t.goal) || 0;
      const isMax = t.mode === 'max';
      const pct = goal > 0 ? Math.min(100, (val / goal) * 100) : 0;
      const over = isMax && goal > 0 && val > goal;
      const met = !isMax && goal > 0 && val >= goal;
      const streak = DB.getTrackerStreak(t);
      const step1 = Number(t.step) || 1;
      const step2 = Math.round(step1 * 2 * 100) / 100;

      const badge = t.photoId
        ? `<img class="custom-tracker-avatar" data-photo-id="${esc(t.photoId)}" data-caption="${esc(t.name)}" alt="${esc(t.name)}" />`
        : `<div class="custom-tracker-emoji" style="border-color:${esc(t.color)}66">${esc(t.emoji || '⭐')}</div>`;

      const statusText = goal <= 0
        ? 'Без цели'
        : isMax
          ? (over ? `Перебор +${fmt(val - goal, 1)}` : `Лимит ${fmt(goal, 1)}`)
          : (met ? 'Цель взята!' : `${Math.round((val / goal) * 100)}%`);

      return `
        <div class="custom-tracker-tile" style="border-color:${over ? 'rgba(255,95,109,0.5)' : `${esc(t.color)}44`}">
          ${t.photoId && t.photoBg !== false ? `<div class="custom-tracker-bg" data-ct-bg-photo="${esc(t.photoId)}"></div>` : ''}
          <div class="custom-tracker-content">
            <div class="habit-head">
              <div style="display:flex;align-items:center;gap:9px;min-width:0">
                ${badge}
                <div style="min-width:0">
                  <div style="font-weight:700;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.name)}</div>
                  <div style="font-size:11px;color:var(--text-muted)">${isMax ? 'Не более' : 'Цель:'} ${goal > 0 ? `${fmt(goal, 1)} ${esc(t.unit)}` : 'своя'} ${streak > 0 ? `· 🔥 ${streak} дн.` : ''}</div>
                </div>
              </div>
              <button type="button" class="icon-btn" style="width:28px;height:28px" data-ct-edit="${esc(t.id)}" title="Изменить категорию">
                <span data-icon="edit" style="width:14px;height:14px"></span>
              </button>
            </div>
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px">
              <div id="ctSlot_${esc(t.id)}" style="flex:1;min-width:0">
                <button type="button" class="big-number tabular editable-val" data-ct-val="${esc(t.id)}" title="Нажми, чтобы ввести точное число">
                  <span style="color:${over ? '#ff6b7a' : esc(t.color)}">${fmt(val, 2)}</span><small>${esc(t.unit)}</small>
                  <span class="edit-pen" data-icon="edit"></span>
                </button>
              </div>
              <span class="pill ${over ? 'pill-danger' : (met ? 'pill-ok' : 'pill-neutral')} tabular" style="font-size:10.5px">${statusText}</span>
            </div>
            ${goal > 0 ? `
              <div class="progress-track" style="margin:2px 0;height:8px">
                <div class="progress-fill" style="width:${pct}%;background:${over ? 'linear-gradient(90deg,#ff5f6d,#f43f5e)' : esc(t.color)}"></div>
              </div>` : ''}
            <div class="habit-actions">
              <button type="button" class="btn-chip" data-ct-add="${esc(t.id)}" data-ct-delta="${step1}" style="border-color:${esc(t.color)}55">+${fmt(step1, 1)}</button>
              <button type="button" class="btn-chip" data-ct-add="${esc(t.id)}" data-ct-delta="${step2}">+${fmt(step2, 1)}</button>
              ${val > 0 ? `<button type="button" class="btn-chip" data-ct-add="${esc(t.id)}" data-ct-delta="${-step1}">−${fmt(step1, 1)}</button>` : ''}
            </div>
          </div>
        </div>`;
    }).join('');

    return `
      <article class="glass card custom-section-card">
        <div class="card-head">
          <h2 class="card-title">
            <span class="dot-badge" data-icon="layout" style="color:var(--accent)"></span>
            <span>${t('card_custom')} (${list.length})</span>
          </h2>
          <button class="btn btn-primary btn-xs" id="addCustomTrackerBtn">
            <span data-icon="plus" style="width:14px;height:14px"></span>
            <span>Добавить</span>
          </button>
        </div>
        ${list.length
          ? `<div class="custom-trackers-grid">${tilesHtml}</div>`
          : `<div class="empty-state" style="padding:16px">Создай любую свою категорию (отжимания, чтение, учёба, бег, кофе...) — можно поставить <strong>своё фото</strong>, цвет, единицу измерения и <strong>дневную цель</strong>!</div>`}
      </article>`;
  }

  function openSleepCalcModal() {
    const d = DB.getDay(appState.date);
    openModal('Калькулятор сна', `
      <form class="form-stack" id="sleepCalcForm">
        <div class="helper-box">
          Укажи, во сколько лёг и проснулся — я сам посчитаю точные часы сна. Полные циклы сна (по 90 мин): <strong>6 ч</strong>, <strong>7.5 ч</strong> или <strong>9 ч</strong>.
        </div>
        <div class="field-row">
          <div class="field">
            <label for="scBed">Лёг спать</label>
            <input class="input tabular" type="time" id="scBed" value="${esc(d.bedTime || '23:30')}" required />
          </div>
          <div class="field">
            <label for="scWake">Проснулся</label>
            <input class="input tabular" type="time" id="scWake" value="${esc(d.wakeTime || '07:30')}" required />
          </div>
        </div>
        <div class="preview-card tabular" style="text-align:center">
          <div style="font-size:12px;color:var(--text-muted)">Продолжительность сна</div>
          <div class="preview-kcal" id="scResult">8 ч</div>
        </div>
        <button type="submit" class="btn btn-primary btn-glow w-full">Сохранить сон</button>
      </form>
    `, 'sleep');

    const bed = document.getElementById('scBed');
    const wake = document.getElementById('scWake');
    const res = document.getElementById('scResult');
    const calc = () => {
      const [bh, bm] = (bed.value || '23:30').split(':').map(Number);
      const [wh, wm] = (wake.value || '07:30').split(':').map(Number);
      let mins = (wh * 60 + wm) - (bh * 60 + bm);
      if (mins <= 0) mins += 1440;
      const hrs = Math.round((mins / 60) * 100) / 100;
      res.textContent = `${fmt(hrs, 2)} ч (${Math.floor(mins / 60)}ч ${mins % 60}м)`;
      return hrs;
    };
    bed.oninput = calc; wake.oninput = calc; calc();
    document.getElementById('sleepCalcForm').onsubmit = async (e) => {
      e.preventDefault();
      const hrs = calc();
      await DB.saveDay(appState.date, { sleep: hrs, bedTime: bed.value, wakeTime: wake.value });
      haptic('success');
      closeModal();
      toast(`Сон сохранён: ${fmt(hrs, 2)} ч`);
      renderTodayView();
    };
  }

  function openCustomTrackerModal(existing = null) {
    const isEdit = Boolean(existing && existing.id);
    const tState = {
      name: existing ? existing.name : '',
      unit: existing ? existing.unit : 'раз',
      goal: existing ? existing.goal : 50,
      step: existing ? existing.step : 10,
      mode: existing ? existing.mode : 'min',
      color: existing ? existing.color : TRACKER_COLORS[1],
      emoji: existing ? existing.emoji : '⭐',
      photoId: existing ? existing.photoId : null,
      photoBg: existing ? (existing.photoBg !== false) : true,
      enabled: existing ? (existing.enabled !== false) : true,
      photoDataUrl: null,
      photoW: 0,
      photoH: 0,
      photoRemoved: false
    };

    openModal(isEdit ? 'Редактировать категорию' : 'Новая категория', `
      <form class="form-stack" id="ctForm">
        <div class="field-row">
          <div class="field" style="grid-column: span 2">
            <label for="ctName">Название категории</label>
            <input class="input" id="ctName" placeholder="Например: Отжимания, Чтение, Протеин, Бег..." value="${esc(tState.name)}" required />
          </div>
        </div>

        <div class="field-row-3">
          <div class="field">
            <label for="ctGoal">Цель / Лимит</label>
            <input class="input tabular" type="number" id="ctGoal" min="0" step="any" value="${tState.goal}" />
          </div>
          <div class="field">
            <label for="ctUnit">Единица</label>
            <input class="input" id="ctUnit" placeholder="раз, мин, стр" value="${esc(tState.unit)}" />
          </div>
          <div class="field">
            <label for="ctStep">Шаг кнопок</label>
            <input class="input tabular" type="number" id="ctStep" min="0.1" step="any" value="${tState.step}" />
          </div>
        </div>

        <div class="chips-scroll">
          ${[['раз', '10'], ['мин', '15'], ['стр', '20'], ['км', '1'], ['чаш', '1'], ['шт', '1'], ['г', '25']].map(([u, stp]) => `
            <button type="button" class="btn-chip" data-ct-preset-unit="${u}" data-ct-preset-step="${stp}">${u}</button>
          `).join('')}
        </div>

        <div class="field-row">
          <div class="field">
            <label for="ctMode">Тип цели</label>
            <select class="select" id="ctMode">
              <option value="min" ${tState.mode === 'min' ? 'selected' : ''}>Минимум (дойти до цели)</option>
              <option value="max" ${tState.mode === 'max' ? 'selected' : ''}>Максимум (не превысить)</option>
            </select>
          </div>
          <div class="field">
            <label for="ctEmoji">Эмодзи (если без фото)</label>
            <input class="input" id="ctEmoji" value="${esc(tState.emoji)}" maxlength="4" style="text-align:center;font-size:20px" />
          </div>
        </div>

        <div class="field">
          <label>Цвет акцента</label>
          <div class="color-dots-row">
            ${TRACKER_COLORS.map((c) => `
              <button type="button" class="color-dot-btn ${tState.color === c ? 'active' : ''}" data-ct-color="${c}" style="background:${c}" aria-label="${c}"></button>
            `).join('')}
          </div>
        </div>

        <div class="photo-box">
          <img id="ctPhotoPrev" class="photo-preview hidden" alt="Фото категории" />
          <div id="ctPhotoPh" class="entry-thumb-placeholder" style="width:68px;height:68px">
            <span data-icon="image" style="width:26px;height:26px"></span>
          </div>
          <div class="photo-actions">
            <div style="font-size:12.5px;font-weight:600">Своё фото для категории</div>
            <div class="photo-btns">
              <label class="btn btn-glass btn-xs" style="cursor:pointer">
                <span data-icon="camera" style="width:14px;height:14px"></span>
                <span>Камера</span>
                <input type="file" id="ctCamInp" accept="image/*" capture="environment" hidden />
              </label>
              <label class="btn btn-glass btn-xs" style="cursor:pointer">
                <span data-icon="image" style="width:14px;height:14px"></span>
                <span>Галерея</span>
                <input type="file" id="ctGalInp" accept="image/*" hidden />
              </label>
              <button type="button" class="btn btn-danger-soft btn-xs hidden" id="ctPhotoDelBtn">Убрать</button>
            </div>
            <label style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--text-dim);margin-top:2px;cursor:pointer">
              <input type="checkbox" id="ctPhotoBg" ${tState.photoBg ? 'checked' : ''} />
              Размытый фон из фото внутри стекла
            </label>
          </div>
        </div>

        <div class="helper-box">
          Фото сжимается и хранится локально на этом устройстве. В Telegram CloudStorage синхронизируются название, числа, цели и прогресс.
        </div>

        <div style="display:flex;gap:8px">
          ${isEdit ? `<button type="button" class="btn btn-danger-soft" id="ctDeleteBtn">Удалить</button>` : ''}
          <button type="submit" class="btn btn-primary btn-glow" style="flex:1">${isEdit ? 'Сохранить' : 'Создать категорию'}</button>
        </div>
      </form>
    `, 'food');

    const prev = document.getElementById('ctPhotoPrev');
    const ph = document.getElementById('ctPhotoPh');
    const delBtn = document.getElementById('ctPhotoDelBtn');
    const showPh = (url) => {
      if (url) { prev.src = url; prev.classList.remove('hidden'); ph.classList.add('hidden'); delBtn.classList.remove('hidden'); }
      else { prev.src = ''; prev.classList.add('hidden'); ph.classList.remove('hidden'); delBtn.classList.add('hidden'); }
    };
    if (tState.photoId) DB.getPhotoUrl(tState.photoId).then((u) => { if (u) showPh(u); });

    const handleFile = async (file) => {
      if (!file || !file.type.startsWith('image/')) return;
      try {
        const res = await compressImageFile(file);
        tState.photoDataUrl = res.dataUrl;
        tState.photoW = res.width;
        tState.photoH = res.height;
        tState.photoRemoved = false;
        showPh(res.dataUrl);
        toast('Фото выбрано');
      } catch (err) {
        toast(err.message || 'Ошибка фото', 'danger');
      }
    };
    appState.activePhotoCallback = handleFile;
    document.getElementById('ctCamInp').onchange = (e) => handleFile(e.target.files[0]);
    document.getElementById('ctGalInp').onchange = (e) => handleFile(e.target.files[0]);
    delBtn.onclick = () => { tState.photoDataUrl = null; tState.photoRemoved = true; showPh(null); };

    document.querySelectorAll('[data-ct-preset-unit]').forEach((b) => {
      b.onclick = () => {
        document.getElementById('ctUnit').value = b.dataset.ctPresetUnit;
        document.getElementById('ctStep').value = b.dataset.ctPresetStep;
      };
    });
    document.querySelectorAll('[data-ct-color]').forEach((b) => {
      b.onclick = () => {
        tState.color = b.dataset.ctColor;
        document.querySelectorAll('[data-ct-color]').forEach((x) => x.classList.toggle('active', x === b));
      };
    });

    const delTr = document.getElementById('ctDeleteBtn');
    if (delTr) {
      delTr.onclick = async () => {
        if (!confirm(`Удалить категорию «${existing.name}»?`)) return;
        await DB.deleteCustomTracker(existing.id);
        haptic('warning');
        closeModal();
        toast('Категория удалена', 'warn');
        renderActiveView();
      };
    }

    document.getElementById('ctForm').onsubmit = async (e) => {
      e.preventDefault();
      let photoId = tState.photoRemoved ? null : tState.photoId;
      if (tState.photoDataUrl) photoId = await DB.savePhoto(tState.photoDataUrl, tState.photoW, tState.photoH);
      await DB.saveCustomTracker({
        id: isEdit ? existing.id : undefined,
        createdAt: isEdit ? existing.createdAt : undefined,
        name: document.getElementById('ctName').value.trim(),
        goal: Number(document.getElementById('ctGoal').value) || 0,
        unit: document.getElementById('ctUnit').value.trim() || 'раз',
        step: Math.max(0.1, Number(document.getElementById('ctStep').value) || 1),
        mode: document.getElementById('ctMode').value,
        color: tState.color,
        emoji: document.getElementById('ctEmoji').value.trim() || '⭐',
        photoId,
        photoBg: document.getElementById('ctPhotoBg').checked,
        enabled: true
      });
      haptic('success');
      closeModal();
      toast(isEdit ? 'Категория обновлена!' : 'Новая категория добавлена!');
      renderActiveView();
    };
  }

  function renderHabitTileHtml(kind) {
    const s = DB.state.settings;
    const isAlc = kind === 'alcohol';
    const startDate = isAlc ? s.alcoholStartDate : s.nicotineStartDate;
    const days = DB.daysSince(startDate);
    const best = Math.max(days, isAlc ? (s.alcoholBest || 0) : (s.nicotineBest || 0));
    const goal = nextMilestone(days);
    const pct = Math.min(100, (days / goal) * 100);
    const title = isAlc ? 'Без алкоголя' : 'Без никотина';
    const ico = isAlc ? 'nodrink' : 'nosmoke';
    const startedLabel = startDate ? `с ${formatShortDay(startDate)}.${startDate.slice(0, 4)}` : 'нажми, чтобы задать';

    return `
      <div class="habit-tile ${kind}">
        <div class="habit-head">
          <div class="habit-label">
            <span class="dot-badge badge-${kind}" style="width:28px;height:28px;border-radius:9px;display:grid;place-items:center" data-icon="${ico}"></span>
            <span>${title}</span>
          </div>
          <span class="pill pill-neutral tabular">Рекорд: ${best} дн.</span>
        </div>
        <button type="button" class="habit-days tabular editable-val" data-habit-edit="${kind}" title="Нажми, чтобы указать число дней или дату старта">
          <span>${fmt(days)}</span><small>${plural(days, 'день', 'дня', 'дней')}</small>
          <span class="edit-pen" data-icon="edit"></span>
        </button>
        <div class="progress-track" style="margin:2px 0">
          <div class="progress-fill ${kind}" style="width:${pct}%"></div>
        </div>
        <div class="card-meta tabular">
          <span>${startedLabel}</span>
          <span>Цель: ${goal} дн.</span>
        </div>
        <div class="habit-actions">
          <button type="button" class="btn-chip accent" data-habit-edit="${kind}">Задать дни / дату</button>
          <button type="button" class="btn-chip" data-habit-reset="${kind}" style="color:#ff9aa3">Сброс (срыв)</button>
        </div>
      </div>`;
  }

  function renderHabitsCardHtml() {
    const s = DB.state.settings;
    return `
      <article class="glass card habits-card">
        <div class="card-head">
          <h2 class="card-title">
            <span class="dot-badge badge-nicotine" data-icon="shield"></span>
            <span>${t('card_habits')}</span>
          </h2>
          <span style="font-size:12px;color:var(--text-muted)">Считает автоматически каждый день</span>
        </div>
        <div class="habits-grid">
          ${s.alcoholEnabled !== false ? renderHabitTileHtml('alcohol') : ''}
          ${s.nicotineEnabled !== false ? renderHabitTileHtml('nicotine') : ''}
        </div>
      </article>`;
  }

  function openHabitModal(kind) {
    const s = DB.state.settings;
    const isAlc = kind === 'alcohol';
    const curStart = isAlc ? s.alcoholStartDate : s.nicotineStartDate;
    const curDays = DB.daysSince(curStart);
    const title = isAlc ? 'Дней без алкоголя' : 'Дней без никотина';

    openModal(title, `
      <form class="form-stack" id="habitForm">
        <div class="helper-box">
          Укажи <strong>сколько дней уже держишься</strong> (например, <code>0</code> если начинаешь сегодня, или <code>14</code> если уже 2 недели) — либо выбери точную дату старта.
        </div>
        <div class="field">
          <label for="hDays">Сколько дней сейчас</label>
          <input class="input tabular" type="number" id="hDays" min="0" max="36500" value="${curDays}" />
        </div>
        <div class="chips-scroll">
          ${[0, 1, 3, 7, 14, 30, 60, 90].map((v) => `<button type="button" class="btn-chip accent" data-h-days="${v}">${v} дн.</button>`).join('')}
        </div>
        <div class="field">
          <label for="hDate">Или дата отказа</label>
          <input class="input" type="date" id="hDate" max="${DB.todayStr()}" value="${curStart || DB.todayStr()}" />
        </div>
        <button type="submit" class="btn btn-primary btn-glow w-full">Сохранить</button>
      </form>
    `, 'habit');

    const hDays = document.getElementById('hDays');
    const hDate = document.getElementById('hDate');

    hDays.oninput = () => {
      const d = Math.max(0, Math.round(Number(hDays.value) || 0));
      hDate.value = DB.addDays(DB.todayStr(), -d);
    };
    hDate.oninput = () => {
      if (hDate.value) hDays.value = DB.daysSince(hDate.value);
    };
    document.querySelectorAll('[data-h-days]').forEach((b) => {
      b.onclick = () => {
        hDays.value = b.dataset.hDays;
        hDate.value = DB.addDays(DB.todayStr(), -Number(b.dataset.hDays));
      };
    });

    document.getElementById('habitForm').onsubmit = async (e) => {
      e.preventDefault();
      await DB.setHabitDays(kind, hDays.value);
      haptic('success');
      closeModal();
      toast(`${title}: ${fmt(Number(hDays.value) || 0)} дн.`);
      renderActiveView();
    };
  }

  // ---------- Профиль в шапке: аватарка (+) и никнейм (свой или из Telegram) ----------
  function getEffectiveNickname() {
    const custom = (DB.state.settings.nickname || '').trim();
    if (custom) return custom;
    const tg = getTG();
    const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (u) return (u.first_name || u.username || '').trim();
    return '';
  }

  async function updateHeaderProfile() {
    const nick = getEffectiveNickname();
    const photoId = DB.state.settings.avatarPhotoId;
    let imgUrl = photoId ? await DB.getPhotoUrl(photoId) : null;
    if (!imgUrl) {
      const tg = getTG();
      const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
      if (u && u.photo_url) imgUrl = u.photo_url;
    }

    ['mobileHeaderNick', 'desktopHeaderNick'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (nick) {
        el.textContent = `· ${nick}`;
        el.classList.remove('hidden');
      } else {
        el.textContent = '';
        el.classList.add('hidden');
      }
      el.onclick = () => setTab('profile');
    });

    ['mobileAvatarBtn', 'desktopAvatarBtn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      if (imgUrl) {
        btn.classList.add('has-photo');
        btn.innerHTML = `<img src="${esc(imgUrl)}" alt="" />`;
      } else {
        btn.classList.remove('has-photo');
        btn.innerHTML = '<span class="avatar-plus">+</span>';
      }
      btn.onclick = () => setTab('profile');
    });
  }

  function openProfileModal() {
    const s = DB.state.settings;
    const tg = getTG();
    const tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    const tgName = tgUser ? (tgUser.first_name || tgUser.username || '') : '';
    const pState = {
      photoId: s.avatarPhotoId || null,
      photoDataUrl: null,
      photoW: 0,
      photoH: 0,
      removed: false
    };

    openModal('Фото и никнейм', `
      <form class="form-stack" id="profileForm">
        <div class="photo-box">
          <img id="pfPhotoPrev" class="photo-preview hidden" style="border-radius:50%" alt="Аватар" />
          <div id="pfPhotoPh" class="entry-thumb-placeholder" style="width:68px;height:68px;border-radius:50%;font-size:26px">+</div>
          <div class="photo-actions">
            <div style="font-size:13px;font-weight:600">Твоё фото рядом с «Сегодня»</div>
            <div class="photo-btns">
              <label class="btn btn-glass btn-xs" style="cursor:pointer">
                <span>Камера</span>
                <input type="file" id="pfCamInp" accept="image/*" capture="environment" hidden />
              </label>
              <label class="btn btn-glass btn-xs" style="cursor:pointer">
                <span>Галерея</span>
                <input type="file" id="pfGalInp" accept="image/*" hidden />
              </label>
              <button type="button" class="btn btn-danger-soft btn-xs hidden" id="pfPhotoDel">Убрать</button>
            </div>
          </div>
        </div>
        <div class="field">
          <label for="pfNick">Никнейм (показывается после «Сегодня»)</label>
          <input class="input" id="pfNick" maxlength="32" placeholder="${tgName ? `Оставь пустым — будет из ТГ: ${esc(tgName)}` : 'Например: Макс, Дэн, Влад...'}" value="${esc(s.nickname || '')}" />
        </div>
        ${tgName ? `<div class="helper-box">Имя из Telegram: <strong>${esc(tgName)}</strong> (подставляется автоматически, если поле пустое).</div>` : ''}
        <button type="submit" class="btn btn-primary btn-glow w-full">Сохранить</button>
      </form>
    `, 'food');

    const prev = document.getElementById('pfPhotoPrev');
    const ph = document.getElementById('pfPhotoPh');
    const pDel = document.getElementById('pfPhotoDel');
    const show = (u) => {
      if (u) { prev.src = u; prev.classList.remove('hidden'); ph.classList.add('hidden'); pDel.classList.remove('hidden'); }
      else { prev.src = ''; prev.classList.add('hidden'); ph.classList.remove('hidden'); pDel.classList.add('hidden'); }
    };
    if (pState.photoId) DB.getPhotoUrl(pState.photoId).then((u) => { if (u) show(u); });

    const onFile = async (file) => {
      if (!file || !file.type.startsWith('image/')) return;
      try {
        const res = await compressImageFile(file);
        pState.photoDataUrl = res.dataUrl;
        pState.photoW = res.width;
        pState.photoH = res.height;
        pState.removed = false;
        show(res.dataUrl);
      } catch (e) { toast(e.message, 'danger'); }
    };
    appState.activePhotoCallback = onFile;
    document.getElementById('pfCamInp').onchange = (e) => onFile(e.target.files[0]);
    document.getElementById('pfGalInp').onchange = (e) => onFile(e.target.files[0]);
    pDel.onclick = () => { pState.photoDataUrl = null; pState.removed = true; show(null); };

    document.getElementById('profileForm').onsubmit = async (e) => {
      e.preventDefault();
      let avatarPhotoId = pState.removed ? null : pState.photoId;
      if (pState.photoDataUrl) avatarPhotoId = await DB.savePhoto(pState.photoDataUrl, pState.photoW, pState.photoH);
      await DB.saveSettings({
        nickname: document.getElementById('pfNick').value.trim(),
        avatarPhotoId
      });
      haptic('success');
      closeModal();
      await updateHeaderProfile();
      toast('Профиль обновлён!');
    };
  }

  // ---------- Здоровье: вес, сахар, давление, пульс, талия, ИМТ ----------
  function renderHealthCardHtml(d) {
    const s = DB.state.settings;
    const wGoal = Number(s.weightGoal) || 70;
    const sLim = Number(s.sugarLimit) || 6.1;
    const heightCm = Number(s.heightCm) || 175;
    const weight = Number(d.weight) || 0;
    const sugar = Number(d.sugar) || 0;
    const sugarOver = sugar > 0 && sugar > sLim;
    const bmi = weight > 0 && heightCm > 0 ? (weight / Math.pow(heightCm / 100, 2)).toFixed(1) : '—';
    const sugarCtx = d.sugarContext || 'fasting';

    return `
      <article class="glass card health-card">
        <div class="card-head">
          <h2 class="card-title">
            <span class="dot-badge badge-health" data-icon="flame"></span>
            <span>${t('card_health')}</span>
          </h2>
          <span style="font-size:11px;color:var(--text-muted)">Справочно · не мед. совет</span>
        </div>

        <div class="health-grid">
          <div class="health-tile">
            <div class="habit-head">
              <strong style="font-size:14px">⚖️ Вес (кг)</strong>
              <button type="button" class="editable-meta" id="weightGoalBtn" style="font-size:11.5px;color:var(--text-dim)">Цель: ${fmt(wGoal, 1)} кг</button>
            </div>
            <button type="button" class="big-number tabular editable-val" id="weightValBtn">
              <span>${weight > 0 ? fmt(weight, 1) : '—'}</span><small>кг</small>
              <span class="edit-pen" data-icon="edit"></span>
            </button>
            <div class="card-meta tabular">
              <span>${weight > 0 ? (weight > wGoal ? `Ещё −${fmt(weight - wGoal, 1)} кг` : `В цели (${fmt(wGoal - weight, 1)} кг запас)`) : 'Нажми, чтобы записать'}</span>
              <span>ИМТ: ${bmi}</span>
            </div>
            <div class="quick-row" style="margin-top:0">
              <button type="button" class="btn-chip" data-wt-delta="-0.5">−0.5</button>
              <button type="button" class="btn-chip" data-wt-delta="-0.1">−0.1</button>
              <button type="button" class="btn-chip accent" data-wt-delta="0.1">+0.1</button>
              <button type="button" class="btn-chip accent" data-wt-delta="0.5">+0.5</button>
            </div>
          </div>

          <div class="health-tile" style="${sugarOver ? 'border-color:rgba(255,95,109,0.55)' : ''}">
            <div class="habit-head">
              <strong style="font-size:14px">🩸 Сахар (ммоль/л)</strong>
              <button type="button" class="editable-meta ${sugarOver ? 'pill-danger' : ''}" id="sugarLimitBtn" style="font-size:11.5px">Лимит: ${fmt(sLim, 1)}</button>
            </div>
            <button type="button" class="big-number tabular editable-val" id="sugarValBtn">
              <span style="color:${sugarOver ? '#ff7b89' : 'var(--text)'}">${sugar > 0 ? fmt(sugar, 1) : '—'}</span><small>ммоль/л</small>
              <span class="edit-pen" data-icon="edit"></span>
            </button>
            <div class="chips-wrap">
              ${[['fasting', 'Натощак'], ['after', 'После еды'], ['evening', 'Вечер']].map(([k, lbl]) => `
                <button type="button" class="btn-chip ${sugarCtx === k ? 'active' : ''}" style="min-height:26px;font-size:11px" data-sugar-ctx="${k}">${lbl}</button>
              `).join('')}
            </div>
            <div class="quick-row" style="margin-top:0">
              <button type="button" class="btn-chip" data-sg-m-delta="-0.1">−0.1</button>
              <button type="button" class="btn-chip accent" data-sg-m-delta="0.1">+0.1</button>
              <span style="font-size:11px;color:${sugarOver ? '#ff8a95' : 'var(--text-muted)'};align-self:center;margin-left:4px">${sugarOver ? 'Выше твоего лимита!' : (sugar > 0 ? 'В пределах лимита' : 'Введи замер')}</span>
            </div>
          </div>
        </div>

        <div class="health-extra-row tabular">
          <button type="button" class="mini-stat editable-box" id="bpBtn">
            <div class="mini-stat-label">Давление ✎</div>
            <div class="mini-stat-val" style="font-size:15px">${esc(d.bp || '—')}</div>
          </button>
          <button type="button" class="mini-stat editable-box" id="pulseBtn">
            <div class="mini-stat-label">Пульс ✎</div>
            <div class="mini-stat-val" style="font-size:15px">${d.pulse ? `${fmt(d.pulse)} уд/м` : '—'}</div>
          </button>
          <button type="button" class="mini-stat editable-box" id="waistBtn">
            <div class="mini-stat-label">Талия ✎</div>
            <div class="mini-stat-val" style="font-size:15px">${d.waist ? `${fmt(d.waist, 1)} см` : '—'}</div>
          </button>
          <button type="button" class="mini-stat editable-box" id="heightBtn">
            <div class="mini-stat-label">Рост ✎</div>
            <div class="mini-stat-val" style="font-size:15px">${fmt(heightCm)} см</div>
          </button>
        </div>
      </article>`;
  }

  function bindHealthCard(view, d) {
    const s = DB.state.settings;
    const wVal = document.getElementById('weightValBtn');
    if (wVal) wVal.onclick = () => openValueInputModal({
      title: 'Вес сегодня', label: 'Твой вес', value: d.weight || s.weightGoal || 70, min: 20, max: 350, step: 0.1, unit: 'кг',
      onSave: async (v) => { await DB.saveDay(appState.date, { weight: Math.round(v * 10) / 10 }); haptic('success'); renderTodayView(); }
    });
    const wGoalBtn = document.getElementById('weightGoalBtn');
    if (wGoalBtn) wGoalBtn.onclick = () => openValueInputModal({
      title: 'Целевой вес', label: 'Цель по весу', value: s.weightGoal || 70, min: 20, max: 350, step: 0.1, unit: 'кг',
      onSave: async (v) => { await DB.saveSettings({ weightGoal: Math.round(v * 10) / 10 }); haptic('success'); renderTodayView(); }
    });
    view.querySelectorAll('[data-wt-delta]').forEach((b) => {
      b.onclick = async () => {
        const cur = Number(d.weight) || Number(s.weightGoal) || 70;
        const next = Math.max(20, Math.round((cur + Number(b.dataset.wtDelta)) * 10) / 10);
        await DB.saveDay(appState.date, { weight: next });
        haptic('light');
        renderTodayView();
      };
    });

    const suVal = document.getElementById('sugarValBtn');
    if (suVal) suVal.onclick = () => openValueInputModal({
      title: 'Сахар (глюкоза)', label: 'Показатель глюкозы', value: d.sugar || 5.0, min: 1, max: 35, step: 0.1, unit: 'ммоль/л',
      presets: [4.5, 5.0, 5.5, 6.0, 7.0],
      onSave: async (v) => { await DB.saveDay(appState.date, { sugar: Math.round(v * 10) / 10 }); haptic('success'); renderTodayView(); }
    });
    const suLim = document.getElementById('sugarLimitBtn');
    if (suLim) suLim.onclick = () => openValueInputModal({
      title: 'Лимит сахара', label: 'Верхний ориентир', value: s.sugarLimit || 6.1, min: 3, max: 20, step: 0.1, unit: 'ммоль/л',
      presets: [5.5, 6.1, 7.0, 7.8, 8.5],
      onSave: async (v) => { await DB.saveSettings({ sugarLimit: Math.round(v * 10) / 10 }); haptic('success'); renderTodayView(); }
    });
    view.querySelectorAll('[data-sg-m-delta]').forEach((b) => {
      b.onclick = async () => {
        const cur = Number(d.sugar) || 5.0;
        const next = Math.max(1, Math.round((cur + Number(b.dataset.sgMDelta)) * 10) / 10);
        await DB.saveDay(appState.date, { sugar: next });
        haptic('light');
        renderTodayView();
      };
    });
    view.querySelectorAll('[data-sugar-ctx]').forEach((b) => {
      b.onclick = async () => {
        await DB.saveDay(appState.date, { sugarContext: b.dataset.sugarCtx });
        haptic('light');
        renderTodayView();
      };
    });

    const bpBtn = document.getElementById('bpBtn');
    if (bpBtn) bpBtn.onclick = () => openValueInputModal({
      title: 'Давление', label: 'Например: 120/80', value: d.bp || '120/80', type: 'text',
      onSave: async (v) => { await DB.saveDay(appState.date, { bp: String(v).trim() }); renderTodayView(); }
    });
    const pulseBtn = document.getElementById('pulseBtn');
    if (pulseBtn) pulseBtn.onclick = () => openValueInputModal({
      title: 'Пульс', label: 'Ударов в минуту', value: d.pulse || 70, min: 30, max: 230, step: 1, unit: 'уд/м',
      onSave: async (v) => { await DB.saveDay(appState.date, { pulse: Math.round(v) }); renderTodayView(); }
    });
    const waistBtn = document.getElementById('waistBtn');
    if (waistBtn) waistBtn.onclick = () => openValueInputModal({
      title: 'Обхват талии', label: 'Талия', value: d.waist || 80, min: 30, max: 250, step: 0.5, unit: 'см',
      onSave: async (v) => { await DB.saveDay(appState.date, { waist: Math.round(v * 10) / 10 }); renderTodayView(); }
    });
    const heightBtn = document.getElementById('heightBtn');
    if (heightBtn) heightBtn.onclick = () => openValueInputModal({
      title: 'Рост (для расчёта ИМТ)', label: 'Рост', value: s.heightCm || 175, min: 80, max: 250, step: 1, unit: 'см',
      onSave: async (v) => { await DB.saveSettings({ heightCm: Math.round(v) }); renderTodayView(); }
    });
  }

  // ---------- Таблицы на неделю по дням (ПОНЕДЕЛЬНИК -> Утро: / Вечер:) ----------
  const WEEK_COLS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const WEEK_FULL = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
  let wtDayFilter = 'all'; // 'all' | 0..6

  function getTodayWeekCol() {
    const jsDay = new Date().getDay();
    return jsDay === 0 ? 6 : jsDay - 1;
  }

  function renderWeeklyTablesSectionHtml() {
    const tables = DB.state.weeklyTables || [];
    const todayCol = getTodayWeekCol();

    return `
      <article class="glass card tables-section-card">
        <div class="card-head">
          <h2 class="card-title">
            <span class="dot-badge badge-steps" data-icon="layout"></span>
            <span>${t('card_tables')} (${tables.length})</span>
          </h2>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn btn-glass btn-xs" id="wtPresetGymBtn">🏋️ План в зале</button>
            <button type="button" class="btn btn-primary btn-xs" id="wtNewTableBtn">+ Таблица</button>
          </div>
        </div>

        ${tables.length ? `
          <div class="chips-scroll" style="margin-bottom:10px">
            <button type="button" class="btn-chip ${wtDayFilter === 'all' ? 'active' : ''}" data-wt-filter="all">Все 7 дней</button>
            ${WEEK_COLS.map((dn, i) => `
              <button type="button" class="btn-chip ${wtDayFilter === String(i) ? 'active' : ''}" data-wt-filter="${i}">${dn}${i === todayCol ? ' •' : ''}</button>
            `).join('')}
          </div>
        ` : ''}

        ${tables.length ? tables.map((tb) => {
          const isGrid = tb.viewMode === 'grid';
          const dayIndices = wtDayFilter === 'all' ? [0, 1, 2, 3, 4, 5, 6] : [Number(wtDayFilter)];
          return `
          <div class="weekly-table-box">
            <div class="card-head" style="margin-bottom:6px">
              <strong style="font-size:15px">${esc(tb.name)}</strong>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button type="button" class="btn btn-glass btn-xs" data-wt-mode="${esc(tb.id)}">${isGrid ? 'Днями' : 'Сеткой'}</button>
                <button type="button" class="btn btn-glass btn-xs" data-wt-add-row="${esc(tb.id)}">+ Пункт</button>
                <button type="button" class="btn btn-danger-soft btn-xs" data-wt-del="${esc(tb.id)}">Удалить</button>
              </div>
            </div>

            ${isGrid ? `
              <div class="weekly-table-wrap">
                <table class="weekly-table tabular">
                  <thead>
                    <tr>
                      <th class="sticky-col">Пункт</th>
                      ${WEEK_COLS.map((dName, i) => `<th class="${i === todayCol ? 'today-col' : ''}">${dName}</th>`).join('')}
                      <th>Итог</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${(tb.rows || []).map((row) => {
                      const cells = row.cells || {};
                      let total = 0;
                      if (tb.cellType === 'check') { for (let i = 0; i < 7; i++) if (cells[i]) total++; }
                      else if (tb.cellType === 'number') { for (let i = 0; i < 7; i++) total += Number(cells[i]) || 0; }
                      else { for (let i = 0; i < 7; i++) if (cells[i] && String(cells[i]).trim()) total++; }
                      return `
                        <tr>
                          <td class="sticky-col">
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
                              <span style="overflow:hidden;text-overflow:ellipsis">${esc(row.label)}</span>
                              <button type="button" class="icon-btn" style="width:20px;height:20px" data-wt-del-row="${esc(tb.id)}" data-row-id="${esc(row.id)}"><span data-icon="close" style="width:11px;height:11px"></span></button>
                            </div>
                          </td>
                          ${WEEK_COLS.map((_, i) => {
                            const v = cells[i];
                            const isChecked = tb.cellType === 'check' && Boolean(v);
                            return `<td><button type="button" class="wt-cell-btn ${i === todayCol ? 'today-col' : ''} ${isChecked ? 'checked' : ''}" data-wt-cell="${esc(tb.id)}" data-row-id="${esc(row.id)}" data-day-idx="${i}">${tb.cellType === 'check' ? (isChecked ? '✓' : '·') : (v !== undefined && v !== '' ? esc(v) : '·')}</button></td>`;
                          }).join('')}
                          <td class="wt-sum-cell">${tb.cellType === 'number' ? fmt(total, 1) : `${total}/7`}</td>
                        </tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            ` : `
              <div class="week-days-list">
                ${dayIndices.map((dayIdx) => {
                  const isToday = dayIdx === todayCol;
                  return `
                    <div class="day-plan-card ${isToday ? 'today' : ''}">
                      <div class="day-plan-head">
                        <span class="day-plan-title">${WEEK_FULL[dayIdx]}</span>
                        ${isToday ? '<span class="pill pill-ok" style="font-size:10px;padding:2px 8px">СЕГОДНЯ</span>' : ''}
                      </div>
                      ${(tb.rows || []).map((row) => {
                        const cells = row.cells || {};
                        const v = cells[dayIdx];
                        const isChecked = tb.cellType === 'check' && Boolean(v);
                        const hasText = v !== undefined && v !== null && String(v).trim() !== '';
                        return `
                          <button type="button" class="day-field-row ${isChecked ? 'checked' : ''}"
                            data-wt-cell="${esc(tb.id)}" data-row-id="${esc(row.id)}" data-day-idx="${dayIdx}">
                            <span class="day-field-label">${esc(row.label)}:</span>
                            <span class="day-field-value ${!isChecked && !hasText ? 'empty' : ''}">
                              ${tb.cellType === 'check' ? (isChecked ? '✓ выполнено' : 'отметить') : (hasText ? esc(v) : 'нажми, чтобы написать')}
                            </span>
                          </button>`;
                      }).join('')}
                    </div>`;
                }).join('')}
              </div>
            `}
          </div>`;
        }).join('') : `
          <div class="empty-state" style="padding:14px">
            Создай расписание по дням: <strong>ПОНЕДЕЛЬНИК → Утро: / Вечер:</strong>, <strong>план тренировок в зале</strong>, меню питания или чек-лист. Работает сразу без прокрутки вбок!
          </div>
        `}
      </article>`;
  }

  function openNewWeeklyTableModal(preset = null) {
    const defaults = preset === 'gym'
      ? { name: 'План тренировок в зале', cellType: 'text', rows: 'Группа мышц\nУпражнения\nПодходы / Вес\nКардио' }
      : { name: 'Мой план на неделю', cellType: 'text', rows: 'Утро\nВечер' };

    openModal('Новая таблица на неделю', `
      <form class="form-stack" id="wtForm">
        <div class="chips-wrap">
          <button type="button" class="btn-chip accent" data-wt-tpl="day">📅 Утро / Вечер</button>
          <button type="button" class="btn-chip" data-wt-tpl="gym">🏋️ Зал (тренировки)</button>
          <button type="button" class="btn-chip" data-wt-tpl="menu">🍽️ Меню недели</button>
          <button type="button" class="btn-chip" data-wt-tpl="study">📚 Учёба / Дела</button>
          <button type="button" class="btn-chip" data-wt-tpl="habits">✅ Чек-лист</button>
        </div>
        <div class="field">
          <label for="wtName">Название</label>
          <input class="input" id="wtName" placeholder="Например: Неделя, Тренировки, Меню..." value="${esc(defaults.name)}" required />
        </div>
        <div class="field">
          <label for="wtType">Тип пунктов внутри каждого дня</label>
          <select class="select" id="wtType">
            <option value="text" ${defaults.cellType === 'text' ? 'selected' : ''}>Текст (Утро: зал, Вечер: отдых)</option>
            <option value="check" ${defaults.cellType === 'check' ? 'selected' : ''}>Галочки (выполнено ✓)</option>
            <option value="number" ${defaults.cellType === 'number' ? 'selected' : ''}>Числа (авто-сумма за неделю)</option>
          </select>
        </div>
        <div class="field">
          <label for="wtRows">Поля внутри каждого дня (с новой строки)</label>
          <textarea class="textarea" id="wtRows" rows="4" placeholder="Утро&#10;Вечер">${esc(defaults.rows)}</textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-glow w-full">Создать на всю неделю (Пн–Вс)</button>
      </form>
    `, 'generic');

    const tName = document.getElementById('wtName');
    const tType = document.getElementById('wtType');
    const tRows = document.getElementById('wtRows');
    const tpls = {
      day: { name: 'Мой план на неделю', cellType: 'text', rows: 'Утро\nВечер' },
      gym: { name: 'План тренировок в зале', cellType: 'text', rows: 'Группа мышц\nУпражнения\nПодходы / Вес\nКардио' },
      menu: { name: 'Меню на неделю', cellType: 'text', rows: 'Завтрак\nОбед\nУжин' },
      study: { name: 'Расписание / Учёба', cellType: 'text', rows: 'Утро\nДень\nВечер' },
      habits: { name: 'Трекер привычек', cellType: 'check', rows: 'Зарядка\n2 л воды\n10 000 шагов\nЧтение 20 мин' }
    };
    document.querySelectorAll('[data-wt-tpl]').forEach((b) => {
      b.onclick = () => {
        const tp = tpls[b.dataset.wtTpl];
        tName.value = tp.name; tType.value = tp.cellType; tRows.value = tp.rows;
      };
    });

    document.getElementById('wtForm').onsubmit = async (e) => {
      e.preventDefault();
      const rowLabels = tRows.value.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
      const rows = (rowLabels.length ? rowLabels : ['Утро', 'Вечер']).map((label) => ({ id: DB.uid('wr'), label, cells: {} }));
      await DB.saveWeeklyTable({ name: tName.value.trim(), cellType: tType.value, viewMode: 'days', rows });
      haptic('success');
      closeModal();
      toast('Расписание на неделю создано!');
      renderTodayView();
    };
  }

  function bindWeeklyTables(view) {
    const newBtn = document.getElementById('wtNewTableBtn');
    if (newBtn) newBtn.onclick = () => openNewWeeklyTableModal();
    const gymBtn = document.getElementById('wtPresetGymBtn');
    if (gymBtn) gymBtn.onclick = () => openNewWeeklyTableModal('gym');

    view.querySelectorAll('[data-wt-filter]').forEach((b) => {
      b.onclick = () => {
        wtDayFilter = b.dataset.wtFilter;
        renderTodayView();
      };
    });

    view.querySelectorAll('[data-wt-mode]').forEach((b) => {
      b.onclick = async () => {
        const tb = (DB.state.weeklyTables || []).find((x) => x.id === b.dataset.wtMode);
        if (!tb) return;
        const nextMode = tb.viewMode === 'grid' ? 'days' : 'grid';
        await DB.saveWeeklyTable({ ...tb, viewMode: nextMode });
        renderTodayView();
      };
    });

    view.querySelectorAll('[data-wt-del]').forEach((b) => {
      b.onclick = async () => {
        if (!confirm('Удалить эту таблицу?')) return;
        await DB.deleteWeeklyTable(b.dataset.wtDel);
        toast('Таблица удалена', 'warn');
        renderTodayView();
      };
    });
    view.querySelectorAll('[data-wt-add-row]').forEach((b) => {
      b.onclick = () => openValueInputModal({
        title: 'Добавить строку',
        label: 'Название строки (например: Жим гантелей)',
        value: '',
        type: 'text',
        onSave: async (label) => {
          const tb = (DB.state.weeklyTables || []).find((x) => x.id === b.dataset.wtAddRow);
          if (!tb || !label.trim()) return;
          const rows = [...tb.rows, { id: DB.uid('wr'), label: label.trim(), cells: {} }];
          await DB.saveWeeklyTable({ ...tb, rows });
          renderTodayView();
        }
      });
    });
    view.querySelectorAll('[data-wt-del-row]').forEach((b) => {
      b.onclick = async () => {
        const tb = (DB.state.weeklyTables || []).find((x) => x.id === b.dataset.wtDelRow);
        if (!tb) return;
        const rows = tb.rows.filter((r) => r.id !== b.dataset.rowId);
        await DB.saveWeeklyTable({ ...tb, rows });
        renderTodayView();
      };
    });
    view.querySelectorAll('[data-wt-cell]').forEach((b) => {
      b.onclick = async () => {
        const tid = b.dataset.wtCell;
        const rid = b.dataset.rowId;
        const dIdx = Number(b.dataset.dayIdx);
        const tb = (DB.state.weeklyTables || []).find((x) => x.id === tid);
        const row = tb && tb.rows.find((r) => r.id === rid);
        if (!tb || !row) return;
        const curVal = (row.cells && row.cells[dIdx]) !== undefined ? row.cells[dIdx] : '';

        if (tb.cellType === 'check') {
          await DB.updateWeeklyTableCell(tid, rid, dIdx, !curVal);
          haptic('light');
          renderTodayView();
          return;
        }
        openValueInputModal({
          title: `${row.label} — ${WEEK_COLS[dIdx]}`,
          label: tb.cellType === 'number' ? 'Значение' : 'Запись (например: 3×12 60кг)',
          value: curVal,
          type: tb.cellType === 'number' ? 'number' : 'text',
          step: 'any',
          onSave: async (val) => {
            await DB.updateWeeklyTableCell(tid, rid, dIdx, val);
            haptic('success');
            renderTodayView();
          }
        });
      };
    });
  }

  // ---------- Музыка: локальные треки (MP3/WAV/OGG/M4A) + SoundCloud/Spotify/Яндекс/VK/Telegram ----------
  const musicState = {
    audio: new Audio(),
    tracks: [],
    currentId: null,
    currentUrl: null,
    playing: false,
    embedId: null
  };
  musicState.audio.addEventListener('ended', () => {
    const idx = musicState.tracks.findIndex((t) => t.id === musicState.currentId);
    if (idx >= 0 && musicState.tracks.length > 1) {
      playLocalTrack(musicState.tracks[(idx + 1) % musicState.tracks.length].id);
    } else {
      musicState.playing = false;
      if (appState.tab === 'today') renderTodayView();
    }
  });
  musicState.audio.addEventListener('timeupdate', () => {
    const bar = document.getElementById('musicSeekBar');
    const lbl = document.getElementById('musicTimeLabel');
    if (bar && musicState.audio.duration) {
      bar.value = Math.round((musicState.audio.currentTime / musicState.audio.duration) * 100);
    }
    if (lbl) {
      const f = (sec) => {
        const s = Math.floor(sec || 0);
        return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      };
      lbl.textContent = `${f(musicState.audio.currentTime)} / ${f(musicState.audio.duration)}`;
    }
  });

  async function playLocalTrack(id) {
    const blob = await DB.getAudioTrackBlob(id);
    if (!blob) return;
    if (musicState.currentId === id && musicState.currentUrl) {
      if (musicState.audio.paused) { musicState.audio.play(); musicState.playing = true; }
      else { musicState.audio.pause(); musicState.playing = false; }
      if (appState.tab === 'today') renderTodayView();
      return;
    }
    if (musicState.currentUrl) URL.revokeObjectURL(musicState.currentUrl);
    musicState.currentUrl = URL.createObjectURL(blob);
    musicState.currentId = id;
    musicState.audio.src = musicState.currentUrl;
    musicState.audio.play().catch(() => {});
    musicState.playing = true;
    if (appState.tab === 'today') renderTodayView();
  }

  function detectMusicPlatform(url) {
    const u = String(url || '').toLowerCase();
    if (u.includes('soundcloud.com')) return { id: 'soundcloud', name: 'SoundCloud' };
    if (u.includes('spotify.com')) return { id: 'spotify', name: 'Spotify' };
    if (u.includes('music.yandex')) return { id: 'yandex', name: 'Яндекс Музыка' };
    if (u.includes('vk.com') || u.includes('vk.ru')) return { id: 'vk', name: 'VK Музыка' };
    if (u.includes('t.me') || u.includes('telegram')) return { id: 'telegram', name: 'Telegram' };
    return { id: 'local', name: 'Ссылка' };
  }

  function getMusicEmbedUrl(pl) {
    if (!pl || !pl.url) return null;
    if (pl.platform === 'soundcloud') {
      return `https://w.soundcloud.com/player/?url=${encodeURIComponent(pl.url)}&color=%2338bdf8&auto_play=false&show_teaser=false`;
    }
    if (pl.platform === 'spotify') {
      const m = pl.url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album|track|artist)\/([a-zA-Z0-9]+)/i);
      if (m) return `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0`;
    }
    if (pl.platform === 'yandex') {
      const tr = pl.url.match(/album\/(\d+)\/track\/(\d+)/i);
      if (tr) return `https://music.yandex.ru/iframe/#track/${tr[2]}/${tr[1]}`;
      const alb = pl.url.match(/album\/(\d+)/i);
      if (alb) return `https://music.yandex.ru/iframe/#album/${alb[1]}`;
      const plist = pl.url.match(/users\/([^/]+)\/playlists\/(\d+)/i);
      if (plist) return `https://music.yandex.ru/iframe/#playlist/${plist[1]}/${plist[2]}`;
    }
    return null;
  }

  function renderMusicSectionHtml() {
    const playlists = Array.isArray(DB.state.settings.musicPlaylists) ? DB.state.settings.musicPlaylists : [];
    const curTrack = musicState.tracks.find((x) => x.id === musicState.currentId);
    const activeEmbed = playlists.find((p) => p.id === musicState.embedId);
    const embedSrc = activeEmbed ? getMusicEmbedUrl(activeEmbed) : null;

    return `
      <article class="glass card music-section-card">
        <div class="card-head">
          <h2 class="card-title">
            <span class="dot-badge badge-music" data-icon="spark"></span>
            <span>${t('card_music')}</span>
          </h2>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <label class="btn btn-glass btn-xs" style="cursor:pointer">
              + Трек (MP3)
              <input type="file" id="musicUploadInp" accept="audio/*" hidden />
            </label>
            <button type="button" class="btn btn-primary btn-xs" id="musicAddPlBtn">+ Плейлист</button>
          </div>
        </div>

        ${curTrack ? `
          <div class="music-player-box">
            <div class="music-controls-row">
              <button type="button" class="music-play-btn" id="musicPlayPauseBtn">${musicState.playing && !musicState.audio.paused ? '❚❚' : '▶'}</button>
              <div style="flex:1;min-width:0">
                <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(curTrack.name)}</div>
                <div class="tabular" style="font-size:11.5px;color:var(--text-muted)" id="musicTimeLabel">0:00 / 0:00</div>
              </div>
              <button type="button" class="btn btn-glass btn-xs" id="musicNextBtn">⏭</button>
            </div>
            <input type="range" class="range-slider" id="musicSeekBar" min="0" max="100" value="0" />
          </div>
        ` : ''}

        ${musicState.tracks.length ? `
          <div class="music-list">
            ${musicState.tracks.map((tr) => `
              <div class="music-item ${musicState.currentId === tr.id ? 'playing' : ''}">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1">
                  <span class="platform-badge platform-local">MP3</span>
                  <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:500">${esc(tr.name)}</span>
                </div>
                <div style="display:flex;gap:4px">
                  <button type="button" class="btn btn-glass btn-xs" data-mp-play="${esc(tr.id)}">${musicState.currentId === tr.id && musicState.playing && !musicState.audio.paused ? '❚❚' : '▶'}</button>
                  <button type="button" class="icon-btn" style="width:26px;height:26px" data-mp-del-tr="${esc(tr.id)}"><span data-icon="close" style="width:13px;height:13px"></span></button>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${playlists.length ? `
          <div class="music-list">
            ${playlists.map((pl) => {
              const pInfo = detectMusicPlatform(pl.url);
              const canEmbed = Boolean(getMusicEmbedUrl(pl));
              return `
                <div class="music-item">
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1">
                    <span class="platform-badge platform-${pInfo.id}">${pInfo.name}</span>
                    <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:500">${esc(pl.title)}</span>
                  </div>
                  <div style="display:flex;gap:5px;flex-shrink:0">
                    ${canEmbed ? `<button type="button" class="btn btn-glass btn-xs" data-mp-embed="${esc(pl.id)}">${musicState.embedId === pl.id ? 'Скрыть' : 'Слушать'}</button>` : ''}
                    <a class="btn btn-primary btn-xs" href="${esc(pl.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">Открыть</a>
                    <button type="button" class="icon-btn" style="width:26px;height:26px" data-mp-del-pl="${esc(pl.id)}"><span data-icon="close" style="width:13px;height:13px"></span></button>
                  </div>
                </div>`;
            }).join('')}
          </div>
        ` : ''}

        ${embedSrc ? `
          <div class="music-embed-wrap">
            <iframe src="${esc(embedSrc)}" height="${activeEmbed.platform === 'spotify' ? 152 : 166}" allow="autoplay; encrypted-media"></iframe>
          </div>
        ` : ''}

        ${!musicState.tracks.length && !playlists.length ? `
          <div class="empty-state" style="padding:14px">
            Загрузи свой аудио-трек (MP3/WAV/M4A — хранится <strong>только на этом устройстве</strong>, не переносится на другие и может удалиться при очистке кэша TG) или добавь ссылку на плейлист <strong>SoundCloud, Spotify, Яндекс Музыки, VK Музыки или Telegram</strong> — ссылки синхронизируются сами.
          </div>
        ` : ''}
      </article>`;
  }

  function bindMusicSection(view) {
    DB.listAudioTracks().then((list) => {
      const changed = list.length !== musicState.tracks.length;
      musicState.tracks = list;
      if (changed && appState.tab === 'today') renderTodayView();
    });

    const up = document.getElementById('musicUploadInp');
    if (up) up.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const saved = await DB.saveAudioTrack(file);
      musicState.tracks.push(saved);
      toast(`Трек «${saved.name}» добавлен!`);
      playLocalTrack(saved.id);
    };

    const addPl = document.getElementById('musicAddPlBtn');
    if (addPl) addPl.onclick = () => {
      openModal('Добавить плейлист / трек', `
        <form class="form-stack" id="mpPlForm">
          <div class="helper-box">
            Вставь ссылку с <strong>SoundCloud, Spotify, Яндекс Музыки, VK Музыки</strong> или публичный пост из <strong>Telegram</strong>. SoundCloud / Spotify / Яндекс умеют играть прямо внутри карточки!
          </div>
          <div class="field">
            <label for="mpTitle">Название</label>
            <input class="input" id="mpTitle" placeholder="Например: Для зала / Ночной фонк" />
          </div>
          <div class="field">
            <label for="mpUrl">Ссылка (https://...)</label>
            <input class="input" id="mpUrl" type="url" placeholder="https://soundcloud.com/... или open.spotify.com/..." required />
          </div>
          <button type="submit" class="btn btn-primary btn-glow w-full">Добавить</button>
        </form>
      `, 'generic');
      document.getElementById('mpPlForm').onsubmit = async (e) => {
        e.preventDefault();
        const url = document.getElementById('mpUrl').value.trim();
        const pf = detectMusicPlatform(url);
        await DB.saveMusicPlaylist({
          title: document.getElementById('mpTitle').value.trim() || pf.name,
          platform: pf.id,
          platformName: pf.name,
          url
        });
        closeModal();
        toast(`${pf.name} добавлен!`);
        renderTodayView();
      };
    };

    const pp = document.getElementById('musicPlayPauseBtn');
    if (pp) pp.onclick = () => playLocalTrack(musicState.currentId);
    const nxt = document.getElementById('musicNextBtn');
    if (nxt) nxt.onclick = () => {
      const idx = musicState.tracks.findIndex((x) => x.id === musicState.currentId);
      if (musicState.tracks.length) playLocalTrack(musicState.tracks[(idx + 1) % musicState.tracks.length].id);
    };
    const seek = document.getElementById('musicSeekBar');
    if (seek) seek.oninput = () => {
      if (musicState.audio.duration) musicState.audio.currentTime = (Number(seek.value) / 100) * musicState.audio.duration;
    };

    view.querySelectorAll('[data-mp-play]').forEach((b) => {
      b.onclick = () => playLocalTrack(b.dataset.mpPlay);
    });
    view.querySelectorAll('[data-mp-del-tr]').forEach((b) => {
      b.onclick = async () => {
        const id = b.dataset.mpDelTr;
        if (musicState.currentId === id) { musicState.audio.pause(); musicState.currentId = null; musicState.playing = false; }
        await DB.deleteAudioTrack(id);
        musicState.tracks = musicState.tracks.filter((x) => x.id !== id);
        renderTodayView();
      };
    });
    view.querySelectorAll('[data-mp-embed]').forEach((b) => {
      b.onclick = () => {
        musicState.embedId = musicState.embedId === b.dataset.mpEmbed ? null : b.dataset.mpEmbed;
        renderTodayView();
      };
    });
    view.querySelectorAll('[data-mp-del-pl]').forEach((b) => {
      b.onclick = async () => {
        if (musicState.embedId === b.dataset.mpDelPl) musicState.embedId = null;
        await DB.deleteMusicPlaylist(b.dataset.mpDelPl);
        renderTodayView();
      };
    });
  }

  function renderSavingsGoalsSectionHtml(cur) {
    const goals = DB.state.savingsGoals || [];
    const isEn = I18N.getLang() === 'en';
    return `
      <article class="glass card savings-section-card">
        <div class="card-head">
          <h2 class="card-title">
            <span class="dot-badge badge-money" data-icon="spark"></span>
            <span>${t('card_savings')} (${goals.length})</span>
          </h2>
          <div style="display:flex;gap:6px">
            <button class="btn btn-glass btn-xs" id="configSavingsBtn">${t('btn_config')}</button>
            <button class="btn btn-primary btn-xs" id="newSavingsGoalBtn">+ ${t('btn_new_goal')}</button>
          </div>
        </div>
        ${goals.length ? `
          <div class="savings-grid">
            ${goals.map((g) => {
              const target = Math.max(1, Number(g.target) || 1);
              const saved = Math.max(0, Number(g.saved) || 0);
              const pct = Math.min(100, Math.round((saved / target) * 100));
              const reached = saved >= target;
              return `
                <div class="savings-tile ${reached ? 'reached' : ''}">
                  ${g.photoId ? `<img class="savings-bg-img" data-photo-id="${esc(g.photoId)}" data-caption="${esc(g.name)} — ${fmt(target)} ${esc(cur)}" alt="${esc(g.name)}" />` : ''}
                  <div class="savings-scrim"></div>
                  <div class="savings-top-actions">
                    <span class="pill ${reached ? 'pill-ok' : 'pill-neutral'} tabular" style="backdrop-filter:blur(14px);background:${reached ? 'rgba(16,185,129,0.28)' : 'rgba(10,14,24,0.62)'};color:#fff;border-color:rgba(255,255,255,0.24)">
                      ${reached ? (isEn ? '🎉 Reached!' : '🎉 Собрано!') : `${pct}%`}
                    </span>
                    <button type="button" class="icon-btn glass-close" style="width:30px;height:30px;color:#fff" data-sg-edit="${esc(g.id)}" title="${t('btn_config')}">
                      <span data-icon="edit" style="width:14px;height:14px"></span>
                    </button>
                  </div>
                  <div class="savings-body tabular">
                    <div class="savings-name">${esc(g.name)}</div>
                    <div class="savings-nums">
                      <strong>${fmt(saved)} ${esc(cur)}</strong>
                      <span>${isEn ? 'of' : 'из'} ${fmt(target)} ${esc(cur)}</span>
                    </div>
                    <div class="progress-track" style="margin:2px 0;height:7px;background:rgba(255,255,255,0.22)">
                      <div class="progress-fill ${reached ? 'nicotine' : 'money'}" style="width:${pct}%"></div>
                    </div>
                    <div class="savings-quick">
                      <button type="button" class="btn-chip" data-sg-add="${esc(g.id)}" data-sg-delta="500">+500</button>
                      <button type="button" class="btn-chip" data-sg-add="${esc(g.id)}" data-sg-delta="1000">+1 000</button>
                      <button type="button" class="btn-chip" data-sg-add="${esc(g.id)}" data-sg-delta="5000">+5 000</button>
                      <button type="button" class="btn-chip" data-sg-set="${esc(g.id)}">${t('btn_input')}</button>
                    </div>
                  </div>
                </div>`;
            }).join('')}
          </div>
        ` : `
          <div class="empty-state" style="padding:16px">
            ${isEn
              ? 'Add a purchase goal with a name, price and your own photo — it will hang right here as a liquid-glass poster.'
              : 'Добавь цель (телефон, ноутбук, кроссовки, поездка) с <strong>ценой и своим фото</strong> — она красиво повиснет прямо на главной с прогрессом накопления!'}
          </div>
        `}
      </article>`;
  }

  function openSavingsGoalModal(existing = null) {
    const isEdit = Boolean(existing && existing.id);
    const cur = DB.state.settings.currency || '₽';
    const isEn = I18N.getLang() === 'en';
    const gState = {
      name: existing ? existing.name : '',
      target: existing ? existing.target : 50000,
      saved: existing ? existing.saved : 0,
      photoId: existing ? existing.photoId : null,
      photoDataUrl: null,
      photoW: 0,
      photoH: 0,
      photoRemoved: false
    };

    openModal(isEdit ? (isEn ? 'Edit goal' : 'Редактировать цель') : (isEn ? 'New purchase goal' : 'Новая финансовая цель'), `
      <form class="form-stack" id="sgForm">
        <div class="field">
          <label for="sgName">${isEn ? 'Goal name' : 'Название цели'}</label>
          <input class="input" id="sgName" placeholder="${isEn ? 'e.g. Laptop, Vacation, Sneakers' : 'Например: Ноутбук, Поездка, Кроссовки'}" value="${esc(gState.name)}" required />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="sgTarget">${isEn ? `Target cost (${cur})` : `Стоимость (${cur})`}</label>
            <input class="input tabular" type="number" id="sgTarget" min="1" step="1" value="${gState.target}" required />
          </div>
          <div class="field">
            <label for="sgSaved">${isEn ? `Saved so far (${cur})` : `Уже накоплено (${cur})`}</label>
            <input class="input tabular" type="number" id="sgSaved" min="0" step="1" value="${gState.saved}" />
          </div>
        </div>
        <div class="photo-box">
          <img id="sgPhotoPrev" class="photo-preview hidden" alt="Фото цели" />
          <div id="sgPhotoPh" class="entry-thumb-placeholder" style="width:68px;height:68px"><span data-icon="image" style="width:26px;height:26px"></span></div>
          <div class="photo-actions">
            <div style="font-size:12.5px;font-weight:600">${isEn ? 'Goal photo (shown on Home)' : 'Фото цели (висит на главной)'}</div>
            <div class="photo-btns">
              <label class="btn btn-glass btn-xs" style="cursor:pointer">
                <span data-icon="camera" style="width:14px;height:14px"></span>
                <span>${isEn ? 'Camera' : 'Камера'}</span>
                <input type="file" id="sgCamInp" accept="image/*" capture="environment" hidden />
              </label>
              <label class="btn btn-glass btn-xs" style="cursor:pointer">
                <span data-icon="image" style="width:14px;height:14px"></span>
                <span>${isEn ? 'Gallery' : 'Галерея'}</span>
                <input type="file" id="sgGalInp" accept="image/*" hidden />
              </label>
              <button type="button" class="btn btn-danger-soft btn-xs hidden" id="sgPhotoDel">${isEn ? 'Remove' : 'Убрать'}</button>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:8px">
          ${isEdit ? `<button type="button" class="btn btn-danger-soft" id="sgDelBtn">${t('btn_delete')}</button>` : ''}
          <button type="submit" class="btn btn-primary btn-glow" style="flex:1">${t('btn_save')}</button>
        </div>
      </form>
    `, 'food');

    const prev = document.getElementById('sgPhotoPrev');
    const ph = document.getElementById('sgPhotoPh');
    const pDel = document.getElementById('sgPhotoDel');
    const show = (u) => {
      if (u) { prev.src = u; prev.classList.remove('hidden'); ph.classList.add('hidden'); pDel.classList.remove('hidden'); }
      else { prev.src = ''; prev.classList.add('hidden'); ph.classList.remove('hidden'); pDel.classList.add('hidden'); }
    };
    if (gState.photoId) DB.getPhotoUrl(gState.photoId).then((u) => { if (u) show(u); });

    const handleFile = async (file) => {
      if (!file || !file.type.startsWith('image/')) return;
      try {
        const res = await compressImageFile(file);
        gState.photoDataUrl = res.dataUrl;
        gState.photoW = res.width;
        gState.photoH = res.height;
        gState.photoRemoved = false;
        show(res.dataUrl);
      } catch (e) { toast(e.message, 'danger'); }
    };
    appState.activePhotoCallback = handleFile;
    document.getElementById('sgCamInp').onchange = (e) => handleFile(e.target.files[0]);
    document.getElementById('sgGalInp').onchange = (e) => handleFile(e.target.files[0]);
    pDel.onclick = () => { gState.photoDataUrl = null; gState.photoRemoved = true; show(null); };

    const delBtn = document.getElementById('sgDelBtn');
    if (delBtn) {
      delBtn.onclick = async () => {
        if (!confirm(`Удалить цель «${existing.name}»?`)) return;
        await DB.deleteSavingsGoal(existing.id);
        haptic('warning');
        closeModal();
        toast('Цель удалена', 'warn');
        renderActiveView();
      };
    }

    document.getElementById('sgForm').onsubmit = async (e) => {
      e.preventDefault();
      let photoId = gState.photoRemoved ? null : gState.photoId;
      if (gState.photoDataUrl) photoId = await DB.savePhoto(gState.photoDataUrl, gState.photoW, gState.photoH);
      await DB.saveSavingsGoal({
        id: isEdit ? existing.id : undefined,
        order: isEdit ? existing.order : undefined,
        createdAt: isEdit ? existing.createdAt : undefined,
        name: document.getElementById('sgName').value.trim(),
        target: Number(document.getElementById('sgTarget').value) || 0,
        saved: Number(document.getElementById('sgSaved').value) || 0,
        photoId
      });
      haptic('success');
      closeModal();
      toast(isEdit ? 'Цель обновлена!' : 'Цель добавлена на главную!');
      renderActiveView();
    };
  }

  function openCustomizeScreenModal() {
    const s = DB.state.settings;
    const isEn = I18N.getLang() === 'en';
    const cur = s.currency || '₽';
    const sc = { water: true, money: true, steps: true, sleep: true, health: true, tables: true, music: true, crypto: true, savings: true, plans: true, goals: true, habits: true, custom: true, mood: true, weekSummary: true, meals: true, ...(s.showCards || {}) };
    const rows = [
      ['water', t('card_water')],
      ['money', t('card_money')],
      ['savings', t('card_savings')],
      ['health', t('card_health')],
      ['tables', t('card_tables')],
      ['music', t('card_music')],
      ['steps', t('card_steps')],
      ['sleep', t('card_sleep')],
      ['plans', t('card_plans')],
      ['goals', t('card_goals')],
      ['custom', t('card_custom')],
      ['habits', t('card_habits')],
      ['mood', t('card_mood')],
      ['weekSummary', t('card_week')],
      ['meals', t('card_meals')],
      ['crypto', t('card_crypto')]
    ];
    const savGoals = DB.state.savingsGoals || [];
    const customTr = DB.state.customTrackers || [];
    const customExpCats = Array.isArray(s.customExpenseCats) ? s.customExpenseCats : [];

    openModal(t('btn_customize'), `
      <div class="form-stack">
        <div class="helper-box">
          ${isEn
            ? 'Reorder (↑ / ↓), edit or delete purchase goals, custom categories, expense categories and toggle Home cards.'
            : 'Перемещай (↑ / ↓), редактируй или удаляй <strong>финансовые цели</strong>, <strong>свои категории</strong>, <strong>категории расходов</strong> и включай/выключай карточки на главной.'}
        </div>

        <div style="font-size:13px;font-weight:700">${t('card_savings')} (${savGoals.length})</div>
        ${savGoals.length ? savGoals.map((g, i) => `
          <div class="config-row">
            <div class="config-row-info">
              ${g.photoId ? `<img class="config-mini-img" data-photo-id="${esc(g.photoId)}" alt="" />` : '<span style="font-size:20px">🎯</span>'}
              <div style="min-width:0">
                <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(g.name)}</div>
                <div style="font-size:11.5px;color:var(--text-muted)">${fmt(g.saved)} / ${fmt(g.target)} ${esc(cur)}</div>
              </div>
            </div>
            <div class="move-btns">
              <button type="button" class="move-btn" data-cfg-sg-move="${esc(g.id)}" data-dir="-1" ${i === 0 ? 'disabled' : ''}>↑</button>
              <button type="button" class="move-btn" data-cfg-sg-move="${esc(g.id)}" data-dir="1" ${i === savGoals.length - 1 ? 'disabled' : ''}>↓</button>
              <button type="button" class="move-btn" data-cfg-sg-edit="${esc(g.id)}">✎</button>
              <button type="button" class="move-btn" style="color:#ff8a95" data-cfg-sg-del="${esc(g.id)}">✕</button>
            </div>
          </div>
        `).join('') : `<div style="font-size:12px;color:var(--text-muted)">${isEn ? 'No goals yet' : 'Целей пока нет'}</div>`}
        <button type="button" class="btn btn-glass btn-xs" id="cfgAddSgBtn">+ ${t('btn_new_goal')}</button>

        <div class="divider"></div>
        <div style="font-size:13px;font-weight:700">${t('card_custom')} (${customTr.length})</div>
        ${customTr.length ? customTr.map((tr, i) => `
          <div class="config-row">
            <div class="config-row-info">
              <span>${esc(tr.emoji || '⭐')}</span>
              <span style="font-weight:600">${esc(tr.name)}</span>
            </div>
            <div class="move-btns">
              <button type="button" class="move-btn" data-cfg-ct-move="${esc(tr.id)}" data-dir="-1" ${i === 0 ? 'disabled' : ''}>↑</button>
              <button type="button" class="move-btn" data-cfg-ct-move="${esc(tr.id)}" data-dir="1" ${i === customTr.length - 1 ? 'disabled' : ''}>↓</button>
              <button type="button" class="move-btn" style="color:#ff8a95" data-cfg-ct-del="${esc(tr.id)}">✕</button>
            </div>
          </div>
        `).join('') : `<div style="font-size:12px;color:var(--text-muted)">${isEn ? 'No custom categories' : 'Своих категорий пока нет'}</div>`}

        ${customExpCats.length ? `
          <div class="divider"></div>
          <div style="font-size:13px;font-weight:700">${isEn ? 'Custom expense categories' : 'Свои категории расходов'} (${customExpCats.length})</div>
          ${customExpCats.map((c) => `
            <div class="config-row">
              <span style="font-weight:600">${esc(c.label)}</span>
              <button type="button" class="move-btn" style="color:#ff8a95" data-cfg-ec-del="${esc(c.id)}">✕</button>
            </div>
          `).join('')}
        ` : ''}

        <div class="divider"></div>
        <form class="form-stack" id="customScreenForm">
          <div style="font-size:13px;font-weight:700">${isEn ? 'Visible Home cards' : 'Видимость карточек на главной'}</div>
          ${rows.map(([key, lbl]) => `
            <div class="toggle-row">
              <div class="toggle-text"><strong>${lbl}</strong></div>
              <label class="switch">
                <input type="checkbox" name="card_${key}" ${sc[key] ? 'checked' : ''} />
                <span class="slider"></span>
              </label>
            </div>
          `).join('')}
          <div class="field-row">
            <div class="field">
              <label for="csAlc">${t('alc_free')}</label>
              <select class="select" id="csAlc">
                <option value="1" ${s.alcoholEnabled !== false ? 'selected' : ''}>${isEn ? 'On' : 'Включён'}</option>
                <option value="0" ${s.alcoholEnabled === false ? 'selected' : ''}>${isEn ? 'Hidden' : 'Скрыт'}</option>
              </select>
            </div>
            <div class="field">
              <label for="csNic">${t('nic_free')}</label>
              <select class="select" id="csNic">
                <option value="1" ${s.nicotineEnabled !== false ? 'selected' : ''}>${isEn ? 'On' : 'Включён'}</option>
                <option value="0" ${s.nicotineEnabled === false ? 'selected' : ''}>${isEn ? 'Hidden' : 'Скрыт'}</option>
              </select>
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-glow w-full">${t('btn_save')}</button>
        </form>
      </div>
    `, 'customize');

    hydrateEntryPhotos(document.getElementById('modalBody'));
    document.getElementById('cfgAddSgBtn').onclick = () => openSavingsGoalModal();

    document.querySelectorAll('[data-cfg-sg-move]').forEach((b) => {
      b.onclick = async () => {
        await DB.moveSavingsGoal(b.dataset.cfgSgMove, Number(b.dataset.dir));
        renderTodayView();
        openCustomizeScreenModal();
      };
    });
    document.querySelectorAll('[data-cfg-sg-edit]').forEach((b) => {
      b.onclick = () => {
        const g = (DB.state.savingsGoals || []).find((x) => x.id === b.dataset.cfgSgEdit);
        if (g) openSavingsGoalModal(g);
      };
    });
    document.querySelectorAll('[data-cfg-sg-del]').forEach((b) => {
      b.onclick = async () => {
        if (!confirm('Удалить цель?')) return;
        await DB.deleteSavingsGoal(b.dataset.cfgSgDel);
        renderTodayView();
        openCustomizeScreenModal();
      };
    });
    document.querySelectorAll('[data-cfg-ct-move]').forEach((b) => {
      b.onclick = async () => {
        await DB.moveCustomTracker(b.dataset.cfgCtMove, Number(b.dataset.dir));
        renderTodayView();
        openCustomizeScreenModal();
      };
    });
    document.querySelectorAll('[data-cfg-ct-del]').forEach((b) => {
      b.onclick = async () => {
        if (!confirm('Удалить категорию?')) return;
        await DB.deleteCustomTracker(b.dataset.cfgCtDel);
        renderTodayView();
        openCustomizeScreenModal();
      };
    });
    document.querySelectorAll('[data-cfg-ec-del]').forEach((b) => {
      b.onclick = async () => {
        await DB.deleteExpenseCat(b.dataset.cfgEcDel);
        toast('Категория расходов удалена', 'warn');
        openCustomizeScreenModal();
      };
    });

    document.getElementById('customScreenForm').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const nextShow = {};
      rows.forEach(([key]) => { nextShow[key] = fd.get(`card_${key}`) === 'on'; });
      await DB.saveSettings({
        showCards: nextShow,
        alcoholEnabled: document.getElementById('csAlc').value === '1',
        nicotineEnabled: document.getElementById('csNic').value === '1'
      });
      haptic('success');
      closeModal();
      toast(isEn ? 'Configuration saved!' : 'Конфигурация сохранена!');
      renderTodayView();
    };
  }

  function miniRingSvg(pct, color) {
    const r = 17;
    const c = 2 * Math.PI * r;
    const clamped = Math.max(0, Math.min(1, Number(pct) || 0));
    return `
      <svg viewBox="0 0 42 42" width="42" height="42" style="flex-shrink:0;transform:rotate(-90deg)" aria-hidden="true">
        <circle cx="21" cy="21" r="${r}" fill="none" stroke="rgba(255,255,255,0.11)" stroke-width="4.2"/>
        <circle cx="21" cy="21" r="${r}" fill="none" stroke="${color}" stroke-width="4.2" stroke-linecap="round"
          stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - clamped)).toFixed(1)}"/>
      </svg>`;
  }

  function renderQuickWeekSummaryHtml() {
    const st = computeStats('week');
    const s = DB.state.settings;
    const cur = s.currency || '₽';
    const kcalPct = st.foodDays ? st.avgKcal / Math.max(1, s.kcalLimit || 1600) : 0;
    const kcalColor = st.avgKcal > (s.kcalLimit || 1600) ? '#ff6b7a' : '#5eead4';
    const moneyPct = st.moneyDays ? st.avgMoney / Math.max(1, s.moneyLimit || 1500) : 0;
    const stepsPct = st.stepsDays ? st.avgSteps / Math.max(1, s.stepsGoal || 10000) : 0;
    const waterPct = st.waterDays ? st.avgWater / Math.max(1, s.waterGoal || 2000) : 0;
    return `
      <div class="mini-ring-grid tabular">
        <div class="mini-ring-card">
          ${miniRingSvg(kcalPct, kcalColor)}
          <div style="min-width:0">
            <div class="mini-stat-label">Ккал / день</div>
            <div style="font-size:15px;font-weight:700">${st.foodDays ? fmt(st.avgKcal) : '—'}</div>
            <div style="font-size:10.5px;color:${st.kcalInLimitPct >= 70 ? '#6ee7b7' : 'var(--text-muted)'}">${st.foodDays ? `${st.kcalInLimitPct}% в лимите` : 'нет записей'}</div>
          </div>
        </div>
        <div class="mini-ring-card">
          ${miniRingSvg(moneyPct, st.avgMoney > (s.moneyLimit || 1500) ? '#ff6b7a' : '#fbbf24')}
          <div style="min-width:0">
            <div class="mini-stat-label">Траты / день</div>
            <div style="font-size:15px;font-weight:700;color:var(--money)">${st.moneyDays ? `${fmt(st.avgMoney)} ${esc(cur)}` : '—'}</div>
            <div style="font-size:10.5px;color:var(--text-muted)">${st.totalMoney ? `всего ${fmt(st.totalMoney)} ${esc(cur)}` : 'нет трат'}</div>
          </div>
        </div>
        <div class="mini-ring-card">
          ${miniRingSvg(stepsPct, '#818cf8')}
          <div style="min-width:0">
            <div class="mini-stat-label">Шаги / день</div>
            <div style="font-size:15px;font-weight:700;color:var(--steps)">${st.stepsDays ? fmt(st.avgSteps) : '—'}</div>
            <div style="font-size:10.5px;color:var(--text-muted)">${st.stepsDays ? `${st.stepsGoalPct}% цель` : 'нет данных'}</div>
          </div>
        </div>
        <div class="mini-ring-card">
          ${miniRingSvg(waterPct, '#38bdf8')}
          <div style="min-width:0">
            <div class="mini-stat-label">Вода / день</div>
            <div style="font-size:15px;font-weight:700;color:var(--water)">${st.waterDays ? `${(st.avgWater / 1000).toFixed(2)} л` : '—'}</div>
            <div style="font-size:10.5px;color:var(--text-muted)">${st.waterDays ? `${st.waterGoalPct}% цель` : 'нет данных'}</div>
          </div>
        </div>
      </div>
      <div style="font-size:11.5px;color:var(--text-muted);margin-top:10px;display:flex;justify-content:space-between">
        <span>Серия в лимите: <strong style="color:var(--accent-mint)">${st.currentStreak} ${plural(st.currentStreak, 'день', 'дня', 'дней')}</strong></span>
        <span>Заполнено: ${st.loggedAnyDays}/7</span>
      </div>`;
  }

  // ---------- View 2: Food Diary ----------
  function renderFoodView() {
    const view = document.getElementById('view-food');
    const s = DB.state.settings;
    const d = DB.getDaySummary(appState.date);
    const remain = s.kcalLimit - d.kcal;

    const mealGroups = MEAL_TYPES
      .filter((m) => appState.foodFilterMeal === 'all' || appState.foodFilterMeal === m.id)
      .map((m) => {
        const items = d.entries.filter((e) => e.mealType === m.id);
        const kcal = Math.round(items.reduce((acc, x) => acc + (Number(x.kcal) || 0), 0));
        return `
          <article class="glass card meal-group">
            <div class="meal-group-head">
              <div class="meal-group-title">
                <span>${m.emoji}</span>
                <span>${m.label}</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px">
                <span class="meal-group-kcal tabular">${fmt(kcal)} ккал</span>
                <button class="btn btn-glass btn-xs" data-add-meal="${m.id}">+ Добавить</button>
              </div>
            </div>
            ${items.length
              ? `<div class="entry-list">${items.map(renderEntryHtml).join('')}</div>`
              : `<div style="font-size:12.5px;color:var(--text-muted);padding:4px 2px">Пока пусто</div>`}
          </article>`;
      }).join('');

    view.innerHTML = `
      <div class="glass meals-summary-bar tabular">
        <div>
          <div style="font-size:12px;color:var(--text-muted)">Итого за день</div>
          <div style="font-size:22px;font-weight:700">
            ${fmt(d.kcal)} <button type="button" class="editable-meta" id="foodLimitTrigger" style="font-size:13px;color:var(--text-muted);font-weight:600" title="Изменить норму калорий">/ ${fmt(s.kcalLimit)} ккал ✎</button>
          </div>
          <div style="font-size:12px;color:${remain < 0 ? '#ff8a95' : 'var(--accent-mint)'}">
            ${remain < 0 ? `Перебор ${fmt(Math.abs(remain))} ккал` : `Можно ещё ${fmt(remain)} ккал`}
            · <span class="macro-dot-p">Б ${fmt(d.p, 1)}</span>
            · <span class="macro-dot-f">Ж ${fmt(d.f, 1)}</span>
            · <span class="macro-dot-c">У ${fmt(d.c, 1)}</span>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-glass btn-sm" id="foodCustomDbBtn">Мои продукты (${DB.state.customFoods.length})</button>
          <button class="btn btn-primary btn-sm" id="foodTopAddBtn">
            <span data-icon="plus" style="width:15px;height:15px"></span>
            <span>Добавить еду</span>
          </button>
        </div>
      </div>

      <div class="chips-scroll" style="margin-bottom:12px">
        <button class="btn-chip ${appState.foodFilterMeal === 'all' ? 'active' : ''}" data-filter-meal="all">Все приёмы</button>
        ${MEAL_TYPES.map((m) => `
          <button class="btn-chip ${appState.foodFilterMeal === m.id ? 'active' : ''}" data-filter-meal="${m.id}">${m.emoji} ${m.label}</button>
        `).join('')}
      </div>

      ${mealGroups}
    `;

    hydrateIcons(view);
    bindEntryActions(view);
    hydrateEntryPhotos(view);

    document.getElementById('foodTopAddBtn').onclick = () => openFoodModal();
    const flt = document.getElementById('foodLimitTrigger');
    if (flt) flt.onclick = () => openKcalLimitModal();
    document.getElementById('foodCustomDbBtn').onclick = () => openCustomFoodsModal();
    view.querySelectorAll('[data-add-meal]').forEach((b) => {
      b.onclick = () => openFoodModal({ mealType: b.dataset.addMeal });
    });
    view.querySelectorAll('[data-filter-meal]').forEach((b) => {
      b.onclick = () => {
        appState.foodFilterMeal = b.dataset.filterMeal;
        renderFoodView();
      };
    });
  }

  // ---------- Statistics Engine ----------
  function computeStats(period) {
    const s = DB.state.settings;
    const today = DB.todayStr();
    const allDates = DB.getAllDatesWithData();
    let startDate;
    let totalDays;

    if (period === 'week') {
      totalDays = 7;
      startDate = DB.addDays(today, -6);
    } else if (period === 'month') {
      totalDays = 30;
      startDate = DB.addDays(today, -29);
    } else if (period === 'year') {
      totalDays = 365;
      startDate = DB.addDays(today, -364);
    } else {
      startDate = allDates.length ? allDates[0] : today;
      const diffMs = DB.parseDateStr(today) - DB.parseDateStr(startDate);
      totalDays = Math.max(1, Math.round(diffMs / 86400000) + 1);
    }

    const daily = [];
    for (let i = 0; i < totalDays; i++) {
      const date = DB.addDays(startDate, i);
      daily.push(DB.getDaySummary(date));
    }

    let sumKcal = 0, sumP = 0, sumF = 0, sumC = 0, foodDays = 0, kcalInLimit = 0;
    let sumMoney = 0, moneyDays = 0, moneyInLimit = 0;
    let sumSteps = 0, stepsDays = 0, stepsGoalMet = 0;
    let sumWater = 0, waterDays = 0, waterGoalMet = 0;
    let sumSleep = 0, sleepDays = 0, sleepGoalMet = 0;
    let sumWeight = 0, weightDays = 0, sumSugar = 0, sugarDays = 0, sugarInLim = 0;
    let loggedAnyDays = 0;
    const catTotals = {};
    const customAgg = {};
    (DB.state.customTrackers || []).forEach((t) => {
      customAgg[t.id] = { tracker: t, sum: 0, days: 0, met: 0 };
    });

    daily.forEach((d) => {
      if (d.hasAny) loggedAnyDays++;
      if (d.hasFood) {
        foodDays++;
        sumKcal += d.kcal;
        sumP += d.p;
        sumF += d.f;
        sumC += d.c;
        if (d.kcal <= s.kcalLimit) kcalInLimit++;
      }
      if (d.hasMoney) {
        moneyDays++;
        sumMoney += d.money;
        if (d.money <= s.moneyLimit) moneyInLimit++;
        d.expenses.forEach((x) => {
          catTotals[x.category] = (catTotals[x.category] || 0) + (Number(x.amount) || 0);
        });
      }
      if (d.hasSteps) {
        stepsDays++;
        sumSteps += d.steps;
        if (d.steps >= s.stepsGoal) stepsGoalMet++;
      }
      if (d.hasWater) {
        waterDays++;
        sumWater += d.water;
        if (d.water >= s.waterGoal) waterGoalMet++;
      }
      if (d.hasSleep) {
        sleepDays++;
        sumSleep += d.sleep;
        if (d.sleep >= (s.sleepGoal || 8)) sleepGoalMet++;
      }
      if (d.hasWeight) { weightDays++; sumWeight += d.weight; }
      if (d.hasSugar) { sugarDays++; sumSugar += d.sugar; if (d.sugar <= (s.sugarLimit || 6.1)) sugarInLim++; }
      if (d.custom) {
        for (const [tid, val] of Object.entries(d.custom)) {
          const num = Number(val) || 0;
          if (num <= 0 || !customAgg[tid]) continue;
          const ag = customAgg[tid];
          ag.days++;
          ag.sum += num;
          if (ag.tracker.goal > 0) {
            if (ag.tracker.mode === 'max' ? num <= ag.tracker.goal : num >= ag.tracker.goal) ag.met++;
          }
        }
      }
    });

    // Streak (current & best across all logged food days)
    let currentStreak = 0;
    let cursor = today;
    // Allow today if empty? Start from yesterday if today has no food yet
    if (!DB.getDaySummary(cursor).hasFood) cursor = DB.addDays(cursor, -1);
    for (let i = 0; i < 400; i++) {
      const ds = DB.getDaySummary(cursor);
      if (ds.hasFood && ds.kcal <= s.kcalLimit) {
        currentStreak++;
        cursor = DB.addDays(cursor, -1);
      } else {
        break;
      }
    }

    let bestStreak = 0, run = 0;
    daily.forEach((d) => {
      if (d.hasFood && d.kcal <= s.kcalLimit) {
        run++;
        if (run > bestStreak) bestStreak = run;
      } else if (d.hasFood) {
        run = 0;
      }
    });

    const mode = s.avgMode || 'logged';
    const denFood = mode === 'all' ? totalDays : (foodDays || 1);
    const denMoney = mode === 'all' ? totalDays : (moneyDays || 1);
    const denSteps = mode === 'all' ? totalDays : (stepsDays || 1);
    const denWater = mode === 'all' ? totalDays : (waterDays || 1);
    const denSleep = mode === 'all' ? totalDays : (sleepDays || 1);

    // Build chart series (daily for ≤ 45 days, monthly averages for year / longer all-time)
    let series;
    if (totalDays <= 45) {
      series = {
        grouped: 'day',
        labels: daily.map((d) => {
          if (totalDays <= 7) return DAYS_SHORT[DB.parseDateStr(d.date).getDay()];
          return formatShortDay(d.date);
        }),
        tooltipsPrefix: daily.map((d) => formatDateRu(d.date)),
        kcal: daily.map((d) => d.kcal),
        p: daily.map((d) => d.p),
        f: daily.map((d) => d.f),
        c: daily.map((d) => d.c),
        money: daily.map((d) => d.money),
        steps: daily.map((d) => d.steps),
        water: daily.map((d) => d.water),
        sleep: daily.map((d) => d.sleep),
        weight: daily.map((d) => d.weight),
        sugar: daily.map((d) => d.sugar),
        custom: Object.fromEntries((DB.state.customTrackers || []).map((t) => [t.id, daily.map((d) => Number((d.custom && d.custom[t.id]) || 0))]))
      };
    } else {
      const buckets = new Map();
      daily.forEach((d) => {
        const key = d.date.slice(0, 7); // YYYY-MM
        if (!buckets.has(key)) {
          buckets.set(key, { key, kcal: 0, p: 0, f: 0, c: 0, fd: 0, money: 0, md: 0, steps: 0, sd: 0, water: 0, wd: 0, sleep: 0, sld: 0, days: 0, ct: {}, ctd: {} });
        }
        const b = buckets.get(key);
        b.days++;
        if (d.hasFood) { b.fd++; b.kcal += d.kcal; b.p += d.p; b.f += d.f; b.c += d.c; }
        if (d.hasMoney) { b.md++; b.money += d.money; }
        if (d.hasSteps) { b.sd++; b.steps += d.steps; }
        if (d.hasWater) { b.wd++; b.water += d.water; }
        if (d.hasSleep) { b.sld++; b.sleep += d.sleep; }
        if (d.hasWeight) { b.wtd = (b.wtd || 0) + 1; b.wt = (b.wt || 0) + d.weight; }
        if (d.hasSugar) { b.sgd = (b.sgd || 0) + 1; b.sg = (b.sg || 0) + d.sugar; }
        if (d.custom) {
          for (const [tid, v] of Object.entries(d.custom)) {
            if (Number(v) > 0) { b.ct[tid] = (b.ct[tid] || 0) + Number(v); b.ctd[tid] = (b.ctd[tid] || 0) + 1; }
          }
        }
      });
      const arr = Array.from(buckets.values()).sort((a, b) => a.key.localeCompare(b.key));
      const div = (sum, active, total) => {
        const d = mode === 'all' ? total : active;
        return d > 0 ? Math.round((sum / d) * 100) / 100 : 0;
      };
      series = {
        grouped: 'month',
        labels: arr.map((b) => {
          const [yy, mm] = b.key.split('-').map(Number);
          return arr.length > 12 ? `${MONTHS_SHORT[mm - 1]} ${String(yy).slice(2)}` : MONTHS_SHORT[mm - 1];
        }),
        tooltipsPrefix: arr.map((b) => {
          const [yy, mm] = b.key.split('-').map(Number);
          return `${MONTHS_SHORT[mm - 1]} ${yy} (ср./день)`;
        }),
        kcal: arr.map((b) => Math.round(div(b.kcal, b.fd, b.days))),
        p: arr.map((b) => Math.round(div(b.p, b.fd, b.days))),
        f: arr.map((b) => Math.round(div(b.f, b.fd, b.days))),
        c: arr.map((b) => Math.round(div(b.c, b.fd, b.days))),
        money: arr.map((b) => Math.round(div(b.money, b.md, b.days))),
        steps: arr.map((b) => Math.round(div(b.steps, b.sd, b.days))),
        water: arr.map((b) => Math.round(div(b.water, b.wd, b.days))),
        sleep: arr.map((b) => div(b.sleep, b.sld, b.days)),
        weight: arr.map((b) => div(b.wt || 0, b.wtd || 0, b.days)),
        sugar: arr.map((b) => div(b.sg || 0, b.sgd || 0, b.days)),
        custom: Object.fromEntries((DB.state.customTrackers || []).map((t) => [t.id, arr.map((b) => div(b.ct[t.id] || 0, b.ctd[t.id] || 0, b.days))]))
      };
    }

    return {
      period,
      startDate,
      endDate: today,
      totalDays,
      loggedAnyDays,
      foodDays,
      moneyDays,
      stepsDays,
      waterDays,
      sleepDays,
      avgSleep: sleepDays || mode === 'all' ? Math.round((sumSleep / denSleep) * 100) / 100 : 0,
      sleepGoalPct: sleepDays ? Math.round((sleepGoalMet / sleepDays) * 100) : 0,
      weightDays,
      avgWeight: weightDays ? Math.round((sumWeight / weightDays) * 10) / 10 : 0,
      sugarDays,
      avgSugar: sugarDays ? Math.round((sumSugar / sugarDays) * 10) / 10 : 0,
      sugarInLimPct: sugarDays ? Math.round((sugarInLim / sugarDays) * 100) : 0,
      customStats: Object.values(customAgg).map((ag) => ({
        tracker: ag.tracker,
        days: ag.days,
        total: Math.round(ag.sum * 100) / 100,
        avg: ag.days || mode === 'all' ? Math.round((ag.sum / (mode === 'all' ? totalDays : (ag.days || 1))) * 100) / 100 : 0,
        metPct: ag.days && ag.tracker.goal > 0 ? Math.round((ag.met / ag.days) * 100) : 0,
        streak: DB.getTrackerStreak(ag.tracker)
      })),
      avgKcal: foodDays || mode === 'all' ? Math.round(sumKcal / denFood) : 0,
      avgP: foodDays || mode === 'all' ? Math.round((sumP / denFood) * 10) / 10 : 0,
      avgF: foodDays || mode === 'all' ? Math.round((sumF / denFood) * 10) / 10 : 0,
      avgC: foodDays || mode === 'all' ? Math.round((sumC / denFood) * 10) / 10 : 0,
      totalKcal: Math.round(sumKcal),
      kcalInLimitPct: foodDays ? Math.round((kcalInLimit / foodDays) * 100) : 0,
      kcalInLimit,
      avgMoney: moneyDays || mode === 'all' ? Math.round(sumMoney / denMoney) : 0,
      totalMoney: Math.round(sumMoney),
      moneyInLimitPct: moneyDays ? Math.round((moneyInLimit / moneyDays) * 100) : 0,
      avgSteps: stepsDays || mode === 'all' ? Math.round(sumSteps / denSteps) : 0,
      totalSteps: Math.round(sumSteps),
      stepsGoalPct: stepsDays ? Math.round((stepsGoalMet / stepsDays) * 100) : 0,
      avgWater: waterDays || mode === 'all' ? Math.round(sumWater / denWater) : 0,
      totalWater: Math.round(sumWater),
      waterGoalPct: waterDays ? Math.round((waterGoalMet / waterDays) * 100) : 0,
      currentStreak,
      bestStreak,
      catTotals,
      series,
      history: daily.filter((d) => d.hasAny).reverse().slice(0, 60)
    };
  }

  // ---------- View 3: Statistics ----------
  function renderStatsView() {
    const view = document.getElementById('view-stats');
    const s = DB.state.settings;
    const cur = s.currency || '₽';
    const st = computeStats(appState.statsPeriod);
    const periodLabels = { week: 'Неделя (7 дн.)', month: 'Месяц (30 дн.)', year: 'Год (365 дн.)', all: 'Всё время' };

    const catArr = Object.entries(st.catTotals).sort((a, b) => b[1] - a[1]);
    const catMax = catArr.length ? catArr[0][1] : 1;

    view.innerHTML = `
      <div class="stats-controls">
        <div class="segmented" role="tablist" aria-label="Период статистики">
          ${Object.entries(periodLabels).map(([k, lbl]) => `
            <button class="seg-btn ${appState.statsPeriod === k ? 'active' : ''}" data-period="${k}">${lbl.split(' ')[0]}</button>
          `).join('')}
        </div>

        <button class="btn btn-glass btn-sm" id="toggleAvgModeBtn" title="Переключить расчёт среднего">
          ${s.avgMode === 'all' ? 'Среднее: по всем дням' : 'Среднее: по заполненным'}
        </button>
      </div>

      <div class="kpi-grid tabular">
        <article class="glass kpi-card">
          <div class="kpi-top">
            <span>Калории (ср.)</span>
            <span style="color:var(--accent-mint)" data-icon="flame"></span>
          </div>
          <div class="kpi-val">${st.foodDays ? fmt(st.avgKcal) : '—'} <small>ккал</small></div>
          <div class="kpi-sub">
            ${st.foodDays ? `${st.kcalInLimit}/${st.foodDays} дн. в лимите (${st.kcalInLimitPct}%)` : 'Нет записей за период'}
            ${st.foodDays ? `<br>От лимита: <strong style="color:${st.avgKcal <= s.kcalLimit ? '#6ee7b7' : '#ff8a95'}">${st.avgKcal <= s.kcalLimit ? '' : '+'}${fmt(st.avgKcal - s.kcalLimit)} ккал</strong>` : ''}
          </div>
        </article>

        <article class="glass kpi-card">
          <div class="kpi-top">
            <span>Б / Ж / У (ср.)</span>
            <span style="color:var(--protein)" data-icon="utensils"></span>
          </div>
          <div class="kpi-val" style="font-size:19px">
            ${st.foodDays ? `<span style="color:#7dd3fc">${fmt(st.avgP)}</span> / <span style="color:#fcd34d">${fmt(st.avgF)}</span> / <span style="color:#6ee7b7">${fmt(st.avgC)}</span>` : '—'}
          </div>
          <div class="kpi-sub">грамм в день<br>Цель: ${fmt(s.proteinTarget)} / ${fmt(s.fatTarget)} / ${fmt(s.carbTarget)} г</div>
        </article>

        <article class="glass kpi-card">
          <div class="kpi-top">
            <span>Деньги (ср.)</span>
            <span style="color:var(--money)" data-icon="wallet"></span>
          </div>
          <div class="kpi-val" style="color:var(--money)">${st.moneyDays ? fmt(st.avgMoney) : '—'} <small>${esc(cur)}</small></div>
          <div class="kpi-sub">
            Всего: <strong>${fmt(st.totalMoney)} ${esc(cur)}</strong><br>
            ${st.moneyDays ? `В бюджете: ${st.moneyInLimitPct}% дн.` : 'Нет трат за период'}
          </div>
        </article>

        <article class="glass kpi-card">
          <div class="kpi-top">
            <span>Шаги (ср.)</span>
            <span style="color:var(--steps)" data-icon="steps"></span>
          </div>
          <div class="kpi-val" style="color:var(--steps)">${st.stepsDays ? fmt(st.avgSteps) : '—'}</div>
          <div class="kpi-sub">
            Всего: ${fmt(st.totalSteps)}<br>
            ${st.stepsDays ? `Цель выполнена: ${st.stepsGoalPct}% дн.` : 'Нет данных за период'}
          </div>
        </article>

        <article class="glass kpi-card">
          <div class="kpi-top">
            <span>Вода (ср.)</span>
            <span style="color:var(--water)" data-icon="water"></span>
          </div>
          <div class="kpi-val" style="color:var(--water)">${st.waterDays ? (st.avgWater / 1000).toFixed(2) : '—'} <small>л</small></div>
          <div class="kpi-sub">
            Всего: ${(st.totalWater / 1000).toFixed(1)} л<br>
            ${st.waterDays ? `Цель: ${st.waterGoalPct}% дн.` : 'Нет данных за период'}
          </div>
        </article>

        <article class="glass kpi-card">
          <div class="kpi-top">
            <span>Сон (ср.)</span>
            <span style="color:var(--sleep)" data-icon="moon"></span>
          </div>
          <div class="kpi-val" style="color:var(--sleep)">${st.sleepDays ? fmt(st.avgSleep, 2) : '—'} <small>ч</small></div>
          <div class="kpi-sub">
            ${st.sleepDays ? `Цель: ${st.sleepGoalPct}% дн.` : 'Нет данных за период'}<br>
            Серия: ${DB.getSleepStreak(s.sleepGoal || 8)} дн.
          </div>
        </article>

        <article class="glass kpi-card">
          <div class="kpi-top">
            <span>Вес / Сахар (ср.)</span>
            <span style="color:#fb7185" data-icon="flame"></span>
          </div>
          <div class="kpi-val" style="font-size:19px">
            <span style="color:var(--text)">${st.weightDays ? `${fmt(st.avgWeight, 1)} кг` : '—'}</span>
            <span style="color:var(--text-muted);font-size:14px"> / </span>
            <span style="color:${st.sugarDays && st.avgSugar > (s.sugarLimit || 6.1) ? '#ff8a95' : '#fb7185'}">${st.sugarDays ? fmt(st.avgSugar, 1) : '—'}</span>
          </div>
          <div class="kpi-sub">Цель веса: ${fmt(s.weightGoal || 70, 1)} кг<br>Сахар в норме: ${st.sugarDays ? `${st.sugarInLimPct}% дн.` : '—'}</div>
        </article>
      </div>

      <!-- Main Chart Card -->
      <article class="glass chart-card">
        <div class="card-head" style="flex-wrap:wrap">
          <div>
            <h2 class="card-title">Динамика: ${periodLabels[appState.statsPeriod]}</h2>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px">
              ${st.series.grouped === 'month' ? 'Показано среднее по дням внутри каждого месяца' : 'Наведи или нажми на столбик для деталей'}
            </div>
          </div>
          <div class="chips-wrap">
            ${[
              ['kcal', 'Калории'],
              ['macros', 'БЖУ'],
              ['money', `Деньги ${cur}`],
              ['steps', 'Шаги'],
              ['water', 'Вода'],
              ['sleep', 'Сон'],
              ['weight', 'Вес кг'],
              ['sugar', 'Сахар'],
              ...(DB.state.customTrackers || []).map((t) => [`ct:${t.id}`, t.name])
            ].map(([k, lbl]) => `
              <button class="btn-chip ${appState.statsChartMetric === k ? 'active' : ''}" data-chart-metric="${esc(k)}">${esc(lbl)}</button>
            `).join('')}
          </div>
        </div>
        <div class="chart-wrap">
          <canvas id="statsChartCanvas" class="chart-canvas"></canvas>
          <div id="statsChartTooltip" class="chart-tooltip hidden"></div>
        </div>
        ${appState.statsChartMetric === 'macros' ? `
          <div style="display:flex;gap:14px;justify-content:center;font-size:12px;color:var(--text-dim);margin-top:8px">
            <span>● <span style="color:#56ccf2">Белки</span></span>
            <span>● <span style="color:#f5b041">Жиры</span></span>
            <span>● <span style="color:#4cd997">Углеводы</span></span>
          </div>
        ` : ''}
      </article>

      <!-- Breakdown Row -->
      <div class="stats-two-col">
        <article class="glass card">
          <div class="card-head">
            <h2 class="card-title">Баланс БЖУ и дисциплина</h2>
            <span class="pill pill-ok tabular">Серия: ${st.currentStreak} дн.</span>
          </div>
          <div class="macro-donut-wrap">
            ${CHARTS.renderMacroDonutSvg(st.avgP, st.avgF, st.avgC)}
            <div style="flex:1;min-width:150px" class="tabular">
              <div style="display:flex;justify-content:space-between;padding:5px 0;font-size:13.5px">
                <span style="color:#7dd3fc">Белки</span><strong>${fmt(st.avgP, 1)} г/день</strong>
              </div>
              <div style="display:flex;justify-content:space-between;padding:5px 0;font-size:13.5px">
                <span style="color:#fcd34d">Жиры</span><strong>${fmt(st.avgF, 1)} г/день</strong>
              </div>
              <div style="display:flex;justify-content:space-between;padding:5px 0;font-size:13.5px">
                <span style="color:#6ee7b7">Углеводы</span><strong>${fmt(st.avgC, 1)} г/день</strong>
              </div>
              <div class="divider"></div>
              <div style="font-size:12px;color:var(--text-muted)">
                Лучшая серия в лимите: <strong style="color:var(--text)">${st.bestStreak} ${plural(st.bestStreak, 'день', 'дня', 'дней')}</strong><br>
                Всего дней с записями: <strong style="color:var(--text)">${st.loggedAnyDays} из ${st.totalDays}</strong><br>
                Без алкоголя: <strong style="color:#c4b5fd">${DB.daysSince(s.alcoholStartDate)} дн.</strong> (рекорд ${Math.max(DB.daysSince(s.alcoholStartDate), s.alcoholBest || 0)})<br>
                Без никотина: <strong style="color:#6ee7b7">${DB.daysSince(s.nicotineStartDate)} дн.</strong> (рекорд ${Math.max(DB.daysSince(s.nicotineStartDate), s.nicotineBest || 0)})
              </div>
            </div>
          </div>
        </article>

        <article class="glass card">
          <div class="card-head">
            <h2 class="card-title">Расходы по категориям</h2>
            <span class="pill pill-neutral tabular">${fmt(st.totalMoney)} ${esc(cur)}</span>
          </div>
          ${catArr.length ? `
            <div class="cat-bar-list tabular">
              ${catArr.map(([cat, sum]) => `
                <div class="cat-bar-row">
                  <div class="cat-bar-meta">
                    <span>${esc(getExpCatLabel(cat))}</span>
                    <span><strong>${fmt(sum)} ${esc(cur)}</strong> <small style="color:var(--text-muted)">(${Math.round((sum / Math.max(1, st.totalMoney)) * 100)}%)</small></span>
                  </div>
                  <div class="macro-bar" style="height:7px">
                    <div class="progress-fill money" style="width:${(sum / catMax) * 100}%"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="empty-state" style="padding:18px">За выбранный период расходов пока нет</div>`}
        </article>
      </div>

      ${st.customStats && st.customStats.length ? `
        <article class="glass card" style="margin-bottom:14px">
          <div class="card-head">
            <h2 class="card-title">Свои категории (в среднем за период)</h2>
          </div>
          <div class="custom-trackers-grid tabular">
            ${st.customStats.map((cs) => `
              <div class="mini-stat" style="text-align:left;padding:12px;border-left:3px solid ${esc(cs.tracker.color)}">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <strong style="font-size:13.5px">${esc(cs.tracker.emoji || '⭐')} ${esc(cs.tracker.name)}</strong>
                  <span style="font-size:11px;color:var(--text-muted)">🔥 ${cs.streak} дн.</span>
                </div>
                <div style="font-size:20px;font-weight:700;margin-top:4px;color:${esc(cs.tracker.color)}">${cs.days ? fmt(cs.avg, 2) : '—'} <small style="font-size:12px;color:var(--text-muted)">${esc(cs.tracker.unit)}/д</small></div>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px">Всего: ${fmt(cs.total, 1)} ${esc(cs.tracker.unit)}${cs.tracker.goal > 0 ? ` · Цель: ${cs.metPct}% дн.` : ''}</div>
              </div>
            `).join('')}
          </div>
        </article>
      ` : ''}

      <!-- History Table -->
      <article class="glass card">
        <div class="card-head">
          <h2 class="card-title">История по дням</h2>
          <span style="font-size:12px;color:var(--text-muted)">Нажми на день, чтобы открыть его</span>
        </div>
        ${st.history.length ? `
          <div class="history-table-wrap">
            <table class="history-table tabular">
              <thead>
                <tr>
                  <th>Дата</th>
                  <th>Ккал</th>
                  <th>Б / Ж / У</th>
                  <th>Деньги</th>
                  <th>Шаги</th>
                  <th>Вода</th>
                  <th>Сон</th>
                  <th>Вес</th>
                  <th>Сахар</th>
                </tr>
              </thead>
              <tbody>
                ${st.history.map((d) => `
                  <tr class="clickable" data-jump-date="${d.date}">
                    <td><strong>${formatDateRu(d.date)}</strong></td>
                    <td style="color:${d.hasFood ? (d.kcal > s.kcalLimit ? '#ff8a95' : '#6ee7b7') : 'var(--text-muted)'}">
                      ${d.hasFood ? `${fmt(d.kcal)} ккал` : '—'}
                    </td>
                    <td style="color:var(--text-dim)">${d.hasFood ? `${Math.round(d.p)} / ${Math.round(d.f)} / ${Math.round(d.c)}` : '—'}</td>
                    <td style="color:${d.money > s.moneyLimit ? '#ff8a95' : 'var(--money)'}">${d.hasMoney ? `${fmt(d.money)} ${esc(cur)}` : '—'}</td>
                    <td style="color:var(--steps)">${d.hasSteps ? fmt(d.steps) : '—'}</td>
                    <td style="color:var(--water)">${d.hasWater ? `${fmt(d.water)} мл` : '—'}</td>
                    <td style="color:var(--sleep)">${d.hasSleep ? `${fmt(d.sleep, 1)} ч` : '—'}</td>
                    <td>${d.hasWeight ? `${fmt(d.weight, 1)} кг` : '—'}</td>
                    <td style="color:${d.hasSugar && d.sugar > (s.sugarLimit || 6.1) ? '#ff8a95' : '#fb7185'}">${d.hasSugar ? fmt(d.sugar, 1) : '—'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="empty-state">
            За выбранный период данных пока нет. Начни записывать еду, расходы, шаги или воду — или нажми «Загрузить демо-данные» в разделе «Лимиты», чтобы посмотреть графики в действии.
          </div>
        `}
      </article>
    `;

    hydrateIcons(view);

    view.querySelectorAll('[data-period]').forEach((b) => {
      b.onclick = () => {
        appState.statsPeriod = b.dataset.period;
        renderStatsView();
      };
    });
    view.querySelectorAll('[data-chart-metric]').forEach((b) => {
      b.onclick = () => {
        appState.statsChartMetric = b.dataset.chartMetric;
        renderStatsView();
      };
    });
    view.querySelectorAll('[data-jump-date]').forEach((tr) => {
      tr.onclick = () => {
        appState.date = tr.dataset.jumpDate;
        setTab('today');
      };
    });
    document.getElementById('toggleAvgModeBtn').onclick = async () => {
      await DB.saveSettings({ avgMode: s.avgMode === 'all' ? 'logged' : 'all' });
      renderStatsView();
    };

    // Draw chart
    requestAnimationFrame(() => drawStatsChart(st));
  }

  function drawStatsChart(st) {
    const canvas = document.getElementById('statsChartCanvas');
    const tip = document.getElementById('statsChartTooltip');
    if (!canvas) return;
    const s = DB.state.settings;
    const cur = s.currency || '₽';
    const m = appState.statsChartMetric;
    const ser = st.series;

    if (m === 'macros') {
      CHARTS.drawStackedMacrosChart(canvas, tip, {
        labels: ser.labels,
        p: ser.p,
        f: ser.f,
        c: ser.c,
        tooltips: ser.labels.map((_, i) => `${ser.tooltipsPrefix[i]} · Б ${Math.round(ser.p[i])}г · Ж ${Math.round(ser.f[i])}г · У ${Math.round(ser.c[i])}г`)
      });
    } else if (m === 'kcal') {
      CHARTS.drawBarChart(canvas, tip, {
        labels: ser.labels,
        values: ser.kcal,
        tooltips: ser.labels.map((_, i) => `${ser.tooltipsPrefix[i]}: ${fmt(ser.kcal[i])} ккал`),
        limit: s.kcalLimit,
        limitLabel: `Лимит ${fmt(s.kcalLimit)}`,
        mode: 'maxLimit',
        colorStart: '#0ea5e9',
        colorEnd: '#5eead4',
        unit: 'ккал'
      });
    } else if (m === 'money') {
      CHARTS.drawBarChart(canvas, tip, {
        labels: ser.labels,
        values: ser.money,
        tooltips: ser.labels.map((_, i) => `${ser.tooltipsPrefix[i]}: ${fmt(ser.money[i])} ${cur}`),
        limit: s.moneyLimit,
        limitLabel: `Бюджет ${fmt(s.moneyLimit)} ${cur}`,
        mode: 'maxLimit',
        colorStart: '#d97706',
        colorEnd: '#fde68a',
        unit: cur
      });
    } else if (m === 'steps') {
      CHARTS.drawBarChart(canvas, tip, {
        labels: ser.labels,
        values: ser.steps,
        tooltips: ser.labels.map((_, i) => `${ser.tooltipsPrefix[i]}: ${fmt(ser.steps[i])} шагов`),
        limit: s.stepsGoal,
        limitLabel: `Цель ${fmt(s.stepsGoal)}`,
        mode: 'goal',
        colorStart: '#0284c7',
        colorEnd: '#7dd3fc',
        unit: 'шагов'
      });
    } else if (m === 'water') {
      CHARTS.drawBarChart(canvas, tip, {
        labels: ser.labels,
        values: ser.water,
        tooltips: ser.labels.map((_, i) => `${ser.tooltipsPrefix[i]}: ${fmt(ser.water[i])} мл`),
        limit: s.waterGoal,
        limitLabel: `Цель ${fmt(s.waterGoal)} мл`,
        mode: 'goal',
        colorStart: '#0d9488',
        colorEnd: '#67e8f9',
        unit: 'мл'
      });
    } else if (m === 'sleep') {
      CHARTS.drawBarChart(canvas, tip, {
        labels: ser.labels,
        values: ser.sleep,
        tooltips: ser.labels.map((_, i) => `${ser.tooltipsPrefix[i]}: ${fmt(ser.sleep[i], 2)} ч`),
        limit: s.sleepGoal || 8,
        limitLabel: `Цель ${fmt(s.sleepGoal || 8, 1)} ч`,
        mode: 'goal',
        colorStart: '#6366f1',
        colorEnd: '#c4b5fd',
        unit: 'ч'
      });
    } else if (m === 'weight') {
      CHARTS.drawBarChart(canvas, tip, {
        labels: ser.labels,
        values: ser.weight,
        tooltips: ser.labels.map((_, i) => `${ser.tooltipsPrefix[i]}: ${fmt(ser.weight[i], 1)} кг`),
        limit: s.weightGoal || 70,
        limitLabel: `Цель ${fmt(s.weightGoal || 70, 1)} кг`,
        mode: 'maxLimit',
        colorStart: '#38bdf8',
        colorEnd: '#a5f3fc',
        unit: 'кг'
      });
    } else if (m === 'sugar') {
      CHARTS.drawBarChart(canvas, tip, {
        labels: ser.labels,
        values: ser.sugar,
        tooltips: ser.labels.map((_, i) => `${ser.tooltipsPrefix[i]}: ${fmt(ser.sugar[i], 1)} ммоль/л`),
        limit: s.sugarLimit || 6.1,
        limitLabel: `Лимит ${fmt(s.sugarLimit || 6.1, 1)}`,
        mode: 'maxLimit',
        colorStart: '#e11d48',
        colorEnd: '#fda4af',
        unit: 'ммоль/л'
      });
    } else if (m.startsWith('ct:')) {
      const tid = m.slice(3);
      const tr = (DB.state.customTrackers || []).find((x) => x.id === tid);
      if (tr) {
        const vals = (ser.custom && ser.custom[tid]) || [];
        CHARTS.drawBarChart(canvas, tip, {
          labels: ser.labels,
          values: vals,
          tooltips: ser.labels.map((_, i) => `${ser.tooltipsPrefix[i]}: ${fmt(vals[i], 2)} ${tr.unit}`),
          limit: tr.goal || 0,
          limitLabel: tr.goal ? `${tr.mode === 'max' ? 'Лимит' : 'Цель'} ${fmt(tr.goal, 1)} ${tr.unit}` : '',
          mode: tr.mode === 'max' ? 'maxLimit' : 'goal',
          colorStart: tr.color,
          colorEnd: tr.color,
          unit: tr.unit
        });
      }
    }
  }

  // ---------- View 4: Settings / Limits ----------
  function renderSettingsView() {
    const view = document.getElementById('view-settings');
    const s = DB.state.settings;

    view.innerHTML = `
      <div class="settings-grid">
        <article class="glass card" style="grid-column: 1 / -1">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
            <div style="display:flex;align-items:center;gap:10px">
              <span class="dot-badge" data-icon="user" style="color:var(--accent-mint)"></span>
              <div>
                <div style="font-weight:700;font-size:15px">${t('nav_profile')}</div>
                <div style="font-size:12px;color:var(--text-muted)">${I18N.getLang() === 'en' ? '3 @usernames, achievements, open profile & @search' : '3 @username, результаты, достижения и поиск по @'}</div>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="stOpenProfileBtn">${I18N.getLang() === 'en' ? 'Open Profile' : 'Открыть профиль'}</button>
          </div>
        </article>

        <article class="glass card" style="grid-column: 1 / -1">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge" data-icon="palette" style="color:var(--accent-mint)"></span>
              <span>${t('set_themes_title')}</span>
            </h2>
          </div>
          ${renderThemeControlsHtml('st')}
        </article>

        <article class="glass card">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge badge-food" data-icon="shield"></span>
              <span>${t('set_limits_title')}</span>
            </h2>
          </div>
          <div class="form-stack">
            <div class="field">
              <label for="setKcalLimit">Дневной лимит калорий (ккал)</label>
              <input class="input tabular" type="number" id="setKcalLimit" min="1" max="25000" step="1" value="${s.kcalLimit}" />
            </div>

            <div class="toggle-row">
              <div class="toggle-text">
                <strong>Жёстко не давать перескочить лимит</strong>
                <span>Блокирует добавление еды сверх нормы и предлагает урезать граммы</span>
              </div>
              <label class="switch">
                <input type="checkbox" id="setHardKcal" ${s.hardKcalBlock ? 'checked' : ''} />
                <span class="slider"></span>
              </label>
            </div>

            <div class="field-row-3">
              <div class="field">
                <label for="setProt">Белки (г)</label>
                <input class="input tabular" type="number" id="setProt" min="0" max="500" value="${s.proteinTarget}" />
              </div>
              <div class="field">
                <label for="setFat">Жиры (г)</label>
                <input class="input tabular" type="number" id="setFat" min="0" max="400" value="${s.fatTarget}" />
              </div>
              <div class="field">
                <label for="setCarb">Углеводы (г)</label>
                <input class="input tabular" type="number" id="setCarb" min="0" max="900" value="${s.carbTarget}" />
              </div>
            </div>
            <button class="btn btn-glass btn-sm" id="autoMacrosBtn">Авторасчёт БЖУ (30/30/40% от ккал)</button>
          </div>
        </article>

        <article class="glass card">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge badge-money" data-icon="wallet"></span>
              <span>${t('set_daily_title')}</span>
            </h2>
          </div>
          <div class="form-stack">
            <div class="field-row">
              <div class="field">
                <label for="setMoneyLimit">Лимит трат в день (₽)</label>
                <input class="input tabular" type="number" id="setMoneyLimit" min="0" max="1000000" step="50" value="${s.moneyLimit}" />
              </div>
              <div class="field">
                <label for="setCurrency">Валюта</label>
                <select class="select" id="setCurrency">
                  <option value="₽" ${s.currency === '₽' ? 'selected' : ''}>₽ (рубль)</option>
                  <option value="₸" ${s.currency === '₸' ? 'selected' : ''}>₸ (тенге)</option>
                  <option value="$" ${s.currency === '$' ? 'selected' : ''}>$ (доллар)</option>
                  <option value="€" ${s.currency === '€' ? 'selected' : ''}>€ (евро)</option>
                </select>
              </div>
            </div>

            <div class="toggle-row">
              <div class="toggle-text">
                <strong>Жёсткий лимит расходов</strong>
                <span>Предупреждает и не даёт быстро добавить трату сверх бюджета</span>
              </div>
              <label class="switch">
                <input type="checkbox" id="setHardMoney" ${s.hardMoneyBlock ? 'checked' : ''} />
                <span class="slider"></span>
              </label>
            </div>

            <div class="field-row-3">
              <div class="field">
                <label for="setStepsGoal">Шаги / день</label>
                <input class="input tabular" type="number" id="setStepsGoal" min="500" max="100000" step="500" value="${s.stepsGoal}" />
              </div>
              <div class="field">
                <label for="setWaterGoal">Вода (мл)</label>
                <input class="input tabular" type="number" id="setWaterGoal" min="250" max="10000" step="100" value="${s.waterGoal}" />
              </div>
              <div class="field">
                <label for="setSleepGoal">Сон (ч)</label>
                <input class="input tabular" type="number" id="setSleepGoal" min="1" max="18" step="0.5" value="${s.sleepGoal || 8}" />
              </div>
            </div>

            <button class="btn btn-glass btn-sm w-full" id="settingsNewCustomCatBtn">+ Создать свою категорию с фото (${(DB.state.customTrackers || []).length})</button>

            <button class="btn btn-primary btn-glow w-full" id="saveSettingsBtn">${t('set_save_limits')}</button>
            <button class="btn btn-glass btn-sm w-full" id="settingsOpenConfigBtn">⚙ ${t('btn_customize')}</button>
          </div>
        </article>

        <article class="glass card">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge" data-icon="spark" style="color:var(--accent-indigo)"></span>
              <span>${t('set_ai_title')}</span>
            </h2>
          </div>
          <div class="form-stack" id="aiSettingsBox">
            ${(() => {
              const cfg = getAiConfig();
              const pm = AI_PROVIDERS[cfg.provider];
              return `
                <div class="field">
                  <label for="aiProviderSel">Провайдер ИИ</label>
                  <select class="select" id="aiProviderSel">
                    ${Object.entries(AI_PROVIDERS).map(([id, m]) => `
                      <option value="${id}" ${cfg.provider === id ? 'selected' : ''}>${m.name}${m.vision ? ' · фото + текст' : ' · текст'}</option>
                    `).join('')}
                  </select>
                </div>
                <div class="helper-box" id="aiProviderHint">${esc(pm.hint)}</div>
                <div class="field ${cfg.provider === 'custom' ? '' : 'hidden'}" id="aiCustomUrlWrap">
                  <label for="aiCustomUrl">URL endpoint (OpenAI-совместимый)</label>
                  <input class="input" id="aiCustomUrl" placeholder="https://api.example.com/v1/chat/completions" value="${esc(cfg.customUrl)}" />
                </div>
                <div class="field-row">
                  <div class="field">
                    <label for="aiApiKey">API ключ</label>
                    <input class="input" type="password" id="aiApiKey" placeholder="${esc(pm.placeholder)}" value="${esc(cfg.keys[cfg.provider] || '')}" autocomplete="off" />
                  </div>
                  <div class="field">
                    <label for="aiModelName">Модель</label>
                    <input class="input" id="aiModelName" placeholder="${esc(pm.defaultModel)}" value="${esc(cfg.models[cfg.provider] || pm.defaultModel)}" />
                  </div>
                </div>
                <div style="font-size:11.5px;color:var(--text-muted)">
                  Ключи хранятся отдельно для каждого провайдера только на твоём устройстве (не отправляются никому, кроме выбранного ИИ).
                </div>
                <div class="field-row">
                  <button class="btn btn-primary btn-sm" id="saveAiCfgBtn">Сохранить ИИ</button>
                  <button class="btn btn-glass btn-sm" id="testAiCfgBtn">Проверить</button>
                </div>
              `;
            })()}
          </div>
        </article>

        <article class="glass card">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge badge-steps" data-icon="download"></span>
              <span>${t('set_data_title')}</span>
            </h2>
          </div>
          <div class="form-stack">
            <button class="btn btn-primary ${appState.deferredInstallPrompt ? '' : 'hidden'}" id="installPwaBtn">
              Установить на экран (Android / ПК)
            </button>
            <div class="helper-box">
              <strong>Как пользоваться в Telegram, на Android и ПК:</strong><br>
              1) <strong>Telegram Mini App (бесплатно, 0 ₽)</strong>: залей файлы на GitHub Pages и подключи к <code>@BotFather</code> — у тебя и у каждого друга будет свой личный трекер с автосинхронизацией между телефоном и ПК через <strong>Облако Telegram</strong>!<br>
              2) <strong>Локально по Wi-Fi</strong>: запусти <code>Запустить_локально.bat</code> на ПК.<br>
              3) Подробный гайд с нуля лежит в файле <code>ГАЙД_ТГ_МИНИАПКА.md</code>.
            </div>
            <div class="field-row">
              <button class="btn btn-glass btn-sm" id="exportJsonBtn">
                <span data-icon="download" style="width:16px;height:16px"></span>
                <span>Экспорт JSON</span>
              </button>
              <button class="btn btn-glass btn-sm" id="exportFullBtn">
                <span data-icon="image" style="width:16px;height:16px"></span>
                <span>Бэкап с фото</span>
              </button>
            </div>
            <div class="field-row">
              <label class="btn btn-glass btn-sm" style="cursor:pointer">
                <span data-icon="upload" style="width:16px;height:16px"></span>
                <span>Импорт JSON</span>
                <input type="file" id="importJsonInput" accept="application/json,.json" hidden />
              </label>
              <button class="btn btn-glass btn-sm" id="manageCustomFoodsBtn">
                Мои продукты (${DB.state.customFoods.length})
              </button>
            </div>
            ${DB.state.tgCloudEnabled ? `<button class="btn btn-glass btn-sm" id="manualTgSyncBtn">Синхронизировать облако Telegram</button>` : ''}
            ${DB.state.syncEnabled ? `<button class="btn btn-glass btn-sm" id="manualSyncBtn">Синхронизировать с ПК сейчас</button>` : ''}
            <div class="divider"></div>
            <div class="field-row">
              <button class="btn btn-glass btn-sm" id="loadDemoBtn">Загрузить демо (14 дн.)</button>
              <button class="btn btn-danger-soft btn-sm" id="wipeAllBtn">Стереть все данные</button>
            </div>
          </div>
        </article>
      </div>
    `;

    hydrateIcons(view);
    const openProfBtn = document.getElementById('stOpenProfileBtn');
    if (openProfBtn) openProfBtn.onclick = () => setTab('profile');
    bindThemeControls(view, 'st', () => renderSettingsView());
    const newCatBtn = document.getElementById('settingsNewCustomCatBtn');
    if (newCatBtn) newCatBtn.onclick = () => openCustomTrackerModal();
    const openCfgBtn = document.getElementById('settingsOpenConfigBtn');
    if (openCfgBtn) openCfgBtn.onclick = () => openCustomizeScreenModal();

    document.getElementById('autoMacrosBtn').onclick = () => {
      const kcal = Math.max(1, Number(document.getElementById('setKcalLimit').value) || 1600);
      document.getElementById('setProt').value = Math.round((kcal * 0.30) / 4);
      document.getElementById('setFat').value = Math.round((kcal * 0.30) / 9);
      document.getElementById('setCarb').value = Math.round((kcal * 0.40) / 4);
      toast('БЖУ пересчитаны (30 / 30 / 40%)');
    };

    document.getElementById('saveSettingsBtn').onclick = async () => {
      const kcalLimit = Math.max(1, Math.round(Number(document.getElementById('setKcalLimit').value) || 1600));
      await DB.saveSettings({
        kcalLimit,
        hardKcalBlock: document.getElementById('setHardKcal').checked,
        proteinTarget: Math.max(0, Math.round(Number(document.getElementById('setProt').value) || 0)),
        fatTarget: Math.max(0, Math.round(Number(document.getElementById('setFat').value) || 0)),
        carbTarget: Math.max(0, Math.round(Number(document.getElementById('setCarb').value) || 0)),
        moneyLimit: Math.max(0, Math.round(Number(document.getElementById('setMoneyLimit').value) || 0)),
        currency: document.getElementById('setCurrency').value,
        hardMoneyBlock: document.getElementById('setHardMoney').checked,
        stepsGoal: Math.max(100, Math.round(Number(document.getElementById('setStepsGoal').value) || 10000)),
        waterGoal: Math.max(100, Math.round(Number(document.getElementById('setWaterGoal').value) || 2000)),
        sleepGoal: Math.max(1, Math.min(18, Number(document.getElementById('setSleepGoal').value) || 8))
      });
      toast('Лимиты сохранены!');
      renderSettingsView();
    };

    const aiProvSel = document.getElementById('aiProviderSel');
    const aiKeyInp = document.getElementById('aiApiKey');
    const aiModelInp = document.getElementById('aiModelName');
    const aiCustomWrap = document.getElementById('aiCustomUrlWrap');
    const aiCustomUrlInp = document.getElementById('aiCustomUrl');
    const aiHint = document.getElementById('aiProviderHint');
    if (aiProvSel) {
      aiProvSel.onchange = () => {
        const cfg = getAiConfig();
        const p = aiProvSel.value;
        const m = AI_PROVIDERS[p];
        aiHint.textContent = m.hint;
        aiKeyInp.placeholder = m.placeholder;
        aiKeyInp.value = cfg.keys[p] || '';
        aiModelInp.placeholder = m.defaultModel;
        aiModelInp.value = cfg.models[p] || m.defaultModel;
        aiCustomWrap.classList.toggle('hidden', p !== 'custom');
      };
    }
    const saveAiBtn = document.getElementById('saveAiCfgBtn');
    if (saveAiBtn) {
      saveAiBtn.onclick = async () => {
        const cfg = getAiConfig();
        const p = aiProvSel.value;
        cfg.provider = p;
        cfg.keys[p] = aiKeyInp.value.trim();
        cfg.models[p] = aiModelInp.value.trim() || AI_PROVIDERS[p].defaultModel;
        if (aiCustomUrlInp) cfg.customUrl = aiCustomUrlInp.value.trim();
        await DB.saveSettings({ aiConfig: cfg, geminiKey: cfg.keys.gemini || '' });
        haptic('success');
        toast(`ИИ сохранён: ${AI_PROVIDERS[p].name}`);
      };
    }
    const testAiBtn = document.getElementById('testAiCfgBtn');
    if (testAiBtn) {
      testAiBtn.onclick = async () => {
        // Сначала сохраним текущие поля
        const cfg = getAiConfig();
        const p = aiProvSel.value;
        cfg.provider = p;
        cfg.keys[p] = aiKeyInp.value.trim();
        cfg.models[p] = aiModelInp.value.trim() || AI_PROVIDERS[p].defaultModel;
        if (aiCustomUrlInp) cfg.customUrl = aiCustomUrlInp.value.trim();
        await DB.saveSettings({ aiConfig: cfg, geminiKey: cfg.keys.gemini || '' });
        testAiBtn.disabled = true;
        testAiBtn.textContent = 'Проверяю...';
        try {
          const r = await callFoodAi({ mode: 'text', foodName: 'яблоко свежее' });
          toast(`Работает! Ответ: ${r.name || 'яблоко'} (${r.kcal100 || 52} ккал/100г)`);
        } catch (err) {
          toast(`Ошибка: ${err.message}`, 'danger');
        } finally {
          testAiBtn.disabled = false;
          testAiBtn.textContent = 'Проверить';
        }
      };
    }

    const installBtn = document.getElementById('installPwaBtn');
    if (installBtn && appState.deferredInstallPrompt) {
      installBtn.onclick = async () => {
        appState.deferredInstallPrompt.prompt();
        await appState.deferredInstallPrompt.userChoice;
        appState.deferredInstallPrompt = null;
        installBtn.classList.add('hidden');
      };
    }

    async function doExport(withPhotos) {
      const snap = await DB.exportSnapshot(withPhotos);
      const blob = new Blob([JSON.stringify(snap, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `limit-backup-${DB.todayStr()}${withPhotos ? '-with-photos' : ''}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast(withPhotos ? 'Бэкап с фото скачан' : 'JSON-бэкап скачан');
    }
    document.getElementById('exportJsonBtn').onclick = () => doExport(false);
    document.getElementById('exportFullBtn').onclick = () => doExport(true);

    document.getElementById('importJsonInput').onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const snap = JSON.parse(text);
        if (!snap || typeof snap !== 'object') throw new Error('bad');
        const replace = confirm('Нажми «ОК», чтобы ОБЪЕДИНИТЬ с текущими данными.\nНажми «Отмена», чтобы сначала спросить о полной замене.');
        if (replace) {
          await DB.importSnapshot(snap, { replace: false });
          toast('Данные объединены!');
        } else if (confirm('Полностью ЗАМЕНИТЬ все текущие данные файлом?')) {
          await DB.importSnapshot(snap, { replace: true });
          toast('Данные восстановлены из бэкапа!');
        }
        renderActiveView();
      } catch (_) {
        toast('Ошибка чтения JSON файла', 'danger');
      }
      e.target.value = '';
    };

    document.getElementById('manageCustomFoodsBtn').onclick = () => openCustomFoodsModal();

    const tgSyncBtn = document.getElementById('manualTgSyncBtn');
    if (tgSyncBtn) {
      tgSyncBtn.onclick = async () => {
        const ok = await DB.pullFromTelegramCloud();
        toast(ok ? 'Облако Telegram синхронизировано' : 'Не удалось синхронизировать', ok ? 'ok' : 'warn');
        renderActiveView();
      };
    }

    const syncBtn = document.getElementById('manualSyncBtn');
    if (syncBtn) {
      syncBtn.onclick = async () => {
        const ok = await DB.pullFromServer();
        toast(ok ? 'Синхронизация завершена' : 'Не удалось подключиться', ok ? 'ok' : 'warn');
        renderActiveView();
      };
    }

    document.getElementById('loadDemoBtn').onclick = async () => {
      if (!confirm('Добавить демо-записи за последние 14 дней (еда, расходы, шаги, вода) для проверки графиков?')) return;
      await DB.loadDemoData();
      toast('Демо-данные загружены! Открой «Статистику».');
      renderActiveView();
    };

    document.getElementById('wipeAllBtn').onclick = async () => {
      if (!confirm('Точно удалить ВСЕ записи, расходы, фото и сбросить лимиты?')) return;
      if (!confirm('Это действие нельзя отменить (если нет бэкапа). Удалить?')) return;
      await DB.wipeAllData();
      toast('Все данные очищены', 'warn');
      renderActiveView();
    };
  }

  // ---------- Modal: Add / Edit Food ----------
  function openFoodModal({ entry = null, prefill = null, mealType = null, openCamera = false } = {}) {
    const src = entry || prefill;
    const isEdit = Boolean(entry && entry.id);
    const s = DB.state.settings;

    const formState = {
      date: (src && src.date) || appState.date,
      mealType: (src && src.mealType) || mealType || guessMealType(),
      name: (src && src.name) || '',
      grams: (src && src.grams) || 100,
      kcal100: src ? Number(src.kcal100) || 0 : '',
      p100: src ? Number(src.p100) || 0 : '',
      f100: src ? Number(src.f100) || 0 : '',
      c100: src ? Number(src.c100) || 0 : '',
      photoId: (src && src.photoId) || null,
      photoDataUrl: null,
      photoW: 0,
      photoH: 0,
      photoRemoved: false,
      saveToCustom: false
    };

    const html = `
      <form class="form-stack" id="foodForm" autocomplete="off">
        <div class="field search-wrap">
          <label for="fName">Какая еда (поиск из ${getAllFoods().length}+ продуктов или свой вариант)</label>
          <input class="input" id="fName" placeholder="Например: куриная грудка, гречка, банан..." value="${esc(formState.name)}" required />
          <div class="search-results hidden" id="fSearchResults"></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
            <button type="button" class="btn-chip accent" id="fQuickCustomBtn">+ Свой продукт</button>
            <button type="button" class="btn-chip" id="fAiTextBtn" title="Оценить КБЖУ по названию через DeepSeek / Gemini / OpenAI / OpenRouter">✨ КБЖУ через ИИ</button>
            <button type="button" class="btn-chip" id="fOnlineSearchBtn">Найти онлайн</button>
          </div>
        </div>

        <div class="field-row">
          <div class="field">
            <label for="fGrams">Вес порции (граммы / мл)</label>
            <input class="input tabular" type="number" id="fGrams" min="1" max="5000" step="1" value="${formState.grams}" required />
          </div>
          <div class="field">
            <label for="fMealType">Приём пищи</label>
            <select class="select" id="fMealType">
              ${MEAL_TYPES.map((m) => `<option value="${m.id}" ${formState.mealType === m.id ? 'selected' : ''}>${m.emoji} ${m.label}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="chips-scroll">
          ${[50, 100, 150, 200, 250, 300, 400].map((g) => `<button type="button" class="btn-chip" data-gram-chip="${g}">${g} г</button>`).join('')}
        </div>

        <details id="fMacrosDetails" ${formState.kcal100 === '' ? 'open' : ''}>
          <summary style="cursor:pointer;font-size:12.5px;color:var(--accent-mint);font-weight:600;padding:4px 0">
            КБЖУ (вводи «на 100 г» ИЛИ сразу «за всю порцию»)
          </summary>
          <div class="segmented" style="width:100%;margin-top:8px">
            <button type="button" class="seg-btn active" style="flex:1" id="fMode100Btn">На 100 г</button>
            <button type="button" class="seg-btn" style="flex:1" id="fModePortionBtn">За всю порцию</button>
          </div>
          <div class="field-row" style="margin-top:8px">
            <div class="field">
              <label for="fKcal100" id="lblFKcal">Ккал / 100 г</label>
              <input class="input tabular" type="number" id="fKcal100" min="0" max="5000" step="1" value="${formState.kcal100}" required />
            </div>
            <div class="field">
              <label for="fDate">Дата</label>
              <input class="input" type="date" id="fDate" value="${formState.date}" />
            </div>
          </div>
          <div class="field-row-3" style="margin-top:8px">
            <div class="field">
              <label for="fP100" id="lblFP">Белки / 100г</label>
              <input class="input tabular" type="number" id="fP100" min="0" max="500" step="0.1" value="${formState.p100}" />
            </div>
            <div class="field">
              <label for="fF100" id="lblFF">Жиры / 100г</label>
              <input class="input tabular" type="number" id="fF100" min="0" max="500" step="0.1" value="${formState.f100}" />
            </div>
            <div class="field">
              <label for="fC100" id="lblFC">Углев. / 100г</label>
              <input class="input tabular" type="number" id="fC100" min="0" max="900" step="0.1" value="${formState.c100}" />
            </div>
          </div>
          <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--text-dim);margin-top:10px;cursor:pointer">
            <input type="checkbox" id="fSaveCustom" ${!isEdit && formState.kcal100 === '' ? 'checked' : ''} />
            Сохранить продукт в «Мои продукты» для быстрого поиска
          </label>
        </details>

        <!-- Photo Attachment -->
        <div class="photo-box">
          <img id="fPhotoPreview" class="photo-preview hidden" alt="Превью фото" />
          <div id="fPhotoPlaceholder" class="entry-thumb-placeholder" style="width:68px;height:68px">
            <span data-icon="image" style="width:26px;height:26px"></span>
          </div>
          <div class="photo-actions">
            <div style="font-size:12.5px;font-weight:600">Фото блюда (необязательно)</div>
            <div class="photo-btns">
              <label class="btn btn-glass btn-xs" style="cursor:pointer">
                <span data-icon="camera" style="width:14px;height:14px"></span>
                <span>Камера</span>
                <input type="file" id="fCameraInput" accept="image/*" capture="environment" hidden />
              </label>
              <label class="btn btn-glass btn-xs" style="cursor:pointer">
                <span data-icon="image" style="width:14px;height:14px"></span>
                <span>Галерея</span>
                <input type="file" id="fGalleryInput" accept="image/*" hidden />
              </label>
              ${hasActiveAiKey() ? `<button type="button" class="btn btn-amber btn-xs hidden" id="fAiAnalyzeBtn">Распознать фото ИИ</button>` : ''}
              <button type="button" class="btn btn-danger-soft btn-xs hidden" id="fPhotoRemoveBtn">Убрать</button>
            </div>
            <div style="font-size:11px;color:var(--text-muted)">На ПК можно вставить скрин через Ctrl+V</div>
          </div>
        </div>

        <!-- Live Calculation & Hard 1600 Limit Meter -->
        <div class="preview-card tabular" id="fPreviewCard">
          <div class="preview-top">
            <div>
              <div style="font-size:11.5px;color:var(--text-muted)">Эта порция даст</div>
              <div class="preview-kcal" id="pKcal">0 ккал</div>
            </div>
            <div id="pStatusPill" class="pill pill-ok">В пределах лимита</div>
          </div>
          <div class="preview-macros">
            <div class="preview-macro-pill"><span class="macro-dot-p">Белки</span><strong id="pP">0 г</strong></div>
            <div class="preview-macro-pill"><span class="macro-dot-f">Жиры</span><strong id="pF">0 г</strong></div>
            <div class="preview-macro-pill"><span class="macro-dot-c">Углеводы</span><strong id="pC">0 г</strong></div>
          </div>
          <div class="limit-meter">
            <div class="limit-meter-text">
              <span id="pMeterLeft">После добавления: 0 / ${fmt(s.kcalLimit)} ккал</span>
              <span id="pMeterRight"></span>
            </div>
            <div class="limit-bar">
              <div class="limit-bar-existing" id="pBarExisting" style="width:0%"></div>
              <div class="limit-bar-added" id="pBarAdded" style="width:0%"></div>
            </div>
          </div>
          <div id="pOverActions" class="hidden" style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center">
            <button type="button" class="btn btn-amber btn-sm" id="fTrimBtn">Урезать до 0 г</button>
            <button type="button" class="btn btn-danger-soft btn-xs" id="fOverrideBtn">Всё равно записать сверх лимита</button>
          </div>
        </div>

        <button type="submit" class="btn btn-primary btn-glow w-full" id="fSubmitBtn">
          ${isEdit ? 'Сохранить изменения' : 'Добавить в дневник'}
        </button>
      </form>
    `;

    openModal(isEdit ? 'Редактировать еду' : 'Добавить еду', html, 'food');

    const fName = document.getElementById('fName');
    const fResults = document.getElementById('fSearchResults');
    const fGrams = document.getElementById('fGrams');
    const fMealType = document.getElementById('fMealType');
    const fKcal100 = document.getElementById('fKcal100');
    const fP100 = document.getElementById('fP100');
    const fF100 = document.getElementById('fF100');
    const fC100 = document.getElementById('fC100');
    const fDate = document.getElementById('fDate');
    const fSaveCustom = document.getElementById('fSaveCustom');
    const fSubmitBtn = document.getElementById('fSubmitBtn');
    const fPreviewCard = document.getElementById('fPreviewCard');
    const pOverActions = document.getElementById('pOverActions');
    const fTrimBtn = document.getElementById('fTrimBtn');
    const fOverrideBtn = document.getElementById('fOverrideBtn');
    const fPhotoPreview = document.getElementById('fPhotoPreview');
    const fPhotoPlaceholder = document.getElementById('fPhotoPlaceholder');
    const fPhotoRemoveBtn = document.getElementById('fPhotoRemoveBtn');
    const fAiAnalyzeBtn = document.getElementById('fAiAnalyzeBtn');

    function showPhoto(url) {
      if (url) {
        fPhotoPreview.src = url;
        fPhotoPreview.classList.remove('hidden');
        fPhotoPlaceholder.classList.add('hidden');
        fPhotoRemoveBtn.classList.remove('hidden');
        if (fAiAnalyzeBtn) fAiAnalyzeBtn.classList.remove('hidden');
      } else {
        fPhotoPreview.classList.add('hidden');
        fPhotoPreview.src = '';
        fPhotoPlaceholder.classList.remove('hidden');
        fPhotoRemoveBtn.classList.add('hidden');
        if (fAiAnalyzeBtn) fAiAnalyzeBtn.classList.add('hidden');
      }
    }

    if (formState.photoId) {
      DB.getPhotoUrl(formState.photoId).then((url) => { if (url) showPhoto(url); });
    }

    async function handleImageFile(file) {
      if (!file || !file.type.startsWith('image/')) return;
      try {
        const res = await compressImageFile(file);
        formState.photoDataUrl = res.dataUrl;
        formState.photoW = res.width;
        formState.photoH = res.height;
        formState.photoRemoved = false;
        showPhoto(res.dataUrl);
        toast('Фото прикреплено');
      } catch (err) {
        toast(err.message || 'Ошибка загрузки фото', 'danger');
      }
    }

    appState.activePhotoCallback = handleImageFile;
    document.getElementById('fCameraInput').onchange = (e) => handleImageFile(e.target.files[0]);
    document.getElementById('fGalleryInput').onchange = (e) => handleImageFile(e.target.files[0]);
    fPhotoRemoveBtn.onclick = () => {
      formState.photoDataUrl = null;
      formState.photoRemoved = true;
      showPhoto(null);
    };

    if (fAiAnalyzeBtn) {
      fAiAnalyzeBtn.onclick = async () => {
        const imgUrl = formState.photoDataUrl || (formState.photoId ? await DB.getPhotoUrl(formState.photoId) : null);
        if (!imgUrl) return;
        fAiAnalyzeBtn.disabled = true;
        fAiAnalyzeBtn.textContent = 'Анализирую...';
        try {
          const parsed = await callFoodAi({ mode: 'photo', imageDataUrl: imgUrl });
          if (parsed.name) fName.value = parsed.name;
          if (parsed.grams) fGrams.value = Math.round(parsed.grams);
          setMacroInputMode('per100');
          if (parsed.kcal100 !== undefined) fKcal100.value = Math.round(parsed.kcal100);
          if (parsed.p100 !== undefined) fP100.value = Number(parsed.p100).toFixed(1);
          if (parsed.f100 !== undefined) fF100.value = Number(parsed.f100).toFixed(1);
          if (parsed.c100 !== undefined) fC100.value = Number(parsed.c100).toFixed(1);
          document.getElementById('fMacrosDetails').open = true;
          updatePreview();
          haptic('success');
          toast('Распознано! Проверь вес и нажми «Добавить».');
        } catch (err) {
          toast(err.message || 'Не удалось распознать фото', 'danger');
        } finally {
          fAiAnalyzeBtn.disabled = false;
          fAiAnalyzeBtn.textContent = 'Распознать фото ИИ';
        }
      };
    }

    // Режим ввода: На 100 г / За всю порцию
    let macroMode = 'per100';
    const mode100Btn = document.getElementById('fMode100Btn');
    const modePortionBtn = document.getElementById('fModePortionBtn');
    function setMacroInputMode(nextMode) {
      macroMode = nextMode;
      if (mode100Btn) mode100Btn.classList.toggle('active', nextMode === 'per100');
      if (modePortionBtn) modePortionBtn.classList.toggle('active', nextMode === 'portion');
      const suf = nextMode === 'per100' ? ' / 100 г' : ' (порция)';
      document.getElementById('lblFKcal').textContent = `Ккал${suf}`;
      document.getElementById('lblFP').textContent = `Белки${suf}`;
      document.getElementById('lblFF').textContent = `Жиры${suf}`;
      document.getElementById('lblFC').textContent = `Углев.${suf}`;
    }
    if (mode100Btn) mode100Btn.onclick = () => { setMacroInputMode('per100'); updatePreview(); };
    if (modePortionBtn) modePortionBtn.onclick = () => { setMacroInputMode('portion'); updatePreview(); };

    const quickCustomBtn = document.getElementById('fQuickCustomBtn');
    if (quickCustomBtn) {
      quickCustomBtn.onclick = () => {
        document.getElementById('fMacrosDetails').open = true;
        fSaveCustom.checked = true;
        fResults.classList.add('hidden');
        fKcal100.focus();
        toast('Впиши название и КБЖУ — продукт сохранится в «Мои продукты»!');
      };
    }

    const fAiTextBtn = document.getElementById('fAiTextBtn');
    if (fAiTextBtn) {
      fAiTextBtn.onclick = async () => {
        const q = fName.value.trim();
        if (!q) { toast('Сначала введи название блюда', 'warn'); fName.focus(); return; }
        if (!hasActiveAiKey()) {
          toast('Укажи ключ DeepSeek / Gemini / OpenRouter в Настройках → ИИ-помощник', 'warn');
          return;
        }
        fAiTextBtn.disabled = true;
        const oldTxt = fAiTextBtn.textContent;
        fAiTextBtn.textContent = 'Считаю...';
        try {
          const parsed = await callFoodAi({ mode: 'text', foodName: q });
          if (parsed.name) fName.value = parsed.name;
          if (parsed.grams) fGrams.value = Math.round(parsed.grams);
          setMacroInputMode('per100');
          if (parsed.kcal100 !== undefined) fKcal100.value = Math.round(parsed.kcal100);
          if (parsed.p100 !== undefined) fP100.value = Number(parsed.p100).toFixed(1);
          if (parsed.f100 !== undefined) fF100.value = Number(parsed.f100).toFixed(1);
          if (parsed.c100 !== undefined) fC100.value = Number(parsed.c100).toFixed(1);
          document.getElementById('fMacrosDetails').open = true;
          updatePreview();
          haptic('success');
          toast(`КБЖУ оценено (${AI_PROVIDERS[getAiConfig().provider].name})!`);
        } catch (err) {
          toast(err.message || 'Ошибка ИИ', 'danger');
        } finally {
          fAiTextBtn.disabled = false;
          fAiTextBtn.textContent = oldTxt;
        }
      };
    }

    function getExistingKcal() {
      const target = fDate.value || appState.date;
      return DB.getEntriesByDate(target)
        .filter((e) => !isEdit || e.id !== entry.id)
        .reduce((acc, e) => acc + (Number(e.kcal) || 0), 0);
    }

    let lastCalc = { kcal: 0, p: 0, f: 0, c: 0, over: false, maxGrams: 0, after: 0 };

    function updatePreview() {
      const g = Math.max(0, Number(fGrams.value) || 0);
      const rawK = Math.max(0, Number(fKcal100.value) || 0);
      const rawP = Math.max(0, Number(fP100.value) || 0);
      const rawF = Math.max(0, Number(fF100.value) || 0);
      const rawC = Math.max(0, Number(fC100.value) || 0);

      let kcal, p, f, c, k100;
      if (macroMode === 'portion') {
        kcal = Math.round(rawK);
        p = Math.round(rawP * 10) / 10;
        f = Math.round(rawF * 10) / 10;
        c = Math.round(rawC * 10) / 10;
        k100 = g > 0 ? (rawK / g) * 100 : rawK;
      } else {
        k100 = rawK;
        const factor = g / 100;
        kcal = Math.round(rawK * factor);
        p = Math.round(rawP * factor * 10) / 10;
        f = Math.round(rawF * factor * 10) / 10;
        c = Math.round(rawC * factor * 10) / 10;
      }

      const existing = getExistingKcal();
      const after = existing + kcal;
      const limit = Math.max(1, Number(s.kcalLimit) || 1600);
      const remainBefore = Math.max(0, limit - existing);
      const maxGrams = k100 > 0 ? Math.floor((remainBefore / k100) * 100) : 5000;
      const over = after > limit;

      lastCalc = { kcal, p, f, c, over, maxGrams, after, existing, limit };

      document.getElementById('pKcal').textContent = `${fmt(kcal)} ккал`;
      document.getElementById('pP').textContent = `${fmt(p, 1)} г`;
      document.getElementById('pF').textContent = `${fmt(f, 1)} г`;
      document.getElementById('pC').textContent = `${fmt(c, 1)} г`;

      const barEx = Math.min(100, (existing / limit) * 100);
      const barAd = Math.min(100 - barEx, (kcal / limit) * 100);
      document.getElementById('pBarExisting').style.width = `${barEx}%`;
      const pBarAd = document.getElementById('pBarAdded');
      pBarAd.style.width = `${over ? Math.max(4, 100 - barEx) : barAd}%`;
      pBarAd.classList.toggle('over', over);

      document.getElementById('pMeterLeft').textContent = `Будет: ${fmt(after)} / ${fmt(limit)} ккал`;
      document.getElementById('pMeterRight').textContent = over
        ? `+${fmt(after - limit)} сверх!`
        : `ост. ${fmt(limit - after)} ккал`;

      const pill = document.getElementById('pStatusPill');
      fPreviewCard.classList.toggle('over', over);

      if (over) {
        pill.className = 'pill pill-danger';
        pill.textContent = s.hardKcalBlock ? 'Заблокировано лимитом' : 'Сверх лимита';
        pOverActions.classList.toggle('hidden', !s.hardKcalBlock);
        if (maxGrams > 0) {
          fTrimBtn.classList.remove('hidden');
          fTrimBtn.textContent = `Урезать до ${maxGrams} г (${Math.round((k100 * maxGrams) / 100)} ккал)`;
        } else {
          fTrimBtn.classList.add('hidden');
        }
        if (s.hardKcalBlock) {
          fSubmitBtn.className = 'btn btn-blocked w-full';
          fSubmitBtn.textContent = `Лимит ${fmt(limit)} ккал превышен (+${fmt(after - limit)})`;
        } else {
          fSubmitBtn.className = 'btn btn-danger w-full';
          fSubmitBtn.textContent = 'Добавить сверх лимита';
        }
      } else {
        pill.className = 'pill pill-ok';
        pill.textContent = 'В пределах лимита';
        pOverActions.classList.add('hidden');
        fSubmitBtn.className = 'btn btn-primary btn-glow w-full';
        fSubmitBtn.textContent = isEdit ? 'Сохранить изменения' : 'Добавить в дневник';
      }
    }

    function renderSearchDropdown(items) {
      const q = fName.value.trim();
      const customFooter = `
        <button type="button" class="food-add-custom-row" id="fDropAddCustomBtn">
          + Не нашли${q ? ` «${esc(q.slice(0, 26))}»` : ''}? Добавить свой продукт
        </button>`;
      fResults.innerHTML = items.map((item, i) => `
        <button type="button" class="search-item" data-pick-idx="${i}">
          <div style="min-width:0">
            <div class="search-item-name">${esc(item.name)}</div>
            <div class="search-item-cat">${esc(item.custom ? '★ Мой продукт' : (item.category || ''))} · Б ${item.p} · Ж ${item.f} · У ${item.c}</div>
          </div>
          <span class="search-item-kcal tabular">${item.kcal} ккал</span>
        </button>
      `).join('') + customFooter;
      fResults.classList.remove('hidden');

      fResults.querySelectorAll('[data-pick-idx]').forEach((b) => {
        b.onclick = () => {
          const item = items[Number(b.dataset.pickIdx)];
          setMacroInputMode('per100');
          fName.value = item.name;
          fKcal100.value = item.kcal;
          fP100.value = item.p;
          fF100.value = item.f;
          fC100.value = item.c;
          fSaveCustom.checked = false;
          fResults.classList.add('hidden');
          updatePreview();
          fGrams.focus();
          fGrams.select();
        };
      });
      const addCustomBtn = document.getElementById('fDropAddCustomBtn');
      if (addCustomBtn) {
        addCustomBtn.onclick = () => {
          fResults.classList.add('hidden');
          document.getElementById('fMacrosDetails').open = true;
          fSaveCustom.checked = true;
          fKcal100.focus();
        };
      }
    }

    fName.onfocus = () => renderSearchDropdown(searchFoods(fName.value));
    fName.oninput = () => renderSearchDropdown(searchFoods(fName.value));

    // Optional Open Food Facts online search
    document.getElementById('fOnlineSearchBtn').onclick = async () => {
      const q = fName.value.trim();
      if (!q) {
        toast('Сначала введи название продукта', 'warn');
        fName.focus();
        return;
      }
      const btn = document.getElementById('fOnlineSearchBtn');
      btn.textContent = 'Ищу онлайн...';
      btn.disabled = true;
      try {
        const res = await fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=8&fields=product_name,product_name_ru,nutriments,brands`);
        if (!res.ok) throw new Error('net');
        const data = await res.json();
        const found = (data.products || [])
          .filter((p) => p.nutriments && (p.nutriments['energy-kcal_100g'] || p.nutriments['energy-kcal']))
          .map((p) => ({
            name: (p.product_name_ru || p.product_name || q) + (p.brands ? ` (${p.brands.split(',')[0]})` : ''),
            category: 'Open Food Facts',
            kcal: Math.round(Number(p.nutriments['energy-kcal_100g'] || p.nutriments['energy-kcal']) || 0),
            p: Number((Number(p.nutriments.proteins_100g) || 0).toFixed(1)),
            f: Number((Number(p.nutriments.fat_100g) || 0).toFixed(1)),
            c: Number((Number(p.nutriments.carbohydrates_100g) || 0).toFixed(1))
          }));
        if (!found.length) {
          toast('Онлайн не найдено — впиши КБЖУ вручную ниже', 'warn');
          document.getElementById('fMacrosDetails').open = true;
        } else {
          renderSearchDropdown(found);
          toast(`Найдено ${found.length} вариантов`);
        }
      } catch (_) {
        toast('Нет сети для онлайн-поиска — используй локальную базу', 'warn');
      } finally {
        btn.textContent = 'Найти онлайн (Open Food Facts)';
        btn.disabled = false;
      }
    };

    document.querySelectorAll('[data-gram-chip]').forEach((b) => {
      b.onclick = () => {
        fGrams.value = b.dataset.gramChip;
        updatePreview();
      };
    });

    [fGrams, fKcal100, fP100, fF100, fC100, fDate].forEach((el) => {
      el.oninput = updatePreview;
    });

    fTrimBtn.onclick = () => {
      if (lastCalc.maxGrams > 0) {
        fGrams.value = lastCalc.maxGrams;
        updatePreview();
        toast(`Урезано до ${lastCalc.maxGrams} г — ровно в лимит!`);
      }
    };

    async function commitSave(allowOverride = false) {
      const name = fName.value.trim();
      const grams = Math.max(1, Math.round(Number(fGrams.value) || 0));
      const kcal100 = Number(fKcal100.value);
      if (!name) { toast('Укажи название еды', 'warn'); fName.focus(); return; }
      if (fKcal100.value === '' || Number.isNaN(kcal100)) {
        document.getElementById('fMacrosDetails').open = true;
        toast('Выбери продукт из списка или укажи ккал на 100 г', 'warn');
        fKcal100.focus();
        return;
      }

      updatePreview();
      if (lastCalc.over && s.hardKcalBlock && !allowOverride) {
        haptic('error');
        fPreviewCard.classList.remove('over');
        void fPreviewCard.offsetWidth;
        fPreviewCard.classList.add('over');
        toast(`Стоп! Лимит ${fmt(s.kcalLimit)} ккал. Урежь граммы или нажми «Всё равно записать».`, 'danger');
        return;
      }

      let photoId = formState.photoRemoved ? null : formState.photoId;
      if (formState.photoDataUrl) {
        photoId = await DB.savePhoto(formState.photoDataUrl, formState.photoW, formState.photoH);
      }

      const scaleTo100 = macroMode === 'portion' && grams > 0 ? (100 / grams) : 1;
      const kcal100Norm = Math.max(0, Math.round(kcal100 * scaleTo100));
      const p100Norm = Math.max(0, Number(((Number(fP100.value) || 0) * scaleTo100).toFixed(1)));
      const f100Norm = Math.max(0, Number(((Number(fF100.value) || 0) * scaleTo100).toFixed(1)));
      const c100Norm = Math.max(0, Number(((Number(fC100.value) || 0) * scaleTo100).toFixed(1)));

      const payload = {
        id: isEdit ? entry.id : undefined,
        createdAt: isEdit ? entry.createdAt : undefined,
        date: fDate.value || appState.date,
        time: isEdit ? entry.time : DB.nowTimeStr(),
        mealType: fMealType.value,
        name,
        grams,
        kcal100: kcal100Norm,
        p100: p100Norm,
        f100: f100Norm,
        c100: c100Norm,
        kcal: lastCalc.kcal,
        p: lastCalc.p,
        f: lastCalc.f,
        c: lastCalc.c,
        photoId,
        overrideOverLimit: Boolean(lastCalc.over && allowOverride)
      };

      await DB.saveEntry(payload);
      reportBotEvent(`добавил еду: ${name} (${lastCalc.kcal} ккал)`);
      haptic('success');

      if (fSaveCustom.checked) {
        await DB.saveCustomFood({
          name,
          kcal: payload.kcal100,
          p: payload.p100,
          f: payload.f100,
          c: payload.c100
        });
      }

      closeModal();
      toast(isEdit ? 'Запись обновлена' : `Добавлено: ${name} (+${lastCalc.kcal} ккал)`, payload.overrideOverLimit ? 'warn' : 'ok');
      renderActiveView();
    }

    fOverrideBtn.onclick = () => {
      if (confirm(`Точно записать сверх лимита ${fmt(s.kcalLimit)} ккал (итого будет ${fmt(lastCalc.after)} ккал)?`)) {
        commitSave(true);
      }
    };

    document.getElementById('foodForm').onsubmit = (e) => {
      e.preventDefault();
      commitSave(false);
    };

    updatePreview();
    if (!isEdit && !openCamera) setTimeout(() => fName.focus(), 80);
    if (openCamera) setTimeout(() => document.getElementById('fCameraInput').click(), 120);
  }

  // ---------- Modal: Expense ----------
  function openExpenseModal({ amount = '', note = '', category = 'food' } = {}) {
    const s = DB.state.settings;
    const cur = s.currency || '₽';
    const sum = DB.getDaySummary(appState.date);

    openModal('Добавить расход', `
      <form class="form-stack" id="expForm">
        <div class="field">
          <label for="exAmount">Сумма (${esc(cur)})</label>
          <input class="input tabular" type="number" id="exAmount" min="1" step="1" placeholder="Например: 450" value="${amount}" required />
        </div>
        <div class="chips-scroll">
          ${[100, 200, 300, 500, 1000, 1500].map((v) => `<button type="button" class="btn-chip money" data-ex-chip="${v}">${v} ${esc(cur)}</button>`).join('')}
        </div>
        <div class="field">
          <label for="exCat">${I18N.getLang() === 'en' ? 'Category' : 'Категория'}</label>
          <select class="select" id="exCat">
            ${getAllExpenseCats().map((c) => `<option value="${esc(c.id)}" ${c.id === category ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
          </select>
          <div class="cat-inline-add">
            <input class="input" id="exNewCatInp" placeholder="${I18N.getLang() === 'en' ? '+ Add custom category...' : '+ Своя категория (игры, подписки...)'}" />
            <button type="button" class="btn btn-glass btn-sm" id="exNewCatBtn">+</button>
          </div>
        </div>
        <div class="field">
          <label for="exNote">Комментарий (необязательно)</label>
          <input class="input" id="exNote" placeholder="Например: Пятёрочка, кофе, такси" value="${esc(note)}" />
        </div>
        <div class="helper-box tabular" id="exBudgetInfo">
          Сегодня уже потрачено: <strong>${fmt(sum.money)} / ${fmt(s.moneyLimit)} ${esc(cur)}</strong>
        </div>
        <button type="submit" class="btn btn-primary btn-glow w-full">Сохранить расход</button>
      </form>
    `, 'expense');

    const exAmount = document.getElementById('exAmount');
    const info = document.getElementById('exBudgetInfo');
    function updateInfo() {
      const a = Number(exAmount.value) || 0;
      const after = sum.money + a;
      const over = after > s.moneyLimit;
      info.className = `helper-box tabular ${over ? 'warn' : ''}`;
      info.innerHTML = `После записи: <strong>${fmt(after)} / ${fmt(s.moneyLimit)} ${esc(cur)}</strong> ${over ? `(перерасход +${fmt(after - s.moneyLimit)} ${esc(cur)})` : `(ост. ${fmt(s.moneyLimit - after)} ${esc(cur)})`}`;
    }
    exAmount.oninput = updateInfo;
    document.querySelectorAll('[data-ex-chip]').forEach((b) => {
      b.onclick = () => { exAmount.value = b.dataset.exChip; updateInfo(); };
    });

    const newCatBtn = document.getElementById('exNewCatBtn');
    const newCatInp = document.getElementById('exNewCatInp');
    const catSel = document.getElementById('exCat');
    if (newCatBtn && newCatInp && catSel) {
      const addCat = async () => {
        const lbl = newCatInp.value.trim();
        if (!lbl) return;
        const created = await DB.saveExpenseCat(lbl);
        if (created) {
          const opt = document.createElement('option');
          opt.value = created.id;
          opt.textContent = created.label;
          catSel.appendChild(opt);
          catSel.value = created.id;
          newCatInp.value = '';
          toast(`Категория «${created.label}» добавлена!`);
        }
      };
      newCatBtn.onclick = addCat;
      newCatInp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); addCat(); } };
    }

    document.getElementById('expForm').onsubmit = async (e) => {
      e.preventDefault();
      const val = Math.round(Number(exAmount.value) || 0);
      if (val <= 0) return;
      if (s.hardMoneyBlock && sum.money + val > s.moneyLimit) {
        if (!confirm(`Превышен дневной бюджет ${fmt(s.moneyLimit)} ${cur}. Всё равно записать?`)) return;
      }
      await DB.saveExpense({
        date: appState.date,
        time: DB.nowTimeStr(),
        amount: val,
        category: document.getElementById('exCat').value,
        note: document.getElementById('exNote').value.trim()
      });
      reportBotEvent(`добавил расход: ${val} ${cur}`);
      closeModal();
      toast(`Расход ${fmt(val)} ${cur} записан`);
      renderActiveView();
    };
    setTimeout(() => exAmount.focus(), 80);
  }

  function openExpensesListModal() {
    const s = DB.state.settings;
    const cur = s.currency || '₽';
    const exps = DB.getExpensesByDate(appState.date);
    openModal(`Траты за ${formatDateRu(appState.date)}`, `
      <div class="form-stack">
        ${exps.length ? exps.map((x) => `
          <div class="custom-food-item tabular">
            <div>
              <div style="font-weight:600">${esc(x.note || getExpCatLabel(x.category))}</div>
              <div style="font-size:12px;color:var(--text-muted)">${esc(getExpCatLabel(x.category))} · ${esc(x.time || '')}</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <strong style="color:var(--money)">${fmt(x.amount)} ${esc(cur)}</strong>
              <button class="icon-btn" data-m-del-exp="${esc(x.id)}"><span data-icon="trash" style="width:16px;height:16px"></span></button>
            </div>
          </div>
        `).join('') : '<div class="empty-state">Трат нет</div>'}
        <button class="btn btn-primary w-full" id="mAddExpBtn">+ Добавить расход</button>
      </div>
    `);
    document.getElementById('mAddExpBtn').onclick = () => openExpenseModal();
    document.querySelectorAll('[data-m-del-exp]').forEach((b) => {
      b.onclick = async () => {
        await DB.deleteExpense(b.dataset.mDelExp);
        toast('Трата удалена', 'warn');
        renderActiveView();
        openExpensesListModal();
      };
    });
  }

  // ---------- Modal: Steps ----------
  function openStepsModal() {
    const curDay = DB.getDay(appState.date);
    openModal('Шаги за день', `
      <form class="form-stack" id="stepsForm">
        <div class="field">
          <label for="stVal">Установить точное количество шагов</label>
          <input class="input tabular" type="number" id="stVal" min="0" max="200000" value="${curDay.steps || 0}" required />
        </div>
        <div class="chips-scroll">
          ${[3000, 5000, 7500, 10000, 12000, 15000].map((v) => `<button type="button" class="btn-chip steps" data-st-set="${v}">${fmt(v)}</button>`).join('')}
        </div>
        <button type="submit" class="btn btn-primary btn-glow w-full">Сохранить шаги</button>
      </form>
    `);
    const stVal = document.getElementById('stVal');
    document.querySelectorAll('[data-st-set]').forEach((b) => {
      b.onclick = () => { stVal.value = b.dataset.stSet; };
    });
    document.getElementById('stepsForm').onsubmit = async (e) => {
      e.preventDefault();
      await DB.saveDay(appState.date, { steps: Number(stVal.value) || 0 });
      closeModal();
      toast('Шаги обновлены');
      renderActiveView();
    };
    setTimeout(() => { stVal.focus(); stVal.select(); }, 80);
  }

  // ---------- Modal: Water ----------
  function openWaterModal() {
    const curDay = DB.getDay(appState.date);
    openModal('Вода за день (мл)', `
      <form class="form-stack" id="waterForm">
        <div class="field">
          <label for="wtVal">Точный объём выпитой воды (мл)</label>
          <input class="input tabular" type="number" id="wtVal" min="0" max="15000" step="50" value="${curDay.water || 0}" required />
        </div>
        <div class="chips-scroll">
          ${[500, 1000, 1500, 2000, 2500, 3000].map((v) => `<button type="button" class="btn-chip water" data-wt-set="${v}">${fmt(v)} мл</button>`).join('')}
        </div>
        <button type="submit" class="btn btn-primary btn-glow w-full">Сохранить воду</button>
      </form>
    `);
    const wtVal = document.getElementById('wtVal');
    document.querySelectorAll('[data-wt-set]').forEach((b) => {
      b.onclick = () => { wtVal.value = b.dataset.wtSet; };
    });
    document.getElementById('waterForm').onsubmit = async (e) => {
      e.preventDefault();
      await DB.saveDay(appState.date, { water: Number(wtVal.value) || 0 });
      closeModal();
      toast('Объём воды обновлён');
      renderActiveView();
    };
    setTimeout(() => { wtVal.focus(); wtVal.select(); }, 80);
  }

  // ---------- Modal: Custom Foods ----------
  function openCustomFoodsModal() {
    const list = DB.state.customFoods;
    openModal('Мои продукты (на 100 г)', `
      <div class="form-stack">
        <form class="form-stack" id="cfForm" style="padding:12px;border-radius:16px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.09)">
          <div style="font-size:13px;font-weight:600">Добавить свой продукт</div>
          <input class="input" id="cfName" placeholder="Название (например: Моя протеиновая каша)" required />
          <div class="field-row">
            <input class="input tabular" type="number" id="cfKcal" placeholder="Ккал / 100г" min="0" max="950" required />
            <input class="input tabular" type="number" id="cfP" placeholder="Белки / 100г" min="0" max="100" step="0.1" />
          </div>
          <div class="field-row">
            <input class="input tabular" type="number" id="cfF" placeholder="Жиры / 100г" min="0" max="100" step="0.1" />
            <input class="input tabular" type="number" id="cfC" placeholder="Углев. / 100г" min="0" max="100" step="0.1" />
          </div>
          <button type="submit" class="btn btn-primary btn-sm">Сохранить в базу</button>
        </form>

        <div style="display:flex;flex-direction:column;gap:8px">
          ${list.length ? list.map((f) => `
            <div class="custom-food-item tabular">
              <div>
                <div style="font-weight:600">${esc(f.name)}</div>
                <div style="font-size:12px;color:var(--text-dim)">${f.kcal} ккал · Б ${f.p} · Ж ${f.f} · У ${f.c}</div>
              </div>
              <button class="icon-btn" data-del-cf="${esc(f.id)}" title="Удалить"><span data-icon="trash" style="width:16px;height:16px"></span></button>
            </div>
          `).join('') : '<div class="empty-state" style="padding:14px">Пока нет своих продуктов</div>'}
        </div>
      </div>
    `);

    document.getElementById('cfForm').onsubmit = async (e) => {
      e.preventDefault();
      await DB.saveCustomFood({
        name: document.getElementById('cfName').value,
        kcal: document.getElementById('cfKcal').value,
        p: document.getElementById('cfP').value,
        f: document.getElementById('cfF').value,
        c: document.getElementById('cfC').value
      });
      toast('Продукт добавлен в «Мои продукты»');
      openCustomFoodsModal();
      if (appState.tab === 'food') renderFoodView();
    };
    document.querySelectorAll('[data-del-cf]').forEach((b) => {
      b.onclick = async () => {
        await DB.deleteCustomFood(b.dataset.delCf);
        toast('Продукт удалён', 'warn');
        openCustomFoodsModal();
      };
    });
  }

  // =====================================================================
  // v14 — Кастомная иконка, Крипта Live, Вкладка «Мой профиль»
  // =====================================================================

  // ---------- 1. Кастомная иконка приложения ----------
  async function applyAppIcon() {
    const pid = DB.state.settings.appIconPhotoId;
    let url = './icons/favicon.svg';
    if (pid) {
      const custom = await DB.getPhotoUrl(pid);
      if (custom) url = custom;
    }
    const sideImg = document.getElementById('sidebarBrandIcon');
    const mobImg = document.getElementById('mobileBrandIcon');
    if (sideImg) sideImg.src = url;
    if (mobImg) mobImg.src = url;
    const fav = document.querySelector('link[rel="icon"]');
    if (fav) fav.setAttribute('href', url);
  }

  function openAppIconModal() {
    const isEn = I18N.getLang() === 'en';
    const curPid = DB.state.settings.appIconPhotoId;
    openModal(t('set_app_icon'), `
      <div class="form-stack">
        <div class="photo-box">
          <img id="aiIconPrev" src="./icons/favicon.svg" alt="Иконка" style="width:68px;height:68px;border-radius:16px;object-fit:cover;border:1px solid rgba(255,255,255,0.25)" />
          <div class="photo-actions">
            <div style="font-size:13px;font-weight:600">${isEn ? 'Your custom app icon' : 'Своя иконка вместо стандартной'}</div>
            <div class="photo-btns">
              <label class="btn btn-primary btn-xs" style="cursor:pointer">
                <span>${isEn ? 'Upload image' : 'Загрузить фото'}</span>
                <input type="file" id="aiIconFileInp" accept="image/*" hidden />
              </label>
              <button type="button" class="btn btn-danger-soft btn-xs ${curPid ? '' : 'hidden'}" id="aiIconResetBtn">${isEn ? 'Reset' : 'Сбросить'}</button>
            </div>
            <div style="font-size:11px;color:var(--text-muted)">${isEn ? 'Updates sidebar, header & browser tab icon.' : 'Меняет иконку в шапке, меню и во вкладке браузера.'}</div>
          </div>
        </div>
      </div>
    `, 'icon');

    const prev = document.getElementById('aiIconPrev');
    const resetBtn = document.getElementById('aiIconResetBtn');
    if (curPid) {
      DB.getPhotoUrl(curPid).then((u) => { if (u && prev) prev.src = u; });
    }
    const inp = document.getElementById('aiIconFileInp');
    if (inp) {
      inp.onchange = async (e) => {
        const file = e.target.files[0];
        if (!file || !file.type.startsWith('image/')) return;
        try {
          const oldId = DB.state.settings.appIconPhotoId;
          const res = await compressImageFile(file, 256, 0.86);
          const newId = await DB.savePhoto(res.dataUrl, res.width, res.height);
          if (oldId) await DB.deletePhoto(oldId);
          await DB.saveSettings({ appIconPhotoId: newId });
          if (prev) prev.src = res.dataUrl;
          if (resetBtn) resetBtn.classList.remove('hidden');
          await applyAppIcon();
          haptic('success');
          toast(isEn ? 'App icon updated!' : 'Иконка приложения обновлена!');
        } catch (err) {
          toast(err.message || 'Ошибка загрузки иконки', 'danger');
        }
        e.target.value = '';
      };
    }
    if (resetBtn) {
      resetBtn.onclick = async () => {
        const oldId = DB.state.settings.appIconPhotoId;
        await DB.saveSettings({ appIconPhotoId: null });
        if (oldId) await DB.deletePhoto(oldId);
        if (prev) prev.src = './icons/favicon.svg';
        resetBtn.classList.add('hidden');
        await applyAppIcon();
        haptic('warning');
        toast(isEn ? 'Icon reset to default' : 'Возвращена стандартная иконка', 'warn');
      };
    }
  }

  // ---------- 2. Крипта Live (BTC / ETH / SOL / GRAM + любая монета) ----------
  const DEFAULT_CRYPTO_IDS = ['bitcoin', 'ethereum', 'solana', 'the-open-network'];
  const CRYPTO_META = {
    bitcoin: {
      sym: 'BTC',
      name: 'Bitcoin',
      svg: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#f7931a"/><path fill="#fff" d="M21.4 13.7c.3-2-1.2-3.1-3.3-3.8l.7-2.7-1.6-.4-.7 2.6-1.3-.3.7-2.6-1.6-.4-.7 2.7-1-.3-2.2-.6-.4 1.7s1.2.3 1.2.3c.7.2.8.6.8 1l-.8 3.2v.1l-1.1 4.4c-.1.2-.3.5-.8.4 0 0-1.2-.3-1.2-.3l-.8 1.9 2.1.5 1.1.3-.7 2.8 1.6.4.7-2.7 1.3.3-.7 2.7 1.6.4.7-2.8c2.8.5 4.9.3 5.8-2.2.7-2 0-3.2-1.5-3.9 1.1-.3 1.9-1 2.1-2.5Zm-3.7 5.2c-.5 2-3.9.9-5 .6l.9-3.5c1.1.3 4.6.8 4.1 2.9Zm.5-5.3c-.5 1.8-3.3.9-4.2.7l.8-3.2c.9.2 3.9.6 3.4 2.5Z"/></svg>'
    },
    ethereum: {
      sym: 'ETH',
      name: 'Ethereum',
      svg: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#627eea"/><path fill="#fff" fill-opacity=".6" d="M16 5v8.2l6.9 3.1L16 5Z"/><path fill="#fff" d="M16 5 9.1 16.3 16 13.2V5Z"/><path fill="#fff" fill-opacity=".6" d="M16 21.6v5.4l6.9-9.5-6.9 4.1Z"/><path fill="#fff" d="M16 27v-5.4l-6.9-4.1L16 27Z"/><path fill="#fff" fill-opacity=".25" d="M16 20.3l6.9-4-6.9-3.1v7.1Z"/><path fill="#fff" fill-opacity=".6" d="M9.1 16.3l6.9 4v-7.1l-6.9 3.1Z"/></svg>'
    },
    solana: {
      sym: 'SOL',
      name: 'Solana',
      svg: '<svg viewBox="0 0 32 32"><defs><linearGradient id="solG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9945ff"/><stop offset="100%" stop-color="#14f195"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#10131c"/><path fill="url(#solG)" d="M9.2 19.8c.2-.2.4-.3.7-.3h13.5c.4 0 .6.5.3.8l-2.6 2.6c-.2.2-.4.3-.7.3H6.9c-.4 0-.6-.5-.3-.8l2.6-2.6Zm0-11c.2-.2.5-.3.7-.3h13.5c.4 0 .6.5.3.8l-2.6 2.6c-.2.2-.4.3-.7.3H6.9c-.4 0-.6-.5-.3-.8l2.6-2.6Zm11.9 5.5c-.2-.2-.4-.3-.7-.3H6.9c-.4 0-.6.5-.3.8l2.6 2.6c.2.2.4.3.7.3h13.5c.4 0 .6-.5.3-.8l-2.6-2.6Z"/></svg>'
    },
    'the-open-network': {
      sym: 'GRAM',
      name: 'Gram (TON)',
      svg: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#0098ea"/><path fill="none" stroke="#fff" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" d="M10.4 10.6h11.2c1.1 0 1.8 1.2 1.2 2.2l-5.7 9.9c-.5.8-1.7.8-2.2 0l-5.7-9.9c-.6-1 .1-2.2 1.2-2.2ZM16 10.8v12"/></svg>'
    }
  };

  function getCryptoCoins() {
    const arr = DB.state.settings.cryptoCoins;
    if (Array.isArray(arr) && arr.length) return arr.slice(0, 16);
    return [...DEFAULT_CRYPTO_IDS];
  }

  function formatCryptoPrice(val, cur) {
    const n = Number(val);
    if (!Number.isFinite(n)) return '—';
    const sym = cur === 'rub' ? '₽' : '$';
    let str;
    if (n >= 1000) str = n.toLocaleString('ru-RU', { maximumFractionDigits: 0 });
    else if (n >= 1) str = n.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    else if (n >= 0.01) str = n.toLocaleString('ru-RU', { minimumFractionDigits: 4, maximumFractionDigits: 4 });
    else str = n.toLocaleString('ru-RU', { minimumFractionDigits: 6, maximumFractionDigits: 6 });
    return cur === 'rub' ? `${str} ${sym}` : `${sym}${str}`;
  }

  function formatBigMoney(val, cur) {
    const n = Number(val);
    if (!Number.isFinite(n) || n <= 0) return '—';
    const sym = cur === 'rub' ? ' ₽' : '';
    const pre = cur === 'usd' ? '$' : '';
    if (n >= 1e12) return `${pre}${(n / 1e12).toFixed(2)} трлн${sym}`;
    if (n >= 1e9) return `${pre}${(n / 1e9).toFixed(2)} млрд${sym}`;
    if (n >= 1e6) return `${pre}${(n / 1e6).toFixed(1)} млн${sym}`;
    return `${pre}${Math.round(n).toLocaleString('ru-RU')}${sym}`;
  }

  function buildSparklineSvg(prices, isUp, w = 120, h = 38, gradSuffix = '') {
    if (!Array.isArray(prices) || prices.length < 2) {
      return `<svg class="crypto-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><line x1="0" y1="${h / 2}" x2="${w}" y2="${h / 2}" stroke="rgba(255,255,255,0.16)" stroke-dasharray="3 3"/></svg>`;
    }
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const span = max - min || 1;
    const pad = 3;
    const pts = prices.map((p, i) => {
      const x = (i / (prices.length - 1)) * w;
      const y = pad + (1 - (p - min) / span) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const stroke = isUp ? '#34d399' : '#ff6b7a';
    const gid = `spG_${gradSuffix || Math.random().toString(36).slice(2, 8)}`;
    const areaPath = `M 0,${h} L ${pts.join(' L ')} L ${w},${h} Z`;
    return `
      <svg class="crypto-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${stroke}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="${stroke}" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${areaPath}" fill="url(#${gid})"/>
        <polyline fill="none" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" points="${pts.join(' ')}"/>
      </svg>`;
  }

  function renderCryptoIconHtml(coin) {
    const meta = CRYPTO_META[coin.id];
    if (meta && meta.svg) return `<span class="crypto-ico">${meta.svg}</span>`;
    if (coin.image) return `<span class="crypto-ico"><img src="${esc(coin.image)}" alt="" loading="lazy" /></span>`;
    const sym = String(coin.symbol || coin.id || '?').slice(0, 3).toUpperCase();
    return `<span class="crypto-ico" style="background:linear-gradient(135deg,#6366f1,#38bdf8)">${esc(sym)}</span>`;
  }

  async function fetchCryptoPrices(force = false) {
    const coins = getCryptoCoins();
    const cur = DB.state.settings.cryptoCurrency === 'rub' ? 'rub' : 'usd';
    const key = `${cur}:${coins.join(',')}`;
    const cache = appState.cryptoCache;
    if (!force && cache.coinsKey === key && cache.status === 'ok' && Date.now() - cache.updatedAt < 45000) return;
    if (!force && cache.status === 'error' && Date.now() - (cache.errorAt || 0) < 60000) return;

    cache.status = cache.data.length ? cache.status : 'loading';
    cache.coinsKey = key;
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${cur}&ids=${encodeURIComponent(coins.join(','))}&order=market_cap_desc&per_page=30&page=1&sparkline=true&price_change_percentage=24h`;
    try {
      const resp = await fetch(url, { cache: 'no-store' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const json = await resp.json();
      if (!Array.isArray(json)) throw new Error('Некорректный ответ');
      const byId = new Map(json.map((x) => [x.id, x]));
      cache.data = coins.map((id) => byId.get(id)).filter(Boolean);
      cache.updatedAt = Date.now();
      cache.status = 'ok';
      cache.error = '';
      cache.currency = cur;
    } catch (err) {
      cache.status = 'error';
      cache.errorAt = Date.now();
      cache.error = err && err.message ? err.message : 'Нет соединения';
    }
    const slot = document.getElementById('cryptoWidgetInner');
    if (slot) {
      slot.innerHTML = renderCryptoInnerHtml();
      bindCryptoTileClicks(slot);
    }
    const stDot = document.getElementById('cryptoStatusDot');
    const stTxt = document.getElementById('cryptoStatusText');
    if (stDot) stDot.classList.toggle('err', cache.status === 'error');
    if (stTxt) {
      if (cache.status === 'ok' && cache.updatedAt) {
        const d = new Date(cache.updatedAt);
        const ts = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
        stTxt.textContent = `LIVE · ${ts}`;
      } else if (cache.status === 'error') {
        stTxt.textContent = 'Нет связи / лимит API';
      } else {
        stTxt.textContent = 'Загрузка…';
      }
    }
  }

  function startCryptoPolling() {
    if (appState.cryptoTimer) { clearInterval(appState.cryptoTimer); appState.cryptoTimer = null; }
    const sc = DB.state.settings.showCards || {};
    if (sc.crypto === false) return;
    fetchCryptoPrices(false);
    appState.cryptoTimer = setInterval(() => {
      if (document.visibilityState === 'visible' && (DB.state.settings.showCards || {}).crypto !== false) {
        fetchCryptoPrices(false);
      }
    }, 60000);
  }

  function renderCryptoInnerHtml() {
    const cache = appState.cryptoCache;
    const cur = DB.state.settings.cryptoCurrency === 'rub' ? 'rub' : 'usd';
    const isEn = I18N.getLang() === 'en';
    if (cache.status === 'loading' && !cache.data.length) {
      return `<div style="font-size:12.5px;color:var(--text-muted);padding:14px 4px">${isEn ? 'Loading live prices…' : 'Загружаю живые курсы…'}</div>`;
    }
    if (!cache.data.length) {
      return `
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:10px 4px;font-size:12.5px;color:var(--text-muted)">
          <span>${isEn ? 'Prices unavailable right now (API limit or offline).' : 'Сейчас не удалось загрузить курсы (лимит API CoinGecko или нет сети).'} ${cache.error ? `(${esc(cache.error)})` : ''}</span>
          <button type="button" class="btn btn-glass btn-xs" id="cryptoRetryBtn">${isEn ? 'Retry' : 'Повторить'}</button>
        </div>`;
    }
    return `
      <div class="crypto-grid tabular">
        ${cache.data.map((coin) => {
          const meta = CRYPTO_META[coin.id];
          const sym = meta ? meta.sym : String(coin.symbol || '').toUpperCase();
          const name = meta ? meta.name : coin.name;
          const chg = Number(coin.price_change_percentage_24h) || 0;
          const isUp = chg >= 0;
          const spark = (coin.sparkline_in_7d && coin.sparkline_in_7d.price) || [];
          return `
            <div class="crypto-tile" data-crypto-open="${esc(coin.id)}" title="${isEn ? 'Tap for 7d chart' : 'Нажми, чтобы открыть график за 7 дней'}">
              <div class="crypto-head">
                <div class="crypto-coin-id">
                  ${renderCryptoIconHtml(coin)}
                  <div style="min-width:0">
                    <div style="font-weight:800;font-size:13.5px;line-height:1.1">${esc(sym)}</div>
                    <div style="font-size:11px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(name)}</div>
                  </div>
                </div>
                <span class="crypto-chg ${isUp ? 'up' : 'down'}">${isUp ? '▲' : '▼'} ${Math.abs(chg).toFixed(2)}%</span>
              </div>
              <div class="crypto-price">${esc(formatCryptoPrice(coin.current_price, cur))}</div>
              ${buildSparklineSvg(spark, isUp, 120, 38, coin.id.replace(/[^a-z0-9]/gi, ''))}
            </div>`;
        }).join('')}
      </div>
      ${cache.status === 'error' ? `<div style="font-size:11px;color:var(--warn);margin-top:8px">Показаны последние полученные данные · ${esc(cache.error)}</div>` : ''}
      <div style="font-size:10.5px;color:var(--text-muted);margin-top:8px">${isEn ? 'Source: CoinGecko live · 7d sparkline · auto-updates every 60s · hide anytime with ✕' : 'Источник: CoinGecko · график за 7 дней · автообновление каждую минуту · можно скрыть крестиком ✕'}</div>`;
  }

  function renderCryptoSectionHtml() {
    const cur = DB.state.settings.cryptoCurrency === 'rub' ? 'rub' : 'usd';
    const cache = appState.cryptoCache;
    const isErr = cache.status === 'error';
    const statusTxt = cache.status === 'ok' && cache.updatedAt
      ? (() => { const d = new Date(cache.updatedAt); return `LIVE · ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`; })()
      : (isErr ? 'Нет связи / лимит API' : 'Загрузка…');
    return `
      <article class="glass card crypto-section-card" id="cryptoSectionCard">
        <div class="card-head" style="flex-wrap:wrap;gap:8px">
          <div style="display:flex;align-items:center;gap:9px;min-width:0">
            <h2 class="card-title" style="gap:8px">
              <span class="live-dot ${isErr ? 'err' : ''}" id="cryptoStatusDot"></span>
              <span>${t('card_crypto')}</span>
            </h2>
            <span id="cryptoStatusText" style="font-size:11px;color:var(--text-muted)" class="tabular">${statusTxt}</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <div class="segmented" style="padding:2px">
              <button type="button" class="seg-btn ${cur === 'usd' ? 'active' : ''}" style="padding:4px 8px;font-size:11.5px" data-crypto-cur="usd">USD $</button>
              <button type="button" class="seg-btn ${cur === 'rub' ? 'active' : ''}" style="padding:4px 8px;font-size:11.5px" data-crypto-cur="rub">RUB ₽</button>
            </div>
            <button type="button" class="btn btn-glass btn-xs" id="cryptoRefreshBtn" title="Обновить">↻</button>
            <button type="button" class="btn btn-glass btn-xs" id="cryptoAddCoinBtn">+ Монета</button>
            <button type="button" class="icon-btn" id="cryptoCloseBtn" style="width:30px;height:30px;border-radius:10px;background:rgba(255,255,255,0.08)" title="Убрать курс крипты с главной" aria-label="Скрыть крипту">✕</button>
          </div>
        </div>
        <div id="cryptoWidgetInner">${renderCryptoInnerHtml()}</div>
      </article>`;
  }

  function bindCryptoTileClicks(root) {
    const retry = root.querySelector('#cryptoRetryBtn');
    if (retry) retry.onclick = () => fetchCryptoPrices(true);
    root.querySelectorAll('[data-crypto-open]').forEach((tile) => {
      tile.onclick = () => openCryptoDetailModal(tile.dataset.cryptoOpen);
    });
  }

  function bindCryptoSection(view) {
    const card = view.querySelector('#cryptoSectionCard');
    if (!card) return;
    bindCryptoTileClicks(card);
    card.querySelectorAll('[data-crypto-cur]').forEach((b) => {
      b.onclick = async () => {
        const nextCur = b.dataset.cryptoCur;
        await DB.saveSettings({ cryptoCurrency: nextCur });
        card.querySelectorAll('[data-crypto-cur]').forEach((x) => x.classList.toggle('active', x.dataset.cryptoCur === nextCur));
        await fetchCryptoPrices(true);
      };
    });
    const ref = card.querySelector('#cryptoRefreshBtn');
    if (ref) ref.onclick = () => { fetchCryptoPrices(true); toast('Обновляю курсы…'); };
    const addBtn = card.querySelector('#cryptoAddCoinBtn');
    if (addBtn) addBtn.onclick = () => openCryptoSearchModal();
    const closeBtn = card.querySelector('#cryptoCloseBtn');
    if (closeBtn) {
      closeBtn.onclick = async () => {
        const nextShow = { ...(DB.state.settings.showCards || {}), crypto: false };
        await DB.saveSettings({ showCards: nextShow });
        if (appState.cryptoTimer) { clearInterval(appState.cryptoTimer); appState.cryptoTimer = null; }
        haptic('light');
        toast('Крипта скрыта · вернуть можно в «Конфигурация»', 'warn');
        renderTodayView();
      };
    }
    startCryptoPolling();
  }

  function openCryptoDetailModal(coinId) {
    const coin = (appState.cryptoCache.data || []).find((x) => x.id === coinId);
    if (!coin) return;
    const cur = DB.state.settings.cryptoCurrency === 'rub' ? 'rub' : 'usd';
    const meta = CRYPTO_META[coin.id];
    const sym = meta ? meta.sym : String(coin.symbol || '').toUpperCase();
    const name = meta ? meta.name : coin.name;
    const chg = Number(coin.price_change_percentage_24h) || 0;
    const isUp = chg >= 0;
    const spark = (coin.sparkline_in_7d && coin.sparkline_in_7d.price) || [];
    const min7 = spark.length ? Math.min(...spark) : null;
    const max7 = spark.length ? Math.max(...spark) : null;

    openModal(`${sym} — ${name}`, `
      <div class="form-stack tabular">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
          <div style="display:flex;align-items:center;gap:10px">
            ${renderCryptoIconHtml(coin)}
            <div>
              <div style="font-size:26px;font-weight:800;line-height:1.1">${esc(formatCryptoPrice(coin.current_price, cur))}</div>
              <div style="font-size:12px;color:var(--text-muted)">За 24 часа</div>
            </div>
          </div>
          <span class="crypto-chg ${isUp ? 'up' : 'down'}" style="font-size:13px;padding:4px 10px">${isUp ? '▲' : '▼'} ${Math.abs(chg).toFixed(2)}%</span>
        </div>

        <div style="padding:12px;border-radius:16px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1)">
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-bottom:6px">
            <span>График за 7 дней</span>
            <span>${max7 !== null ? `Макс: ${esc(formatCryptoPrice(max7, cur))}` : ''}</span>
          </div>
          <div style="height:126px">${buildSparklineSvg(spark, isUp, 360, 126, 'big').replace('class="crypto-spark"', 'style="width:100%;height:126px;display:block"')}</div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-top:4px">
            <span>7 дней назад</span>
            <span>${min7 !== null ? `Мин: ${esc(formatCryptoPrice(min7, cur))}` : ''}</span>
          </div>
        </div>

        <div class="field-row">
          <div class="mini-stat" style="text-align:left">
            <div class="mini-stat-label">Макс 24ч</div>
            <div class="mini-stat-val" style="font-size:15px">${esc(formatCryptoPrice(coin.high_24h, cur))}</div>
          </div>
          <div class="mini-stat" style="text-align:left">
            <div class="mini-stat-label">Мин 24ч</div>
            <div class="mini-stat-val" style="font-size:15px">${esc(formatCryptoPrice(coin.low_24h, cur))}</div>
          </div>
        </div>
        <div class="field-row">
          <div class="mini-stat" style="text-align:left">
            <div class="mini-stat-label">Капитализация</div>
            <div class="mini-stat-val" style="font-size:15px">${esc(formatBigMoney(coin.market_cap, cur))}</div>
          </div>
          <div class="mini-stat" style="text-align:left">
            <div class="mini-stat-label">Объём 24ч</div>
            <div class="mini-stat-val" style="font-size:15px">${esc(formatBigMoney(coin.total_volume, cur))}</div>
          </div>
        </div>

        <button type="button" class="btn btn-danger-soft w-full" id="cryptoRemoveThisBtn">Убрать ${esc(sym)} из виджета</button>
      </div>
    `, 'crypto');

    document.getElementById('cryptoRemoveThisBtn').onclick = async () => {
      const next = getCryptoCoins().filter((x) => x !== coinId);
      if (!next.length) {
        await DB.saveSettings({ cryptoCoins: [...DEFAULT_CRYPTO_IDS], showCards: { ...(DB.state.settings.showCards || {}), crypto: false } });
      } else {
        await DB.saveSettings({ cryptoCoins: next });
      }
      closeModal();
      await fetchCryptoPrices(true);
      renderTodayView();
      toast(`${sym} убран из виджета`);
    };
  }

  function openCryptoSearchModal() {
    const coins = getCryptoCoins();
    const popular = [
      ['bitcoin', 'BTC'], ['ethereum', 'ETH'], ['solana', 'SOL'], ['the-open-network', 'GRAM'],
      ['dogecoin', 'DOGE'], ['ripple', 'XRP'], ['binancecoin', 'BNB'], ['litecoin', 'LTC'],
      ['notcoin', 'NOT'], ['tether', 'USDT']
    ];
    openModal('Настроить монеты', `
      <div class="form-stack">
        <div class="field">
          <label for="csQueryInp">Найти любую монету (CoinGecko)</label>
          <div style="display:flex;gap:8px">
            <input class="input" id="csQueryInp" placeholder="Например: pepe, trump, sui, avax..." />
            <button type="button" class="btn btn-primary btn-sm" id="csSearchBtn">Найти</button>
          </div>
        </div>
        <div id="csSearchResults" style="display:flex;flex-direction:column;gap:7px"></div>

        <div class="divider"></div>
        <div style="font-size:12.5px;font-weight:700">Популярные</div>
        <div class="chips-wrap">
          ${popular.map(([id, sym]) => `
            <button type="button" class="btn-chip ${coins.includes(id) ? 'active' : ''}" data-quick-coin="${id}">${coins.includes(id) ? '✓ ' : '+ '}${sym}</button>
          `).join('')}
        </div>

        <div class="divider"></div>
        <div style="font-size:12.5px;font-weight:700">Выбраны сейчас (${coins.length})</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${coins.map((id) => {
            const meta = CRYPTO_META[id];
            return `
              <div class="config-row">
                <span style="font-weight:600">${esc(meta ? `${meta.sym} · ${meta.name}` : id)}</span>
                <button type="button" class="move-btn" style="color:#ff8a95" data-rem-coin="${esc(id)}">✕</button>
              </div>`;
          }).join('')}
        </div>
        <button type="button" class="btn btn-glass btn-sm" id="csResetCoinsBtn">Вернуть BTC, ETH, SOL, GRAM</button>
      </div>
    `, 'crypto');

    const toggleCoin = async (id) => {
      let cur = getCryptoCoins();
      if (cur.includes(id)) cur = cur.filter((x) => x !== id);
      else {
        if (cur.length >= 16) { toast('Максимум 16 монет', 'warn'); return; }
        cur.push(id);
      }
      if (!cur.length) { toast('Должна остаться хотя бы 1 монета', 'warn'); return; }
      await DB.saveSettings({ cryptoCoins: cur });
      await fetchCryptoPrices(true);
      if (appState.tab === 'today') renderTodayView();
      openCryptoSearchModal();
    };

    document.querySelectorAll('[data-quick-coin]').forEach((b) => { b.onclick = () => toggleCoin(b.dataset.quickCoin); });
    document.querySelectorAll('[data-rem-coin]').forEach((b) => { b.onclick = () => toggleCoin(b.dataset.remCoin); });
    document.getElementById('csResetCoinsBtn').onclick = async () => {
      await DB.saveSettings({ cryptoCoins: [...DEFAULT_CRYPTO_IDS] });
      await fetchCryptoPrices(true);
      if (appState.tab === 'today') renderTodayView();
      openCryptoSearchModal();
    };

    const doSearch = async () => {
      const q = document.getElementById('csQueryInp').value.trim();
      const box = document.getElementById('csSearchResults');
      if (!q || !box) return;
      box.innerHTML = '<div style="font-size:12px;color:var(--text-muted)">Ищу в CoinGecko…</div>';
      try {
        const resp = await fetch(`https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(q)}`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const json = await resp.json();
        const found = (json.coins || []).slice(0, 8);
        if (!found.length) {
          box.innerHTML = '<div style="font-size:12px;color:var(--text-muted)">Ничего не найдено</div>';
          return;
        }
        const curList = getCryptoCoins();
        box.innerHTML = found.map((c) => {
          const added = curList.includes(c.id);
          return `
            <div class="config-row">
              <div class="config-row-info">
                ${c.thumb ? `<img src="${esc(c.thumb)}" style="width:24px;height:24px;border-radius:50%" alt="" />` : ''}
                <div style="min-width:0">
                  <div style="font-weight:700;font-size:13px">${esc(String(c.symbol || '').toUpperCase())} <span style="font-weight:400;color:var(--text-muted)">${esc(c.name)}</span></div>
                  <div style="font-size:10.5px;color:var(--text-muted)">${c.market_cap_rank ? `Ранг #${c.market_cap_rank}` : 'Без ранга'}</div>
                </div>
              </div>
              <button type="button" class="btn ${added ? 'btn-glass' : 'btn-primary'} btn-xs" data-add-found="${esc(c.id)}">${added ? 'Убрать' : '+ Добавить'}</button>
            </div>`;
        }).join('');
        box.querySelectorAll('[data-add-found]').forEach((b) => { b.onclick = () => toggleCoin(b.dataset.addFound); });
      } catch (err) {
        box.innerHTML = `<div style="font-size:12px;color:var(--warn)">Ошибка поиска: ${esc(err.message || 'нет сети')}</div>`;
      }
    };
    document.getElementById('csSearchBtn').onclick = doSearch;
    document.getElementById('csQueryInp').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); doSearch(); } };
  }

  // ---------- 3. Вкладка «Мой профиль» (3 @username, результаты, поиск @) ----------
  const PROFILE_ID_KEY = 'limit_profile_id_v1';
  const KNOWN_PROFILES_KEY = 'limit_known_profiles_v1';

  function getProfileId() {
    let pid = localStorage.getItem(PROFILE_ID_KEY);
    if (!pid) {
      pid = 'p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      localStorage.setItem(PROFILE_ID_KEY, pid);
    }
    return pid;
  }

  function loadKnownProfiles() {
    try {
      const raw = localStorage.getItem(KNOWN_PROFILES_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }

  function saveKnownProfile(prof) {
    if (!prof || !prof.profileId) return;
    const list = loadKnownProfiles().filter((x) => x.profileId !== prof.profileId);
    list.unshift(prof);
    try { localStorage.setItem(KNOWN_PROFILES_KEY, JSON.stringify(list.slice(0, 40))); } catch (_) {}
  }

  function cleanHandle(raw) {
    return String(raw || '').trim().replace(/^@+/, '').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 24);
  }

  function getMyHandles() {
    const arr = Array.isArray(DB.state.settings.usernames) ? DB.state.settings.usernames : ['', '', ''];
    return [cleanHandle(arr[0]), cleanHandle(arr[1]), cleanHandle(arr[2])];
  }

  function computeAchievements() {
    const s = DB.state.settings;
    const stAll = computeStats('all');
    const stWeek = computeStats('week');
    const allDates = DB.getAllDatesWithData();
    const hasAnyEntry = allDates.length > 0 || (DB.state.entries && DB.state.entries.length > 0);
    let maxSteps = 0;
    let maxSleep = 0;
    allDates.forEach((dt) => {
      const ds = DB.getDaySummary(dt);
      if (ds.steps > maxSteps) maxSteps = ds.steps;
      if (ds.sleep > maxSleep) maxSleep = ds.sleep;
    });
    const alcDays = s.alcoholStartDate ? DB.daysSince(s.alcoholStartDate) : 0;
    const nicDays = s.nicotineStartDate ? DB.daysSince(s.nicotineStartDate) : 0;
    const goalsDone = (DB.state.savingsGoals || []).filter((g) => (Number(g.target) || 0) > 0 && (Number(g.saved) || 0) >= Number(g.target)).length;
    const streakBest = Math.max(stAll.currentStreak || 0, stAll.bestStreak || 0, stWeek.currentStreak || 0);

    return [
      { emo: '🚀', title: 'Первая запись', desc: 'Начал вести трекер', ok: hasAnyEntry },
      { emo: '🔥', title: '7 дн. в лимите', desc: 'Серия без перебора', ok: streakBest >= 7 },
      { emo: '👟', title: '10 000 шагов', desc: 'Норма за день', ok: maxSteps >= 10000 },
      { emo: '🛡️', title: 'Чистые 7 дн.', desc: 'Алко или никотин', ok: Math.max(alcDays, nicDays) >= 7 },
      { emo: '🏆', title: 'Цель собрана', desc: 'Копилка 100%', ok: goalsDone >= 1 },
      { emo: '😴', title: '8 ч сна', desc: 'Полноценный отдых', ok: maxSleep >= 8 }
    ];
  }

  function buildPublicSummaryPayload() {
    const s = DB.state.settings;
    const d = DB.getDaySummary(DB.todayStr());
    const st30 = computeStats('month');
    const achs = computeAchievements();
    const tg = getTG();
    const tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    const tgName = tgUser ? (tgUser.first_name || tgUser.username || '') : '';
    const name = (s.nickname || tgName || 'Пользователь').slice(0, 32);
    return {
      v: 1,
      profileId: getProfileId(),
      isPublic: Boolean(s.profilePublic),
      name,
      handles: getMyHandles().filter(Boolean),
      updatedAt: Date.now(),
      date: DB.todayStr(),
      summary: {
        kcal: Math.round(d.kcal || 0),
        kcalLimit: Math.round(s.kcalLimit || 1600),
        water: Math.round(d.water || 0),
        waterGoal: Math.round(s.waterGoal || 2000),
        steps: Math.round(d.steps || 0),
        stepsGoal: Math.round(s.stepsGoal || 10000),
        sleep: Number(d.sleep) || 0,
        sleepGoal: Number(s.sleepGoal) || 8,
        alcDays: s.alcoholStartDate ? DB.daysSince(s.alcoholStartDate) : 0,
        nicDays: s.nicotineStartDate ? DB.daysSince(s.nicotineStartDate) : 0,
        streak: st30.currentStreak || 0,
        avgKcal30: st30.foodDays ? Math.round(st30.avgKcal) : 0,
        pctInLimit30: st30.foodDays ? st30.kcalInLimitPct : 0,
        achCount: achs.filter((a) => a.ok).length,
        totalAch: achs.length
      }
    };
  }

  function encodeShareCode(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeShareCode(raw) {
    try {
      let str = String(raw || '').trim();
      if (str.includes('profile=')) {
        const m = str.match(/[?&]profile=([^&#]+)/);
        if (m) str = decodeURIComponent(m[1]);
      }
      str = str.replace(/-/g, '+').replace(/_/g, '/');
      while (str.length % 4) str += '=';
      const bin = atob(str);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const parsed = JSON.parse(new TextDecoder().decode(bytes));
      if (!parsed || typeof parsed !== 'object' || !parsed.summary || !parsed.name) return null;
      return parsed;
    } catch (_) { return null; }
  }

  async function syncPublicProfileToServer() {
    if (!location.protocol.startsWith('http')) return false;
    try {
      const payload = buildPublicSummaryPayload();
      const resp = await fetch('./api/profiles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      return resp.ok;
    } catch (_) { return false; }
  }

  function openFriendSummaryModal(prof) {
    if (!prof) return;
    if (!prof.isPublic) {
      openModal('Профиль закрыт', `
        <div class="helper-box">
          Пользователь <strong>${esc(prof.name || 'Без имени')}</strong> скрыл свой профиль. Краткая сводка дня доступна только для открытых профилей.
        </div>`, 'profile');
      return;
    }
    const sm = prof.summary || {};
    const handles = Array.isArray(prof.handles) ? prof.handles.filter(Boolean) : [];
    openModal(`Сводка · ${prof.name}`, `
      <div class="form-stack tabular">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
          <div>
            <div style="font-size:18px;font-weight:800">${esc(prof.name)}</div>
            <div class="handles-row" style="margin-top:4px">${handles.length ? handles.map((h) => `<span class="handle-pill">@${esc(h)}</span>`).join('') : '<span style="font-size:11.5px;color:var(--text-muted)">без @username</span>'}</div>
          </div>
          <span class="pill pill-ok">Открытый · ${esc(prof.date || '')}</span>
        </div>

        <div class="mini-ring-grid">
          <div class="mini-ring-card">
            ${miniRingSvg((sm.kcal || 0) / Math.max(1, sm.kcalLimit || 1600), (sm.kcal || 0) > (sm.kcalLimit || 1600) ? '#ff6b7a' : '#5eead4')}
            <div>
              <div class="mini-stat-label">Калории</div>
              <div style="font-size:14.5px;font-weight:700">${fmt(sm.kcal || 0)} / ${fmt(sm.kcalLimit || 1600)}</div>
            </div>
          </div>
          <div class="mini-ring-card">
            ${miniRingSvg((sm.steps || 0) / Math.max(1, sm.stepsGoal || 10000), '#818cf8')}
            <div>
              <div class="mini-stat-label">Шаги</div>
              <div style="font-size:14.5px;font-weight:700">${fmt(sm.steps || 0)} / ${fmt(sm.stepsGoal || 10000)}</div>
            </div>
          </div>
          <div class="mini-ring-card">
            ${miniRingSvg((sm.water || 0) / Math.max(1, sm.waterGoal || 2000), '#38bdf8')}
            <div>
              <div class="mini-stat-label">Вода</div>
              <div style="font-size:14.5px;font-weight:700">${fmt(sm.water || 0)} / ${fmt(sm.waterGoal || 2000)} мл</div>
            </div>
          </div>
          <div class="mini-ring-card">
            ${miniRingSvg((sm.sleep || 0) / Math.max(1, sm.sleepGoal || 8), '#a78bfa')}
            <div>
              <div class="mini-stat-label">Сон</div>
              <div style="font-size:14.5px;font-weight:700">${sm.sleep ? `${fmt(sm.sleep, 1)} ч` : '—'}</div>
            </div>
          </div>
        </div>

        <div class="field-row">
          <div class="mini-stat" style="text-align:left">
            <div class="mini-stat-label">Серия в лимите</div>
            <div class="mini-stat-val" style="color:var(--accent-mint);font-size:17px">${fmt(sm.streak || 0)} дн.</div>
          </div>
          <div class="mini-stat" style="text-align:left">
            <div class="mini-stat-label">Чистые дни</div>
            <div class="mini-stat-val" style="font-size:14px">Алко ${fmt(sm.alcDays || 0)} · Ник ${fmt(sm.nicDays || 0)}</div>
          </div>
        </div>
        <div class="helper-box">
          Достижения: <strong>${fmt(sm.achCount || 0)} / ${fmt(sm.totalAch || 6)}</strong> · Среднее за 30 дн.: <strong>${sm.avgKcal30 ? `${fmt(sm.avgKcal30)} ккал (${sm.pctInLimit30}% в лимите)` : 'нет данных'}</strong>. Траты, заметки и фото остаются приватными.
        </div>
      </div>
    `, 'profile');
  }

  async function renderProfileView() {
    const view = document.getElementById('view-profile');
    if (!view) return;
    const s = DB.state.settings;
    const isEn = I18N.getLang() === 'en';
    const tg = getTG();
    const tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    const tgName = tgUser ? (tgUser.first_name || tgUser.username || '') : '';
    const nick = s.nickname || tgName || (isEn ? 'No name yet' : 'Без имени');
    const handles = getMyHandles();
    const activeHandles = handles.filter(Boolean);
    const st30 = computeStats('month');
    const achs = computeAchievements();
    const alcDays = s.alcoholStartDate ? DB.daysSince(s.alcoholStartDate) : 0;
    const nicDays = s.nicotineStartDate ? DB.daysSince(s.nicotineStartDate) : 0;
    const goalsDone = (DB.state.savingsGoals || []).filter((g) => (Number(g.target) || 0) > 0 && (Number(g.saved) || 0) >= Number(g.target)).length;

    let avatarUrl = s.avatarPhotoId ? await DB.getPhotoUrl(s.avatarPhotoId) : null;
    if (!avatarUrl && tgUser && tgUser.photo_url) avatarUrl = tgUser.photo_url;

    view.innerHTML = `
      <div class="profile-grid">
        <!-- Hero -->
        <article class="glass card profile-hero">
          <div class="profile-hero-inner">
            <button type="button" class="profile-big-avatar" id="profAvatarBtn" title="${isEn ? 'Change avatar & name' : 'Сменить фото и никнейм'}">
              ${avatarUrl ? `<img src="${esc(avatarUrl)}" alt="" />` : '<span>+</span>'}
            </button>
            <div style="flex:1;min-width:200px">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <h2 style="font-size:22px;font-weight:800;letter-spacing:-0.02em">${esc(nick)}</h2>
                <span class="pill ${s.profilePublic ? 'pill-ok' : ''}" style="font-size:11px">${s.profilePublic ? '🔓 Открытый профиль' : '🔒 Закрытый профиль'}</span>
              </div>
              <div class="handles-row">
                ${activeHandles.length
                  ? activeHandles.map((h) => `<button type="button" class="handle-pill" data-copy-handle="@${esc(h)}" title="Скопировать">@${esc(h)}</button>`).join('')
                  : `<span style="font-size:12.5px;color:var(--text-muted)">Добавь до 3 своих @username ниже</span>`}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">
                <button type="button" class="btn btn-glass btn-xs" id="profEditBtn">Фото и ник</button>
                <button type="button" class="btn btn-glass btn-xs" id="profAppIconBtn">Иконка приложения</button>
                <button type="button" class="btn btn-primary btn-xs" id="profShareBtn">Поделиться сводкой дня</button>
              </div>
            </div>
          </div>
        </article>

        <!-- 3 @username -->
        <article class="glass card">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge" data-icon="user" style="color:var(--accent-mint)"></span>
              <span>3 юзернейма (@username)</span>
            </h2>
          </div>
          <form class="form-stack" id="profHandlesForm">
            <div style="font-size:12px;color:var(--text-muted)">На одного человека — до 3 разных юзернеймов (латиница, цифры, <code>_</code>, 3–24 символа).</div>
            ${[0, 1, 2].map((i) => `
              <div class="field">
                <label for="profHandle${i}">Юзернейм #${i + 1}</label>
                <input class="input" id="profHandle${i}" maxlength="25" placeholder="@handle_${i + 1}" value="${handles[i] ? '@' + esc(handles[i]) : ''}" />
              </div>
            `).join('')}
            <button type="submit" class="btn btn-primary btn-sm">Сохранить юзернеймы</button>
          </form>
        </article>

        <!-- Приватность и обмен -->
        <article class="glass card">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge" data-icon="shield" style="color:#818cf8"></span>
              <span>Приватность и доступ</span>
            </h2>
          </div>
          <div class="form-stack">
            <div class="toggle-row">
              <div class="toggle-text">
                <strong>Открытый профиль</strong>
                <span>Другие смогут увидеть только краткую сводку дня (ккал, шаги, вода, сон, серии)</span>
              </div>
              <label class="switch">
                <input type="checkbox" id="profPublicToggle" ${s.profilePublic ? 'checked' : ''} />
                <span class="slider"></span>
              </label>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-glass btn-sm" id="profCopyCodeBtn">Скопировать код сводки</button>
              <button type="button" class="btn btn-glass btn-sm" id="profCopyLinkBtn">Скопировать ссылку</button>
            </div>
            <div class="helper-box" style="font-size:11.5px">
              <strong>Важно честно:</strong> на локальном ПК-сервере (<code>tools/server.ps1</code>) поиск по <code>@username</code> работает среди всех на этом сервере. Для <strong>глобального поиска по всему интернету</strong>, уникальных <code>@</code> и будущих <strong>платных подписок</strong> потребуется общий сервер / база данных (например Supabase или VPS).
            </div>
          </div>
        </article>

        <!-- Твои результаты -->
        <article class="glass card" style="grid-column:1 / -1">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge badge-food" data-icon="flame"></span>
              <span>Твои результаты (30 дней)</span>
            </h2>
            <span class="pill pill-ok tabular">${achs.filter((a) => a.ok).length} / ${achs.length} достижений</span>
          </div>
          <div class="stats-kpi-grid tabular" style="margin-bottom:14px">
            <div class="mini-stat" style="text-align:left">
              <div class="mini-stat-label">Средние ккал</div>
              <div class="mini-stat-val">${st30.foodDays ? fmt(st30.avgKcal) : '—'}</div>
              <div style="font-size:11px;color:var(--accent-mint)">${st30.foodDays ? `${st30.kcalInLimitPct}% в лимите` : 'нет записей'}</div>
            </div>
            <div class="mini-stat" style="text-align:left">
              <div class="mini-stat-label">Серия в лимите</div>
              <div class="mini-stat-val">${fmt(st30.currentStreak || 0)} дн.</div>
              <div style="font-size:11px;color:var(--text-muted)">Рекорд: ${fmt(st30.bestStreak || 0)} дн.</div>
            </div>
            <div class="mini-stat" style="text-align:left">
              <div class="mini-stat-label">Шаги / Вода / Сон</div>
              <div class="mini-stat-val" style="font-size:15px">${st30.stepsDays ? fmt(st30.avgSteps) : '—'} · ${st30.waterDays ? `${(st30.avgWater / 1000).toFixed(1)}л` : '—'} · ${st30.sleepDays ? `${fmt(st30.avgSleep, 1)}ч` : '—'}</div>
              <div style="font-size:11px;color:var(--text-muted)">Среднее за 30 дней</div>
            </div>
            <div class="mini-stat" style="text-align:left">
              <div class="mini-stat-label">Чистые дни и цели</div>
              <div class="mini-stat-val" style="font-size:15px">Алко ${fmt(alcDays)} · Ник ${fmt(nicDays)}</div>
              <div style="font-size:11px;color:var(--text-muted)">Целей собрано: ${goalsDone}</div>
            </div>
          </div>

          <div class="achievements-grid">
            ${achs.map((a) => `
              <div class="ach-tile ${a.ok ? 'unlocked' : ''}">
                <span class="emo">${a.emo}</span>
                <strong>${esc(a.title)}</strong>
                <small>${esc(a.desc)}</small>
              </div>
            `).join('')}
          </div>
        </article>

        <!-- Поиск по @username -->
        <article class="glass card" style="grid-column:1 / -1">
          <div class="card-head">
            <h2 class="card-title">
              <span class="dot-badge" data-icon="search" style="color:#38bdf8"></span>
              <span>Поиск по @username</span>
            </h2>
          </div>
          <div class="form-stack">
            <form style="display:flex;gap:8px" id="profSearchForm">
              <input class="input" id="profSearchInp" placeholder="Введи @username (например @max)" />
              <button type="submit" class="btn btn-primary btn-sm">Найти</button>
            </form>
            <div id="profSearchResults" style="display:flex;flex-direction:column;gap:8px"></div>

            <div class="divider"></div>
            <div style="font-size:12.5px;font-weight:700">Открыть или сохранить друга по коду / ссылке</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <input class="input" id="profImportInp" style="flex:1;min-width:180px" placeholder="Вставь код сводки или ссылку ?profile=..." />
              <button type="button" class="btn btn-glass btn-sm" id="profImportBtn">Открыть</button>
            </div>
          </div>
        </article>
      </div>
    `;

    hydrateIcons(view);

    document.getElementById('profAvatarBtn').onclick = () => openProfileModal();
    document.getElementById('profEditBtn').onclick = () => openProfileModal();
    document.getElementById('profAppIconBtn').onclick = () => openAppIconModal();

    view.querySelectorAll('[data-copy-handle]').forEach((b) => {
      b.onclick = () => {
        const val = b.dataset.copyHandle;
        navigator.clipboard?.writeText(val).catch(() => {});
        toast(`Скопировано: ${val}`);
      };
    });

    const copyShare = async (asLink) => {
      const payload = buildPublicSummaryPayload();
      if (!payload.isPublic) {
        toast('Сначала включи «Открытый профиль», чтобы делиться сводкой', 'warn');
        return;
      }
      const code = encodeShareCode(payload);
      const out = asLink && location.protocol.startsWith('http')
        ? `${location.origin}${location.pathname}?profile=${encodeURIComponent(code)}`
        : code;
      try {
        await navigator.clipboard.writeText(out);
        toast(asLink ? 'Ссылка на сводку дня скопирована!' : 'Код сводки дня скопирован!');
      } catch (_) {
        openModal('Скопируй вручную', `<textarea class="textarea" readonly style="min-height:110px">${esc(out)}</textarea>`, 'profile');
      }
    };
    document.getElementById('profShareBtn').onclick = () => copyShare(true);
    document.getElementById('profCopyCodeBtn').onclick = () => copyShare(false);
    document.getElementById('profCopyLinkBtn').onclick = () => copyShare(true);

    document.getElementById('profHandlesForm').onsubmit = async (e) => {
      e.preventDefault();
      const raw = [0, 1, 2].map((i) => document.getElementById(`profHandle${i}`).value.trim());
      const cleaned = raw.map((x) => cleanHandle(x));
      for (let i = 0; i < 3; i++) {
        if (cleaned[i] && cleaned[i].length < 3) {
          toast(`Юзернейм #${i + 1}: минимум 3 символа (латиница, цифры, _)`, 'warn');
          return;
        }
      }
      const nonEmpty = cleaned.filter(Boolean);
      if (new Set(nonEmpty).size !== nonEmpty.length) {
        toast('Все 3 юзернейма должны быть разными!', 'warn');
        return;
      }
      await DB.saveSettings({ usernames: cleaned });
      await syncPublicProfileToServer();
      haptic('success');
      toast('Юзернеймы сохранены!');
      renderProfileView();
    };

    document.getElementById('profPublicToggle').onchange = async (e) => {
      const pub = e.target.checked;
      await DB.saveSettings({ profilePublic: pub });
      await syncPublicProfileToServer();
      haptic('light');
      toast(pub ? 'Профиль открыт (видна краткая сводка)' : 'Профиль закрыт');
      renderProfileView();
    };

    const runProfileSearch = async (rawQ) => {
      const q = cleanHandle(rawQ);
      const box = document.getElementById('profSearchResults');
      if (!box) return;
      if (!q) {
        box.innerHTML = '<div style="font-size:12px;color:var(--text-muted)">Введи @username для поиска</div>';
        return;
      }
      const pool = [buildPublicSummaryPayload(), ...loadKnownProfiles()];
      if (location.protocol.startsWith('http')) {
        try {
          const resp = await fetch('./api/profiles', { cache: 'no-store' });
          if (resp.ok) {
            const srv = await resp.json();
            if (Array.isArray(srv)) srv.forEach((p) => pool.push(p));
          }
        } catch (_) {}
      }
      // Deduplicate by profileId keeping newest
      const byId = new Map();
      pool.forEach((p) => {
        if (!p || !p.profileId) return;
        const prev = byId.get(p.profileId);
        if (!prev || (p.updatedAt || 0) >= (prev.updatedAt || 0)) byId.set(p.profileId, p);
      });
      const matches = [...byId.values()].filter((p) =>
        (Array.isArray(p.handles) && p.handles.some((h) => String(h).toLowerCase().includes(q)))
        || String(p.name || '').toLowerCase().includes(q)
      );
      if (!matches.length) {
        box.innerHTML = `<div style="font-size:12.5px;color:var(--text-muted)">По запросу <strong>@${esc(q)}</strong> никого не найдено среди твоих профилей, локального сервера и добавленных кодов.</div>`;
        return;
      }
      box.innerHTML = matches.map((p) => `
        <div class="config-row" style="cursor:pointer" data-open-prof="${esc(p.profileId)}">
          <div style="min-width:0">
            <div style="font-weight:700">${esc(p.name)} ${p.isPublic ? '<span style="font-size:11px;color:var(--accent-mint)">· Открытый</span>' : '<span style="font-size:11px;color:var(--text-muted)">· Закрытый</span>'}</div>
            <div style="font-size:11.5px;color:var(--text-muted)">${(p.handles || []).filter(Boolean).map((h) => '@' + esc(h)).join(' · ')}</div>
          </div>
          <span class="btn btn-glass btn-xs">${p.isPublic ? 'Сводка' : 'Закрыт'}</span>
        </div>`).join('');
      box.querySelectorAll('[data-open-prof]').forEach((row) => {
        row.onclick = () => {
          const found = byId.get(row.dataset.openProf);
          if (found) openFriendSummaryModal(found);
        };
      });
    };

    document.getElementById('profSearchForm').onsubmit = (e) => {
      e.preventDefault();
      runProfileSearch(document.getElementById('profSearchInp').value);
    };

    document.getElementById('profImportBtn').onclick = () => {
      const raw = document.getElementById('profImportInp').value.trim();
      const prof = decodeShareCode(raw);
      if (!prof) {
        toast('Не удалось прочитать код или ссылку сводки', 'danger');
        return;
      }
      saveKnownProfile(prof);
      openFriendSummaryModal(prof);
      toast(`Профиль «${prof.name}» добавлен!`);
    };
  }

  // ---------- Global Events & Init ----------
  function bindGlobalEvents() {
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.onclick = () => setTab(btn.getAttribute('data-tab'));
    });

    document.getElementById('sideAddFoodBtn').onclick = () => openFoodModal();
    document.getElementById('sideAddExpenseBtn').onclick = () => openExpenseModal();
    document.getElementById('dockAddBtn').onclick = () => openFoodModal();
    const quickThemeBtn = document.getElementById('quickThemeBtn');
    if (quickThemeBtn) quickThemeBtn.onclick = () => openQuickThemeModal();
    ['sidebarBrandIconBtn', 'mobileBrandIconBtn'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.onclick = () => openAppIconModal();
    });

    // Pointer-tracking liquid glare on glass cards (PC / mouse)
    let glareRaf = 0;
    document.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || DB.state.settings.glareEnabled === false || DB.state.settings.animLevel === 'off') return;
      if (glareRaf) return;
      const target = e.target && e.target.closest ? e.target.closest('.glass, .glass-panel') : null;
      if (!target) return;
      glareRaf = requestAnimationFrame(() => {
        const r = target.getBoundingClientRect();
        target.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
        target.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
        glareRaf = 0;
      });
    }, { passive: true });

    document.getElementById('prevDayBtn').onclick = () => {
      appState.date = DB.addDays(appState.date, -1);
      renderActiveView();
    };
    document.getElementById('nextDayBtn').onclick = () => {
      appState.date = DB.addDays(appState.date, 1);
      renderActiveView();
    };
    document.getElementById('jumpTodayBtn').onclick = () => {
      appState.date = DB.todayStr();
      renderActiveView();
    };
    document.getElementById('datePickerInput').onchange = (e) => {
      if (e.target.value) {
        appState.date = e.target.value;
        renderActiveView();
      }
    };

    document.getElementById('modalCloseBtn').onclick = closeModal;
    document.getElementById('modalBackdrop').onclick = (e) => {
      if (e.target.id === 'modalBackdrop') closeModal();
    };
    document.addEventListener('click', (e) => {
      const sr = document.getElementById('fSearchResults');
      if (sr && !e.target.closest('.search-wrap')) sr.classList.add('hidden');
    });

    document.getElementById('lightboxCloseBtn').onclick = closeLightbox;
    document.getElementById('lightbox').onclick = (e) => {
      if (e.target.id === 'lightbox') closeLightbox();
    };

    // Keyboard shortcuts (Windows PC)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!document.getElementById('lightbox').classList.contains('hidden')) closeLightbox();
        else if (appState.activeModalType) closeModal();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openFoodModal();
      }
    });

    // Paste photo from clipboard (Ctrl+V on Windows)
    document.addEventListener('paste', (e) => {
      if (appState.activeModalType !== 'food' || !appState.activePhotoCallback) return;
      const items = e.clipboardData?.items || [];
      for (const it of items) {
        if (it.type.startsWith('image/')) {
          const file = it.getAsFile();
          if (file) appState.activePhotoCallback(file);
          break;
        }
      }
    });

    // Redraw chart & dock indicator on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      updateDockIndicator();
      if (appState.tab !== 'stats') return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => drawStatsChart(computeStats(appState.statsPeriod)), 120);
    });

    // PWA Install Prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      appState.deferredInstallPrompt = e;
      if (appState.tab === 'settings') renderSettingsView();
    });
  }

  async function boot() {
    hydrateIcons();
    DB.state.onSyncChange = updateSyncBadge;
    DB.state.onRemoteUpdate = () => { applyVisualSettings(); updateHeaderProfile(); renderActiveView(); };
    bindGlobalEvents();

    await DB.init();
    applyVisualSettings();
    applyStaticTranslations();
    await applyAppIcon();
    await updateHeaderProfile();
    updateSyncBadge(DB.state.syncStatus);
    renderActiveView();
    requestAnimationFrame(() => setTimeout(updateDockIndicator, 40));
    initTelegramApp();
    if ((DB.state.settings.showCards || {}).crypto !== false) startCryptoPolling();

    // Handle PWA shortcuts (?action=food | expense | water) and shared profile links (?profile=...)
    const params = new URLSearchParams(location.search);
    const profCode = params.get('profile');
    const act = params.get('action');
    if (profCode) {
      const prof = decodeShareCode(profCode);
      if (prof) {
        saveKnownProfile(prof);
        openFriendSummaryModal(prof);
      }
    } else if (act === 'food') openFoodModal();
    else if (act === 'expense') openExpenseModal();
    else if (act === 'water') {
      await DB.addWater(DB.todayStr(), 250);
      toast('+250 мл воды добавлено!');
      renderActiveView();
    }

    // Register Service Worker on http/https
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
