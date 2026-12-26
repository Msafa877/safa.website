/* لایهٔ ذخیره‌سازی داده‌ها
   - متن‌ها و تنظیمات در localStorage
   - فایل‌های بارگذاری‌شده (تصویر / صوت / ویدیو) در IndexedDB
   - امکان پشتیبان‌گیری و بازیابی کامل از پنل کنترل
*/
(function () {
  'use strict';

  const CFG = window.SITE_CONFIG;
  const DB_NAME = 'msq_media_db';
  const DB_STORE = 'files';

  const uid = () => Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);

  const defaultState = () => ({
    settings: {
      siteTitle: 'وب سایت شخصی محمد صفا قورچایی',
      tickerText: 'وب سایت شخصی محمد صفا قورچایی  ✦  السلام علیکم و رحمة الله و برکاته  ✦  قرآن و برنامه‌نویسی',
      greeting: 'السلام علیکم و رحمة الله و برکاته',
      introTitle: 'معرفی خودم',
      introText: 'به وب سایت من خوش اومدی من محمد صفا قورچایی هستم ۱۴ ساله و در استان گلستان زندگی می‌کنم حالا که صحبت از معرفی شد علایقم رو هم بهت میگم راستیش از کودکی عاشق کشف چیزهای جدید بودم مثلاً مکان‌های جدید علم‌های به روز و جدید و ... در کل هم علاقه داشتم و هم استعدادشو داشتم که چیزهای جدیدی یاد بگیرم در کنارش همیشه دوست داشتم مثل قاری‌های بزرگ توی تلویزیون بشم گذشت و گذشت تا اینکه یک قدم بزرگی گذاشتم به یکی از بزرگترین دارالقرآن‌های شهرمون ثبت نام کردم و شروع به تحصیل کردم و هنوزم در حال تحصیل و خدمت رسانی به آن دارالقرآن و اسلام هستم اونجور که فکر می‌کنی نیست در کنارش تحصیلات مدرسه رو هم ادامه دادم و میدم.',
      captionBefore: 'اگه می‌خوای من رو بیشتر بشناسی از منوی همبرگری بالا گزینه ',
      captionLink: 'ارتباط با من',
      captionAfter: ' را انتخاب کن',
      albumNotice: 'در این صفحه می‌توانید محتواهایی که منتشر می‌شوند را به صورت عمومی دانلود کنید!',
      suggestionsNotice: 'علاقمندان می‌توانند نسبت به این وب سایت و کلی محتواها نظر خود را ثبت کنند!',
      ownerName: 'محمد صفا قورچایی',
      profileImage: '',       // شناسهٔ فایل در IndexedDB یا مسیر نسبی/URL
      adminPasswordHash: '',  // پس از تغییر رمز از پنل کنترل
      footerText: 'تمامی محتواها برای استفادهٔ عمومی آزاد است · با احترام'
    },
    announcements: [
      {
        id: 'welcome-1',
        text: 'سلام و رحمت الله ✦ به وب سایت شخصی محمد صفا قورچایی خوش آمدید. هر تازه‌سازی در آلبوم و اعلان‌ها از اینجا اطلاع‌رسانی می‌شود.',
        createdAt: new Date().toISOString()
      }
    ],
    media: [
      {
        id: 'demo-audio',
        title: 'نمونهٔ صوتی — تلاوت (فایل واقعی را از کنترل وب سایت بارگذاری کنید)',
        type: 'mp3',
        fileId: '',
        fileName: '',
        externalUrl: '',
        thumbnail: 'assets/thumb-audio.svg',
        createdAt: new Date().toISOString()
      },
      {
        id: 'demo-video',
        title: 'نمونهٔ ویدیویی — محتوای قرآنی (فایل واقعی را از کنترل وب سایت بارگذاری کنید)',
        type: 'mp4',
        fileId: '',
        fileName: '',
        externalUrl: '',
        thumbnail: 'assets/thumb-video.svg',
        createdAt: new Date().toISOString()
      }
    ],
    ratings: {},      // { mediaId: { visitorId: 1..5 } }
    suggestions: [],
    links: [
      { id: 'link-instagram', label: 'اینستاگرام', url: 'https://instagram.com/', icon: 'instagram', color: '#e1306c', gradient: 'linear-gradient(135deg,#f58529,#dd2a7b,#8134af,#515bd4)' },
      { id: 'link-telegram', label: 'تلگرام', url: 'https://t.me/', icon: 'telegram', color: '#229ED9', gradient: '' },
      { id: 'link-gmail', label: 'جیمیل', url: 'mailto:example@gmail.com', icon: 'gmail', color: '#EA4335', gradient: '' }
    ]
  });

  let state = null;
  let fileCache = new Map();
  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('IndexedDB unavailable'));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function putFile(id, dataUrl) {
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).put(dataUrl, id);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) {
      // چنانچه IndexedDB در دسترس نبود، داده درون state ذخیره می‌شود
      state.inlineFiles = state.inlineFiles || {};
      state.inlineFiles[id] = dataUrl;
      save();
    }
    fileCache.set(id, dataUrl);
    return id;
  }

  async function loadAllFiles() {
    try {
      const db = await openDB();
      const entries = await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, 'readonly');
        const req = tx.objectStore(DB_STORE).openCursor();
        const out = {};
        req.onsuccess = () => {
          const cursor = req.result;
          if (cursor) {
            out[cursor.key] = cursor.value;
            cursor.continue();
          } else resolve(out);
        };
        req.onerror = () => reject(req.error);
      });
      fileCache = new Map(Object.entries(entries));
    } catch (_) {
      fileCache = new Map(Object.entries(state.inlineFiles || {}));
    }
  }

  async function deleteFile(id) {
    if (!id) return;
    fileCache.delete(id);
    if (state.inlineFiles && state.inlineFiles[id]) {
      delete state.inlineFiles[id];
      save();
    }
    try {
      const db = await openDB();
      await new Promise((resolve) => {
        const tx = db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).delete(id);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    } catch (_) { /* نادیده گرفته می‌شود */ }
  }

  function getFile(id) {
    if (!id) return '';
    return fileCache.get(id) || (state.inlineFiles && state.inlineFiles[id]) || '';
  }

  function deepMerge(base, extra) {
    if (!extra || typeof extra !== 'object') return base;
    const result = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    Object.keys(extra).forEach((key) => {
      const val = extra[key];
      if (val && typeof val === 'object' && !Array.isArray(val) && base[key] && typeof base[key] === 'object' && !Array.isArray(base[key])) {
        result[key] = deepMerge(base[key], val);
      } else if (val !== undefined) {
        result[key] = val;
      }
    });
    return result;
  }

  async function load() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(CFG.STORAGE_KEY) || '{}');
    } catch (_) { saved = {}; }
    state = deepMerge(defaultState(), saved);
    // بروزرسانی یک‌بارهٔ سن در نسخه‌هایی که پیش از تغییر ذخیره شده‌اند
    if (/هستم\s+۴\s+ساله/.test(state.settings.introText)) {
      state.settings.introText = state.settings.introText.replace(/(هستم\s+)۴(\s+ساله)/, '$1۱۴$2');
      save();
    }
    await loadAllFiles();
    return state;
  }

  function save() {
    try {
      localStorage.setItem(CFG.STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(new CustomEvent('site-state-changed', { detail: state }));
      return true;
    } catch (e) {
      console.warn('ذخیره‌سازی ناموفق بود:', e);
      return false;
    }
  }

  function getState() { return state; }
  function setState(next) { state = next; return save(); }

  function getVisitorId() {
    let id = localStorage.getItem(CFG.VISITOR_ID_KEY);
    if (!id) {
      id = uid();
      localStorage.setItem(CFG.VISITOR_ID_KEY, id);
    }
    return id;
  }

  function getSeen() {
    try { return JSON.parse(localStorage.getItem(CFG.SEEN_KEY) || '[]'); }
    catch (_) { return []; }
  }

  function setSeen(ids) {
    localStorage.setItem(CFG.SEEN_KEY, JSON.stringify(ids));
  }

  function isAdmin() {
    return sessionStorage.getItem(CFG.ADMIN_SESSION_KEY) === '1';
  }

  function setAdmin(val) {
    if (val) sessionStorage.setItem(CFG.ADMIN_SESSION_KEY, '1');
    else sessionStorage.removeItem(CFG.ADMIN_SESSION_KEY);
  }

  async function sha256(text) {
    const data = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function checkPassword(pass) {
    const hash = await sha256(pass);
    return hash === (state.settings.adminPasswordHash || CFG.ADMIN_PASSWORD_HASH);
  }

  function exportBackup() {
    return JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), state, files: Object.fromEntries(fileCache) }, null, 2);
  }

  async function importBackup(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || !parsed.state) throw new Error('فایل پشتیبان معتبر نیست');
    const incomingFiles = parsed.files || parsed.state.inlineFiles || {};
    for (const [id, dataUrl] of Object.entries(incomingFiles)) await putFile(id, dataUrl);
    state = deepMerge(defaultState(), parsed.state);
    state.inlineFiles = {};
    save();
    await loadAllFiles();
    return state;
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  window.Store = {
    uid, defaultState, load, save, getState, setState,
    putFile, getFile, deleteFile, loadAllFiles, fileToDataUrl,
    getVisitorId, getSeen, setSeen, isAdmin, setAdmin, checkPassword, sha256,
    exportBackup, importBackup
  };
})();
