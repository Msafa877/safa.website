/* منطق وب سایت شخصی محمد صفا قورچایی */
(function () {
  'use strict';

  const Store = window.Store;
  const CFG = window.SITE_CONFIG;

  const ICONS = {
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg>',
    album: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
    suggestions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>',
    contact: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    admin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 2.1 3.1-.4 1 3 2.8 1.5-1 3 1 3-2.8 1.5-1 3-3.1-.4L12 22l-2.4-2.1-3.1.4-1-3L2.7 15.8l1-3-1-3 2.8-1.5 1-3 3.1.4z"/><circle cx="12" cy="12" r="3"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
    audio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    all: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    star: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 2.8 11.6c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.7c.2.6.1.8.8.8.5 0 .7-.2 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5zM9.5 14.3l9.4-5.9c.4-.3.8-.1.5.2l-7.7 7-.3 3.3-1.9-4.6z"/></svg>',
    gmail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M3 6l9 7 9-7"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>'
  };

  const NAV_ITEMS = [
    { view: 'dashboard', label: 'داشبورد', icon: 'dashboard' },
    { view: 'album', label: 'آلبوم', icon: 'album' },
    { view: 'suggestions', label: 'پیشنهادات', icon: 'suggestions' },
    { view: 'contact', label: 'ارتباط با من', icon: 'contact' },
    { view: 'admin', label: 'کنترل وب سایت', icon: 'admin', adminOnly: true }
  ];

  let currentView = 'dashboard';
  let albumFilter = 'all';
  let pendingStars = 0;
  let adminTab = 'texts';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function safeUrl(url) {
    const u = String(url || '').trim();
    if (!u) return '';
    if (/^(https?:\/\/|mailto:|tel:|assets\/|data:image\/|\/|#)/i.test(u)) return u;
    return '';
  }

  function fmtDate(iso) {
    try {
      return new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
    } catch (_) { return ''; }
  }

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.hidden = true; }, 3200);
  }

  function openModal(title, html) {
    $('#modalTitle').textContent = title;
    $('#modalBody').innerHTML = html;
    $('#modalOverlay').hidden = false;
  }
  function closeModal() { $('#modalOverlay').hidden = true; $('#modalBody').innerHTML = ''; }

  /* --------------------- نوار بالا و منو --------------------- */
  function unseenAnnouncementIds() {
    const seen = Store.getSeen();
    return Store.getState().announcements.filter((a) => !seen.includes(a.id)).map((a) => a.id);
  }

  function renderTopbar() {
    const s = Store.getState().settings;
    document.title = s.siteTitle || 'وب سایت شخصی محمد صفا قورچایی';
    $('#brandText').textContent = s.siteTitle;
    const tickerText = String(s.tickerText || s.siteTitle);
    const group = `<div class="ticker-group"><span>${esc(tickerText)}</span><span>${esc(tickerText)}</span></div>`;
    $('#tickerTrack').innerHTML = group + group.replace('<div class="ticker-group">', '<div class="ticker-group" aria-hidden="true">');
    $('#bellDot').hidden = unseenAnnouncementIds().length === 0;
    if (!$('#announcementsPanel').hidden) renderAnnouncements();
  }

  function renderNav() {
    const admin = Store.isAdmin();
    NAV_ITEMS.forEach((item) => {
      const btn = $(`.nav-item[data-view="${item.view}"]`);
      if (!btn) return;
      btn.innerHTML = `<span class="nav-icon">${ICONS[item.icon]}</span><span>${esc(item.label)}</span>`;
      btn.classList.toggle('active', currentView === item.view);
      if (item.adminOnly) btn.hidden = !admin;
    });
    $('#drawerSubTitle').textContent = admin ? 'حالت مدیریت فعال است' : 'محمد صفا قورچایی';
  }

  function renderFooter() {
    $('#footerText').textContent = Store.getState().settings.footerText || '';
  }

  function openDrawer() {
    $('#drawer').classList.add('open');
    $('#drawer').setAttribute('aria-hidden', 'false');
    $('#drawerOverlay').hidden = false;
    $('#menuBtn').setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    $('#drawer').classList.remove('open');
    $('#drawer').setAttribute('aria-hidden', 'true');
    $('#drawerOverlay').hidden = true;
    $('#menuBtn').setAttribute('aria-expanded', 'false');
  }

  function renderAnnouncements() {
    const list = Store.getState().announcements.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    $('#announcementsList').innerHTML = list.length
      ? list.map((a) => `<div class="announcement-item">${esc(a.text)}<time>${fmtDate(a.createdAt)}</time></div>`).join('')
      : '<div class="empty-note">هنوز اعلانی وجود ندارد</div>';
  }

  function markAnnouncementsRead() {
    const allIds = Store.getState().announcements.map((a) => a.id);
    Store.setSeen(Array.from(new Set(Store.getSeen().concat(allIds))));
    $('#bellDot').hidden = true;
  }

  function setView(view, updateHash = true) {
    if (!NAV_ITEMS.some((i) => i.view === view)) view = 'dashboard';
    currentView = view;
    $$('.view').forEach((sec) => { sec.hidden = sec.dataset.view !== view; });
    renderNav();
    renderCurrentView();
    closeDrawer();
    $('#announcementsPanel').hidden = true;
    if (updateHash && location.hash !== '#' + view) history.pushState(null, '', '#' + view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCurrentView() {
    ({ dashboard: renderDashboard, album: renderAlbum, suggestions: renderSuggestions, contact: renderContact, admin: renderAdmin })[currentView]();
  }

  function renderAll() {
    renderTopbar();
    renderNav();
    renderFooter();
    renderCurrentView();
  }

  /* --------------------- داشبورد --------------------- */
  function profileSrc() {
    const id = Store.getState().settings.profileImage;
    const file = Store.getFile(id);
    if (file) return file;
    if (id && safeUrl(id)) return safeUrl(id);
    return 'assets/profile-placeholder.svg';
  }

  function renderDashboard() {
    const s = Store.getState().settings;
    $('#view-dashboard').innerHTML = `
      <div class="section-kicker">&lt;assalamu_alaikum /&gt;</div>
      <h1 class="hero-greeting">${esc(s.greeting)}</h1>
      <div class="greeting-divider"><span>✦</span></div>

      <article class="intro-card">
        <h2 class="intro-heading">${esc(s.introTitle)}</h2>
        <p class="intro-text">${esc(s.introText)}</p>
      </article>

      <div class="profile-block">
        <div class="profile-frame">
          <img class="profile-image" src="${esc(profileSrc())}" alt="تصویر پروفایل محمد صفا قورچایی">
        </div>
        <div class="profile-caption">
          ${esc(s.captionBefore)}<a href="#contact" data-goto="contact">${esc(s.captionLink)}</a>${esc(s.captionAfter)}
        </div>
      </div>
    `;
  }

  /* --------------------- آلبوم --------------------- */
  function mediaSrc(item) {
    const file = Store.getFile(item.fileId);
    if (file) return file;
    if (item.externalUrl) return safeUrl(item.externalUrl);
    return '';
  }

  function thumbSrc(item) {
    const file = Store.getFile(item.thumbnailFileId);
    if (file) return file;
    if (item.thumbnail) return safeUrl(item.thumbnail);
    return item.type === 'mp4' ? 'assets/thumb-video.svg' : 'assets/thumb-audio.svg';
  }

  function ratingInfo(mediaId) {
    const votes = (Store.getState().ratings || {})[mediaId] || {};
    const values = Object.values(votes).map(Number).filter((v) => v >= 1 && v <= 5);
    const avg = values.length ? (values.reduce((a, b) => a + b, 0) / values.length) : 0;
    return { avg, count: values.length, mine: votes[Store.getVisitorId()] || 0 };
  }

  function starRailHtml(mediaId) {
    const info = ratingInfo(mediaId);
    let stars = '';
    for (let i = 1; i <= 5; i++) {
      stars += `<button class="star-btn ${info.mine >= i ? 'on' : ''}" type="button" data-rate-media="${esc(mediaId)}" data-value="${i}" aria-label="امتیاز ${i} ستاره" title="امتیاز ${i}">${ICONS.star}</button>`;
    }
    return `<div class="rating-rail">${stars}
      <div class="rating-avg"><strong>${info.count ? info.avg.toFixed(1) : '—'}</strong>${info.count} رأی</div>
    </div>`;
  }

  function renderAlbum() {
    const s = Store.getState();
    const filters = [
      { key: 'all', label: 'همه', icon: 'all' },
      { key: 'mp4', label: 'ویدیویی (MP4)', icon: 'video' },
      { key: 'mp3', label: 'صوتی (MP3)', icon: 'audio' }
    ];
    const items = s.media.filter((m) => albumFilter === 'all' || m.type === albumFilter);
    const cards = items.map((m) => {
      const src = mediaSrc(m);
      const dl = src
        ? `<a class="download-btn" href="${esc(src)}" download="${esc(m.fileName || m.title + '.' + m.type)}" ${src.startsWith('data:') ? '' : 'target="_blank" rel="noopener"'}>${ICONS.download} دانلود</a>`
        : `<button class="download-btn disabled" type="button" title="فایل هنوز بارگذاری نشده است" disabled>${ICONS.download} بدون فایل</button>`;
      const preview = m.type === 'mp4'
        ? (src
          ? `<div class="media-preview mp4"><video controls preload="metadata" poster="${esc(thumbSrc(m))}" src="${esc(src)}"></video></div>`
          : `<div class="media-preview mp4"><img src="${esc(thumbSrc(m))}" alt="${esc(m.title)}"><div class="play-overlay"><span>▶</span></div></div>`)
        : `<div class="media-preview mp3"><img src="${esc(thumbSrc(m))}" alt="${esc(m.title)}"></div>`;
      const audio = m.type === 'mp3' && src ? `<audio controls preload="none" src="${esc(src)}" style="width:100%;height:34px;margin-top:8px"></audio>` : '';
      return `<article class="media-card">
        <div class="media-main">
          ${preview}
          <h3 class="media-name">${esc(m.title)}</h3>
          <div class="media-meta"><span class="badge ${m.type}">${m.type.toUpperCase()}</span>${dl}</div>
          ${audio}
        </div>
        ${starRailHtml(m.id)}
      </article>`;
    }).join('');

    $('#view-album').innerHTML = `
      <div class="section-kicker">&lt;media / public_download&gt;</div>
      <p class="notice-orange">${esc(s.settings.albumNotice)}</p>
      <div class="filter-row">${filters.map((f) => `<button class="filter-btn ${albumFilter === f.key ? 'active' : ''}" type="button" data-filter="${f.key}">${ICONS[f.icon]} ${esc(f.label)}</button>`).join('')}</div>
      <div class="media-grid">${cards || '<div class="empty-note">در این فیلتر هنوز فایلی وجود ندارد</div>'}</div>
    `;
  }

  /* --------------------- پیشنهادات --------------------- */
  function renderSuggestionStars(n) {
    let out = '<span class="suggestion-stars" aria-label="امتیاز">';
    for (let i = 1; i <= 5; i++) {
      out += `<span style="color:${i <= n ? 'var(--gold-bright)' : '#48615b'}">${ICONS.star}</span>`;
    }
    return out + '</span>';
  }

  function renderSuggestions() {
    const s = Store.getState();
    const admin = Store.isAdmin();
    const list = s.suggestions.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const items = list.map((item) => `
      <article class="suggestion-card">
        <div class="suggestion-head">
          <span class="suggestion-name">${esc(item.name)}</span>
          <div>${renderSuggestionStars(item.stars || 0)} <span class="suggestion-date">${fmtDate(item.createdAt)}</span></div>
        </div>
        <p class="suggestion-text">${esc(item.text)}</p>
        ${item.reply ? `<div class="reply-box"><strong>پاسخ مدیریت:</strong>${esc(item.reply)}</div>` : ''}
        ${admin ? `<div class="admin-note">شماره تماس: ${esc(item.phone || 'وارد نشده')}</div>
          <div class="form-actions">
            <button class="btn btn-sm" type="button" data-reply-suggestion="${esc(item.id)}">${ICONS.edit} پاسخ / ویرایش</button>
            <button class="btn btn-sm btn-danger" type="button" data-delete-suggestion="${esc(item.id)}">${ICONS.trash} حذف</button>
          </div>` : ''}
      </article>
    `).join('');

    let picker = '';
    for (let i = 1; i <= 5; i++) {
      picker += `<button class="star-btn ${pendingStars >= i ? 'on' : ''}" type="button" data-pick-star="${i}" aria-label="${i} ستاره">${ICONS.star}</button>`;
    }

    $('#view-suggestions').innerHTML = `
      <div class="section-kicker">&lt;feedback / public&gt;</div>
      <p class="notice-orange">${esc(s.settings.suggestionsNotice)}</p>
      <form class="form-card" id="suggestionForm">
        <h3 class="form-title">ثبت پیشنهاد یا نظر</h3>
        <div class="form-grid">
          <div class="field"><label for="sgName">نام *</label><input id="sgName" name="name" required maxlength="80" placeholder="نام شما"></div>
          <div class="field"><label for="sgPhone">شماره تماس</label><input id="sgPhone" name="phone" maxlength="40" placeholder="اختیاری (فقط برای مدیریت)"></div>
          <div class="field full"><label for="sgText">توضیحات پیشنهاد *</label><textarea id="sgText" name="text" required maxlength="2000" placeholder="نظر، پیشنهاد یا پیام خود را بنویسید..."></textarea></div>
          <div class="field full"><label>امتیاز شما</label><div class="star-picker" id="starPicker">${picker}</div></div>
        </div>
        <div class="form-actions"><button class="btn btn-primary" type="submit">${ICONS.suggestions} ثبت نظر</button><span class="admin-note">شماره تماس شما برای عموم نمایش داده نمی‌شود.</span></div>
      </form>
      <h3 class="form-title">نظرات و پیشنهادات عمومی (${list.length})</h3>
      <div class="suggestions-list">${items || '<div class="empty-note">هنوز نظری ثبت نشده است؛ اولین نفر باشید ✦</div>'}</div>
    `;
  }

  /* --------------------- ارتباط با من --------------------- */
  function renderContact() {
    const s = Store.getState();
    const links = s.links.map((l) => {
      const url = safeUrl(l.url);
      const style = l.gradient ? `background:${esc(l.gradient)}` : `background:${esc(l.color || '#1d6b5c')}`;
      const icon = ICONS[l.icon] || ICONS.link;
      return `<a class="contact-link" href="${esc(url || '#')}" target="_blank" rel="noopener noreferrer" style="${style}">${icon}<span>${esc(l.label)}</span></a>`;
    }).join('');
    $('#view-contact').innerHTML = `
      <div class="section-kicker">&lt;connect /&gt;</div>
      <div class="contact-hero">
        <div class="profile-frame"><img class="profile-image" src="${esc(profileSrc())}" alt="تصویر پروفایل"></div>
        <h1 class="contact-name">${esc(s.settings.ownerName)}</h1>
        <p class="contact-sub">خوشحال می‌شوم با هم در ارتباط باشیم</p>
        <div class="contact-links">${links}</div>
      </div>
    `;
  }

  /* --------------------- پنل کنترل وب سایت --------------------- */
  function renderAdmin() {
    if (!Store.isAdmin()) {
      $('#view-admin').innerHTML = `
        <div class="admin-panel login-card">
          <div class="drawer-emblem" style="margin:0 auto 14px">${ICONS.admin}</div>
          <h3>ورود به کنترل وب سایت</h3>
          <p style="color:var(--muted);font-size:13px">این پنل فقط برای صاحب وب سایت قابل دسترسی است.</p>
          <form id="adminLoginForm" class="field" style="margin-top:18px">
            <input id="adminPass" type="password" required placeholder="رمز ورود" autocomplete="current-password">
            <button class="btn btn-primary" type="submit" style="margin-top:10px">ورود</button>
          </form>
        </div>`;
      return;
    }

    const tabs = [
      { key: 'texts', label: 'نوشته‌ها و پروفایل' },
      { key: 'announcements', label: 'اعلان‌ها' },
      { key: 'media', label: 'آلبوم و فایل‌ها' },
      { key: 'suggestions', label: 'پیشنهادات' },
      { key: 'links', label: 'لینک‌های ارتباطی' },
      { key: 'settings', label: 'پشتیبان و امنیت' }
    ];
    let body = '';
    if (adminTab === 'texts') body = adminTextsHtml();
    else if (adminTab === 'announcements') body = adminAnnouncementsHtml();
    else if (adminTab === 'media') body = adminMediaHtml();
    else if (adminTab === 'suggestions') body = adminSuggestionsHtml();
    else if (adminTab === 'links') body = adminLinksHtml();
    else body = adminSettingsHtml();

    $('#view-admin').innerHTML = `
      <div class="section-kicker">&lt;admin / dashboard&gt;</div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
        <h2 style="margin:10px 0 4px;color:var(--gold-bright)">کنترل وب سایت</h2>
        <button class="btn btn-sm" type="button" id="adminLogoutBtn">خروج از حالت مدیریت</button>
      </div>
      <p style="color:var(--muted);margin:0;font-size:13px">همهٔ محتوا، اعلان‌ها، فایل‌ها، نظرات و لینک‌ها از اینجا قابل تغییر است.</p>
      <div class="admin-tabs">${tabs.map((t) => `<button class="admin-tab ${adminTab === t.key ? 'active' : ''}" type="button" data-admin-tab="${t.key}">${esc(t.label)}</button>`).join('')}</div>
      <div class="admin-panel">${body}</div>
    `;
  }

  function adminTextsHtml() {
    const s = Store.getState().settings;
    const fields = [
      ['siteTitle', 'عنوان سایت / نام نمایشی نوار بالا'],
      ['tickerText', 'متن نواری اخبار'],
      ['greeting', 'سلام‌آغازین داشبورد (نستعلیق)'],
      ['introTitle', 'عنوان معرفی خودم'],
      ['introText', 'متن معرفی کامل', true],
      ['captionBefore', 'متن قبل از لینک ارتباط با من'],
      ['captionLink', 'متن لینک ارتباط با من'],
      ['captionAfter', 'متن بعد از لینک'],
      ['albumNotice', 'پیام نارنجی صفحهٔ آلبوم'],
      ['suggestionsNotice', 'پیام نارنجی صفحهٔ پیشنهادات'],
      ['ownerName', 'نام بزرگ در صفحهٔ ارتباط با من'],
      ['footerText', 'متن پاورقی']
    ];
    return `<form id="adminTextsForm">
      <h3>ویرایش متن‌های سایت</h3>
      <div class="form-grid">
        ${fields.map(([key, label, area]) => `<div class="field ${area ? 'full' : ''}"><label for="set_${key}">${esc(label)}</label>${area
          ? `<textarea id="set_${key}" name="${key}">${esc(s[key])}</textarea>`
          : `<input id="set_${key}" name="${key}" value="${esc(s[key])}">`}</div>`).join('')}
        <div class="field full">
          <label for="profileUpload">تصویر پروفایل (دایره‌ای)</label>
          <input id="profileUpload" type="file" accept="image/*">
          <div class="upload-help">تصویر فعلی: ${esc(profileSrc().startsWith('data:') ? '(بارگذاری‌شده)' : profileSrc())} — حداکثر ${CFG.MAX_UPLOAD_MB} مگابایت</div>
        </div>
      </div>
      <div class="form-actions"><button class="btn btn-primary" type="submit">ذخیرهٔ تغییرات</button></div>
    </form>`;
  }

  function adminAnnouncementsHtml() {
    const list = Store.getState().announcements.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return `<h3>مدیریت اعلان‌ها</h3>
      <p style="font-size:13px;color:var(--muted)">با هر اعلان جدید، نقطهٔ سبز پایین زنگوله برای بازدیدکنندگان نمایان می‌شود تا زمانی که آن را بخوانند.</p>
      <form id="announcementForm" class="field" style="margin-bottom:20px">
        <label for="annText">متن اعلان جدید</label>
        <textarea id="annText" required placeholder="پیام خود را بنویسید..."></textarea>
        <div class="form-actions"><button class="btn btn-primary" type="submit">انتشار اعلان</button></div>
      </form>
      ${list.map((a) => `<div class="admin-row"><div><div>${esc(a.text)}</div><div class="admin-note">${fmtDate(a.createdAt)}</div></div>
        <button class="btn btn-sm btn-danger" type="button" data-delete-announcement="${esc(a.id)}">${ICONS.trash} حذف</button></div>`).join('') || '<div class="empty-note">اعلانی ثبت نشده</div>'}`;
  }

  function adminMediaHtml() {
    const list = Store.getState().media.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return `<h3>افزودن فایل به آلبوم</h3>
      <form id="mediaForm" class="form-grid" style="margin-bottom:24px">
        <div class="field full"><label for="mTitle">نام فایل (قابل تغییر)</label><input id="mTitle" name="title" required placeholder="عنوان نمایشی فایل"></div>
        <div class="field"><label for="mType">قالب فایل</label><select id="mType" name="type"><option value="mp3">صوتی MP3</option><option value="mp4">ویدیویی MP4</option></select></div>
        <div class="field"><label for="mUrl">یا آدرس اینترنتی فایل (اختیاری)</label><input id="mUrl" name="externalUrl" placeholder="https://..."></div>
        <div class="field"><label for="mFile">بارگذاری فایل صوتی/ویدیویی</label><input id="mFile" type="file" accept="audio/mpeg,.mp3,video/mp4,.mp4"></div>
        <div class="field"><label for="mThumb">بارگذاری تامنیل (اختیاری)</label><input id="mThumb" type="file" accept="image/*"></div>
        <div class="field full"><div class="upload-help">فایل‌های بارگذاری‌شده در مرورگر شما (IndexedDB) ذخیره می‌شوند؛ حداکثر ${CFG.MAX_UPLOAD_MB} مگابایت برای هر فایل.</div></div>
        <div class="form-actions full"><button class="btn btn-primary" type="submit">افزودن به آلبوم</button></div>
      </form>
      <h3>فایل‌های موجود (${list.length})</h3>
      ${list.map((m) => `<div class="admin-row">
        <div><strong>${esc(m.title)}</strong> <span class="badge ${m.type}">${m.type.toUpperCase()}</span>
          <div class="admin-note">${esc(m.fileName || m.externalUrl || 'بدون فایل')} · میانگین: ${ratingInfo(m.id).count ? ratingInfo(m.id).avg.toFixed(1) : '—'}</div></div>
        <div class="admin-row-actions">
          <button class="btn btn-sm" type="button" data-edit-media="${esc(m.id)}">${ICONS.edit} ویرایش</button>
          <button class="btn btn-sm btn-danger" type="button" data-delete-media="${esc(m.id)}">${ICONS.trash} حذف</button>
        </div></div>`).join('') || '<div class="empty-note">فایلی وجود ندارد</div>'}`;
  }

  function adminSuggestionsHtml() {
    const list = Store.getState().suggestions.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return `<h3>مدیریت نظرات (${list.length})</h3>
      <p style="font-size:13px;color:var(--muted)">شماره تماس فقط برای شما نمایش داده می‌شود؛ پاسخ شما برای عموم نمایش داده می‌شود.</p>
      ${list.map((item) => `<div class="admin-row" style="display:block">
        <div class="suggestion-head"><strong>${esc(item.name)}</strong><div>${renderSuggestionStars(item.stars || 0)} <span class="suggestion-date">${fmtDate(item.createdAt)}</span></div></div>
        <p style="margin:8px 0">${esc(item.text)}</p>
        <div class="admin-note">شماره تماس: ${esc(item.phone || '—')}</div>
        <div class="form-actions">
          <button class="btn btn-sm" type="button" data-reply-suggestion="${esc(item.id)}">${ICONS.edit} پاسخ / ویرایش</button>
          <button class="btn btn-sm btn-danger" type="button" data-delete-suggestion="${esc(item.id)}">${ICONS.trash} حذف</button>
        </div></div>`).join('') || '<div class="empty-note">هنوز نظری ثبت نشده</div>'}`;
  }

  function adminLinksHtml() {
    const list = Store.getState().links;
    return `<h3>افزودن لینک ارتباطی</h3>
      <form id="linkForm" class="form-grid" style="margin-bottom:24px">
        <div class="field"><label for="lLabel">عنوان (مثلاً اینستاگرام)</label><input id="lLabel" required placeholder="عنوان"></div>
        <div class="field"><label for="lUrl">آدرس لینک</label><input id="lUrl" required placeholder="https://..."></div>
        <div class="field"><label for="lIcon">آیکون</label><select id="lIcon"><option value="instagram">اینستاگرام</option><option value="telegram">تلگرام</option><option value="gmail">جیمیل</option><option value="link">لینک عمومی</option></select></div>
        <div class="field"><label for="lColor">رنگ پس‌زمینه (متناسب با لوگو)</label><input id="lColor" type="color" value="#229ED9"></div>
        <div class="field full"><label for="lGradient">گرادینت اختیاری (مثلاً اینستاگرام)</label><input id="lGradient" placeholder="linear-gradient(135deg,#f58529,#dd2a7b,#8134af,#515bd4)"></div>
        <div class="form-actions full"><button class="btn btn-primary" type="submit">افزودن لینک</button></div>
      </form>
      <h3>لینک‌های فعلی</h3>
      ${list.map((l) => `<div class="admin-row">
        <div><strong>${esc(l.label)}</strong><div class="admin-note">${esc(l.url)}</div></div>
        <div class="admin-row-actions">
          <button class="btn btn-sm" type="button" data-edit-link="${esc(l.id)}">${ICONS.edit} ویرایش</button>
          <button class="btn btn-sm btn-danger" type="button" data-delete-link="${esc(l.id)}">${ICONS.trash} حذف</button>
        </div></div>`).join('')}`;
  }

  function adminSettingsHtml() {
    return `<h3>پشتیبان‌گیری و امنیت</h3>
      <div class="form-grid">
        <form id="changePassForm" class="field full">
          <label for="newPass">تغییر رمز ورود به کنترل وب سایت</label>
          <input id="newPass" type="password" required minlength="4" placeholder="رمز جدید (حداقل ۴ کاراکتر)">
          <div class="form-actions"><button class="btn btn-primary" type="submit">ذخیرهٔ رمز جدید</button></div>
        </form>
        <div class="field full" style="border-top:1px solid var(--line);padding-top:18px">
          <label>پشتیبان‌گیری از کل سایت (متن‌ها + فایل‌ها)</label>
          <div class="form-actions">
            <button class="btn" type="button" id="exportBtn">${ICONS.download} دانلود فایل پشتیبان (.json)</button>
            <label class="btn" for="importFile">بازیابی از پشتیبان</label>
            <input id="importFile" type="file" accept="application/json,.json" hidden>
          </div>
          <div class="upload-help">توصیه می‌شود پس از هر تغییر مهم، یک پشتیبان دانلود کنید.</div>
        </div>
      </div>`;
  }

  /* --------------------- پردازش فرم‌ها --------------------- */
  function handleForm(form) {
    if (form.id === 'suggestionForm') {
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const text = form.text.value.trim();
      if (!name || !text) return;
      const s = Store.getState();
      s.suggestions.push({ id: Store.uid(), name, phone, text, stars: pendingStars, reply: '', createdAt: new Date().toISOString() });
      Store.save();
      pendingStars = 0;
      renderSuggestions();
      toast('نظر شما با موفقیت ثبت شد ✦');
    } else if (form.id === 'adminLoginForm') {
      Store.checkPassword($('#adminPass').value).then((ok) => {
        if (!ok) return toast('رمز ورود اشتباه است');
        Store.setAdmin(true);
        renderNav(); renderAdmin();
        toast('به پنل کنترل وب سایت خوش آمدید');
      });
    } else if (form.id === 'adminTextsForm') {
      const s = Store.getState();
      $$('input[name], textarea[name]', form).forEach((el) => { s.settings[el.name] = el.value; });
      Store.save(); renderAll(); toast('تغییرات ذخیره شد');
    } else if (form.id === 'announcementForm') {
      const text = $('#annText').value.trim();
      if (!text) return;
      const s = Store.getState();
      s.announcements.push({ id: Store.uid(), text, createdAt: new Date().toISOString() });
      Store.save(); renderTopbar(); renderAdmin();
      toast('اعلان منتشر شد · نقطهٔ سبز زنگوله فعال گردید');
    } else if (form.id === 'mediaForm') {
      handleMediaSubmit(form);
    } else if (form.id === 'linkForm') {
      const s = Store.getState();
      s.links.push({
        id: Store.uid(),
        label: $('#lLabel').value.trim(),
        url: $('#lUrl').value.trim(),
        icon: $('#lIcon').value,
        color: $('#lColor').value,
        gradient: $('#lGradient').value.trim()
      });
      Store.save(); renderAdmin(); renderContact(); toast('لینک اضافه شد');
    } else if (form.id === 'changePassForm') {
      Store.sha256($('#newPass').value).then((hash) => {
        const s = Store.getState();
        s.settings.adminPasswordHash = hash;
        Store.save(); form.reset(); toast('رمز جدید ذخیره شد');
      });
    } else if (form.id === 'editMediaForm') {
      const id = form.dataset.editId;
      const s = Store.getState();
      const t = s.media.find((x) => x.id === id);
      if (!t) return;
      (async () => {
        t.title = $('#emTitle').value.trim();
        t.type = $('#emType').value;
        t.externalUrl = $('#emUrl').value.trim();
        const file = $('#emFile').files[0];
        if (file) {
          if (file.size > CFG.MAX_UPLOAD_MB * 1024 * 1024) return toast('حجم فایل بیش از حد مجاز است');
          Store.deleteFile(t.fileId);
          t.fileId = Store.uid();
          t.fileName = file.name;
          await Store.putFile(t.fileId, await Store.fileToDataUrl(file));
        }
        const thumb = $('#emThumb').files[0];
        if (thumb) {
          Store.deleteFile(t.thumbnailFileId);
          t.thumbnailFileId = Store.uid();
          await Store.putFile(t.thumbnailFileId, await Store.fileToDataUrl(thumb));
        }
        Store.save(); closeModal(); renderAdmin(); renderAlbum(); toast('تغییرات فایل ذخیره شد');
      })();
    } else if (form.id === 'replyForm') {
      const item = Store.getState().suggestions.find((x) => x.id === form.dataset.editId);
      if (!item) return;
      item.reply = $('#replyText').value.trim();
      Store.save(); closeModal(); renderCurrentView(); toast('پاسخ ذخیره شد');
    } else if (form.id === 'editLinkForm') {
      const l = Store.getState().links.find((x) => x.id === form.dataset.editId);
      if (!l) return;
      l.label = $('#elLabel').value.trim();
      l.url = $('#elUrl').value.trim();
      l.icon = $('#elIcon').value;
      l.color = $('#elColor').value;
      l.gradient = $('#elGradient').value.trim();
      Store.save(); closeModal(); renderAdmin(); renderContact(); toast('لینک بروزرسانی شد');
    }
  }

  /* --------------------- رویدادها --------------------- */
  function bindEvents() {
    $('#menuBtn').addEventListener('click', () => ($('#drawer').classList.contains('open') ? closeDrawer() : openDrawer()));
    $('#drawerCloseBtn').addEventListener('click', closeDrawer);
    $('#drawerOverlay').addEventListener('click', closeDrawer);
    $('#modalCloseBtn').addEventListener('click', closeModal);
    $('#modalOverlay').addEventListener('click', (e) => { if (e.target === $('#modalOverlay')) closeModal(); });

    $('#drawerNav').addEventListener('click', (e) => {
      const btn = e.target.closest('.nav-item');
      if (btn) setView(btn.dataset.view);
    });

    $('#bellBtn').addEventListener('click', () => {
      const panel = $('#announcementsPanel');
      panel.hidden = !panel.hidden;
      $('#bellBtn').setAttribute('aria-expanded', String(!panel.hidden));
      if (!panel.hidden) { renderAnnouncements(); markAnnouncementsRead(); }
    });
    $('#markAllReadBtn').addEventListener('click', () => { markAnnouncementsRead(); toast('همهٔ اعلان‌ها خوانده‌شده شدند'); });

    document.addEventListener('click', (e) => {
      const goto = e.target.closest('[data-goto]');
      if (goto) { e.preventDefault(); setView(goto.dataset.goto); return; }

      const filter = e.target.closest('[data-filter]');
      if (filter) { albumFilter = filter.dataset.filter; renderAlbum(); return; }

      const rateBtn = e.target.closest('[data-rate-media]');
      if (rateBtn) {
        const id = rateBtn.dataset.rateMedia;
        const val = Number(rateBtn.dataset.value);
        const s = Store.getState();
        s.ratings[id] = s.ratings[id] || {};
        s.ratings[id][Store.getVisitorId()] = val;
        Store.save();
        renderAlbum();
        toast('از امتیاز شما سپاسگزاریم ⭐');
        return;
      }

      const pick = e.target.closest('[data-pick-star]');
      if (pick) {
        pendingStars = Number(pick.dataset.pickStar);
        $$('#starPicker .star-btn').forEach((b) => b.classList.toggle('on', Number(b.dataset.pickStar) <= pendingStars));
        return;
      }

      const adminTabBtn = e.target.closest('[data-admin-tab]');
      if (adminTabBtn) { adminTab = adminTabBtn.dataset.adminTab; renderAdmin(); return; }

      if (e.target.closest('#adminLogoutBtn')) {
        Store.setAdmin(false);
        setView('dashboard');
        toast('از حالت مدیریت خارج شدید');
        return;
      }

      const delAnn = e.target.closest('[data-delete-announcement]');
      if (delAnn && confirm('این اعلان حذف شود؟')) {
        const s = Store.getState();
        s.announcements = s.announcements.filter((a) => a.id !== delAnn.dataset.deleteAnnouncement);
        Store.save(); renderTopbar(); renderAdmin(); toast('اعلان حذف شد');
        return;
      }

      const delMedia = e.target.closest('[data-delete-media]');
      if (delMedia && confirm('این فایل از آلبوم حذف شود؟')) {
        const s = Store.getState();
        const m = s.media.find((x) => x.id === delMedia.dataset.deleteMedia);
        if (m) { Store.deleteFile(m.fileId); Store.deleteFile(m.thumbnailFileId); }
        s.media = s.media.filter((x) => x.id !== delMedia.dataset.deleteMedia);
        Store.save(); renderAdmin(); toast('فایل حذف شد');
        return;
      }

      const editMedia = e.target.closest('[data-edit-media]');
      if (editMedia) { openMediaEditor(editMedia.dataset.editMedia); return; }

      const delSuggestion = e.target.closest('[data-delete-suggestion]');
      if (delSuggestion && confirm('این نظر حذف شود؟')) {
        const s = Store.getState();
        s.suggestions = s.suggestions.filter((x) => x.id !== delSuggestion.dataset.deleteSuggestion);
        Store.save(); renderCurrentView(); toast('نظر حذف شد');
        return;
      }

      const reply = e.target.closest('[data-reply-suggestion]');
      if (reply) { openReplyEditor(reply.dataset.replySuggestion); return; }

      const editLink = e.target.closest('[data-edit-link]');
      if (editLink) { openLinkEditor(editLink.dataset.editLink); return; }

      const delLink = e.target.closest('[data-delete-link]');
      if (delLink && confirm('این لینک حذف شود؟')) {
        const s = Store.getState();
        s.links = s.links.filter((x) => x.id !== delLink.dataset.deleteLink);
        Store.save(); renderCurrentView(); renderAdmin(); toast('لینک حذف شد');
      }
    });

    // پشتیبانی هم از کلیک روی دکمهٔ «ارسال» و هم از کلید Enter
    // (بدون وابستگی به ارسال بومی فرم، تا در محیط‌های sandbox هم کار کند)
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button[type="submit"]');
      if (!btn) return;
      const form = btn.closest('form');
      if (!form) return;
      e.preventDefault();
      form.dataset.handled = '1';
      Promise.resolve().then(() => { delete form.dataset.handled; });
      handleForm(form);
    });

    document.addEventListener('submit', (e) => {
      const form = e.target;
      e.preventDefault();
      if (form.dataset.handled === '1') { delete form.dataset.handled; return; }
      handleForm(form);
    });

    document.addEventListener('change', async (e) => {
      if (e.target.id === 'profileUpload') {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > CFG.MAX_UPLOAD_MB * 1024 * 1024) return toast('حجم تصویر بیش از حد مجاز است');
        const id = Store.uid();
        await Store.putFile(id, await Store.fileToDataUrl(file));
        const s = Store.getState();
        s.settings.profileImage = id;
        Store.save(); renderAll(); toast('تصویر پروفایل بروزرسانی شد');
      } else if (e.target.id === 'importFile') {
        const file = e.target.files[0];
        if (!file || !confirm('بازیابی پشتیبان، داده‌های فعلی را جایگزین می‌کند. ادامه؟')) return;
        try {
          await Store.importBackup(await file.text());
          renderAll();
          toast('پشتیبان با موفقیت بازیابی شد');
        } catch (err) { toast('فایل پشتیبان معتبر نیست'); }
      } else if (e.target.id === 'mFile') {
        const file = e.target.files[0];
        if (!file) return;
        const ext = file.name.split('.').pop().toLowerCase();
        if (ext === 'mp3' || ext === 'mp4') $('#mType').value = ext;
      }
    });

    document.addEventListener('click', async (e) => {
      if (e.target.closest('#exportBtn')) {
        const blob = new Blob([Store.exportBackup()], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `backup-mohammad-safa-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(a.href);
        toast('فایل پشتیبان دانلود شد');
      }
    });

    const syncFromHash = () => {
      const v = location.hash.replace('#', '');
      if (v !== currentView) setView(v, false);
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);

    window.addEventListener('storage', (e) => {
      if (e.key === CFG.STORAGE_KEY || e.key === CFG.SEEN_KEY) {
        Store.load().then(() => renderAll());
      }
    });
    window.addEventListener('site-state-changed', renderTopbar);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeDrawer(); closeModal(); $('#announcementsPanel').hidden = true; }
    });
  }

  async function handleMediaSubmit(form) {
    const s = Store.getState();
    const title = $('#mTitle').value.trim();
    const type = $('#mType').value;
    const externalUrl = $('#mUrl').value.trim();
    const file = $('#mFile').files[0];
    const thumb = $('#mThumb').files[0];
    if (file && file.size > CFG.MAX_UPLOAD_MB * 1024 * 1024) return toast('حجم فایل بیش از حد مجاز است');

    let fileId = '';
    let fileName = '';
    if (file) {
      fileId = Store.uid();
      fileName = file.name;
      await Store.putFile(fileId, await Store.fileToDataUrl(file));
    }
    let thumbnailFileId = '';
    if (thumb) {
      thumbnailFileId = Store.uid();
      await Store.putFile(thumbnailFileId, await Store.fileToDataUrl(thumb));
    }
    s.media.push({
      id: Store.uid(), title, type, fileId, fileName,
      externalUrl, thumbnailFileId,
      thumbnail: type === 'mp4' ? 'assets/thumb-video.svg' : 'assets/thumb-audio.svg',
      createdAt: new Date().toISOString()
    });
    Store.save();
    renderAdmin();
    toast('فایل به آلبوم اضافه شد');
  }

  function openMediaEditor(id) {
    const m = Store.getState().media.find((x) => x.id === id);
    if (!m) return;
    openModal('ویرایش فایل آلبوم', `
      <form id="editMediaForm" class="form-grid" data-edit-id="${esc(id)}">
        <div class="field full"><label for="emTitle">نام فایل</label><input id="emTitle" value="${esc(m.title)}" required></div>
        <div class="field"><label for="emType">قالب</label><select id="emType"><option value="mp3" ${m.type === 'mp3' ? 'selected' : ''}>MP3</option><option value="mp4" ${m.type === 'mp4' ? 'selected' : ''}>MP4</option></select></div>
        <div class="field"><label for="emUrl">آدرس اینترنتی جایگزین</label><input id="emUrl" value="${esc(m.externalUrl || '')}"></div>
        <div class="field full"><label for="emFile">جایگزینی فایل (اختیاری)</label><input id="emFile" type="file" accept="audio/mpeg,.mp3,video/mp4,.mp4"></div>
        <div class="field full"><label for="emThumb">جایگزینی تامنیل (اختیاری)</label><input id="emThumb" type="file" accept="image/*"></div>
        <div class="form-actions full"><button class="btn btn-primary" type="submit">ذخیره</button><button class="btn" type="button" data-close-modal>انصراف</button></div>
      </form>`);
  }

  function openReplyEditor(id) {
    const item = Store.getState().suggestions.find((x) => x.id === id);
    if (!item) return;
    openModal('پاسخ به نظر', `
      <form id="replyForm" class="field" data-edit-id="${esc(id)}">
        <p style="margin:0;color:var(--muted)"><strong style="color:var(--gold-bright)">${esc(item.name)}:</strong> ${esc(item.text)}</p>
        <label for="replyText">پاسخ (برای عموم نمایش داده می‌شود)</label>
        <textarea id="replyText" required>${esc(item.reply || '')}</textarea>
        <div class="form-actions"><button class="btn btn-primary" type="submit">ذخیرهٔ پاسخ</button><button class="btn" type="button" data-close-modal>انصراف</button></div>
      </form>`);
  }

  function openLinkEditor(id) {
    const l = Store.getState().links.find((x) => x.id === id);
    if (!l) return;
    openModal('ویرایش لینک', `
      <form id="editLinkForm" class="form-grid" data-edit-id="${esc(id)}">
        <div class="field"><label for="elLabel">عنوان</label><input id="elLabel" value="${esc(l.label)}" required></div>
        <div class="field"><label for="elUrl">آدرس</label><input id="elUrl" value="${esc(l.url)}" required></div>
        <div class="field"><label for="elIcon">آیکون</label><select id="elIcon">${['instagram', 'telegram', 'gmail', 'link'].map((k) => `<option value="${k}" ${l.icon === k ? 'selected' : ''}>${k}</option>`).join('')}</select></div>
        <div class="field"><label for="elColor">رنگ</label><input id="elColor" type="color" value="${esc(/^#[0-9a-f]{6}$/i.test(l.color) ? l.color : '#229ED9')}"></div>
        <div class="field full"><label for="elGradient">گرادینت اختیاری</label><input id="elGradient" value="${esc(l.gradient || '')}"></div>
        <div class="form-actions full"><button class="btn btn-primary" type="submit">ذخیره</button><button class="btn" type="button" data-close-modal>انصراف</button></div>
      </form>`);
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-modal]')) closeModal();
  });

  /* --------------------- آغاز --------------------- */
  async function init() {
    await Store.load();
    bindEvents();
    const hashView = location.hash.replace('#', '');
    currentView = NAV_ITEMS.some((i) => i.view === hashView) ? hashView : 'dashboard';
    renderAll();
  }

  init();
})();
