/* Shared UI Shell v2: Crisp Inline SVG Icon Library, Mobile-Safe Header, Global Search (Ctrl+K), Layman Guide Drawer & Multi-AI Modal */
window.NQ = window.NQ || {};

window.NQ.ICONS = {
  trendUp: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>',
  search:  '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',
  info:    '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>',
  sun:     '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>',
  spark:   '<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z"></path>',
  close:   '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',
  clock:   '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
  globe:   '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
  bolt:    '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
  trophy:  '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>',
  shield:  '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
  upload:  '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',
  star:    '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',
  chart:   '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
  pin:     '<path d="M12 17v5"></path><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"></path>',
  check:   '<polyline points="20 6 9 17 4 12"></polyline>',
  layers:  '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>'
};

window.NQ.icon = function(name, cls='') {
  const path = window.NQ.ICONS[name] || window.NQ.ICONS.info;
  return `<svg class="nq-ico ${cls}" viewBox="0 0 24 24">${path}</svg>`;
};

window.NQ.initCommonUI = function(activePage) {
  if (localStorage.getItem('nq_theme') === 'light') document.body.classList.add('light-theme');

  const pulse = window.NQ.MARKET_PULSE;
  const cfg = window.NQ.getAIConfig();
  const aiLabel = cfg.provider === 'local' ? 'Local AI' : (window.NQ.AI_PROVIDERS[cfg.provider]?.name.split(' ')[0] || 'AI');
  const ico = window.NQ.icon;

  const pages = [
    { id:'index',       href:'index.html',       label:'Daily Picks (DSA)' },
    { id:'analyzer',    href:'analyzer.html',    label:'Deep Analyzer' },
    { id:'watchlist',   href:'watchlist.html',   label:'Watchlist' },
    { id:'compounders', href:'compounders.html', label:'Long-Term Wealth' },
    { id:'ipo',         href:'ipo.html',         label:'IPO Intel' },
    { id:'patterns',    href:'patterns.html',    label:'34 Patterns' },
    { id:'audit',       href:'audit.html',       label:'AI Audit & Log' },
    { id:'risk',        href:'risk.html',        label:'Risk Sizing' }
  ];

  const shellHtml = `
    <div class="ticker-bar" id="liveTickerBar">
      <span class="ticker-pill"><span class="live-dot"></span> ${pulse.date}</span>
      <span class="ticker-pill">NIFTY 50: <span>${pulse.nifty.val}</span> <span class="${pulse.nifty.up?'text-green':'text-red'}">${pulse.nifty.chg}</span></span>
      <span class="ticker-pill">SENSEX: <span>${pulse.sensex.val}</span> <span class="${pulse.sensex.up?'text-green':'text-red'}">${pulse.sensex.chg}</span></span>
      <span class="ticker-pill">BRENT OIL: <span>${pulse.brent.val}</span> <span class="text-blue">${pulse.brent.chg}</span></span>
      <span class="ticker-pill">MCX GOLD: <span>${pulse.gold.val}</span> <span class="text-green">${pulse.gold.chg}</span></span>
      <span class="ticker-pill">USD/INR: <span>${pulse.usdinr.val}</span></span>
    </div>

    <header class="site-header">
      <div class="header-row-1">
        <a href="index.html" class="brand-wrap">
          <div class="brand-logo">${ico('trendUp','nq-ico-lg')}</div>
          <div style="min-width:0">
            <div class="brand-title">Nexus Quant <span class="brand-badge">v6 EYE</span></div>
            <div class="brand-sub">Modular Local Terminal</div>
          </div>
        </a>
        <div class="header-actions">
          <button class="hdr-btn ai-pill" id="btnOpenAI">${ico('spark','nq-ico-sm')} ${aiLabel}</button>
          <button class="hdr-btn icon-only" id="btnOpenGuide" title="Simple English Guide">${ico('info','nq-ico-sm')}</button>
          <button class="hdr-btn icon-only" id="btnToggleTheme" title="Switch Theme">${ico('sun','nq-ico-sm')}</button>
        </div>
      </div>
      <nav class="header-nav">
        ${pages.map(p => `<a class="nav-link ${p.id===activePage?'active':''}" href="${p.href}">${p.label}</a>`).join('')}
      </nav>
    </header>

    <div class="safety-banner" id="safetyBannerWrap">
      <div class="safety-box" id="safetyBannerBox">
        <span id="safetyBannerText">Checking live NSE/BSE feed... Always verify live price on your broker before placing orders.</span>
        <span class="badge badge-gold" id="safetyModeBadge">SYNCING</span>
      </div>
    </div>
    <div class="search-shell">
      <div class="search-box">
        <span class="text-gold">${ico('search')}</span>
        <input id="globalSearchInput" type="text" placeholder="Search NSE/BSE stock (e.g. MAZDOCK, HAL, RELIANCE, Drager)..." autocomplete="off">
        <span class="kbd-hint">Ctrl+K</span>
        <button class="btn-gold" id="globalSearchGo">Analyze</button>
      </div>
      <div class="search-dropdown" id="globalSearchDropdown"></div>
    </div>

    <!-- Layman Guide Drawer -->
    <div class="drawer-panel" id="laymanDrawer">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <strong style="font-size:16px;display:flex;align-items:center;gap:6px">${ico('info')} Simple English Market Guide</strong>
        <button class="btn-ghost" id="btnCloseGuide">${ico('close','nq-ico-sm')} Close</button>
      </div>
      <div id="laymanGuideBody"></div>
    </div>

    <!-- Multi-AI Settings Modal -->
    <div class="overlay" id="aiModalOverlay">
      <div class="modal-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <strong style="font-size:16px;display:flex;align-items:center;gap:6px">${ico('spark')} Multi-AI Copilot & API Setup</strong>
          <button class="btn-ghost" id="btnCloseAI">${ico('close','nq-ico-sm')}</button>
        </div>
        <p class="small text-muted" style="margin-bottom:12px">Use Built-in Local AI offline, connect Local Ollama (e.g. Qwen3), or plug in any cloud AI API key (saved strictly in your browser).</p>
        <label class="xs text-muted">SELECT AI PROVIDER</label>
        <select id="aiProviderSel" class="select-input" style="width:100%;margin:6px 0 12px">
          ${Object.entries(window.NQ.AI_PROVIDERS).map(([k,v]) => `<option value="${k}" ${cfg.provider===k?'selected':''}>${v.name}</option>`).join('')}
        </select>
        <label class="xs text-muted">API KEY (Leave blank for Local AI / Ollama)</label>
        <input id="aiKeyInput" type="password" class="text-input" style="width:100%;margin:6px 0 12px" value="${cfg.apiKey||''}" placeholder="Paste API key here...">
        <label class="xs text-muted">MODEL NAME (Optional override)</label>
        <input id="aiModelInput" type="text" class="text-input" style="width:100%;margin:6px 0 14px" value="${cfg.model||''}" placeholder="e.g. gemini-2.5-flash / qwen3:8b / claude-3-5-sonnet-latest">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn-gold" id="btnSaveAI">Save AI Settings</button>
          <button class="btn-ghost" id="btnHowApiKey">${ico('info','nq-ico-sm')} How to get API key?</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('app-shell').innerHTML = shellHtml;

  document.getElementById('btnToggleTheme').addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    localStorage.setItem('nq_theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
  });

  window.NQ.openGuide = function(focusKey) {
    const body = document.getElementById('laymanGuideBody');
    body.innerHTML = window.NQ.LAYMAN_GUIDE.map(item => `
      <div class="card" style="${item.key===focusKey?'border-color:var(--gold);background:var(--gold-soft)':''}">
        <div style="font-weight:700;margin-bottom:6px;color:var(--gold)">${item.title}</div>
        <div class="small" style="white-space:pre-line">${item.body}</div>
      </div>
    `).join('');
    document.getElementById('laymanDrawer').classList.add('open');
  };
  document.getElementById('btnOpenGuide').addEventListener('click', () => window.NQ.openGuide());
  document.getElementById('btnCloseGuide').addEventListener('click', () => document.getElementById('laymanDrawer').classList.remove('open'));

  document.getElementById('btnOpenAI').addEventListener('click', () => document.getElementById('aiModalOverlay').classList.add('open'));
  document.getElementById('btnCloseAI').addEventListener('click', () => document.getElementById('aiModalOverlay').classList.remove('open'));
  document.getElementById('btnHowApiKey').addEventListener('click', () => {
    document.getElementById('aiModalOverlay').classList.remove('open');
    window.NQ.openGuide('apikey');
  });
  document.getElementById('btnSaveAI').addEventListener('click', () => {
    window.NQ.saveAIConfig({
      provider: document.getElementById('aiProviderSel').value,
      apiKey: document.getElementById('aiKeyInput').value.trim(),
      model: document.getElementById('aiModelInput').value.trim()
    });
    location.reload();
  });

  // Global Search + Ctrl+K / Cmd+K shortcut
  const stocks = window.NQ.getStocks();
  const index = window.NQ.buildSearchIndex(stocks);
  const input = document.getElementById('globalSearchInput');
  const dd = document.getElementById('globalSearchDropdown');

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      input.focus();
      input.select();
    }
  });

  function goToStock(sym) {
    if (!sym) return;
    window.NQ.addRecentSearch(sym);
    window.location.href = `analyzer.html?symbol=${encodeURIComponent(sym.toUpperCase())}`;
  }

  function renderDropdown() {
    const q = input.value.trim();
    if (!q) { dd.classList.remove('open'); return; }
    const ql = q.toLowerCase();
    let html = '';

    const pvtMatch = Object.entries(window.NQ.PRIVATE_PARENT_MAP).find(([k]) => ql.includes(k)) || (ql.includes('pvt') || ql.includes('private') ? ['pvt', { note:'Private Limited (Pvt Ltd) companies are NOT listed on NSE/BSE, so everyday investors cannot buy their shares directly. Explore listed Indian sector peers below.', peers:['RELIANCE','TCS','HDFCBANK','APOLLOHOSP'] }] : null);
    if (pvtMatch) {
      const info = pvtMatch[1];
      html += `<div class="search-item" style="background:var(--gold-soft);cursor:default;display:block">
        <div class="xs text-gold" style="font-weight:800">PRIVATE COMPANY DETECTED</div>
        <div class="xs" style="margin:4px 0 6px">${info.note}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${info.peers.map(p => `<button class="pill" data-pick="${p}">${p}</button>`).join('')}
        </div>
      </div>`;
    }

    const hits = index.find(q);
    hits.forEach(s => {
      html += `<div class="search-item" data-pick="${s.symbol}">
        <div><strong>${s.symbol}</strong> <span class="xs text-muted">${s.name}</span><div class="xs text-muted">${s.cap} • ${s.sector}</div></div>
        <div style="text-align:right"><strong>₹${s.price}</strong><div class="xs text-gold">NSE/BSE</div></div>
      </div>`;
    });

    html += `<div class="search-item" data-pick="${q.toUpperCase().replace(/\s+/g,'')}">
      <div>Deep Analyze custom NSE/BSE ticker: <strong>${q.toUpperCase()}</strong></div>
      <span class="badge badge-gold">Run AI</span>
    </div>`;

    dd.innerHTML = html;
    dd.classList.add('open');
  }

  input.addEventListener('input', renderDropdown);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') goToStock(input.value.trim().split(/\s+/)[0]); });
  document.getElementById('globalSearchGo').addEventListener('click', () => goToStock(input.value.trim().split(/\s+/)[0]));
  dd.addEventListener('click', e => {
    const el = e.target.closest('[data-pick]');
    if (el) goToStock(el.getAttribute('data-pick'));
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-shell')) dd.classList.remove('open');
  });

  document.addEventListener('click', e => {
    const info = e.target.closest('[data-guide]');
    if (info) window.NQ.openGuide(info.getAttribute('data-guide'));
  });

  // Inject SEBI / Risk Disclaimer Footer
  if (!document.getElementById('nqDisclaimerFooter')) {
    const ft = document.createElement('footer');
    ft.id = 'nqDisclaimerFooter';
    ft.className = 'site-footer';
    ft.innerHTML = '<strong>Risk Disclaimer:</strong> NexusQuant is an educational & analytical decision-support tool, not a SEBI-registered investment advisor. Stock market investments are subject to market risk. Always cross-verify live prices, corporate actions, and Stop Loss levels on your broker terminal (Zerodha, Groww, Upstox, Angel One, etc.) before placing any real trade.';
    document.body.appendChild(ft);
  }

  // Auto-sync live Macro Ticker (/api/macro)
  window.NQ.setSafetyStatus = function(isLive, msg) {
    const box = document.getElementById('safetyBannerBox');
    const txt = document.getElementById('safetyBannerText');
    const bdg = document.getElementById('safetyModeBadge');
    if (!box || !txt || !bdg) return;
    box.classList.toggle('live-ok', !!isLive);
    txt.textContent = msg;
    bdg.className = 'badge ' + (isLive ? 'badge-green' : 'badge-gold');
    bdg.textContent = isLive ? 'LIVE NSE/BSE' : 'OFFLINE SNAPSHOT';
  };

  if (window.NQ.fetchLiveMacro) {
    window.NQ.fetchLiveMacro().then(m => {
      if (m && (m.nifty || m.sensex)) {
        const bar = document.getElementById('liveTickerBar');
        const fmt = (obj, pre='') => obj ? `${pre}${obj.price.toLocaleString('en-IN')} <span class="${obj.chgPct>=0?'text-green':'text-red'}">${obj.chgPct>=0?'+':''}${obj.chgPct}%</span>` : '--';
        if (bar) {
          bar.innerHTML = `
            <span class="ticker-pill"><span class="live-dot"></span> LIVE FEED</span>
            <span class="ticker-pill">NIFTY 50: ${fmt(m.nifty)}</span>
            <span class="ticker-pill">SENSEX: ${fmt(m.sensex)}</span>
            <span class="ticker-pill">BRENT: ${fmt(m.brent,'$')}</span>
            <span class="ticker-pill">GOLD: ${fmt(m.gold,'$')}</span>
            <span class="ticker-pill">USD/INR: ${fmt(m.usdinr,'₹')}</span>
            <span class="ticker-pill">NVDA: ${fmt(m.nvda,'$')}</span>
          `;
        }
        window.NQ.setSafetyStatus(true, 'All-in-One Live Mode Active: Real-time NSE/BSE Price, Technicals, Financials & News are loaded directly inside NexusQuant.');
      } else {
        window.NQ.setSafetyStatus(false, 'Offline Snapshot Mode (no Worker connection). Prices are Dec 2026 baseline snapshots — verify live price on your broker before trading.');
      }
    });
  } else {
    window.NQ.setSafetyStatus(false, 'Offline Snapshot Mode — verify live price on your broker before trading.');
  }
};
