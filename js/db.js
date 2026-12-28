/* Хранилище данных: IndexedDB + локальный LAN sync (если запущен tools/server.ps1) */
(function () {
  const DB_NAME = 'limit_glass_db';
  const DB_VERSION = 5;

  const DEFAULT_SETTINGS = {
    id: 'main',
    kcalLimit: 1600,
    hardKcalBlock: true,
    proteinTarget: 120,
    fatTarget: 53,
    carbTarget: 160,
    moneyLimit: 1500,
    hardMoneyBlock: false,
    stepsGoal: 10000,
    waterGoal: 2000,
    sleepGoal: 8,
    currency: '₽',
    lang: 'ru',
    nickname: '',
    avatarPhotoId: null,
    appIconPhotoId: null,
    usernames: ['', '', ''], // до 3 разных @username на 1 человека
    profilePublic: false,
    fontStyle: 'system', // 'system' | 'rounded' | 'mono'
    density: 'normal', // 'compact' | 'normal' | 'spacious'
    customAccent: '', // '' = авто темы, либо '#hex'
    cryptoCoins: ['bitcoin', 'ethereum', 'solana', 'the-open-network'],
    cryptoCurrency: 'usd', // 'usd' | 'rub'
    bgPhotoId: null,
    bgOpacity: 60, // 10..100 (%)
    bgBlur: 4, // 0..24 (px)
    bgOverlay: 42, // 0..85 (%)
    weightGoal: 70,
    sugarLimit: 6.1,
    heightCm: 175,
    musicPlaylists: [], // [{ id, title, platform, url, createdAt }]
    avgMode: 'logged', // 'logged' | 'all'
    customExpenseCats: [], // [{ id, label }]
    geminiKey: '',
    // Универсальные настройки ИИ (Gemini, DeepSeek, OpenAI, OpenRouter, Groq, Custom)
    aiConfig: {
      provider: 'gemini',
      keys: { gemini: '', deepseek: '', openai: '', openrouter: '', groq: '', custom: '' },
      models: {
        gemini: 'gemini-2.0-flash',
        deepseek: 'deepseek-chat',
        openai: 'gpt-4o-mini',
        openrouter: 'google/gemini-2.0-flash-exp:free',
        groq: 'meta-llama/llama-4-scout-17b-16e-instruct',
        custom: ''
      },
      customUrl: 'http://localhost:11434/v1/chat/completions'
    },
    // Темы, жидкое стекло и анимации
    theme: 'obsidian', // 'obsidian' | 'blood' | 'violet' | 'white' | 'sky' | 'yellow'
    glassLevel: 115, // 0..150 (%)
    orbGlow: 105, // 0..150 (%)
    cardRadius: 26, // 14..34 (px)
    animLevel: 'max', // 'off' | 'smooth' | 'max'
    glareEnabled: true,
    // Трекеры трезвости и привычек
    alcoholEnabled: true,
    alcoholStartDate: '', // YYYY-MM-DD (пусто = не запущено / 0 дней)
    alcoholBest: 0,
    alcoholResets: 0,
    nicotineEnabled: true,
    nicotineStartDate: '',
    nicotineBest: 0,
    nicotineResets: 0,
    // Настройка карточек на главном экране
    showCards: {
      water: true,
      money: true,
      steps: true,
      sleep: true,
      health: true,
      tables: true,
      music: true,
      crypto: true,
      savings: true,
      plans: true,
      goals: true,
      habits: true,
      custom: true,
      mood: true,
      weekSummary: true,
      meals: true
    },
    updatedAt: 0
  };

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function parseDateStr(str) {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
  }

  function toDateStr(d) {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function addDays(dateStr, delta) {
    const d = parseDateStr(dateStr);
    d.setDate(d.getDate() + delta);
    return toDateStr(d);
  }

  function nowTimeStr() {
    const d = new Date();
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function isLocalServerHost() {
    if (!location.protocol.startsWith('http')) return false;
    const h = location.hostname;
    if (h === 'localhost' || h === '127.0.0.1' || h === '[::1]') return true;
    if (/^192\.168\.\d+\.\d+$/.test(h)) return true;
    if (/^10\.\d+\.\d+\.\d+$/.test(h)) return true;
    if (/^172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+$/.test(h)) return true;
    return false;
  }

  function openIDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('foods')) db.createObjectStore('foods', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('entries')) {
          const s = db.createObjectStore('entries', { keyPath: 'id' });
          s.createIndex('by_date', 'date', { unique: false });
        }
        if (!db.objectStoreNames.contains('expenses')) {
          const s = db.createObjectStore('expenses', { keyPath: 'id' });
          s.createIndex('by_date', 'date', { unique: false });
        }
        if (!db.objectStoreNames.contains('days')) db.createObjectStore('days', { keyPath: 'date' });
        if (!db.objectStoreNames.contains('photos')) db.createObjectStore('photos', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'key' });
        if (!db.objectStoreNames.contains('trackers')) db.createObjectStore('trackers', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('savings')) db.createObjectStore('savings', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('tables')) db.createObjectStore('tables', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('tracks')) db.createObjectStore('tracks', { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function txPromise(store, mode, fn) {
    return new Promise((resolve, reject) => {
      const tx = state.idb.transaction(store, mode);
      const os = tx.objectStore(store);
      const req = fn(os);
      tx.oncomplete = () => resolve(req ? req.result : undefined);
      tx.onerror = () => reject(tx.error || (req && req.error));
      tx.onabort = () => reject(tx.error);
    });
  }

  const state = {
    idb: null,
    useMemoryFallback: false,
    syncEnabled: false,
    tgCloudEnabled: false,
    syncTimer: null,
    syncStatus: 'local', // 'local' | 'synced' | 'tg-cloud' | 'syncing' | 'error'
    onSyncChange: null,
    onRemoteUpdate: null,
    settings: { ...DEFAULT_SETTINGS, showCards: { ...DEFAULT_SETTINGS.showCards } },
    customFoods: [],
    customTrackers: [],
    savingsGoals: [], // [{ id, name, target, saved, photoId, order, createdAt, updatedAt }]
    weeklyTables: [], // [{ id, name, cellType: 'text'|'check'|'number', rows: [{ id, label, cells: {0..6} }], order, createdAt, updatedAt }]
    entries: [],
    expenses: [],
    days: {}, // date -> { date, steps, water, waterLogs, sleep, sleepQuality, bedTime, wakeTime, mood, note, custom: {}, updatedAt }
    deleted: {}, // id -> timestamp
    photoCache: new Map()
  };

  function emitSync(status) {
    state.syncStatus = status;
    if (typeof state.onSyncChange === 'function') state.onSyncChange(status);
  }

  async function init() {
    try {
      state.idb = await openIDB();
      const [settingsList, foods, entries, expenses, daysList, deletedMeta, trackers, savings, tables] = await Promise.all([
        txPromise('settings', 'readonly', (os) => os.get('main')),
        txPromise('foods', 'readonly', (os) => os.getAll()),
        txPromise('entries', 'readonly', (os) => os.getAll()),
        txPromise('expenses', 'readonly', (os) => os.getAll()),
        txPromise('days', 'readonly', (os) => os.getAll()),
        txPromise('meta', 'readonly', (os) => os.get('deleted')),
        state.idb.objectStoreNames.contains('trackers')
          ? txPromise('trackers', 'readonly', (os) => os.getAll())
          : Promise.resolve([]),
        state.idb.objectStoreNames.contains('savings')
          ? txPromise('savings', 'readonly', (os) => os.getAll())
          : Promise.resolve([]),
        state.idb.objectStoreNames.contains('tables')
          ? txPromise('tables', 'readonly', (os) => os.getAll())
          : Promise.resolve([])
      ]);
      if (settingsList) {
        state.settings = {
          ...DEFAULT_SETTINGS,
          ...settingsList,
          showCards: { ...DEFAULT_SETTINGS.showCards, ...(settingsList.showCards || {}) }
        };
      }
      state.customFoods = Array.isArray(foods) ? foods : [];
      state.customTrackers = Array.isArray(trackers) ? trackers.sort((a, b) => (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0)) : [];
      state.savingsGoals = Array.isArray(savings) ? savings.sort((a, b) => (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0)) : [];
      state.weeklyTables = Array.isArray(tables) ? tables.sort((a, b) => (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0)) : [];
      state.entries = Array.isArray(entries) ? entries : [];
      state.expenses = Array.isArray(expenses) ? expenses : [];
      state.days = {};
      (Array.isArray(daysList) ? daysList : []).forEach((d) => { state.days[d.date] = d; });
      state.deleted = (deletedMeta && deletedMeta.value) ? deletedMeta.value : {};
    } catch (e) {
      // Fallback to localStorage when IndexedDB is unavailable
      state.useMemoryFallback = true;
      try {
        const raw = localStorage.getItem('limit_glass_fallback_v1');
        if (raw) {
          const parsed = JSON.parse(raw);
          state.settings = { ...DEFAULT_SETTINGS, ...(parsed.settings || {}), showCards: { ...DEFAULT_SETTINGS.showCards, ...((parsed.settings && parsed.settings.showCards) || {}) } };
          state.customFoods = parsed.customFoods || [];
          state.customTrackers = parsed.customTrackers || [];
          state.savingsGoals = parsed.savingsGoals || [];
          state.weeklyTables = parsed.weeklyTables || [];
          state.entries = parsed.entries || [];
          state.expenses = parsed.expenses || [];
          state.days = parsed.days || {};
          state.deleted = parsed.deleted || {};
        }
      } catch (_) {}
    }

    await detectLocalSync();
  }

  function persistFallback() {
    if (!state.useMemoryFallback) return;
    try {
      localStorage.setItem('limit_glass_fallback_v1', JSON.stringify({
        settings: state.settings,
        customFoods: state.customFoods,
        customTrackers: state.customTrackers,
        savingsGoals: state.savingsGoals,
        weeklyTables: state.weeklyTables,
        entries: state.entries,
        expenses: state.expenses,
        days: state.days,
        deleted: state.deleted
      }));
    } catch (_) {}
  }

  async function persistAllStores() {
    if (state.useMemoryFallback) {
      persistFallback();
      return;
    }
    const stores = ['settings', 'foods', 'entries', 'expenses', 'days', 'meta'];
    if (state.idb.objectStoreNames.contains('trackers')) stores.push('trackers');
    if (state.idb.objectStoreNames.contains('savings')) stores.push('savings');
    if (state.idb.objectStoreNames.contains('tables')) stores.push('tables');
    const tx = state.idb.transaction(stores, 'readwrite');
    tx.objectStore('settings').put({ ...state.settings, id: 'main' });

    const fs = tx.objectStore('foods');
    fs.clear();
    state.customFoods.forEach((f) => fs.put(f));

    if (state.idb.objectStoreNames.contains('trackers')) {
      const ts = tx.objectStore('trackers');
      ts.clear();
      state.customTrackers.forEach((t) => ts.put(t));
    }

    if (state.idb.objectStoreNames.contains('savings')) {
      const ss = tx.objectStore('savings');
      ss.clear();
      state.savingsGoals.forEach((g) => ss.put(g));
    }

    if (state.idb.objectStoreNames.contains('tables')) {
      const wts = tx.objectStore('tables');
      wts.clear();
      state.weeklyTables.forEach((tb) => wts.put(tb));
    }

    const es = tx.objectStore('entries');
    es.clear();
    state.entries.forEach((e) => es.put(e));

    const xs = tx.objectStore('expenses');
    xs.clear();
    state.expenses.forEach((x) => xs.put(x));

    const ds = tx.objectStore('days');
    ds.clear();
    Object.values(state.days).forEach((d) => ds.put(d));

    tx.objectStore('meta').put({ key: 'deleted', value: state.deleted });

    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  }

  function exportSnapshot(includePhotos = false) {
    return (async () => {
      const snap = {
        version: 1,
        exportedAt: new Date().toISOString(),
        settings: { ...state.settings },
        customFoods: [...state.customFoods],
        customTrackers: [...state.customTrackers],
        savingsGoals: [...state.savingsGoals],
        weeklyTables: [...state.weeklyTables],
        entries: [...state.entries],
        expenses: [...state.expenses],
        days: { ...state.days },
        deleted: { ...state.deleted }
      };
      if (includePhotos && !state.useMemoryFallback) {
        const photos = await txPromise('photos', 'readonly', (os) => os.getAll());
        snap.photos = Array.isArray(photos) ? photos : [];
      }
      return snap;
    })();
  }

  function mergeById(localArr, remoteArr, deletedMap) {
    const map = new Map();
    const applyItem = (item) => {
      if (!item || !item.id) return;
      const delTs = deletedMap[item.id] || 0;
      const itemTs = item.updatedAt || item.createdAt || 0;
      if (delTs >= itemTs) return;
      const prev = map.get(item.id);
      if (!prev || (itemTs >= (prev.updatedAt || prev.createdAt || 0))) {
        map.set(item.id, item);
      }
    };
    (localArr || []).forEach(applyItem);
    (remoteArr || []).forEach(applyItem);
    return Array.from(map.values());
  }

  function mergeSnapshot(remote, replace = false) {
    if (replace) {
      state.settings = { ...DEFAULT_SETTINGS, ...(remote.settings || {}), showCards: { ...DEFAULT_SETTINGS.showCards, ...((remote.settings && remote.settings.showCards) || {}) } };
      state.customFoods = Array.isArray(remote.customFoods) ? remote.customFoods : [];
      state.customTrackers = Array.isArray(remote.customTrackers) ? remote.customTrackers : [];
      state.savingsGoals = Array.isArray(remote.savingsGoals) ? remote.savingsGoals : [];
      state.weeklyTables = Array.isArray(remote.weeklyTables) ? remote.weeklyTables : [];
      state.entries = Array.isArray(remote.entries) ? remote.entries : [];
      state.expenses = Array.isArray(remote.expenses) ? remote.expenses : [];
      state.days = remote.days && typeof remote.days === 'object' ? { ...remote.days } : {};
      state.deleted = remote.deleted && typeof remote.deleted === 'object' ? { ...remote.deleted } : {};
      return;
    }

    const mergedDeleted = { ...state.deleted };
    if (remote.deleted && typeof remote.deleted === 'object') {
      for (const [k, v] of Object.entries(remote.deleted)) {
        if (!mergedDeleted[k] || v > mergedDeleted[k]) mergedDeleted[k] = v;
      }
    }
    // Prune tombstones older than 180 days
    const cutoff = Date.now() - 180 * 86400000;
    for (const [k, v] of Object.entries(mergedDeleted)) {
      if (v < cutoff) delete mergedDeleted[k];
    }
    state.deleted = mergedDeleted;

    if (remote.settings && (remote.settings.updatedAt || 0) > (state.settings.updatedAt || 0)) {
      const mergedShowCards = {
        ...DEFAULT_SETTINGS.showCards,
        ...(state.settings.showCards || {}),
        ...(remote.settings.showCards || {})
      };
      state.settings = { ...DEFAULT_SETTINGS, ...state.settings, ...remote.settings, showCards: mergedShowCards, id: 'main' };
    }

    state.customFoods = mergeById(state.customFoods, remote.customFoods, mergedDeleted);
    state.customTrackers = mergeById(state.customTrackers, remote.customTrackers, mergedDeleted).sort((a, b) => (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0));
    state.savingsGoals = mergeById(state.savingsGoals, remote.savingsGoals, mergedDeleted).sort((a, b) => (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0));
    state.weeklyTables = mergeById(state.weeklyTables, remote.weeklyTables, mergedDeleted).sort((a, b) => (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0));
    state.entries = mergeById(state.entries, remote.entries, mergedDeleted);
    state.expenses = mergeById(state.expenses, remote.expenses, mergedDeleted);

    const days = { ...state.days };
    if (remote.days && typeof remote.days === 'object') {
      for (const [date, rd] of Object.entries(remote.days)) {
        const ld = days[date];
        if (!ld || (rd.updatedAt || 0) > (ld.updatedAt || 0)) {
          days[date] = rd;
        }
      }
    }
    state.days = days;
  }

  async function importSnapshot(snap, { replace = false } = {}) {
    mergeSnapshot(snap, replace);
    await persistAllStores();
    if (Array.isArray(snap.photos) && !state.useMemoryFallback) {
      if (replace) await txPromise('photos', 'readwrite', (os) => os.clear());
      const tx = state.idb.transaction('photos', 'readwrite');
      const ps = tx.objectStore('photos');
      snap.photos.forEach((p) => {
        if (p && p.id && p.dataUrl) ps.put(p);
      });
      await new Promise((resolve) => { tx.oncomplete = resolve; tx.onerror = resolve; });
      state.photoCache.clear();
    }
    scheduleSync();
  }

  async function detectLocalSync() {
    if (!isLocalServerHost()) {
      state.syncEnabled = false;
      emitSync('local');
      return;
    }
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1400);
      const res = await fetch('/api/health', { cache: 'no-store', signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('no sync');
      const info = await res.json();
      if (info && info.ok) {
        state.syncEnabled = true;
        await pullFromServer();
      }
    } catch (_) {
      state.syncEnabled = false;
      emitSync('local');
    }
  }

  async function pullFromServer() {
    if (!state.syncEnabled) return false;
    try {
      emitSync('syncing');
      const res = await fetch('/api/state', { cache: 'no-store' });
      if (res.ok) {
        const text = await res.text();
        if (text && text.trim().startsWith('{')) {
          const remote = JSON.parse(text);
          mergeSnapshot(remote, false);
          await persistAllStores();
        }
      }
      // Push merged snapshot back if we have local data server doesn't have
      await pushToServer(true);
      emitSync('synced');
      return true;
    } catch (_) {
      emitSync('error');
      return false;
    }
  }

  async function pushToServer(silent = false) {
    if (!state.syncEnabled) return false;
    try {
      if (!silent) emitSync('syncing');
      const snap = await exportSnapshot(false);
      const res = await fetch('/api/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snap)
      });
      if (!res.ok) throw new Error('push failed');
      emitSync('synced');
      return true;
    } catch (_) {
      emitSync('error');
      return false;
    }
  }

  // ---------- Telegram CloudStorage (бесплатная облачная синхронизация для каждого юзера ТГ) ----------
  const TG_PREFIX = 'lm_c_';
  const TG_META_KEY = 'lm_meta';
  const TG_CHUNK_BYTES = 3400; // безопасный запас ниже лимита Telegram 4096 байт (учёт UTF-8)

  function getTgCloud() {
    const wa = window.Telegram && window.Telegram.WebApp;
    if (!wa || !wa.CloudStorage) return null;
    if (typeof wa.isVersionAtLeast === 'function' && !wa.isVersionAtLeast('6.9')) return null;
    // CloudStorage работает только внутри реального Telegram (initData или platform !== 'unknown')
    const hasCtx = (wa.initData && wa.initData.length > 0) || (wa.platform && wa.platform !== 'unknown');
    if (!hasCtx) return null;
    return wa.CloudStorage;
  }

  function splitUtf8Chunks(str, maxBytes) {
    const chunks = [];
    const encoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
    let cur = '';
    let curBytes = 0;
    for (const ch of str) {
      const b = encoder ? encoder.encode(ch).length : unescape(encodeURIComponent(ch)).length;
      if (curBytes + b > maxBytes && cur.length > 0) {
        chunks.push(cur);
        cur = ch;
        curBytes = b;
      } else {
        cur += ch;
        curBytes += b;
      }
    }
    if (cur.length > 0) chunks.push(cur);
    return chunks;
  }

  function tgGetItem(cloud, key) {
    return new Promise((resolve) => {
      try {
        cloud.getItem(key, (err, val) => resolve(err ? null : (val || null)));
      } catch (_) { resolve(null); }
    });
  }

  function tgGetItems(cloud, keys) {
    return new Promise((resolve) => {
      try {
        cloud.getItems(keys, (err, vals) => resolve(err ? {} : (vals || {})));
      } catch (_) { resolve({}); }
    });
  }

  function tgSetItem(cloud, key, val) {
    return new Promise((resolve, reject) => {
      try {
        cloud.setItem(key, val, (err, ok) => (err ? reject(err) : resolve(ok)));
      } catch (e) { reject(e); }
    });
  }

  function tgRemoveItems(cloud, keys) {
    return new Promise((resolve) => {
      if (!keys.length) return resolve(true);
      try {
        cloud.removeItems(keys, () => resolve(true));
      } catch (_) { resolve(false); }
    });
  }

  async function pullFromTelegramCloud() {
    const cloud = getTgCloud();
    if (!cloud) return false;
    try {
      emitSync('syncing');
      const metaRaw = await tgGetItem(cloud, TG_META_KEY);
      if (metaRaw) {
        const meta = JSON.parse(metaRaw);
        const count = Number(meta.chunks) || 0;
        if (count > 0 && count < 400) {
          const keys = [];
          for (let i = 0; i < count; i++) keys.push(`${TG_PREFIX}${i}`);
          // CloudStorage getItems принимает до ~100 ключей за вызов — читаем батчами по 50
          const parts = new Array(count).fill('');
          let okAll = true;
          for (let start = 0; start < keys.length; start += 50) {
            const batchKeys = keys.slice(start, start + 50);
            const vals = await tgGetItems(cloud, batchKeys);
            for (let j = 0; j < batchKeys.length; j++) {
              const v = vals[batchKeys[j]];
              if (typeof v !== 'string') { okAll = false; break; }
              parts[start + j] = v;
            }
          }
          if (okAll) {
            const jsonStr = parts.join('');
            const remote = JSON.parse(jsonStr);
            mergeSnapshot(remote, false);
            await persistAllStores();
            if (typeof state.onRemoteUpdate === 'function') state.onRemoteUpdate();
          }
        }
      }
      state.tgCloudEnabled = true;
      emitSync('tg-cloud');
      // Если локально есть данные, которых не было в облаке — запушим
      await pushToTelegramCloud(true);
      return true;
    } catch (_) {
      emitSync('error');
      return false;
    }
  }

  async function pushToTelegramCloud(silent = false) {
    const cloud = getTgCloud();
    if (!cloud) return false;
    try {
      if (!silent) emitSync('syncing');
      const snap = await exportSnapshot(false);
      // Убираем тяжёлые photoId? Нет, пусть ссылки остаются (локально фото откроются на том устройстве, где загружены)
      // Убираем пустой geminiKey если не нужен, оставляем структуру компактной
      const payload = JSON.stringify(snap);
      const chunks = splitUtf8Chunks(payload, TG_CHUNK_BYTES);
      const prevMetaRaw = await tgGetItem(cloud, TG_META_KEY);
      let prevCount = 0;
      try { prevCount = Number(JSON.parse(prevMetaRaw || '{}').chunks) || 0; } catch (_) {}

      for (let i = 0; i < chunks.length; i++) {
        await tgSetItem(cloud, `${TG_PREFIX}${i}`, chunks[i]);
      }
      await tgSetItem(cloud, TG_META_KEY, JSON.stringify({ chunks: chunks.length, updatedAt: Date.now() }));
      if (prevCount > chunks.length) {
        const stale = [];
        for (let i = chunks.length; i < prevCount; i++) stale.push(`${TG_PREFIX}${i}`);
        await tgRemoveItems(cloud, stale);
      }
      state.tgCloudEnabled = true;
      emitSync('tg-cloud');
      return true;
    } catch (_) {
      emitSync('error');
      return false;
    }
  }

  async function initTelegramCloud() {
    if (!getTgCloud()) return false;
    state.tgCloudEnabled = true;
    return pullFromTelegramCloud();
  }

  function scheduleSync() {
    if (!state.syncEnabled && !state.tgCloudEnabled) return;
    clearTimeout(state.syncTimer);
    state.syncTimer = setTimeout(() => {
      if (state.tgCloudEnabled) pushToTelegramCloud(false);
      if (state.syncEnabled) pushToServer(false);
    }, 700);
  }

  // ---------- Settings ----------
  async function saveSettings(patch) {
    const nextShowCards = patch.showCards
      ? { ...DEFAULT_SETTINGS.showCards, ...(state.settings.showCards || {}), ...patch.showCards }
      : { ...DEFAULT_SETTINGS.showCards, ...(state.settings.showCards || {}) };
    state.settings = {
      ...state.settings,
      ...patch,
      showCards: nextShowCards,
      id: 'main',
      updatedAt: Date.now()
    };
    if (state.useMemoryFallback) persistFallback();
    else await txPromise('settings', 'readwrite', (os) => os.put(state.settings));
    scheduleSync();
    return state.settings;
  }

  // ---------- Habits (Дни без алкоголя / никотина) ----------
  function daysSince(startDateStr) {
    if (!startDateStr) return 0;
    const today = parseDateStr(todayStr());
    const start = parseDateStr(startDateStr);
    const diff = Math.floor((today - start) / 86400000);
    return Math.max(0, diff);
  }

  async function setHabitDays(kind, daysCount) {
    const d = Math.max(0, Math.round(Number(daysCount) || 0));
    const startDate = addDays(todayStr(), -d);
    if (kind === 'alcohol') {
      const best = Math.max(state.settings.alcoholBest || 0, d);
      return saveSettings({ alcoholStartDate: startDate, alcoholBest: best });
    }
    const best = Math.max(state.settings.nicotineBest || 0, d);
    return saveSettings({ nicotineStartDate: startDate, nicotineBest: best });
  }

  async function setHabitStartDate(kind, startDateStr) {
    if (!startDateStr) return;
    const d = daysSince(startDateStr);
    if (kind === 'alcohol') {
      const best = Math.max(state.settings.alcoholBest || 0, d);
      return saveSettings({ alcoholStartDate: startDateStr, alcoholBest: best });
    }
    const best = Math.max(state.settings.nicotineBest || 0, d);
    return saveSettings({ nicotineStartDate: startDateStr, nicotineBest: best });
  }

  async function resetHabit(kind) {
    const curDays = kind === 'alcohol'
      ? daysSince(state.settings.alcoholStartDate)
      : daysSince(state.settings.nicotineStartDate);
    if (kind === 'alcohol') {
      return saveSettings({
        alcoholStartDate: todayStr(),
        alcoholBest: Math.max(state.settings.alcoholBest || 0, curDays),
        alcoholResets: (state.settings.alcoholResets || 0) + 1
      });
    }
    return saveSettings({
      nicotineStartDate: todayStr(),
      nicotineBest: Math.max(state.settings.nicotineBest || 0, curDays),
      nicotineResets: (state.settings.nicotineResets || 0) + 1
    });
  }

  // ---------- Set exact total spent for a day ----------
  async function setExactMoneyForDate(date, targetTotal, defaultNote = 'Указано вручную') {
    const target = Math.max(0, Math.round(Number(targetTotal) || 0));
    const existing = getExpensesByDate(date);
    const currentSum = existing.reduce((s, x) => s + (Number(x.amount) || 0), 0);
    if (target === currentSum) return;

    if (target === 0) {
      for (const x of existing) {
        await deleteExpense(x.id);
      }
      return;
    }

    if (existing.length === 0) {
      await saveExpense({ date, time: nowTimeStr(), amount: target, category: 'other', note: defaultNote });
      return;
    }

    if (target > currentSum) {
      const diff = target - currentSum;
      const manual = existing.find((x) => x.manualAdjust);
      if (manual) {
        await saveExpense({ ...manual, amount: (Number(manual.amount) || 0) + diff });
      } else {
        await saveExpense({ date, time: nowTimeStr(), amount: diff, category: 'other', note: defaultNote, manualAdjust: true });
      }
      return;
    }

    // Если новая сумма меньше суммы всех записей — заменяем одной чистой записью с точным итогом
    for (const x of existing) {
      await deleteExpense(x.id);
    }
    await saveExpense({ date, time: nowTimeStr(), amount: target, category: 'other', note: defaultNote, manualAdjust: true });
  }

  // ---------- Photos ----------
  async function savePhoto(dataUrl, width = 0, height = 0) {
    const id = uid('ph');
    const rec = {
      id,
      dataUrl,
      width,
      height,
      size: dataUrl.length,
      createdAt: Date.now()
    };
    state.photoCache.set(id, dataUrl);
    if (!state.useMemoryFallback) {
      await txPromise('photos', 'readwrite', (os) => os.put(rec));
    } else {
      try { sessionStorage.setItem(id, dataUrl); } catch (_) {}
    }
    return id;
  }

  async function getPhotoUrl(id) {
    if (!id) return null;
    if (state.photoCache.has(id)) return state.photoCache.get(id);
    if (state.useMemoryFallback) {
      try { return sessionStorage.getItem(id); } catch (_) { return null; }
    }
    try {
      const rec = await txPromise('photos', 'readonly', (os) => os.get(id));
      if (rec && rec.dataUrl) {
        state.photoCache.set(id, rec.dataUrl);
        return rec.dataUrl;
      }
    } catch (_) {}
    return null;
  }

  async function deletePhoto(id) {
    if (!id) return;
    state.photoCache.delete(id);
    if (!state.useMemoryFallback) {
      try { await txPromise('photos', 'readwrite', (os) => os.delete(id)); } catch (_) {}
    }
  }

  // ---------- Entries (Food) ----------
  async function saveEntry(entry) {
    const now = Date.now();
    const rec = {
      ...entry,
      id: entry.id || uid('e'),
      createdAt: entry.createdAt || now,
      updatedAt: now
    };
    const idx = state.entries.findIndex((x) => x.id === rec.id);
    if (idx >= 0) state.entries[idx] = rec;
    else state.entries.push(rec);

    if (state.useMemoryFallback) persistFallback();
    else await txPromise('entries', 'readwrite', (os) => os.put(rec));
    scheduleSync();
    return rec;
  }

  async function deleteEntry(id) {
    const existing = state.entries.find((x) => x.id === id);
    state.entries = state.entries.filter((x) => x.id !== id);
    state.deleted[id] = Date.now();
    if (existing && existing.photoId) {
      // Delete photo only if no other entry references it
      const stillUsed = state.entries.some((e) => e.photoId === existing.photoId);
      if (!stillUsed) await deletePhoto(existing.photoId);
    }
    if (state.useMemoryFallback) {
      persistFallback();
    } else {
      await txPromise('entries', 'readwrite', (os) => os.delete(id));
      await txPromise('meta', 'readwrite', (os) => os.put({ key: 'deleted', value: state.deleted }));
    }
    scheduleSync();
  }

  function getEntriesByDate(date) {
    return state.entries
      .filter((e) => e.date === date)
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
  }

  // ---------- Expenses (Money) ----------
  async function saveExpense(exp) {
    const now = Date.now();
    const rec = {
      ...exp,
      id: exp.id || uid('x'),
      createdAt: exp.createdAt || now,
      updatedAt: now
    };
    const idx = state.expenses.findIndex((x) => x.id === rec.id);
    if (idx >= 0) state.expenses[idx] = rec;
    else state.expenses.push(rec);

    if (state.useMemoryFallback) persistFallback();
    else await txPromise('expenses', 'readwrite', (os) => os.put(rec));
    scheduleSync();
    return rec;
  }

  async function deleteExpense(id) {
    state.expenses = state.expenses.filter((x) => x.id !== id);
    state.deleted[id] = Date.now();
    if (state.useMemoryFallback) {
      persistFallback();
    } else {
      await txPromise('expenses', 'readwrite', (os) => os.delete(id));
      await txPromise('meta', 'readwrite', (os) => os.put({ key: 'deleted', value: state.deleted }));
    }
    scheduleSync();
  }

  function getExpensesByDate(date) {
    return state.expenses
      .filter((e) => e.date === date)
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }

  // ---------- Days (Steps, Water, Sleep, Health, Mood, Plans, Goals, Custom Categories) ----------
  function getDay(date) {
    return state.days[date] || {
      date,
      steps: 0,
      water: 0,
      waterLogs: [],
      sleep: 0,
      sleepQuality: '',
      bedTime: '',
      wakeTime: '',
      weight: 0,
      sugar: 0,
      sugarContext: '', // 'fasting' | 'after' | 'evening'
      bp: '', // e.g. '120/80'
      pulse: 0,
      waist: 0,
      mood: '',
      note: '',
      plans: [], // [{ id, text, done }]
      goals: [], // [{ id, text, done }]
      custom: {},
      updatedAt: 0
    };
  }

  async function saveDay(date, patch) {
    const prev = getDay(date);
    const nextCustom = patch.custom
      ? { ...(prev.custom || {}), ...patch.custom }
      : { ...(prev.custom || {}) };
    const nextSleepRaw = patch.sleep !== undefined ? patch.sleep : prev.sleep;
    const next = {
      ...prev,
      ...patch,
      date,
      steps: Math.max(0, Math.round(Number(patch.steps !== undefined ? patch.steps : prev.steps) || 0)),
      water: Math.max(0, Math.round(Number(patch.water !== undefined ? patch.water : prev.water) || 0)),
      sleep: Math.max(0, Math.min(24, Math.round((Number(nextSleepRaw) || 0) * 100) / 100)),
      plans: Array.isArray(patch.plans) ? patch.plans : (Array.isArray(prev.plans) ? prev.plans : []),
      goals: Array.isArray(patch.goals) ? patch.goals : (Array.isArray(prev.goals) ? prev.goals : []),
      custom: nextCustom,
      updatedAt: Date.now()
    };
    state.days[date] = next;
    if (state.useMemoryFallback) persistFallback();
    else await txPromise('days', 'readwrite', (os) => os.put(next));
    scheduleSync();
    return next;
  }

  // ---------- Планы на день и Цели на день (1. 2. 3.) ----------
  async function addChecklistItems(date, field, rawText) {
    const d = getDay(date);
    const arr = Array.isArray(d[field]) ? [...d[field]] : [];
    const lines = String(rawText || '')
      .split(/\r?\n/)
      .map((ln) => ln.replace(/^\s*\d+[.)]\s*/, '').trim())
      .filter(Boolean);
    if (!lines.length) return d;
    lines.forEach((txt) => {
      arr.push({ id: uid(field === 'plans' ? 'pl' : 'gl'), text: txt, done: false });
    });
    return saveDay(date, { [field]: arr });
  }

  async function toggleChecklistItem(date, field, itemId) {
    const d = getDay(date);
    const arr = (Array.isArray(d[field]) ? d[field] : []).map((it) =>
      it.id === itemId ? { ...it, done: !it.done } : it
    );
    return saveDay(date, { [field]: arr });
  }

  async function updateChecklistItem(date, field, itemId, newText) {
    const clean = String(newText || '').trim();
    if (!clean) return deleteChecklistItem(date, field, itemId);
    const d = getDay(date);
    const arr = (Array.isArray(d[field]) ? d[field] : []).map((it) =>
      it.id === itemId ? { ...it, text: clean } : it
    );
    return saveDay(date, { [field]: arr });
  }

  async function deleteChecklistItem(date, field, itemId) {
    const d = getDay(date);
    const arr = (Array.isArray(d[field]) ? d[field] : []).filter((it) => it.id !== itemId);
    return saveDay(date, { [field]: arr });
  }

  async function carryOverChecklist(fromDate, toDate, field) {
    const src = getDay(fromDate);
    const dst = getDay(toDate);
    const undone = (Array.isArray(src[field]) ? src[field] : []).filter((it) => !it.done);
    if (!undone.length) return 0;
    const dstArr = Array.isArray(dst[field]) ? [...dst[field]] : [];
    const existTexts = new Set(dstArr.map((x) => x.text.toLowerCase()));
    let added = 0;
    undone.forEach((it) => {
      if (existTexts.has(it.text.toLowerCase())) return;
      dstArr.push({ id: uid(field === 'plans' ? 'pl' : 'gl'), text: it.text, done: false });
      added++;
    });
    if (added > 0) await saveDay(toDate, { [field]: dstArr });
    return added;
  }

  async function setCustomValue(date, trackerId, value) {
    const prev = getDay(date);
    const val = Math.max(0, Math.round((Number(value) || 0) * 100) / 100);
    return saveDay(date, { custom: { ...(prev.custom || {}), [trackerId]: val } });
  }

  async function addCustomValue(date, trackerId, delta) {
    const prev = getDay(date);
    const cur = Number((prev.custom && prev.custom[trackerId]) || 0);
    return setCustomValue(date, trackerId, Math.max(0, cur + delta));
  }

  async function moveChecklistItem(date, field, itemId, dir) {
    const d = getDay(date);
    const arr = Array.isArray(d[field]) ? [...d[field]] : [];
    const idx = arr.findIndex((x) => x.id === itemId);
    const next = idx + dir;
    if (idx < 0 || next < 0 || next >= arr.length) return d;
    [arr[idx], arr[next]] = [arr[next], arr[idx]];
    return saveDay(date, { [field]: arr });
  }

  // ---------- Локальные аудио-треки (IndexedDB) + плейлисты ----------
  async function saveAudioTrack(file) {
    const id = uid('trk');
    const rec = {
      id,
      name: file.name.replace(/\.[^.]+$/, ''),
      mime: file.type || 'audio/mpeg',
      size: file.size || 0,
      blob: file,
      createdAt: Date.now()
    };
    if (!state.useMemoryFallback && state.idb && state.idb.objectStoreNames.contains('tracks')) {
      await txPromise('tracks', 'readwrite', (os) => os.put(rec));
    }
    return { id: rec.id, name: rec.name, mime: rec.mime, size: rec.size, createdAt: rec.createdAt };
  }

  async function listAudioTracks() {
    if (state.useMemoryFallback || !state.idb || !state.idb.objectStoreNames.contains('tracks')) return [];
    const all = await txPromise('tracks', 'readonly', (os) => os.getAll());
    return (Array.isArray(all) ? all : []).map((t) => ({ id: t.id, name: t.name, mime: t.mime, size: t.size, createdAt: t.createdAt }));
  }

  async function getAudioTrackBlob(id) {
    if (!id || state.useMemoryFallback || !state.idb || !state.idb.objectStoreNames.contains('tracks')) return null;
    const rec = await txPromise('tracks', 'readonly', (os) => os.get(id));
    return rec ? rec.blob : null;
  }

  async function deleteAudioTrack(id) {
    if (state.useMemoryFallback || !state.idb || !state.idb.objectStoreNames.contains('tracks')) return;
    await txPromise('tracks', 'readwrite', (os) => os.delete(id));
  }

  async function saveMusicPlaylist(pl) {
    const list = Array.isArray(state.settings.musicPlaylists) ? [...state.settings.musicPlaylists] : [];
    const rec = { id: uid('mp'), title: String(pl.title || '').trim() || pl.platformName, platform: pl.platform, url: pl.url, createdAt: Date.now() };
    list.unshift(rec);
    await saveSettings({ musicPlaylists: list });
    return rec;
  }

  async function deleteMusicPlaylist(id) {
    const list = (Array.isArray(state.settings.musicPlaylists) ? state.settings.musicPlaylists : []).filter((p) => p.id !== id);
    await saveSettings({ musicPlaylists: list });
  }

  // ---------- Таблицы на неделю по дням ----------
  async function saveWeeklyTable(table) {
    const now = Date.now();
    const rec = {
      id: table.id || uid('wt'),
      name: String(table.name || '').trim() || 'Таблица недели',
      cellType: ['text', 'check', 'number'].includes(table.cellType) ? table.cellType : 'text',
      viewMode: table.viewMode === 'grid' ? 'grid' : 'days',
      rows: Array.isArray(table.rows) ? table.rows : [],
      order: table.order !== undefined ? table.order : state.weeklyTables.length,
      createdAt: table.createdAt || now,
      updatedAt: now
    };
    const idx = state.weeklyTables.findIndex((x) => x.id === rec.id);
    if (idx >= 0) state.weeklyTables[idx] = rec;
    else state.weeklyTables.push(rec);
    state.weeklyTables.sort((a, b) => (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0));

    if (state.useMemoryFallback) persistFallback();
    else if (state.idb.objectStoreNames.contains('tables')) {
      await txPromise('tables', 'readwrite', (os) => os.put(rec));
    }
    scheduleSync();
    return rec;
  }

  async function deleteWeeklyTable(id) {
    state.weeklyTables = state.weeklyTables.filter((x) => x.id !== id);
    state.deleted[id] = Date.now();
    if (state.useMemoryFallback) persistFallback();
    else {
      if (state.idb.objectStoreNames.contains('tables')) {
        await txPromise('tables', 'readwrite', (os) => os.delete(id));
      }
      await txPromise('meta', 'readwrite', (os) => os.put({ key: 'deleted', value: state.deleted }));
    }
    scheduleSync();
  }

  async function updateWeeklyTableCell(tableId, rowId, dayIdx, value) {
    const tb = state.weeklyTables.find((x) => x.id === tableId);
    if (!tb) return null;
    const rows = tb.rows.map((r) => {
      if (r.id !== rowId) return r;
      return { ...r, cells: { ...(r.cells || {}), [dayIdx]: value } };
    });
    return saveWeeklyTable({ ...tb, rows });
  }

  // ---------- Свои категории расходов ----------
  async function saveExpenseCat(label) {
    const clean = String(label || '').trim();
    if (!clean) return null;
    const list = Array.isArray(state.settings.customExpenseCats) ? [...state.settings.customExpenseCats] : [];
    const id = uid('ec');
    list.push({ id, label: clean });
    await saveSettings({ customExpenseCats: list });
    return { id, label: clean };
  }

  async function deleteExpenseCat(id) {
    const list = (Array.isArray(state.settings.customExpenseCats) ? state.settings.customExpenseCats : []).filter((c) => c.id !== id);
    await saveSettings({ customExpenseCats: list });
  }

  // ---------- Финансовые цели (копилка) с фото и ценой ----------
  async function saveSavingsGoal(goal) {
    const now = Date.now();
    const rec = {
      id: goal.id || uid('sg'),
      name: String(goal.name || '').trim() || 'Цель',
      target: Math.max(0, Math.round(Number(goal.target) || 0)),
      saved: Math.max(0, Math.round(Number(goal.saved) || 0)),
      photoId: goal.photoId !== undefined ? goal.photoId : null,
      order: goal.order !== undefined ? goal.order : state.savingsGoals.length,
      createdAt: goal.createdAt || now,
      updatedAt: now
    };
    const idx = state.savingsGoals.findIndex((x) => x.id === rec.id);
    if (idx >= 0) state.savingsGoals[idx] = rec;
    else state.savingsGoals.push(rec);
    state.savingsGoals.sort((a, b) => (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0));

    if (state.useMemoryFallback) persistFallback();
    else if (state.idb.objectStoreNames.contains('savings')) {
      await txPromise('savings', 'readwrite', (os) => os.put(rec));
    }
    scheduleSync();
    return rec;
  }

  async function addToSavingsGoal(id, delta) {
    const g = state.savingsGoals.find((x) => x.id === id);
    if (!g) return null;
    return saveSavingsGoal({ ...g, saved: Math.max(0, (Number(g.saved) || 0) + Number(delta)) });
  }

  async function deleteSavingsGoal(id) {
    const existing = state.savingsGoals.find((x) => x.id === id);
    state.savingsGoals = state.savingsGoals.filter((x) => x.id !== id);
    state.deleted[id] = Date.now();
    if (existing && existing.photoId) await deletePhoto(existing.photoId);
    if (state.useMemoryFallback) persistFallback();
    else {
      if (state.idb.objectStoreNames.contains('savings')) {
        await txPromise('savings', 'readwrite', (os) => os.delete(id));
      }
      await txPromise('meta', 'readwrite', (os) => os.put({ key: 'deleted', value: state.deleted }));
    }
    scheduleSync();
  }

  async function moveSavingsGoal(id, dir) {
    const arr = [...state.savingsGoals].sort((a, b) => (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0));
    const idx = arr.findIndex((x) => x.id === id);
    const next = idx + dir;
    if (idx < 0 || next < 0 || next >= arr.length) return;
    [arr[idx], arr[next]] = [arr[next], arr[idx]];
    const now = Date.now();
    arr.forEach((g, i) => { g.order = i; g.updatedAt = now; });
    state.savingsGoals = arr;
    await persistAllStores();
    scheduleSync();
  }

  async function moveCustomTracker(id, dir) {
    const arr = [...state.customTrackers].sort((a, b) => (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0));
    const idx = arr.findIndex((x) => x.id === id);
    const next = idx + dir;
    if (idx < 0 || next < 0 || next >= arr.length) return;
    [arr[idx], arr[next]] = [arr[next], arr[idx]];
    const now = Date.now();
    arr.forEach((t, i) => { t.order = i; t.updatedAt = now; });
    state.customTrackers = arr;
    await persistAllStores();
    scheduleSync();
  }

  // ---------- Custom Trackers (Свои категории со своими фото и целями) ----------
  async function saveCustomTracker(tracker) {
    const now = Date.now();
    const rec = {
      id: tracker.id || uid('tr'),
      name: String(tracker.name || '').trim() || 'Категория',
      unit: String(tracker.unit || 'раз').trim() || 'раз',
      goal: Math.max(0, Math.round((Number(tracker.goal) || 0) * 100) / 100),
      step: Math.max(0.1, Math.round((Number(tracker.step) || 1) * 100) / 100),
      mode: tracker.mode === 'max' ? 'max' : 'min', // 'min' = дойти до цели, 'max' = не превысить
      color: tracker.color || '#38bdf8',
      emoji: tracker.emoji || '⭐',
      photoId: tracker.photoId !== undefined ? tracker.photoId : null,
      photoBg: tracker.photoBg !== undefined ? Boolean(tracker.photoBg) : true,
      enabled: tracker.enabled !== undefined ? Boolean(tracker.enabled) : true,
      createdAt: tracker.createdAt || now,
      updatedAt: now
    };
    const idx = state.customTrackers.findIndex((x) => x.id === rec.id);
    if (idx >= 0) state.customTrackers[idx] = rec;
    else state.customTrackers.push(rec);

    if (state.useMemoryFallback) persistFallback();
    else if (state.idb.objectStoreNames.contains('trackers')) {
      await txPromise('trackers', 'readwrite', (os) => os.put(rec));
    }
    scheduleSync();
    return rec;
  }

  async function deleteCustomTracker(id) {
    const existing = state.customTrackers.find((x) => x.id === id);
    state.customTrackers = state.customTrackers.filter((x) => x.id !== id);
    state.deleted[id] = Date.now();
    if (existing && existing.photoId) {
      await deletePhoto(existing.photoId);
    }
    if (state.useMemoryFallback) persistFallback();
    else {
      if (state.idb.objectStoreNames.contains('trackers')) {
        await txPromise('trackers', 'readwrite', (os) => os.delete(id));
      }
      await txPromise('meta', 'readwrite', (os) => os.put({ key: 'deleted', value: state.deleted }));
    }
    scheduleSync();
  }

  function getTrackerStreak(tracker) {
    if (!tracker || !tracker.goal) return 0;
    const isMax = tracker.mode === 'max';
    let streak = 0;
    let cursor = todayStr();
    const checkDay = (dateStr) => {
      const d = state.days[dateStr];
      const has = d && d.custom && d.custom[tracker.id] !== undefined && d.custom[tracker.id] > 0;
      const val = has ? Number(d.custom[tracker.id]) : 0;
      if (isMax) return has && val <= tracker.goal;
      return val >= tracker.goal;
    };
    if (!checkDay(cursor)) cursor = addDays(cursor, -1);
    for (let i = 0; i < 400; i++) {
      if (checkDay(cursor)) {
        streak++;
        cursor = addDays(cursor, -1);
      } else break;
    }
    return streak;
  }

  function getSleepStreak(goalHours) {
    const g = Math.max(0.5, Number(goalHours) || 8);
    let streak = 0;
    let cursor = todayStr();
    const ok = (dateStr) => ((state.days[dateStr] && Number(state.days[dateStr].sleep)) || 0) >= g;
    if (!ok(cursor)) cursor = addDays(cursor, -1);
    for (let i = 0; i < 400; i++) {
      if (ok(cursor)) { streak++; cursor = addDays(cursor, -1); } else break;
    }
    return streak;
  }

  async function addWater(date, deltaMl) {
    const d = getDay(date);
    const logs = Array.isArray(d.waterLogs) ? [...d.waterLogs] : [];
    const nextWater = Math.max(0, (d.water || 0) + deltaMl);
    if (deltaMl > 0) logs.push({ id: uid('w'), time: nowTimeStr(), ml: deltaMl });
    return saveDay(date, { water: nextWater, waterLogs: logs.slice(-20) });
  }

  // ---------- Custom Foods ----------
  async function saveCustomFood(food) {
    const now = Date.now();
    const rec = {
      id: food.id || uid('cf'),
      name: String(food.name || '').trim(),
      category: food.category || 'Мои продукты',
      kcal: Math.max(0, Math.round(Number(food.kcal) || 0)),
      p: Math.max(0, Number((Number(food.p) || 0).toFixed(1))),
      f: Math.max(0, Number((Number(food.f) || 0).toFixed(1))),
      c: Math.max(0, Number((Number(food.c) || 0).toFixed(1))),
      aliases: food.aliases || '',
      custom: true,
      updatedAt: now
    };
    const idx = state.customFoods.findIndex((x) => x.id === rec.id);
    if (idx >= 0) state.customFoods[idx] = rec;
    else state.customFoods.push(rec);

    if (state.useMemoryFallback) persistFallback();
    else await txPromise('foods', 'readwrite', (os) => os.put(rec));
    scheduleSync();
    return rec;
  }

  async function deleteCustomFood(id) {
    state.customFoods = state.customFoods.filter((x) => x.id !== id);
    state.deleted[id] = Date.now();
    if (state.useMemoryFallback) {
      persistFallback();
    } else {
      await txPromise('foods', 'readwrite', (os) => os.delete(id));
      await txPromise('meta', 'readwrite', (os) => os.put({ key: 'deleted', value: state.deleted }));
    }
    scheduleSync();
  }

  // ---------- Totals Helper ----------
  function getDaySummary(date) {
    const entries = getEntriesByDate(date);
    const expenses = getExpensesByDate(date);
    const day = getDay(date);

    let kcal = 0, p = 0, f = 0, c = 0;
    entries.forEach((e) => {
      kcal += Number(e.kcal) || 0;
      p += Number(e.p) || 0;
      f += Number(e.f) || 0;
      c += Number(e.c) || 0;
    });

    const money = expenses.reduce((s, x) => s + (Number(x.amount) || 0), 0);
    return {
      date,
      entries,
      expenses,
      kcal: Math.round(kcal),
      p: Math.round(p * 10) / 10,
      f: Math.round(f * 10) / 10,
      c: Math.round(c * 10) / 10,
      money: Math.round(money),
      steps: day.steps || 0,
      water: day.water || 0,
      waterLogs: day.waterLogs || [],
      sleep: Number(day.sleep) || 0,
      sleepQuality: day.sleepQuality || '',
      bedTime: day.bedTime || '',
      wakeTime: day.wakeTime || '',
      weight: Number(day.weight) || 0,
      sugar: Number(day.sugar) || 0,
      sugarContext: day.sugarContext || '',
      bp: day.bp || '',
      pulse: Number(day.pulse) || 0,
      waist: Number(day.waist) || 0,
      mood: day.mood || '',
      note: day.note || '',
      plans: Array.isArray(day.plans) ? day.plans : [],
      goals: Array.isArray(day.goals) ? day.goals : [],
      custom: day.custom || {},
      hasFood: entries.length > 0,
      hasMoney: expenses.length > 0,
      hasSteps: (day.steps || 0) > 0,
      hasWater: (day.water || 0) > 0,
      hasSleep: (Number(day.sleep) || 0) > 0,
      hasWeight: (Number(day.weight) || 0) > 0,
      hasSugar: (Number(day.sugar) || 0) > 0,
      hasHealth: (Number(day.weight) || 0) > 0 || (Number(day.sugar) || 0) > 0 || Boolean(day.bp) || (Number(day.pulse) || 0) > 0 || (Number(day.waist) || 0) > 0,
      hasCustom: Object.values(day.custom || {}).some((v) => Number(v) > 0),
      hasAny: entries.length > 0 || expenses.length > 0 || (day.steps || 0) > 0 || (day.water || 0) > 0 || (Number(day.sleep) || 0) > 0 || (Number(day.weight) || 0) > 0 || (Number(day.sugar) || 0) > 0 || (Array.isArray(day.plans) && day.plans.length > 0) || (Array.isArray(day.goals) && day.goals.length > 0) || Object.values(day.custom || {}).some((v) => Number(v) > 0)
    };
  }

  function getAllDatesWithData() {
    const set = new Set();
    state.entries.forEach((e) => set.add(e.date));
    state.expenses.forEach((x) => set.add(x.date));
    Object.values(state.days).forEach((d) => {
      if ((d.steps || 0) > 0 || (d.water || 0) > 0 || (Number(d.sleep) || 0) > 0 || (Number(d.weight) || 0) > 0 || (Number(d.sugar) || 0) > 0 || (Array.isArray(d.plans) && d.plans.length > 0) || (Array.isArray(d.goals) && d.goals.length > 0) || Object.values(d.custom || {}).some((v) => Number(v) > 0)) {
        set.add(d.date);
      }
    });
    return Array.from(set).sort();
  }

  async function wipeAllData() {
    state.entries = [];
    state.expenses = [];
    state.days = {};
    state.customFoods = [];
    state.customTrackers = [];
    state.savingsGoals = [];
    state.weeklyTables = [];
    state.deleted = {};
    state.photoCache.clear();
    state.settings = { ...DEFAULT_SETTINGS, showCards: { ...DEFAULT_SETTINGS.showCards }, updatedAt: Date.now() };
    await persistAllStores();
    if (!state.useMemoryFallback) {
      try { await txPromise('photos', 'readwrite', (os) => os.clear()); } catch (_) {}
      try { if (state.idb.objectStoreNames.contains('tracks')) await txPromise('tracks', 'readwrite', (os) => os.clear()); } catch (_) {}
    }
    scheduleSync();
  }

  async function loadDemoData() {
    const today = todayStr();
    const samples = [
      { mealType: 'breakfast', name: 'Овсяная каша на молоке', grams: 250, kcal100: 102, p100: 3.2, f100: 3.1, c100: 15.4 },
      { mealType: 'breakfast', name: 'Яйцо куриное варёное', grams: 110, kcal100: 155, p100: 12.6, f100: 10.6, c100: 1.1 },
      { mealType: 'lunch', name: 'Куриная грудка гриль', grams: 180, kcal100: 165, p100: 31, f100: 3.6, c100: 0 },
      { mealType: 'lunch', name: 'Гречка варёная', grams: 200, kcal100: 110, p100: 4.2, f100: 1.1, c100: 21.3 },
      { mealType: 'dinner', name: 'Творог 5%', grams: 200, kcal100: 121, p100: 17.2, f100: 5, c100: 1.8 },
      { mealType: 'snack', name: 'Банан', grams: 120, kcal100: 89, p100: 1.1, f100: 0.3, c100: 22.8 }
    ];
    const cats = ['food', 'drinks', 'transport', 'other', 'fun'];
    const notes = { food: 'Продукты у дома', drinks: 'Кофе с собой', transport: 'Метро / такси', other: 'Мелочи', fun: 'Кино / доставка' };
    const now = Date.now();

    for (let i = 13; i >= 0; i--) {
      const date = addDays(today, -i);
      const dayShift = (i * 17) % 100;
      const picked = samples.slice(0, i === 0 ? 3 : 5 + (i % 2));
      picked.forEach((s, idx) => {
        const mult = (s.grams * (0.85 + ((i * 7 + idx * 13) % 35) / 100)) / 100;
        const g = Math.round(mult * 100);
        const factor = g / 100;
        state.entries.push({
          id: uid('demo_e'),
          date,
          time: ['08:40', '09:00', '13:30', '13:35', '19:15', '16:20'][idx] || '12:00',
          mealType: s.mealType,
          name: s.name,
          grams: g,
          kcal100: s.kcal100,
          p100: s.p100,
          f100: s.f100,
          c100: s.c100,
          kcal: Math.round(s.kcal100 * factor),
          p: Math.round(s.p100 * factor * 10) / 10,
          f: Math.round(s.f100 * factor * 10) / 10,
          c: Math.round(s.c100 * factor * 10) / 10,
          note: 'Демо',
          createdAt: now - i * 86400000 + idx * 60000,
          updatedAt: now
        });
      });

      const expCount = 1 + (i % 3);
      for (let j = 0; j < expCount; j++) {
        const cat = cats[(i + j) % cats.length];
        state.expenses.push({
          id: uid('demo_x'),
          date,
          time: ['11:10', '15:40', '20:05'][j] || '12:00',
          amount: Math.round(180 + ((i * 97 + j * 311) % 650)),
          category: cat,
          note: notes[cat] + ' (демо)',
          createdAt: now - i * 86400000 + j * 5000,
          updatedAt: now
        });
      }

      state.days[date] = {
        date,
        steps: 5200 + ((i * 1317 + dayShift * 31) % 8500),
        water: 1200 + ((i * 250) % 1350),
        sleep: Math.round((6 + ((i * 19) % 30) / 10) * 10) / 10,
        sleepQuality: ['norm', 'good', 'top', 'good'][i % 4],
        waterLogs: [],
        custom: {},
        updatedAt: now
      };
    }

    await persistAllStores();
    scheduleSync();
  }

  window.LIMIT_DB = {
    DEFAULT_SETTINGS,
    state,
    init,
    todayStr,
    parseDateStr,
    toDateStr,
    addDays,
    nowTimeStr,
    uid,
    saveSettings,
    savePhoto,
    getPhotoUrl,
    deletePhoto,
    saveEntry,
    deleteEntry,
    getEntriesByDate,
    saveExpense,
    deleteExpense,
    getExpensesByDate,
    getDay,
    saveDay,
    addWater,
    saveCustomFood,
    deleteCustomFood,
    setCustomValue,
    addCustomValue,
    saveCustomTracker,
    deleteCustomTracker,
    getTrackerStreak,
    getSleepStreak,
    addChecklistItems,
    toggleChecklistItem,
    updateChecklistItem,
    deleteChecklistItem,
    carryOverChecklist,
    moveChecklistItem,
    saveExpenseCat,
    deleteExpenseCat,
    saveSavingsGoal,
    addToSavingsGoal,
    deleteSavingsGoal,
    moveSavingsGoal,
    moveCustomTracker,
    saveWeeklyTable,
    deleteWeeklyTable,
    updateWeeklyTableCell,
    saveAudioTrack,
    listAudioTracks,
    getAudioTrackBlob,
    deleteAudioTrack,
    saveMusicPlaylist,
    deleteMusicPlaylist,
    getDaySummary,
    getAllDatesWithData,
    exportSnapshot,
    importSnapshot,
    pullFromServer,
    pushToServer,
    initTelegramCloud,
    pullFromTelegramCloud,
    pushToTelegramCloud,
    daysSince,
    setHabitDays,
    setHabitStartDate,
    resetHabit,
    setExactMoneyForDate,
    wipeAllData,
    loadDemoData
  };
})();
