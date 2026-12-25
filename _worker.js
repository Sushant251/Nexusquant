/**
 * NexusQuant v6 Cloudflare Worker (_worker.js)
 * Complete All-in-One Live Backend:
 *  - /api/quote?symbol=SWIGGY        -> Live NSE/BSE Price, 35-day OHLC Candles, Wilder RSI-14, VolX-20, DMA-20/50, ATR-14, Pivots, Candle Pattern
 *  - /api/fundamentals?symbol=SWIGGY -> Live P/E, ROE, EPS, Profit Margin, Debt/Equity, Analyst Target & Consensus, Real 4-Quarter P&L
 *  - /api/news?symbol=SWIGGY         -> Live Google News India RSS Headlines with Auto-Sentiment Tagging
 *  - /api/quotes?symbols=...         -> Batch Live NSE/BSE Quotes
 *  - /api/macro                      -> Live NIFTY 50, SENSEX, Brent Oil, Gold, USD/INR, NVDA
 */

let cachedYahooAuth = { cookie: '', crumb: '', ts: 0 };

async function getYahooAuth() {
  if (cachedYahooAuth.crumb && (Date.now() - cachedYahooAuth.ts) < 1800000) {
    return cachedYahooAuth;
  }
  try {
    const r1 = await fetch('https://fc.yahoo.com', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const setCookie = r1.headers.get('set-cookie') || '';
    const cookie = setCookie.split(';')[0];
    if (!cookie) return null;

    const r2 = await fetch('https://query1.finance.yahoo.com/v1/test/getcrumb', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Cookie': cookie
      }
    });
    if (!r2.ok) return null;
    const crumb = (await r2.text()).trim();
    if (crumb) {
      cachedYahooAuth = { cookie, crumb, ts: Date.now() };
      return cachedYahooAuth;
    }
  } catch {}
  return null;
}

async function fetchYahooFundamentals(ticker) {
  const auth = await getYahooAuth();
  if (!auth) return null;
  const modules = 'financialData,defaultKeyStatistics,summaryDetail,incomeStatementHistoryQuarterly';
  const url = `https://query2.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(ticker)}?modules=${modules}&crumb=${encodeURIComponent(auth.crumb)}`;
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Cookie': auth.cookie
      }
    });
    if (!res.ok) return null;
    const data = await res.json();
    const r = data?.quoteSummary?.result?.[0];
    if (!r) return null;

    const fd = r.financialData || {};
    const ks = r.defaultKeyStatistics || {};
    const sd = r.summaryDetail || {};
    const qStmts = r.incomeStatementHistoryQuarterly?.incomeStatementHistory || [];

    const pe = sd.trailingPE?.raw ? +sd.trailingPE.raw.toFixed(1) : (sd.forwardPE?.raw ? +sd.forwardPE.raw.toFixed(1) : null);
    const roe = fd.returnOnEquity?.raw != null ? +(fd.returnOnEquity.raw * 100).toFixed(1) : null;
    const eps = ks.trailingEps?.raw != null ? +ks.trailingEps.raw.toFixed(2) : null;
    const profitMargin = fd.profitMargins?.raw != null ? +(fd.profitMargins.raw * 100).toFixed(1) : null;
    const revGrowth = fd.revenueGrowth?.raw != null ? +(fd.revenueGrowth.raw * 100).toFixed(1) : null;
    const debtToEquity = fd.debtToEquity?.raw != null ? +(fd.debtToEquity.raw / 100).toFixed(2) : null;
    const targetMean = fd.targetMeanPrice?.raw ? +fd.targetMeanPrice.raw.toFixed(2) : null;
    const recKey = fd.recommendationKey ? fd.recommendationKey.toUpperCase().replace('_', ' ') : null;
    const analystCount = fd.numberOfAnalystOpinions?.raw || 0;

    // Convert quarterly income statements into ₹ Crore (1 Cr = 1e7)
    const quarters = qStmts.slice(0, 4).reverse().map(st => {
      const rev = st.totalRevenue?.raw ? Math.round(st.totalRevenue.raw / 1e7) : 0;
      const pat = st.netIncome?.raw != null ? Math.round(st.netIncome.raw / 1e7) : 0;
      const margin = rev > 0 ? ((pat / rev) * 100).toFixed(1) + '%' : 'N/A';
      const dt = st.endDate?.fmt || 'Qtr';
      return {
        q: dt.slice(0, 7),
        rev,
        pat,
        margin,
        status: pat < 0 ? 'Loss' : pat > 0 ? 'Profit' : 'Flat'
      };
    });

    const isLossMaking = (eps != null && eps < 0) || (profitMargin != null && profitMargin < 0) || (quarters.length && quarters[quarters.length - 1].pat < 0);

    return {
      symbol: ticker.replace(/\.(NS|BO)$/i, ''),
      pe, roe, eps, profitMargin, revGrowth, debtToEquity,
      targetMean, recKey, analystCount, isLossMaking,
      quarters,
      live: true,
      updatedAt: new Date().toISOString()
    };
  } catch { return null; }
}

async function fetchLiveNews(symbol) {
  const q = encodeURIComponent(`${symbol} share price OR stock India NSE`);
  const url = `https://news.google.com/rss/search?q=${q}&hl=en-IN&gl=IN&ceid=IN:en`;
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NexusQuant/6.0)' }
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;
    while ((match = itemRegex.exec(xml)) !== null && items.length < 5) {
      const block = match[1];
      const titleM = block.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>|<title>(.*?)<\/title>/);
      const dateM = block.match(/<pubDate>(.*?)<\/pubDate>/);
      const rawTitle = (titleM ? (titleM[1] || titleM[2]) : '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
      if (!rawTitle) continue;
      const lower = rawTitle.toLowerCase();
      let tag = 'NEUTRAL';
      if (/surge|jump|rally|profit|beat|buy|upgrade|order|win|high|gain|rise|bullish|record/.test(lower)) tag = 'BULLISH';
      else if (/fall|drop|loss|crash|sell|downgrade|slump|decline|weak|bearish|plunge|miss|warning/.test(lower)) tag = 'BEARISH';
      const pub = dateM ? dateM[1].slice(0, 16) : '';
      items.push({ tag, text: rawTitle, date: pub });
    }
    return items;
  } catch { return []; }
}

function calcWilderRSI(closes, period = 14) {
  if (!closes || closes.length <= period) return 50;
  let gains = 0, losses = 0;
  for (let i = 1; i <= period; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff >= 0) gains += diff; else losses -= diff;
  }
  let avgGain = gains / period;
  let avgLoss = losses / period;
  for (let i = period + 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    const g = diff > 0 ? diff : 0;
    const l = diff < 0 ? -diff : 0;
    avgGain = ((avgGain * (period - 1)) + g) / period;
    avgLoss = ((avgLoss * (period - 1)) + l) / period;
  }
  if (avgLoss === 0) return 95;
  const rs = avgGain / avgLoss;
  return +(100 - (100 / (1 + rs))).toFixed(1);
}

function calcSMA(values, period) {
  if (!values || values.length < period) return null;
  let sum = 0;
  for (let i = values.length - period; i < values.length; i++) sum += values[i];
  return +(sum / period).toFixed(2);
}

function calcATRPct(candles, period = 14) {
  if (!candles || candles.length <= period) return 2.2;
  let trSum = 0;
  const start = candles.length - period;
  for (let i = start; i < candles.length; i++) {
    const c = candles[i];
    const prevClose = candles[i - 1].close;
    const tr = Math.max(c.high - c.low, Math.abs(c.high - prevClose), Math.abs(c.low - prevClose));
    trSum += tr;
  }
  const atr = trSum / period;
  const lastClose = candles[candles.length - 1].close || 1;
  return +((atr / lastClose) * 100).toFixed(2);
}

function detectLiveCandle(candles) {
  if (!candles || candles.length < 3) return 'Consolidation';
  const c = candles[candles.length - 1];
  const p = candles[candles.length - 2];
  const p2 = candles[candles.length - 3];
  const body = Math.abs(c.close - c.open);
  const range = Math.max(0.01, c.high - c.low);
  const upperWick = c.high - Math.max(c.open, c.close);
  const lowerWick = Math.min(c.open, c.close) - c.low;
  const bull = c.close > c.open;
  const pBull = p.close > p.open;

  if (bull && !pBull && c.close >= p.open && c.open <= p.close && body > Math.abs(p.close - p.open)) return 'Bullish Engulfing';
  if (!bull && pBull && c.open >= p.close && c.close <= p.open && body > Math.abs(p.close - p.open)) return 'Bearish Engulfing';
  if (lowerWick > body * 2 && upperWick < body * 0.5 && body / range > 0.1) return 'Hammer';
  if (upperWick > body * 2 && lowerWick < body * 0.5 && body / range > 0.1) return 'Shooting Star';
  if (bull && body / range >= 0.78) return 'Marubozu Green';
  if (!bull && body / range >= 0.78) return 'Bearish Marubozu';
  if (body / range <= 0.12) return 'Dragonfly Doji';
  if (p2.close < p2.open && Math.abs(p.close - p.open) < (p.high - p.low) * 0.35 && bull && c.close > (p2.open + p2.close) / 2) return 'Morning Star';
  if (p2.close > p2.open && Math.abs(p.close - p.open) < (p.high - p.low) * 0.35 && !bull && c.close < (p2.open + p2.close) / 2) return 'Evening Star';
  return bull ? 'Bullish Momentum' : 'Pullback / Consolidation';
}

function detectLiveChartTrend(price, dma20, dma50, high52w) {
  if (dma20 && dma50) {
    if (price > dma20 && dma20 > dma50) {
      if (high52w && price >= high52w * 0.94) return '52W Breakout / VCP';
      return 'Golden Uptrend';
    }
    if (price <= dma20 && price >= dma50) return 'Mean Reversion Pullback';
    if (price < dma20 && dma20 < dma50) return 'Downtrend / Caution';
  }
  return 'Range Consolidation';
}

async function fetchYahooChart(ticker, range = '6mo') {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?range=${range}&interval=1d`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
  });
  if (!res.ok) return null;
  const data = await res.json();
  const result = data?.chart?.result?.[0];
  if (!result || !result.meta?.regularMarketPrice) return null;

  const meta = result.meta;
  const ts = result.timestamp || [];
  const q = result.indicators?.quote?.[0] || {};
  const candles = [];
  for (let i = 0; i < ts.length; i++) {
    if (q.open?.[i] != null && q.close?.[i] != null && q.high?.[i] != null && q.low?.[i] != null) {
      candles.push({
        t: ts[i],
        open: +q.open[i].toFixed(2),
        high: +q.high[i].toFixed(2),
        low: +q.low[i].toFixed(2),
        close: +q.close[i].toFixed(2),
        vol: q.volume?.[i] || 0
      });
    }
  }

  const closes = candles.map(c => c.close);
  const vols = candles.map(c => c.vol).filter(v => v > 0);
  const price = +meta.regularMarketPrice.toFixed(2);
  const prevClose = +(meta.chartPreviousClose || meta.previousClose || (closes.length > 1 ? closes[closes.length - 2] : price)).toFixed(2);
  const chgPct = prevClose ? +(((price - prevClose) / prevClose) * 100).toFixed(2) : 0;

  const rsi = calcWilderRSI(closes, 14);
  const dma20 = calcSMA(closes, 20);
  const dma50 = calcSMA(closes, 50);
  const atrPct = calcATRPct(candles, 14);
  const avgVol20 = vols.length >= 20 ? vols.slice(-20).reduce((a, b) => a + b, 0) / 20 : (vols.length ? vols.reduce((a, b) => a + b, 0) / vols.length : 1);
  const latestVol = meta.regularMarketVolume || (vols.length ? vols[vols.length - 1] : 0);
  const volX = avgVol20 > 0 ? +Math.max(0.2, Math.min(8, latestVol / avgVol20)).toFixed(2) : 1.0;

  const lastC = candles.length >= 2 ? candles[candles.length - 2] : candles[candles.length - 1];
  const pp = lastC ? +((lastC.high + lastC.low + lastC.close) / 3).toFixed(2) : price;
  const s1 = lastC ? +((2 * pp) - lastC.high).toFixed(2) : +(price * 0.98).toFixed(2);
  const r1 = lastC ? +((2 * pp) - lastC.low).toFixed(2) : +(price * 1.02).toFixed(2);

  const high52w = meta.fiftyTwoWeekHigh ? +meta.fiftyTwoWeekHigh.toFixed(2) : null;
  const low52w = meta.fiftyTwoWeekLow ? +meta.fiftyTwoWeekLow.toFixed(2) : null;

  return {
    symbol: ticker.replace(/\.(NS|BO)$/i, ''),
    exchange: ticker.endsWith('.BO') ? 'BSE' : 'NSE',
    price, prevClose, chgPct, rsi, volX, dma20, dma50, atrPct,
    pivots: { pp, s1, r1 },
    candle: detectLiveCandle(candles),
    pattern: detectLiveChartTrend(price, dma20, dma50, high52w),
    high52w, low52w, volume: latestVol,
    candles: candles.slice(-35),
    live: true,
    updatedAt: new Date().toISOString()
  };
}

async function resolveIndianQuote(rawSym) {
  const sym = rawSym.toUpperCase().replace(/[^A-Z0-9&-]/g, '');
  if (!sym) return null;
  let quote = await fetchYahooChart(`${sym}.NS`, '6mo');
  if (!quote) quote = await fetchYahooChart(`${sym}.BO`, '6mo');
  return quote;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'public, max-age=30'
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS_HEADERS });

    if (url.pathname === '/api/quote') {
      const sym = url.searchParams.get('symbol') || '';
      const quote = await resolveIndianQuote(sym);
      if (!quote) return new Response(JSON.stringify({ error: 'Symbol not found on NSE/BSE', live: false }), { status: 404, headers: CORS_HEADERS });
      return new Response(JSON.stringify(quote), { headers: CORS_HEADERS });
    }

    if (url.pathname === '/api/fundamentals') {
      const raw = (url.searchParams.get('symbol') || '').toUpperCase().replace(/[^A-Z0-9&-]/g, '');
      let fund = await fetchYahooFundamentals(`${raw}.NS`);
      if (!fund) fund = await fetchYahooFundamentals(`${raw}.BO`);
      if (!fund) return new Response(JSON.stringify({ live: false }), { status: 404, headers: CORS_HEADERS });
      return new Response(JSON.stringify(fund), { headers: CORS_HEADERS });
    }

    if (url.pathname === '/api/news') {
      const raw = (url.searchParams.get('symbol') || '').toUpperCase().replace(/[^A-Z0-9&-]/g, '');
      const items = await fetchLiveNews(raw);
      return new Response(JSON.stringify({ symbol: raw, items, live: items.length > 0 }), { headers: CORS_HEADERS });
    }

    if (url.pathname === '/api/quotes') {
      const syms = (url.searchParams.get('symbols') || '').split(',').map(s => s.trim()).filter(Boolean).slice(0, 24);
      const out = {};
      await Promise.all(syms.map(async s => {
        const q = await resolveIndianQuote(s);
        if (q) {
          out[q.symbol] = {
            price: q.price, chgPct: q.chgPct, rsi: q.rsi, volX: q.volX,
            dma20: q.dma20, dma50: q.dma50, atrPct: q.atrPct,
            pattern: q.pattern, candle: q.candle, exchange: q.exchange,
            updatedAt: q.updatedAt, live: true
          };
        }
      }));
      return new Response(JSON.stringify({ quotes: out, live: true, updatedAt: new Date().toISOString() }), { headers: CORS_HEADERS });
    }

    if (url.pathname === '/api/macro') {
      const tickers = { nifty: '^NSEI', sensex: '^BSESN', brent: 'BZ=F', gold: 'GC=F', usdinr: 'INR=X', nvda: 'NVDA', us10y: '^TNX', aapl: 'AAPL' };
      const out = {};
      await Promise.all(Object.entries(tickers).map(async ([k, tk]) => {
        const q = await fetchYahooChart(tk, '5d');
        if (q) out[k] = { price: q.price, chgPct: q.chgPct, live: true };
      }));
      return new Response(JSON.stringify({ macro: out, live: true, updatedAt: new Date().toISOString() }), { headers: CORS_HEADERS });
    }

    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('NexusQuant v6 All-in-One Worker Active.', { status: 200 });
  }
};
