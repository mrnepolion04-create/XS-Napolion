'use strict';

/* =========================================================
   XS-NEPOLION — CENTRAL APPLICATION CONFIGURATION
   Add future applications here. Each app has its own appId.
========================================================= */

const APP_CONFIG = [
  {id:'napoleon-ai',name:'Napoleon AI',description:'Smart AI Assistant',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''},
  {id:'napoleon-bot',name:'Napoleon Bot',description:'Your Smart Bot',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''},
  {id:'napoleon-hack',name:'Napoleon Hack',description:'YOUR ETHICAL HACKER',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''},
  {id:'automation-ai',name:'Automation AI',description:'Smart Automation',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''},
  {id:'myra-ai-1',name:'Maya AI',description:'Creative AI Assistant',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''},
  {id:'nosu-ai',name:'Nosu AI',description:'Smart AI Companion',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''},
  {id:'nuva-ai',name:'Nuva AI',description:'Advanced AI Engine',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''},
  {id:'myra-ai-2',name:'Mayra AI',description:'Personal AI Assistant',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''},
  {id:'archer-ai',name:'Archer AI',description:'Precision AI Tool',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''},
  {id:'uncensored-coding-ai',name:'Uncensored Coding AI',description:'Smart Coding Assistant',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''},
  {id:'chatgpt',name:'ChatGPT',description:'Conversation AI',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''},
  {id:'gemini',name:'Gemini',description:'Multimodal AI Assistant',downloadUrl:'',updateUrl:'',currentVersion:'',latestVersion:'',updateAvailable:false,available:false,packageId:''}
];

const SITE_CONFIG = {
  YOUTUBE_CHANNEL_URL: '',
  SOCIAL_URLS: {
    telegram: 'https://t.me/xsnapolion',
    tiktok: 'https://www.tiktok.com/@xsnapoion',
    facebook: 'https://www.facebook.com/share/1Cdhasvk8p/',
    youtube: ''
  },

  /* Empty means use this same website's Cloudflare Pages API. */
  BACKEND_API_BASE_URL: '',

  PROMOTIONAL_APK_URL: '',

  ADS: {
    collapseWhenEmpty: false,
    topHeight: 'clamp(150px,34vw,230px)',
    placements: {
      HOME_AD_TOP:'',
      HOME_AD_01:'',
      HOME_AD_02:'',
      HOME_AD_03:'',
      HOME_AD_04:'',
      HOME_AD_05:'',
      HOME_AD_06:'',
      APP_DETAILS_AD_01:'',
      APP_DETAILS_AD_02:'',
      SOCIAL_AD_01:'',
      SOCIAL_AD_02:''
    }
  },

  UPDATES: [],

  KEY_ENDPOINTS: {
    issue: '/api/keys/issue',
    verify: '/api/keys/verify',
    apps: '/api/apps'
  }
};

const AD_RENDERERS = {};

/* =========================================================
   BASIC HELPERS
========================================================= */

const main = document.getElementById('main');
const $ = selector => document.querySelector(selector);

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;',
  '<':'&lt;',
  '>':'&gt;',
  '"':'&quot;',
  "'":'&#39;'
}[char]));

function apiUrl(path) {
  const base = SITE_CONFIG.BACKEND_API_BASE_URL.trim();
  return base ? base.replace(/\/+$/, '') + path : path;
}

function go(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

function toggleMore() {
  const menu = $('#moreMenu');
  const button = $('#moreButton');
  if (!menu || !button) return;
  menu.classList.toggle('hidden');
  button.setAttribute('aria-expanded', String(!menu.classList.contains('hidden')));
}

function sidebarIsOverlay() {
  return window.matchMedia('(max-width:759px) and (orientation:portrait)').matches;
}

function openSidebar() {
  if (!sidebarIsOverlay()) return;
  const side = $('#siteSidebar');
  const overlay = $('#sidebarOverlay');
  const button = $('#sidebarToggle');
  if (!side || !overlay || !button) return;

  side.classList.add('is-open');
  overlay.classList.add('is-visible');
  side.setAttribute('aria-hidden','false');
  overlay.setAttribute('aria-hidden','false');
  button.setAttribute('aria-expanded','true');
  button.setAttribute('aria-label','Close navigation menu');
  document.body.classList.add('sidebar-locked');
}

function closeSidebar() {
  const side = $('#siteSidebar');
  const overlay = $('#sidebarOverlay');
  const button = $('#sidebarToggle');
  if (!side || !overlay || !button) return;

  side.classList.remove('is-open');
  overlay.classList.remove('is-visible');
  side.setAttribute('aria-hidden', sidebarIsOverlay() ? 'true' : 'false');
  overlay.setAttribute('aria-hidden','true');
  button.setAttribute('aria-expanded','false');
  button.setAttribute('aria-label','Open navigation menu');
  document.body.classList.remove('sidebar-locked');
}

function toggleSidebar() {
  const side = $('#siteSidebar');
  if (!side) return;
  if (side.classList.contains('is-open')) closeSidebar();
  else openSidebar();
}

function focusSearch() {
  closeSidebar();
  const input = $('#searchInput');
  if (!input) return;
  input.focus();
  input.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'center'
  });
}

async function shareWebsite() {
  const data = {
    title: document.title,
    text: 'Discover apps and AI tools on XS NEPOLION.',
    url: location.href.split('#')[0]
  };

  try {
    if (navigator.share) {
      await navigator.share(data);
    } else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(data.url);
      alert('Website link copied.');
    } else {
      const field = document.createElement('textarea');
      field.value = data.url;
      field.setAttribute('readonly','');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      alert(copied ? 'Website link copied.' : 'Copy the website URL from your address bar.');
    }
  } catch (error) {
    if (error.name !== 'AbortError') {
      alert('Sharing is unavailable. Copy the website URL from your address bar.');
    }
  }
}

/* =========================================================
   SEARCH
========================================================= */

function normaliseSearch(value) {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g,'')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g,' ')
    .trim()
    .replace(/\s+/g,' ');
}

const SEARCH_ALIASES = {
  'maya ai':['myra ai','mayra ai'],
  'mayra ai':['myra ai'],
  'nosu ai':['no su ai'],
  'nuva ai':['nova ai']
};

function searchMatches(app, query) {
  const needle = normaliseSearch(query);
  if (!needle) return false;

  const fields = [
    app.name,
    app.description,
    ...(SEARCH_ALIASES[normaliseSearch(app.name)] || [])
  ].map(normaliseSearch);

  return fields.some(value =>
    value.includes(needle) ||
    needle.split(' ').every(word => value.includes(word))
  );
}

/* =========================================================
   AD PLACEMENTS
========================================================= */

function adSlot(id, extra = '') {
  const code = SITE_CONFIG.ADS.placements[id] || '';
  const collapse = !code && SITE_CONFIG.ADS.collapseWhenEmpty;
  const height = id === 'HOME_AD_TOP'
    ? ` style="--home-ad-top-height:${esc(SITE_CONFIG.ADS.topHeight)}"`
    : '';

  return `<div class="ad-slot ${extra}" id="${esc(id)}"${height}
    data-empty="${code ? 'filled' : (collapse ? 'collapse' : 'reserve')}"
    aria-label="Advertisement placement ${esc(id)}">
    ${code || `<span>${esc(id)} · Advertisement space reserved</span>`}
  </div>`;
}

function renderConfiguredAds() {
  document.querySelectorAll('.ad-slot').forEach(element => {
    const renderer = AD_RENDERERS[element.id];
    if (typeof renderer === 'function') {
      try {
        renderer(element);
      } catch (error) {
        console.error('Ad renderer failed:', element.id, error);
      }
    }
  });
}

/* =========================================================
   APPLICATION CARDS AND HOME PAGE
========================================================= */

function appCard(app) {
  return `<article class="app-card" data-app="${esc(app.id)}">
    <div class="app-logo">
      <span class="app-logo-text">${esc(app.name)}</span>
    </div>
    <p>${esc(app.description)}</p>
    <button class="download" type="button"
      onclick="go('#/app/${encodeURIComponent(app.id)}')">
      ⬇　Download
    </button>
  </article>`;
}

function appRows() {
  let output = '';

  for (let i = 0; i < APP_CONFIG.length; i += 2) {
    output += `<div class="apps-grid">${appCard(APP_CONFIG[i])}`;
    if (APP_CONFIG[i + 1]) output += appCard(APP_CONFIG[i + 1]);
    output += `</div>${adSlot('HOME_AD_0' + (i / 2 + 1))}`;
  }

  return output;
}

function home() {
  return `<section class="wrap hero">
    <div class="hero-content">
      <div class="eyebrow">Welcome to</div>
      <h1><span>XS</span> nepolion</h1>
      <h2>The Ultimate App Store Platform</h2>
      <div class="slogan">Discover　•　Download　•　Enjoy</div>
      <div class="actions">
        <button class="primary" onclick="go('#/apps')">Explore Apps ➜</button>
        <button class="secondary" onclick="go('#/about')">ⓘ Learn More</button>
      </div>
    </div>
    ${adSlot('HOME_AD_TOP','top-ad')}
  </section>

  <section class="wrap feature-strip neon">
    <div class="feature"><span class="ico">⬇</span><span><strong>Apps</strong><small>Discover &amp; Download</small></span></div>
    <div class="feature"><span class="ico">♧</span><span><strong>AI</strong><small>Play &amp; Explore</small></span></div>
    <div class="feature"><span class="ico">♟</span><span><strong>AI Tools</strong><small>Explore AI Power</small></span></div>
    <div class="feature"><span class="ico">◎</span><span><strong>One Place</strong><small>Everything Together</small></span></div>
  </section>

  <section class="wrap" id="appCollection">
    <div class="section-head">
      <h2><span class="star">★</span> Featured Apps</h2>
      <button class="viewall" onclick="go('#/apps')">View All Apps ➜</button>
    </div>
    ${appRows()}
  </section>

  <section class="wrap panels">
    <div class="panel">
      <h3>⚡ Latest Updates
        <button class="viewall" style="float:right;padding:5px 9px;font-size:12px"
          onclick="go('#/updates')">View All ➜</button>
      </h3>
      ${updatePreview()}
    </div>

    <div class="panel promo">
      <div>
        <h3>Download<br><span style="color:#ffe000">NEPOLION AI</span> App<br>on Your Device</h3>
        <button class="download" onclick="downloadPromo()">⬇ Download APK</button>
      </div>
      <div class="promo-art" aria-hidden="true">▣</div>
    </div>

    <div class="panel quick">
      <h3>🔗 Quick Links</h3>
      <a href="#/daily-key">▦ Daily Key <b>›</b></a>
      <a href="#/api-directory">▱ API Directory <b>›</b></a>
      <a href="#/privacy">✧ Privacy Policy <b>›</b></a>
      <a href="#/terms">✧ Terms &amp; Conditions <b>›</b></a>
      <a href="#/contact">✧ Contact Us <b>›</b></a>
    </div>
  </section>`;
}

function updatePreview() {
  if (!SITE_CONFIG.UPDATES.length) {
    return '<div class="empty">No updates have been configured yet.</div>';
  }

  return SITE_CONFIG.UPDATES.slice(0,3).map(update =>
    `<div class="update-row">
      <span class="update-icon">${esc(update.icon || '✦')}</span>
      <span>${esc(update.title)}
        <small>${esc(update.description || '')}${update.date ? ' · ' + esc(update.date) : ''}</small>
      </span>
    </div>`
  ).join('');
}

function downloadPromo() {
  if (SITE_CONFIG.PROMOTIONAL_APK_URL) {
    location.href = SITE_CONFIG.PROMOTIONAL_APK_URL;
  } else {
    alert('DOWNLOAD COMING SOON — no APK URL has been configured.');
  }
}

/* =========================================================
   APPLICATION DETAILS
========================================================= */

function back() {
  if (history.length > 1) history.back();
  else go('#/');
}

function detail(id) {
  const app = APP_CONFIG.find(item => item.id === id);
  if (!app) return notFound();

  const ready = !!(app.downloadUrl || app.updateUrl);
  const adPrefix = 'APP_DETAILS_' + app.id.replace(/-/g,'_') + '_AD_';
  const label = app.updateAvailable && app.updateUrl ? 'Update' : 'Download';

  return `<section class="wrap page">
    <button class="back" onclick="back()">← Back</button>
    <div class="detail">
      <div class="detail-logo"><h1 class="app-detail-wordmark">${esc(app.name)}</h1></div>
      <div>
        <p>${esc(app.description)}</p>
        <div class="status">${ready ? (app.updateAvailable ? 'UPDATE AVAILABLE' : 'DOWNLOAD AVAILABLE') : 'DOWNLOAD COMING SOON'}</div>
        <div class="detail-actions">
          <button class="download" onclick="downloadApp('${esc(app.id)}')">${ready ? label : 'Download'}</button>
          <button class="secondary" onclick="go('#/key/${encodeURIComponent(app.id)}')">Access Key</button>
        </div>
        <p class="status-line">
          ${app.currentVersion ? 'Current version: ' + esc(app.currentVersion) : ''}
          ${app.latestVersion ? ' · Latest: ' + esc(app.latestVersion) : ''}
        </p>
      </div>
    </div>
    ${adSlot(adPrefix + '01','page-ad')}
    ${adSlot(adPrefix + '02','page-ad')}
  </section>`;
}

function downloadApp(id) {
  const app = APP_CONFIG.find(item => item.id === id);
  const url = app && (app.updateAvailable && app.updateUrl ? app.updateUrl : app.downloadUrl);

  if (url) {
    location.href = url;
  } else {
    alert('DOWNLOAD COMING SOON — no verified download URL is configured for ' +
      (app ? app.name : 'this application') + '.');
  }
}

/* =========================================================
   ACCESS KEY PAGE
   Each app requests a key using its own appId.
========================================================= */

function keyPage(id) {
  const app = APP_CONFIG.find(item => item.id === id);
  if (!app) return notFound();

  return `<section class="wrap page">
    <button class="back" onclick="back()">← Back</button>

    <div class="keybox">
      <h1 class="key-wordmark">${esc(app.name)}</h1>
      <p>${esc(app.description)}</p>

      <div class="status-line" id="keyStatus" role="status" aria-live="polite">
        Ready to request an access key.
      </div>

      <button class="primary" id="getKeyButton"
        type="button" onclick="requestKey('${esc(app.id)}')">
        Get Access Key
      </button>

      <div id="keyResult"></div>

      <p class="status-line">
        This key is only for ${esc(app.name)}.
        A new key for this app invalidates its previous key.
      </p>
      <p class="status-line">
        Keys expire at midnight Bangladesh time (Asia/Dhaka).
      </p>
    </div>

    ${adSlot('APP_DETAILS_' + app.id.replace(/-/g,'_') + '_AD_01','page-ad')}
  </section>`;
}

function formatDhakaExpiry(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Expiry time unavailable';

  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dhaka',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).format(date) + ' (Bangladesh time)';
}

async function requestKey(id) {
  const app = APP_CONFIG.find(item => item.id === id);
  const status = $('#keyStatus');
  const button = $('#getKeyButton');
  const result = $('#keyResult');

  if (!app || !status || !button || !result) return;

  button.disabled = true;
  result.innerHTML = '';
  status.textContent = 'Requesting a new access key…';

  try {
    const response = await fetch(apiUrl(SITE_CONFIG.KEY_ENDPOINTS.issue), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      cache: 'no-store',
      body: JSON.stringify({ appId: app.id })
    });

    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error('The server did not return valid JSON. Check the Cloudflare deployment.');
    }

    if (!response.ok || data.success !== true || !data.key) {
      throw new Error(data.error || data.message || `Server error (${response.status}).`);
    }

    const key = String(data.key);
    const expiry = data.expiresAt ? formatDhakaExpiry(data.expiresAt) : 'Expiry time not provided';

    status.textContent = 'NEW ACCESS KEY CREATED';

    result.innerHTML = `
      <div class="key-value" id="issuedKey">${esc(key)}</div>
      <button class="secondary" id="copyKeyButton" type="button"
        onclick="copyIssuedKey()">Copy Access Key</button>
      <p class="status-line">Expires: ${esc(expiry)}</p>
      <p class="status-line">
        Your previous key for this app has been revoked by the server.
      </p>
    `;

  } catch (error) {
    console.error('Access key request failed:', error);
    status.textContent = 'KEY REQUEST FAILED: ' + error.message;
    result.innerHTML = `
      <p class="status-line">
        Please check that the Cloudflare Pages deployment is complete
        and the D1 binding named DB is connected to Production.
      </p>`;
  } finally {
    button.disabled = false;
  }
}

async function copyIssuedKey() {
  const element = $('#issuedKey');
  const status = $('#keyStatus');
  if (!element) return;

  const key = element.textContent.trim();

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(key);
    } else {
      const field = document.createElement('textarea');
      field.value = key;
      field.setAttribute('readonly','');
      field.style.position = 'fixed';
      field.style.left = '-9999px';
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      if (!copied) throw new Error('Clipboard copy failed');
    }

    if (status) status.textContent = 'ACCESS KEY COPIED SUCCESSFULLY';
  } catch (error) {
    if (status) status.textContent = 'Copy failed. Select the key and copy it manually.';
  }
}

/* =========================================================
   DAILY KEY DIRECTORY
========================================================= */

function daily() {
  return `<section class="wrap page">
    <button class="back" onclick="back()">← Back</button>
    <h1>Daily Access Key</h1>
    <p>
      Select an application to generate its own independent access key.
      A key issued for one application cannot be used for another application.
    </p>

    <div class="apps-grid">
      ${APP_CONFIG.map(app => `
        <article class="app-card" data-app="${esc(app.id)}">
          <div class="app-logo">
            <span class="app-logo-text">${esc(app.name)}</span>
          </div>
          <p>${esc(app.description)}</p>
          <button class="secondary" onclick="go('#/key/${encodeURIComponent(app.id)}')">
            Get Access Key
          </button>
          <button class="download" style="margin-top:7px"
            onclick="go('#/app/${encodeURIComponent(app.id)}')">
            App Details
          </button>
        </article>
      `).join('')}
    </div>
  </section>`;
}

/* =========================================================
   SOCIAL PAGES
========================================================= */

const SOCIAL_INFO = {
  telegram: {
    title:'XS NEPOLION on Telegram',
    description:'Join the official XS NEPOLION Telegram channel for updates, announcements and new releases.',
    button:'JOIN TELEGRAM CHANNEL',
    brand:'telegram'
  },
  tiktok: {
    title:'XS NEPOLION on TikTok',
    description:'Follow XS NEPOLION on TikTok for updates and new content.',
    button:'VISIT TIKTOK PROFILE',
    brand:'tiktok'
  },
  facebook: {
    title:'XS NEPOLION on Facebook',
    description:'Follow XS NEPOLION on Facebook for official updates, announcements and community news.',
    button:'VISIT FACEBOOK PROFILE',
    brand:'facebook'
  },
  youtube: {
    title:'XS NEPOLION on YouTube',
    description:'Subscribe to the official XS NEPOLION YouTube channel for videos, updates and announcements.',
    button:'VISIT YOUTUBE CHANNEL',
    brand:'youtube'
  }
};

function social(id) {
  const item = SOCIAL_INFO[id];
  if (!item) return notFound();

  const adPrefix = 'SOCIAL_' + id + '_AD_';
  const url = id === 'youtube'
    ? (SITE_CONFIG.YOUTUBE_CHANNEL_URL || SITE_CONFIG.SOCIAL_URLS.youtube)
    : SITE_CONFIG.SOCIAL_URLS[id];

  return `<section class="wrap page">
    <button class="back" onclick="back()">← Back</button>
    <div class="social-page">
      <img class="social-brand"
        src="https://cdn.simpleicons.org/${item.brand}/ffffff"
        alt="${item.brand} logo">
      <h1>${esc(item.title)}</h1>
      <p>${esc(item.description)}</p>
      ${url
        ? `<a class="primary" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(item.button)}</a>`
        : `<div class="status">SOCIAL DESTINATION NOT CONFIGURED</div>`}
    </div>
    ${adSlot(adPrefix + '01','page-ad')}
    ${adSlot(adPrefix + '02','page-ad')}
  </section>`;
}

/* =========================================================
   GENERAL PAGES AND ROUTING
========================================================= */

function listPage(title, body) {
  return `<section class="wrap page">
    <button class="back" onclick="back()">← Back</button>
    <h1>${title}</h1>
    ${body}
  </section>`;
}

function notFound() {
  return listPage(
    'Page not found',
    '<div class="empty">This page does not exist. <a href="#/">Return home</a>.</div>'
  );
}

function render() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\/?/,'').split('/').filter(Boolean);

  const moreMenu = $('#moreMenu');
  const moreButton = $('#moreButton');
  if (moreMenu) moreMenu.classList.add('hidden');
  if (moreButton) moreButton.setAttribute('aria-expanded','false');

  closeSidebar();

  const navHome = $('#nav-home');
  const navApps = $('#nav-apps');
  const navAI = $('#nav-ai');

  if (navHome) navHome.classList.toggle('active', parts.length === 0);
  if (navApps) navApps.classList.toggle('active', parts[0] === 'apps');
  if (navAI) navAI.classList.toggle('active', parts[0] === 'ai');

  const searchResults = $('#searchResults');
  const searchInput = $('#searchInput');
  if (searchResults) searchResults.classList.add('hidden');
  if (searchInput) searchInput.value = '';

  if (!parts.length) {
    main.innerHTML = home();

  } else if (parts[0] === 'app' && parts[1]) {
    main.innerHTML = detail(decodeURIComponent(parts[1]));

  } else if (parts[0] === 'key' && parts[1]) {
    main.innerHTML = keyPage(decodeURIComponent(parts[1]));

  } else if (parts[0] === 'daily-key') {
    main.innerHTML = daily();

  } else if (parts[0] === 'social' && parts[1]) {
    main.innerHTML = social(parts[1]);

  } else if (parts[0] === 'apps' || parts[0] === 'ai') {
    const list = parts[0] === 'ai'
      ? APP_CONFIG.filter(app => /ai|bot|gemini|chatgpt/i.test(app.name))
      : APP_CONFIG;

    main.innerHTML = listPage(
      parts[0] === 'ai' ? 'AI Applications' : 'All Applications',
      `<div class="apps-grid">${list.map(appCard).join('')}</div>
       ${list.length ? '' : '<div class="empty">No applications found.</div>'}`
    );

  } else if (parts[0] === 'ai-tools') {
    const list = APP_CONFIG.filter(app => /ai|bot|gemini|chatgpt|coding/i.test(app.name));
    main.innerHTML = listPage(
      'AI Tools',
      `<div class="apps-grid">${list.map(appCard).join('')}</div>`
    );

  } else if (parts[0] === 'popular') {
    main.innerHTML = listPage(
      'Popular Apps',
      '<div class="empty">Popularity metrics are not available yet. Browse all applications below.</div>' +
      '<div class="apps-grid">' + APP_CONFIG.map(appCard).join('') + '</div>'
    );

  } else if (parts[0] === 'new-releases' || parts[0] === 'updates') {
    const title = parts[0] === 'updates' ? 'Latest Updates' : 'New Releases';
    const body = SITE_CONFIG.UPDATES.length
      ? `<div class="updates-list">${SITE_CONFIG.UPDATES.map(update => `
          <div class="panel">
            <b>${esc(update.title)}</b>
            <p>${esc(update.description || '')}</p>
            ${update.date ? `<small>${esc(update.date)}</small>` : ''}
            ${update.url ? `<p><a href="${esc(update.url)}" target="_blank" rel="noopener noreferrer">View update →</a></p>` : ''}
          </div>`).join('')}</div>`
      : '<div class="empty">No updates have been configured yet.</div>';

    main.innerHTML = listPage(title, body);

  } else if (parts[0] === 'about') {
    main.innerHTML = listPage(
      'About XS NEPOLION',
      '<div class="empty">XS NEPOLION is a digital platform focused on applications, AI tools, technology and digital innovation. Discover applications, explore tools and stay informed about platform updates.</div>'
    );

  } else if (parts[0] === 'api-directory') {
    main.innerHTML = listPage(
      'API Directory',
      '<div class="empty">API directory entries have not been configured yet.</div>'
    );

  } else if (parts[0] === 'privacy') {
    main.innerHTML = listPage(
      'Privacy Policy',
      '<div class="empty">Add your approved privacy policy text here before publishing.</div>'
    );

  } else if (parts[0] === 'terms') {
    main.innerHTML = listPage(
      'Terms & Conditions',
      '<div class="empty">Add your approved terms and conditions here before publishing.</div>'
    );

  } else if (parts[0] === 'contact') {
    main.innerHTML = listPage(
      'Contact Us',
      '<div class="empty">Add your official contact details here before publishing.</div>'
    );

  } else if (parts[0] === 'profile') {
    main.innerHTML = listPage(
      'Profile',
      '<div class="empty">A profile requires account sign-in. Account service is not configured yet.</div>'
    );

  } else {
    main.innerHTML = notFound();
  }

  renderConfiguredAds();
}

/* =========================================================
   INITIALISE WEBSITE
========================================================= */

window.addEventListener('hashchange', render);
render();

/* =========================================================
   SEARCH EVENTS
========================================================= */

const searchInput = $('#searchInput');
const searchResults = $('#searchResults');

function showSearchResults(query) {
  if (!searchInput || !searchResults) return;

  const value = String(query || '').trim();
  const found = value ? APP_CONFIG.filter(app => searchMatches(app, value)) : [];

  if (!value) {
    searchResults.classList.add('hidden');
    searchResults.innerHTML = '';
    return;
  }

  searchResults.innerHTML = found.length
    ? found.map(app => `
        <a role="option" href="#/app/${encodeURIComponent(app.id)}"
          data-app-id="${esc(app.id)}">
          ${esc(app.name)}
          <small>${esc(app.description)}</small>
        </a>
      `).join('')
    : `<div class="no-results">No applications found for “${esc(value)}”.</div>`;

  searchResults.classList.remove('hidden');
}

if (searchInput && searchResults) {
  searchInput.addEventListener('input', event => {
    showSearchResults(event.target.value);
  });

  searchInput.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      searchResults.classList.add('hidden');
      searchInput.blur();
    }

    if (event.key === 'Enter') {
      event.preventDefault();

      const query = searchInput.value.trim();
      if (!query) return;

      const exact = APP_CONFIG.find(app =>
        normaliseSearch(app.name) === normaliseSearch(query)
      );

      const found = exact
        ? [exact]
        : APP_CONFIG.filter(app => searchMatches(app, query));

      if (found.length === 1) {
        go('#/app/' + encodeURIComponent(found[0].id));
        searchResults.classList.add('hidden');
      } else {
        go('#/apps');
        main.innerHTML = listPage(
          'Search results',
          found.length
            ? `<div class="apps-grid">${found.map(appCard).join('')}</div>`
            : `<div class="empty">No applications found for “${esc(query)}”.</div>`
        );
        searchResults.classList.add('hidden');
      }
    }
  });
}

/* =========================================================
   GLOBAL CLICK AND KEYBOARD EVENTS
========================================================= */

document.addEventListener('click', event => {
  if (!event.target.closest('.search-wrap') && searchResults) {
    searchResults.classList.add('hidden');
  }

  if (event.target.closest('.sidebar a')) {
    closeSidebar();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeSidebar();
});

/* =========================================================
   RESPONSIVE SIDEBAR
========================================================= */

const sidebarMedia = window.matchMedia(
  '(max-width:759px) and (orientation:portrait)'
);

function syncSidebarMode() {
  const side = $('#siteSidebar');
  if (!side) return;

  if (!sidebarMedia.matches) {
    closeSidebar();
    side.setAttribute('aria-hidden','false');
  } else if (!side.classList.contains('is-open')) {
    side.setAttribute('aria-hidden','true');
  }
}

if (sidebarMedia.addEventListener) {
  sidebarMedia.addEventListener('change', syncSidebarMode);
} else {
  sidebarMedia.addListener(syncSidebarMode);
}

syncSidebarMode();

/* =========================================================
   END XS-NEPOLION APP.JS
========================================================= */
