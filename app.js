/**
 * RedrMyCollege • Master Application Engine
 * High-performance SPA with Cyber Crimson & Obsidian theme,
 * Category Hub, Watched Progress Tracking, Theater Mode & Micro-interactions.
 */

(function () {
  'use strict';

  /* ==========================================================================
     Security & Anti-Inspect Protection System
     Comprehensive DevTools lockdown, right-click disabling, cookie cloaking,
     and Apple frosted glass security shield with page blur.
     ========================================================================== */
  (function initSecurity() {
    let devToolsOpen = false;
    let toastTimeout = null;

    // 1. Toast Notification for Restricted Actions
    function showSecurityToast(message) {
      let toast = document.getElementById('security-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'security-toast';
        toast.className = 'security-toast';
        toast.innerHTML = `
          <div class="security-toast__icon">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <span class="security-toast__msg"></span>
        `;
        document.body.appendChild(toast);
      }

      toast.querySelector('.security-toast__msg').textContent = message;
      toast.classList.add('is-visible');

      if (toastTimeout) clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.remove('is-visible');
      }, 2600);
    }

    // 2. Cloak and Protect document.cookie & Document.prototype.cookie
    try {
      // Clear any existing cookies
      if (document.cookie) {
        document.cookie.split(';').forEach(c => {
          const eq = c.indexOf('=');
          const name = (eq > -1 ? c.substr(0, eq) : c).trim();
          document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
          document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=${window.location.hostname}`;
        });
      }

      // Redefine on Document prototype
      if (typeof Document !== 'undefined' && Document.prototype) {
        Object.defineProperty(Document.prototype, 'cookie', {
          get: () => '',
          set: () => '',
          configurable: false,
          enumerable: false
        });
      }

      // Redefine on document instance
      Object.defineProperty(document, 'cookie', {
        get: () => '',
        set: () => '',
        configurable: false,
        enumerable: false
      });

      // Neutralize modern cookieStore API
      if ('cookieStore' in window) {
        Object.defineProperty(window, 'cookieStore', {
          get: () => ({
            get: async () => null,
            getAll: async () => [],
            set: async () => {},
            delete: async () => {}
          }),
          configurable: false,
          enumerable: false
        });
      }
    } catch (e) {}

    // 3. Prevent Right-Click Context Menu
    window.addEventListener('contextmenu', function (e) {
      e.preventDefault();
      e.stopPropagation();
      showSecurityToast('Right-click & inspect menu are restricted on RedrMyCollege.');
      return false;
    }, { capture: true });

    // 4. Disable Developer Key Combinations
    window.addEventListener('keydown', function (e) {
      const isCtrlOrCmd = e.ctrlKey || e.metaKey;
      const key = (e.key || '').toLowerCase();
      const code = e.keyCode || e.which;

      // F12
      if (key === 'f12' || code === 123) {
        e.preventDefault();
        e.stopPropagation();
        showSecurityToast('Developer Tools are restricted.');
        triggerDevToolsAlert();
        return false;
      }

      // Ctrl + Shift + I/J/C/K/E/S (Inspect, Console, Network, Debugger)
      if (isCtrlOrCmd && e.shiftKey) {
        if (['i', 'j', 'c', 'k', 'e', 's'].includes(key) || [73, 74, 67, 75, 69, 83].includes(code)) {
          e.preventDefault();
          e.stopPropagation();
          showSecurityToast('DevTools shortcuts are restricted.');
          triggerDevToolsAlert();
          return false;
        }
      }

      // Ctrl + U (View Source), Ctrl + S (Save Page), Ctrl + P (Print / DOM preview)
      if (isCtrlOrCmd && ['u', 's', 'p'].includes(key)) {
        e.preventDefault();
        e.stopPropagation();
        showSecurityToast('Page source viewing is restricted.');
        triggerDevToolsAlert();
        return false;
      }

      // Shift + F10 or ContextMenu Key (Context menu)
      if ((e.shiftKey && (key === 'f10' || code === 121)) || key === 'contextmenu' || code === 93) {
        e.preventDefault();
        e.stopPropagation();
        showSecurityToast('Context menu is restricted.');
        return false;
      }
    }, { capture: true });

    // 5. Restrict Text Selection & Dragging on Non-Input Elements
    document.addEventListener('selectstart', function (e) {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
        return true;
      }
      e.preventDefault();
      return false;
    }, { capture: true });

    document.addEventListener('dragstart', function (e) {
      e.preventDefault();
      return false;
    }, { capture: true });

    document.addEventListener('copy', function (e) {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
        return true;
      }
      e.preventDefault();
      showSecurityToast('Copying content is disabled.');
      return false;
    }, { capture: true });

    // 6. Security Shield Dialog & Screen Blur
    function triggerDevToolsAlert() {
      devToolsOpen = true;
      document.body.classList.add('devtools-blocked');
      showSecurityShield();
    }

    function showSecurityShield() {
      if (document.getElementById('security-shield')) return;

      const alertElement = document.createElement('div');
      alertElement.id = 'security-shield';
      alertElement.className = 'security-shield';
      alertElement.innerHTML = `
        <div class="security-shield__backdrop"></div>
        <div class="security-shield__card">
          <div class="security-shield__icon">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <h3>Inspect & DevTools Restricted</h3>
          <p>Inspecting elements, accessing cookies, and developer shortcuts are strictly restricted on <strong>RedrMyCollege</strong> for student privacy and content protection.</p>
          <div class="security-shield__note">Please close developer tools to restore full page access.</div>
          <button type="button" class="security-shield__btn" id="btn-security-dismiss">Acknowledge</button>
        </div>
      `;

      document.body.appendChild(alertElement);

      const dismissBtn = alertElement.querySelector('#btn-security-dismiss');
      if (dismissBtn) {
        dismissBtn.addEventListener('click', function () {
          closeSecurityShield();
        });
      }
    }

    function closeSecurityShield() {
      const shield = document.getElementById('security-shield');
      if (shield) {
        shield.remove();
      }
      document.body.classList.remove('devtools-blocked');
    }

    // 7. Multi-Vector DevTools Detection
    function checkDevTools() {
      const threshold = 160;
      const widthDiff = window.outerWidth - window.innerWidth;
      const heightDiff = window.outerHeight - window.innerHeight;

      // Vector 1: Window Outer vs Inner Dimension delta
      if (widthDiff > threshold || heightDiff > threshold) {
        if (!devToolsOpen) {
          triggerDevToolsAlert();
        }
      } else {
        if (devToolsOpen) {
          devToolsOpen = false;
          closeSecurityShield();
        }
      }
    }

    // Vector 2: Debugger Timing Delta Check
    function checkDebuggerTiming() {
      const t0 = performance.now();
      try {
        (function () {}['constructor']('debugger')());
      } catch (e) {}
      const t1 = performance.now();
      if (t1 - t0 > 100) {
        triggerDevToolsAlert();
      }
    }

    // Vector 3: Console Inspection Trap
    const inspectTrap = new Image();
    Object.defineProperty(inspectTrap, 'id', {
      get: function () {
        triggerDevToolsAlert();
        return 'devtools-detect';
      }
    });

    window.addEventListener('resize', checkDevTools);
    setInterval(checkDevTools, 1200);
    setInterval(checkDebuggerTiming, 1000);

    // 8. Console Silencing & Periodic Buffer Wipe
    if (typeof console !== 'undefined') {
      const noop = function () {};
      const protectedMethods = ['log', 'debug', 'info', 'warn', 'error', 'dir', 'table', 'trace', 'assert'];
      protectedMethods.forEach(function (method) {
        try {
          console[method] = noop;
        } catch (e) {}
      });

      setInterval(function () {
        try {
          console.clear();
          console.log(inspectTrap);
          console.clear();
        } catch (e) {}
      }, 1500);
    }
  })();

  // Category classifier
  function getBatchCategory(batch) {
    const id = (batch.batchid || '').toLowerCase();
    const name = (batch.batchname || '').toLowerCase();

    if (id.includes('delta') || id.includes('dev') || name.includes('development')) {
      return { id: 'webdev', label: 'Web Dev', color: 'cyan' };
    }
    if (id.includes('ai') || id.includes('prime') || name.includes('ai/ml') || name.includes('machine learning')) {
      return { id: 'aiml', label: 'AI & ML', color: 'purple' };
    }
    if (id.includes('java') || id.includes('placement') || name.includes('java') || name.includes('placement')) {
      return { id: 'java', label: 'Java & Placement', color: 'amber' };
    }
    if (id.includes('cpp') || id.includes('dsa') || id.includes('alpha') || id.includes('sigma')) {
      return { id: 'dsa', label: 'DSA & C++', color: 'crimson' };
    }
    return { id: 'core', label: 'Core Tech', color: 'slate' };
  }

  // Application State
  const state = {
    batches: [],
    loading: true,
    error: null,
    searchQuery: '',
    selectedCategory: 'all',
    sortMode: 'default',
    filterFavourites: false,
    filterPopular: false,
    favourites: new Set(JSON.parse(localStorage.getItem('redrmycollege_favourites') || '[]')),
    watched: new Set(JSON.parse(localStorage.getItem('redrmycollege_watched') || '[]')),
    cache: {
      videos: {},
      pdfs: {}
    },
    currentRoute: {
      name: 'home',
      params: {}
    }
  };

  // DOM Containers
  const appContainer = document.getElementById('app');
  const tgPopup = document.getElementById('telegram-popup');
  const tgClose = document.getElementById('tg-close');
  const tgBackdrop = document.getElementById('tg-backdrop');

  // Inline SVG Icons
  const icons = {
    play: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`,
    pdf: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v4zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    heartFilled: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#ff2a5f" stroke="#ff2a5f" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>`,
    star: `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`,
    document: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`,
    externalLink: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
    video: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>`,
    check: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M9 21.5L17.5 13 9 4.5 7.6 5.9l7.1 7.1-7.1 7.1z"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>`
  };

  // Telegram Popup Handler
  function initTelegramPopup() {
    const storageKey = 'redrmycollege-tg-dismissed';
    if (sessionStorage.getItem(storageKey) === '1') {
      return;
    }

    setTimeout(() => {
      if (sessionStorage.getItem(storageKey) !== '1') {
        tgPopup.classList.remove('is-hidden');
      }
    }, 2000);

    function hidePopup() {
      tgPopup.classList.add('is-hidden');
      try {
        sessionStorage.setItem(storageKey, '1');
      } catch (e) {}
    }

    if (tgClose) tgClose.addEventListener('click', hidePopup);
    if (tgBackdrop) tgBackdrop.addEventListener('click', hidePopup);
  }

  // Favorites & Watched Persistence
  function toggleFavourite(batchId) {
    if (state.favourites.has(batchId)) {
      state.favourites.delete(batchId);
    } else {
      state.favourites.add(batchId);
    }
    localStorage.setItem('redrmycollege_favourites', JSON.stringify([...state.favourites]));
  }

  function toggleWatched(videoId) {
    if (state.watched.has(videoId)) {
      state.watched.delete(videoId);
    } else {
      state.watched.add(videoId);
    }
    localStorage.setItem('redrmycollege_watched', JSON.stringify([...state.watched]));
  }

  // Routing
  function parseRoute() {
    let hash = window.location.hash.slice(1);
    if (!hash && window.location.pathname && window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
      hash = window.location.pathname;
    }

    if (!hash || hash === '/') {
      return { name: 'home', params: {} };
    }

    const watchMatch = hash.match(/^\/?watch\/([^\/]+)\/([^\/]+)/);
    if (watchMatch) {
      return {
        name: 'watch',
        params: {
          batchId: decodeURIComponent(watchMatch[1]),
          videoId: decodeURIComponent(watchMatch[2])
        }
      };
    }

    const batchMatch = hash.match(/^\/?batch\/([^\/]+)/);
    if (batchMatch) {
      return {
        name: 'batch',
        params: {
          batchId: decodeURIComponent(batchMatch[1])
        }
      };
    }

    return { name: 'home', params: {} };
  }

  function navigateTo(path) {
    window.location.hash = '#' + (path.startsWith('/') ? path : '/' + path);
  }

  // Data Fetching
  async function loadBatches() {
    try {
      const res = await fetch('data/batches.json');
      if (!res.ok) throw new Error('Failed to load courses.');
      state.batches = await res.json();
      state.loading = false;
      renderApp();
    } catch (err) {
      console.error(err);
      state.error = err.message;
      state.loading = false;
      renderApp();
    }
  }

  async function loadVideos(batchId) {
    if (state.cache.videos[batchId]) return state.cache.videos[batchId];
    try {
      const res = await fetch(`data/videos/${encodeURIComponent(batchId)}.json`);
      if (!res.ok) throw new Error('Failed to load lectures.');
      const data = await res.json();
      state.cache.videos[batchId] = data.videos || [];
      return state.cache.videos[batchId];
    } catch (e) {
      console.warn('Videos fallback for', batchId, e);
      return [];
    }
  }

  async function loadPdfs(batchId) {
    if (state.cache.pdfs[batchId]) return state.cache.pdfs[batchId];
    try {
      const res = await fetch(`data/pdfs/${encodeURIComponent(batchId)}.json`);
      if (!res.ok) throw new Error('Failed to load study notes.');
      const data = await res.json();
      state.cache.pdfs[batchId] = data.pdfs || [];
      return state.cache.pdfs[batchId];
    } catch (e) {
      console.warn('PDFs fallback for', batchId, e);
      return [];
    }
  }

  // Navigation Bar Component
  function renderNavbar() {
    return `
      <header class="navbar">
        <div class="container navbar__inner">
          <a href="#/" class="brand" title="RedrMyCollege Home">
            <div class="brand__logo-wrap">
              <div class="brand__logo">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
                </svg>
              </div>
            </div>
            <div class="brand__name">
              <span class="brand__name-highlight">Redr</span>MyCollege
              <span class="brand__badge">PRO</span>
            </div>
          </a>

          <div class="navbar__center">
            <a href="#/" class="nav-link ${state.currentRoute.name === 'home' && state.selectedCategory === 'all' ? 'is-active' : ''}">
              All Batches
            </a>
            <a href="#/" class="nav-link" id="nav-filter-dsa">
              DSA
            </a>
            <a href="#/" class="nav-link" id="nav-filter-web">
              Web Dev
            </a>
            <a href="#/" class="nav-link" id="nav-filter-ai">
              AI & ML
            </a>
          </div>

          <div class="navbar__right">
            <button type="button" class="nav-shortcut-btn" id="btn-quick-search">
              ${icons.search}
              <span>Search</span>
              <span class="kbd-badge">Ctrl K</span>
            </button>
            <a href="https://t.me/REDRMYCOURSESS" target="_blank" rel="noreferrer" class="nav-tg-btn">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
              </svg>
              <span>Community</span>
            </a>
          </div>
        </div>
      </header>
    `;
  }

  // Footer Component
  function renderFooter() {
    return `
      <footer class="footer">
        <div class="container footer__inner">
          <div>
            <div class="footer__brand-text">
              <span style="color: var(--crimson-neon)">Redr</span>MyCollege
            </div>
            <p class="footer__copy">
              &copy; ${new Date().getFullYear()} RedrMyCollege. Empowering engineering students with free structured coding curriculum.
            </p>
          </div>
          <div class="footer__links">
            <a href="#/">Explore Batches</a>
            <a href="https://t.me/REDRMYCOURSESS" target="_blank" rel="noreferrer">Telegram Channel</a>
          </div>
        </div>
      </footer>
    `;
  }

  // HOME VIEW
  function renderHomeView() {
    const totalLectures = state.batches.reduce((acc, b) => acc + (b.videoCount || 0), 0);
    const totalNotes = state.batches.reduce((acc, b) => acc + (b.pdfCount || 0), 0);

    // Compute category counts
    const categoryCounts = {
      all: state.batches.length,
      dsa: 0,
      webdev: 0,
      aiml: 0,
      java: 0
    };

    state.batches.forEach(b => {
      const cat = getBatchCategory(b);
      if (categoryCounts[cat.id] !== undefined) {
        categoryCounts[cat.id]++;
      }
    });

    // Filtering
    let list = state.batches.filter((b) => {
      const cat = getBatchCategory(b);
      const matchCat = state.selectedCategory === 'all' || cat.id === state.selectedCategory;
      const q = state.searchQuery.trim().toLowerCase();
      const matchQuery = !q || b.batchname.toLowerCase().includes(q) || b.batchid.toLowerCase().includes(q);
      const matchFav = !state.filterFavourites || state.favourites.has(b.batchid);
      const matchPop = !state.filterPopular || b.isPopular;
      return matchCat && matchQuery && matchFav && matchPop;
    });

    // Sorting
    list.sort((a, b) => {
      switch (state.sortMode) {
        case 'favourites': {
          const aFav = state.favourites.has(a.batchid) ? 1 : 0;
          const bFav = state.favourites.has(b.batchid) ? 1 : 0;
          return bFav - aFav;
        }
        case 'lectures':
          return (b.videoCount || 0) - (a.videoCount || 0);
        case 'notes':
          return (b.pdfCount || 0) - (a.pdfCount || 0);
        case 'az':
          return a.batchname.localeCompare(b.batchname);
        default:
          return 0;
      }
    });

    const favCount = state.batches.filter(b => state.favourites.has(b.batchid)).length;

    return `
      ${renderNavbar()}

      <!-- Hero Section -->
      <section class="hero">
        <div class="container hero__inner">
          <div class="hero__eyebrow">
            <span class="live-dot"></span>
            NEXT-GEN TECH EDUCATION
          </div>
          <h1 class="hero__title">
            Supercharge Your Skills with <span class="gradient-text">RedrMyCollege</span>
          </h1>
          <p class="hero__desc">
            The ultimate structured learning platform for college engineers. Access complete master batches, high-definition lectures, and handwritten study sheets completely free.
          </p>

          <div class="hero__metrics-grid">
            <div class="hero-metric-chip">
              ${icons.video}
              <span>${state.batches.length} Master Batches</span>
            </div>
            <div class="hero-metric-chip">
              ${icons.play}
              <span>${totalLectures.toLocaleString()}+ HD Lectures</span>
            </div>
            <div class="hero-metric-chip">
              ${icons.document}
              <span>${totalNotes.toLocaleString()}+ Practice Sheets</span>
            </div>
            <div class="hero-metric-chip" style="border-color: rgba(255, 42, 95, 0.35);">
              <span style="color: var(--crimson-neon); font-weight: 800;">100% Free Access</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Hub -->
      <main class="container">
        <!-- Filter & Search Hub -->
        <div class="filter-hub">
          <!-- Category Tabs -->
          <div class="category-tabs" role="tablist">
            <button
              type="button"
              class="category-tab ${state.selectedCategory === 'all' ? 'is-active' : ''}"
              data-cat="all"
            >
              All Batches <span class="category-tab__badge">${categoryCounts.all}</span>
            </button>
            <button
              type="button"
              class="category-tab ${state.selectedCategory === 'dsa' ? 'is-active' : ''}"
              data-cat="dsa"
            >
              DSA & C++ <span class="category-tab__badge">${categoryCounts.dsa}</span>
            </button>
            <button
              type="button"
              class="category-tab ${state.selectedCategory === 'webdev' ? 'is-active' : ''}"
              data-cat="webdev"
            >
              Web Dev <span class="category-tab__badge">${categoryCounts.webdev}</span>
            </button>
            <button
              type="button"
              class="category-tab ${state.selectedCategory === 'aiml' ? 'is-active' : ''}"
              data-cat="aiml"
            >
              AI & ML <span class="category-tab__badge">${categoryCounts.aiml}</span>
            </button>
            <button
              type="button"
              class="category-tab ${state.selectedCategory === 'java' ? 'is-active' : ''}"
              data-cat="java"
            >
              Java & Placement <span class="category-tab__badge">${categoryCounts.java}</span>
            </button>
          </div>

          <!-- Controls Row -->
          <div class="filter-controls">
            <div class="search-box-wrap">
              ${icons.search}
              <input
                id="search-input"
                class="filter-input"
                type="search"
                placeholder="Search batches, exams, curriculum..."
                value="${escapeHtml(state.searchQuery)}"
                autocomplete="off"
              />
            </div>

            <div class="filter-controls__right">
              <div class="sort-select-wrap">
                <select id="sort-select" aria-label="Sort batches">
                  <option value="default" ${state.sortMode === 'default' ? 'selected' : ''}>Default Order</option>
                  <option value="favourites" ${state.sortMode === 'favourites' ? 'selected' : ''}>Favourites First</option>
                  <option value="lectures" ${state.sortMode === 'lectures' ? 'selected' : ''}>Most Lectures</option>
                  <option value="notes" ${state.sortMode === 'notes' ? 'selected' : ''}>Most Notes</option>
                  <option value="az" ${state.sortMode === 'az' ? 'selected' : ''}>A to Z</option>
                </select>
              </div>

              <button
                type="button"
                id="chip-favourites"
                class="toggle-chip ${state.filterFavourites ? 'is-active' : ''}"
              >
                ${state.filterFavourites ? icons.check : ''}
                Favourites (${favCount})
              </button>

              <button
                type="button"
                id="chip-popular"
                class="toggle-chip ${state.filterPopular ? 'is-active' : ''}"
              >
                ${state.filterPopular ? icons.check : ''}
                Popular Only
              </button>

              <span class="stats-counter">${list.length} batches</span>
            </div>
          </div>
        </div>

        <!-- Batches Grid -->
        ${list.length === 0 ? `
          <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <h3>No Batches Found</h3>
            <p>No batches match your selected category or search keywords. Try clearing filters.</p>
            <button class="toggle-chip is-active" id="btn-reset-filters">Reset All Filters</button>
          </div>
        ` : `
          <div class="batch-grid">
            ${list.map(renderCourseCard).join('')}
          </div>
        `}
      </main>

      ${renderFooter()}
    `;
  }

  function renderCourseCard(batch) {
    const isFav = state.favourites.has(batch.batchid);
    const cat = getBatchCategory(batch);
    const imgUrl = batch.batchimage || 'favicon.svg';

    return `
      <article class="course-card" data-batch-id="${escapeHtml(batch.batchid)}">
        <div class="course-card__media">
          <img
            class="course-card__img"
            src="${escapeHtml(imgUrl)}"
            alt="${escapeHtml(batch.batchname)}"
            loading="lazy"
            onerror="this.onerror=null; this.src='favicon.svg';"
          />
          <div class="course-card__gradient"></div>

          <div class="course-card__badges">
            <span class="badge-category">${escapeHtml(cat.label)}</span>
            ${batch.isPopular ? `
              <span class="badge-popular">
                ${icons.star} Popular
              </span>
            ` : ''}
          </div>

          <button
            type="button"
            class="card-fav-btn ${isFav ? 'is-favourite' : ''}"
            data-fav-id="${escapeHtml(batch.batchid)}"
            aria-label="${isFav ? 'Remove from favourites' : 'Add to favourites'}"
            aria-pressed="${isFav}"
          >
            ${isFav ? icons.heartFilled : icons.heart}
          </button>
        </div>

        <div class="course-card__body">
          <h3 class="course-card__title" title="${escapeHtml(batch.batchname)}">
            ${escapeHtml(batch.batchname)}
          </h3>

          <div class="course-card__footer">
            <div class="card-tags-list">
              <span class="metric-tag" title="Lectures">
                ${icons.play}
                ${batch.videoCount || 0} Lectures
              </span>
              <span class="metric-tag" title="Notes">
                ${icons.document}
                ${batch.pdfCount || 0} Notes
              </span>
            </div>

            <span class="card-action-btn">
              Explore ${icons.arrowRight}
            </span>
          </div>
        </div>
      </article>
    `;
  }

  // BATCH DETAIL VIEW
  async function renderBatchView(batchId) {
    const batch = state.batches.find((b) => b.batchid === batchId) || {
      batchid: batchId,
      batchname: batchId.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      videoCount: 0,
      pdfCount: 0
    };

    const cat = getBatchCategory(batch);

    // Initial shell
    appContainer.innerHTML = `
      ${renderNavbar()}
      <div class="batch-view">
        <section class="batch-view__header">
          <div class="batch-view__header-bg" style="background-image: url('${escapeHtml(batch.batchimage || '')}')"></div>
          <div class="container">
            <a href="#/" class="back-btn-pill">${icons.arrowLeft} Back to Batches</a>
            <div class="batch-header-content">
              <div class="batch-header-media">
                <img src="${escapeHtml(batch.batchimage || 'favicon.svg')}" alt="${escapeHtml(batch.batchname)}" onerror="this.src='favicon.svg';" />
              </div>
              <div class="batch-header-details">
                <span class="badge-category" style="margin-bottom: 0.85rem; display: inline-block;">${cat.label}</span>
                <h1 class="batch-header-title">${escapeHtml(batch.batchname)}</h1>
                <div class="batch-stats-badges">
                  <span class="batch-stat-badge">${icons.video} ${batch.videoCount || '...'} Lectures</span>
                  <span class="batch-stat-badge">${icons.pdf} ${batch.pdfCount || '...'} Notes & PDFs</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div class="container">
          <div class="loading-spinner">
            <div class="spinner-circle"></div>
            <p style="color: var(--text-muted); font-weight: 700;">Loading RedrMyCollege Curriculum...</p>
          </div>
        </div>
      </div>
      ${renderFooter()}
    `;

    // Load data
    const [videos, pdfs] = await Promise.all([
      loadVideos(batchId),
      loadPdfs(batchId)
    ]);

    batch.videoCount = videos.length;
    batch.pdfCount = pdfs.length;

    let activeTab = 'lectures';
    let query = '';

    function updateBatchUI() {
      const filteredVideos = videos.filter(v => !query || v.title.toLowerCase().includes(query.toLowerCase()));
      const filteredPdfs = pdfs.filter(p => !query || p.title.toLowerCase().includes(query.toLowerCase()));
      const watchedCount = videos.filter(v => state.watched.has(v.id)).length;
      const progressPercent = videos.length ? Math.round((watchedCount / videos.length) * 100) : 0;

      appContainer.innerHTML = `
        ${renderNavbar()}
        <div class="batch-view">
          <section class="batch-view__header">
            <div class="batch-view__header-bg" style="background-image: url('${escapeHtml(batch.batchimage || '')}')"></div>
            <div class="container">
              <a href="#/" class="back-btn-pill">${icons.arrowLeft} Back to Batches</a>
              <div class="batch-header-content">
                <div class="batch-header-media">
                  <img src="${escapeHtml(batch.batchimage || 'favicon.svg')}" alt="${escapeHtml(batch.batchname)}" onerror="this.src='favicon.svg';" />
                </div>
                <div class="batch-header-details">
                  <span class="badge-category" style="margin-bottom: 0.85rem; display: inline-block;">${cat.label}</span>
                  <h1 class="batch-header-title">${escapeHtml(batch.batchname)}</h1>
                  <div class="batch-stats-badges">
                    <span class="batch-stat-badge">${icons.video} ${videos.length} Lectures</span>
                    <span class="batch-stat-badge">${icons.pdf} ${pdfs.length} Notes</span>
                    <span class="batch-stat-badge" style="color: var(--emerald-neon);">
                      ${icons.check} ${watchedCount} / ${videos.length} Watched (${progressPercent}%)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div class="container">
            <!-- Tabs -->
            <div class="detail-tabs-bar">
              <button type="button" class="detail-tab ${activeTab === 'lectures' ? 'is-active' : ''}" id="tab-lectures">
                ${icons.video}
                Lectures
                <span class="detail-tab__count">${videos.length}</span>
              </button>
              <button type="button" class="detail-tab ${activeTab === 'notes' ? 'is-active' : ''}" id="tab-notes">
                ${icons.pdf}
                Study Material / Notes
                <span class="detail-tab__count">${pdfs.length}</span>
              </button>
            </div>

            <!-- Search bar -->
            <div class="detail-search-wrap">
              <input
                type="search"
                id="curriculum-search-input"
                placeholder="Search in this batch..."
                value="${escapeHtml(query)}"
                autocomplete="off"
              />
              <span class="stats-counter">
                ${activeTab === 'lectures' ? filteredVideos.length : filteredPdfs.length} visible
              </span>
            </div>

            <!-- List Section -->
            <div class="curriculum-list">
              ${activeTab === 'lectures' ? (
                filteredVideos.length === 0 ? `
                  <div class="empty-state">
                    <h3>No lectures found</h3>
                    <p>No lectures match "${escapeHtml(query)}".</p>
                  </div>
                ` : (
                  filteredVideos.map((v, i) => {
                    const isWatched = state.watched.has(v.id);
                    return `
                      <div class="curriculum-row ${isWatched ? 'is-watched' : ''}">
                        <div class="curriculum-row__left">
                          <button
                            type="button"
                            class="row-check-btn ${isWatched ? 'is-checked' : ''}"
                            data-toggle-watched="${escapeHtml(v.id)}"
                            title="${isWatched ? 'Mark as unwatched' : 'Mark as watched'}"
                          >
                            ${icons.check}
                          </button>
                          <span class="row-index-badge">${String(i + 1).padStart(2, '0')}</span>
                          <h4 class="row-title">${escapeHtml(v.title)}</h4>
                        </div>
                        <a href="#/watch/${encodeURIComponent(batchId)}/${encodeURIComponent(v.id)}" class="row-play-btn">
                          ${icons.play} Play
                        </a>
                      </div>
                    `;
                  }).join('')
                )
              ) : (
                filteredPdfs.length === 0 ? `
                  <div class="empty-state">
                    <h3>No study material found</h3>
                    <p>No notes matched "${escapeHtml(query)}".</p>
                  </div>
                ` : (
                  filteredPdfs.map((p) => `
                    <div class="pdf-row-card">
                      <div class="curriculum-row__left">
                        <span class="pdf-row-icon">${icons.pdf}</span>
                        <h4 class="row-title">${escapeHtml(p.title)}</h4>
                      </div>
                      <a href="${escapeHtml(p.url)}" target="_blank" rel="noreferrer" class="pdf-download-action">
                        ${icons.externalLink} Open PDF
                      </a>
                    </div>
                  `).join('')
                )
              )}
            </div>
          </div>
        </div>
        ${renderFooter()}
      `;

      // Listeners
      const tabL = document.getElementById('tab-lectures');
      const tabN = document.getElementById('tab-notes');
      const searchBox = document.getElementById('curriculum-search-input');

      if (tabL) {
        tabL.addEventListener('click', () => {
          activeTab = 'lectures';
          updateBatchUI();
        });
      }
      if (tabN) {
        tabN.addEventListener('click', () => {
          activeTab = 'notes';
          updateBatchUI();
        });
      }
      if (searchBox) {
        searchBox.focus();
        searchBox.setSelectionRange(searchBox.value.length, searchBox.value.length);
        searchBox.addEventListener('input', (e) => {
          query = e.target.value;
          updateBatchUI();
        });
      }

      // Checkbox click
      const listContainer = document.querySelector('.curriculum-list');
      if (listContainer) {
        listContainer.addEventListener('click', (e) => {
          const checkBtn = e.target.closest('[data-toggle-watched]');
          if (checkBtn) {
            e.stopPropagation();
            toggleWatched(checkBtn.dataset.toggleWatched);
            updateBatchUI();
          }
        });
      }
    }

    updateBatchUI();
  }

  // THEATER MODE WATCH VIEW
  async function renderWatchView(batchId, videoId) {
    const batch = state.batches.find((b) => b.batchid === batchId) || {
      batchid: batchId,
      batchname: batchId.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
    };

    const [videos, pdfs] = await Promise.all([
      loadVideos(batchId),
      loadPdfs(batchId)
    ]);

    const currentIndex = videos.findIndex((v) => v.id === videoId);
    const currentVideo = videos[currentIndex] || videos[0] || {
      id: videoId,
      title: 'Lecture Video',
      type: 'wistia',
      sourceid: ''
    };
    const prevVideo = currentIndex > 0 ? videos[currentIndex - 1] : null;
    const nextVideo = currentIndex !== -1 && currentIndex < videos.length - 1 ? videos[currentIndex + 1] : null;

    let sidebarTab = 'playlist';
    let playlistQuery = '';

    function updateTheaterUI() {
      const isWatched = state.watched.has(currentVideo.id);
      const filteredVideos = videos.filter(v => !playlistQuery || v.title.toLowerCase().includes(playlistQuery.toLowerCase()));

      appContainer.innerHTML = `
        <header class="theater-header">
          <div class="container theater-header__inner">
            <div class="theater-header__left">
              <a href="#/batch/${encodeURIComponent(batchId)}" class="theater-back-btn">
                ${icons.arrowLeft} Back
              </a>
              <h1 class="theater-course-title">${escapeHtml(batch.batchname)}</h1>
            </div>
            <a href="https://t.me/REDRMYCOURSESS" target="_blank" rel="noreferrer" class="nav-tg-btn">
              Community
            </a>
          </div>
        </header>

        <main class="container">
          <div class="theater-layout">
            <!-- Main Video Column -->
            <div class="theater-main">
              <div class="theater-player-frame">
                ${currentVideo.type === 'wistia' && currentVideo.sourceid ? `
                  <iframe
                    src="https://fast.wistia.net/embed/iframe/${escapeHtml(currentVideo.sourceid)}?autoPlay=true"
                    allow="autoplay; fullscreen"
                    allowfullscreen
                    title="${escapeHtml(currentVideo.title)}"
                  ></iframe>
                ` : `
                  <div class="player-fallback">
                    ${icons.video}
                    <h3 style="margin-bottom: 0.5rem; font-size: 1.4rem;">External Lecture Stream</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1.25rem;">This video is streamed through an external endpoint.</p>
                    <a href="${escapeHtml(currentVideo.link || '#')}" target="_blank" rel="noreferrer" class="btn-next-lecture">
                      Play in External Player ${icons.externalLink}
                    </a>
                  </div>
                `}
              </div>

              <!-- Metadata & Actions Card -->
              <div class="theater-meta-card">
                <div>
                  <p class="meta-eyebrow">
                    Lecture ${currentIndex !== -1 ? currentIndex + 1 : 1} of ${videos.length}
                  </p>
                  <h2 class="meta-title">${escapeHtml(currentVideo.title)}</h2>
                </div>

                <div class="meta-actions">
                  <button
                    type="button"
                    class="btn-watched-toggle ${isWatched ? 'is-completed' : ''}"
                    id="btn-toggle-watched-main"
                  >
                    ${icons.check}
                    <span>${isWatched ? 'Completed' : 'Mark as Watched'}</span>
                  </button>

                  ${prevVideo ? `
                    <a
                      href="#/watch/${encodeURIComponent(batchId)}/${encodeURIComponent(prevVideo.id)}"
                      class="btn-watched-toggle"
                      title="Previous Lecture (Shortcut: P)"
                    >
                      ${icons.arrowLeft} Prev
                    </a>
                  ` : ''}

                  ${nextVideo ? `
                    <a
                      href="#/watch/${encodeURIComponent(batchId)}/${encodeURIComponent(nextVideo.id)}"
                      class="btn-next-lecture"
                      title="Next Lecture (Shortcut: N)"
                    >
                      Next Lecture ${icons.arrowRight}
                    </a>
                  ` : ''}
                </div>
              </div>
            </div>

            <!-- Sidebar Playlist & Notes -->
            <aside class="theater-sidebar">
              <div class="sidebar-tab-nav">
                <button
                  type="button"
                  class="sidebar-nav-tab ${sidebarTab === 'playlist' ? 'is-active' : ''}"
                  id="tab-sidebar-playlist"
                >
                  Playlist (${videos.length})
                </button>
                <button
                  type="button"
                  class="sidebar-nav-tab ${sidebarTab === 'notes' ? 'is-active' : ''}"
                  id="tab-sidebar-notes"
                >
                  Notes (${pdfs.length})
                </button>
              </div>

              ${sidebarTab === 'playlist' ? `
                <div class="sidebar-search-box">
                  <input
                    type="search"
                    id="playlist-filter-input"
                    placeholder="Filter lectures..."
                    value="${escapeHtml(playlistQuery)}"
                    autocomplete="off"
                  />
                </div>
                <div class="sidebar-scroll-list" id="playlist-scroll-container">
                  ${filteredVideos.map((v, i) => {
                    const isActive = v.id === currentVideo.id;
                    const vWatched = state.watched.has(v.id);
                    return `
                      <a
                        href="#/watch/${encodeURIComponent(batchId)}/${encodeURIComponent(v.id)}"
                        class="sidebar-lecture-item ${isActive ? 'is-active' : ''}"
                        id="${isActive ? 'active-video-item' : ''}"
                      >
                        <span class="sidebar-item-idx">
                          ${vWatched ? `<span style="color: var(--emerald-neon);">${icons.check}</span>` : (i + 1)}
                        </span>
                        <span class="sidebar-item-title">${escapeHtml(v.title)}</span>
                        ${isActive ? `
                          <div class="equalizer-icon" title="Currently Playing">
                            <span class="equalizer-bar"></span>
                            <span class="equalizer-bar"></span>
                            <span class="equalizer-bar"></span>
                          </div>
                        ` : ''}
                      </a>
                    `;
                  }).join('')}
                </div>
              ` : `
                <div class="sidebar-scroll-list">
                  ${pdfs.length === 0 ? `
                    <div style="padding: 2.5rem; text-align: center; color: var(--text-muted);">
                      No study notes available for this batch.
                    </div>
                  ` : pdfs.map((p) => `
                    <a href="${escapeHtml(p.url)}" target="_blank" rel="noreferrer" class="sidebar-lecture-item">
                      <span style="color: var(--amber-neon);">${icons.pdf}</span>
                      <span class="sidebar-item-title">${escapeHtml(p.title)}</span>
                      <span class="pdf-download-action" style="padding: 0.2rem 0.6rem; font-size: 0.72rem;">Open</span>
                    </a>
                  `).join('')}
                </div>
              `}
            </aside>
          </div>
        </main>
      `;

      // Event listeners
      const btnWatched = document.getElementById('btn-toggle-watched-main');
      if (btnWatched) {
        btnWatched.addEventListener('click', () => {
          toggleWatched(currentVideo.id);
          updateTheaterUI();
        });
      }

      const tabPl = document.getElementById('tab-sidebar-playlist');
      const tabNt = document.getElementById('tab-sidebar-notes');
      const filterInput = document.getElementById('playlist-filter-input');

      if (tabPl) {
        tabPl.addEventListener('click', () => {
          sidebarTab = 'playlist';
          updateTheaterUI();
        });
      }
      if (tabNt) {
        tabNt.addEventListener('click', () => {
          sidebarTab = 'notes';
          updateTheaterUI();
        });
      }
      if (filterInput) {
        filterInput.addEventListener('input', (e) => {
          playlistQuery = e.target.value;
          updateTheaterUI();
        });
      }

      // Auto-scroll active video item into view
      const activeItem = document.getElementById('active-video-item');
      if (activeItem) {
        activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    // Keyboard Shortcuts for video navigation
    function handleKeyNavigation(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'n' || e.key === 'N') {
        if (nextVideo) navigateTo(`/watch/${encodeURIComponent(batchId)}/${encodeURIComponent(nextVideo.id)}`);
      } else if (e.key === 'p' || e.key === 'P') {
        if (prevVideo) navigateTo(`/watch/${encodeURIComponent(batchId)}/${encodeURIComponent(prevVideo.id)}`);
      }
    }

    window.removeEventListener('keydown', window.__theaterKeyNav);
    window.__theaterKeyNav = handleKeyNavigation;
    window.addEventListener('keydown', window.__theaterKeyNav);

    updateTheaterUI();
  }

  // HTML escaping helper
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Main Render Flow
  function renderApp() {
    state.currentRoute = parseRoute();

    if (state.loading) {
      appContainer.innerHTML = `
        ${renderNavbar()}
        <div class="loading-spinner" style="min-height: 60vh;">
          <div class="spinner-circle"></div>
          <p style="font-family: var(--font-display); font-weight: 800; font-size: 1.15rem; color: #fff;">
            Loading RedrMyCollege Platform...
          </p>
        </div>
        ${renderFooter()}
      `;
      return;
    }

    if (state.error) {
      appContainer.innerHTML = `
        ${renderNavbar()}
        <div class="empty-state" style="margin-top: 5rem;">
          <h3>Failed to Load Data</h3>
          <p>${escapeHtml(state.error)}</p>
          <button class="toggle-chip is-active" onclick="location.reload()">Retry</button>
        </div>
        ${renderFooter()}
      `;
      return;
    }

    if (state.currentRoute.name === 'batch') {
      renderBatchView(state.currentRoute.params.batchId);
    } else if (state.currentRoute.name === 'watch') {
      renderWatchView(state.currentRoute.params.batchId, state.currentRoute.params.videoId);
    } else {
      appContainer.innerHTML = renderHomeView();
      attachHomeListeners();
    }
  }

  // Home Event Listeners
  function attachHomeListeners() {
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const chipFav = document.getElementById('chip-favourites');
    const chipPop = document.getElementById('chip-popular');
    const resetBtn = document.getElementById('btn-reset-filters');
    const quickSearchBtn = document.getElementById('btn-quick-search');

    // Quick search focus button
    if (quickSearchBtn) {
      quickSearchBtn.addEventListener('click', () => {
        if (searchInput) {
          searchInput.focus();
          searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }

    // Category navigation from header
    const navDsa = document.getElementById('nav-filter-dsa');
    const navWeb = document.getElementById('nav-filter-web');
    const navAi = document.getElementById('nav-filter-ai');

    if (navDsa) navDsa.addEventListener('click', (e) => { e.preventDefault(); state.selectedCategory = 'dsa'; renderApp(); });
    if (navWeb) navWeb.addEventListener('click', (e) => { e.preventDefault(); state.selectedCategory = 'webdev'; renderApp(); });
    if (navAi) navAi.addEventListener('click', (e) => { e.preventDefault(); state.selectedCategory = 'aiml'; renderApp(); });

    // Category Tabs in Filter Hub
    const catTabs = document.querySelectorAll('.category-tab');
    catTabs.forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedCategory = btn.dataset.cat;
        renderApp();
      });
    });

    if (searchInput) {
      let timeout;
      searchInput.addEventListener('input', (e) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          state.searchQuery = e.target.value;
          renderApp();
        }, 100);
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sortMode = e.target.value;
        renderApp();
      });
    }

    if (chipFav) {
      chipFav.addEventListener('click', () => {
        state.filterFavourites = !state.filterFavourites;
        renderApp();
      });
    }

    if (chipPop) {
      chipPop.addEventListener('click', () => {
        state.filterPopular = !state.filterPopular;
        renderApp();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.searchQuery = '';
        state.selectedCategory = 'all';
        state.sortMode = 'default';
        state.filterFavourites = false;
        state.filterPopular = false;
        renderApp();
      });
    }

    // Grid card clicks & Favorite button
    const grid = document.querySelector('.batch-grid');
    if (grid) {
      grid.addEventListener('click', (e) => {
        const favBtn = e.target.closest('.card-fav-btn');
        if (favBtn) {
          e.stopPropagation();
          const id = favBtn.dataset.favId;
          favBtn.classList.add('card-fav-bump');
          toggleFavourite(id);
          setTimeout(() => {
            renderApp();
          }, 200);
          return;
        }

        const card = e.target.closest('.course-card');
        if (card && card.dataset.batchId) {
          navigateTo(`/batch/${encodeURIComponent(card.dataset.batchId)}`);
        }
      });
    }
  }

  // Global Keyboard Shortcuts (e.g. Ctrl + K / Cmd + K to search)
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      const searchInput = document.getElementById('search-input');
      if (searchInput) {
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });

  // Routing Listeners
  window.addEventListener('hashchange', renderApp);
  window.addEventListener('popstate', renderApp);

  // Initialize
  initTelegramPopup();
  loadBatches();
})();
