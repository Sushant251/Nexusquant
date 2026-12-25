/* NexusQuant v5 Live NSE/BSE & Global Macro Client (Real Technicals + Auto-Sync + Offline Guard) */
window.NQ = window.NQ || {};

window.NQ.getApiBase = function() {
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    return localStorage.getItem('nq_worker_url') || '';
  }
  return localStorage.getItem('nq_worker_url') || '';
};

window.NQ.getManualPrice = function(sym) {
  try {
    const map = JSON.parse(localStorage.getItem('nq_manual_prices') || '{}');
    return map[sym.toUpperCase()] || null;
  } catch { return null; }
};

window.NQ.setManualPrice = function(sym, price) {
  try {
    const map = JSON.parse(localStorage.getItem('nq_manual_prices') || '{}');
    if (price && price > 0) map[sym.toUpperCase()] = +parseFloat(price).toFixed(2);
    else delete map[sym.toUpperCase()];
    localStorage.setItem('nq_manual_prices', JSON.stringify(map));
  } catch {}
};

window.NQ.fetchLiveQuote = async function(symbol) {
  const sym = (symbol || '').toUpperCase().trim();
  if (!sym) return null;
  const cacheKey = 'nq_v5_live_' + sym;
  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
    if (cached && (Date.now() - cached._ts) < 45000) return cached;
  } catch {}

  const base = window.NQ.getApiBase();
  if (!base && location.protocol === 'file:') return null;

  try {
    const res = await fetch(`${base}/api/quote?symbol=${encodeURIComponent(sym)}`);
    if (!res.ok) return null;
    const data = await res.json();
    if (data && data.live && data.price) {
      data._ts = Date.now();
      try { sessionStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
      return data;
    }
  } catch {}
  return null;
};

window.NQ.fetchBatchQuotes = async function(symbols) {
  const base = window.NQ.getApiBase();
  if (!base && location.protocol === 'file:') return null;
  try {
    const res = await fetch(`${base}/api/quotes?symbols=${encodeURIComponent(symbols.join(','))}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data?.quotes || null;
  } catch { return null; }
};

window.NQ.fetchLiveMacro = async function() {
  const cacheKey = 'nq_v5_macro';
  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
    if (cached && (Date.now() - cached._ts) < 60000) return cached.macro;
  } catch {}
  const base = window.NQ.getApiBase();
  if (!base && location.protocol === 'file:') return null;
  try {
    const res = await fetch(`${base}/api/macro`);
    if (!res.ok) return null;
    const data = await res.json();
    if (data && data.live && data.macro) {
      try { sessionStorage.setItem(cacheKey, JSON.stringify({ macro: data.macro, _ts: Date.now() })); } catch {}
      return data.macro;
    }
  } catch {}
  return null;
};

window.NQ.applyLiveQuoteToStock = function(stock, q) {
  if (!stock || !q || !q.live) return stock;
  stock.price = q.price;
  stock.chgPct = q.chgPct;
  if (q.rsi != null) stock.rsi = q.rsi;
  if (q.volX != null) stock.volX = q.volX;
  if (q.dma20 != null) stock.dma20 = q.dma20;
  if (q.dma50 != null) stock.dma50 = q.dma50;
  if (q.atrPct != null) stock.atrPct = q.atrPct;
  if (q.pattern) stock.pattern = q.pattern;
  if (q.candle) stock.candle = q.candle;
  if (q.pivots) stock.pivots = q.pivots;
  stock.liveExchange = q.exchange || 'NSE';
  stock.isLive = true;
  stock.updatedAt = q.updatedAt;
  return stock;
};

window.NQ.fetchLiveFundamentals = async function(symbol) {
  const sym = (symbol || '').toUpperCase().trim();
  if (!sym) return null;
  const cacheKey = 'nq_v6_fund_' + sym;
  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
    if (cached && (Date.now() - cached._ts) < 300000) return cached;
  } catch {}
  const base = window.NQ.getApiBase();
  if (!base && location.protocol === 'file:') return null;
  try {
    const res = await fetch(`${base}/api/fundamentals?symbol=${encodeURIComponent(sym)}`);
    if (!res.ok) return null;
    const data = await res.json();
    if (data && data.live) {
      data._ts = Date.now();
      try { sessionStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
      return data;
    }
  } catch {}
  return null;
};

window.NQ.fetchLiveNews = async function(symbol) {
  const sym = (symbol || '').toUpperCase().trim();
  if (!sym) return null;
  const cacheKey = 'nq_v6_news_' + sym;
  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
    if (cached && (Date.now() - cached._ts) < 300000) return cached.items;
  } catch {}
  const base = window.NQ.getApiBase();
  if (!base && location.protocol === 'file:') return null;
  try {
    const res = await fetch(`${base}/api/news?symbol=${encodeURIComponent(sym)}`);
    if (!res.ok) return null;
    const data = await res.json();
    if (data && data.live && Array.isArray(data.items)) {
      try { sessionStorage.setItem(cacheKey, JSON.stringify({ items: data.items, _ts: Date.now() })); } catch {}
      return data.items;
    }
  } catch {}
  return null;
};
