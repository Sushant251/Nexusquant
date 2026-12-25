/* High-Speed DSA Engine: StockTrie O(L) + BinaryMaxHeap O(N log K) + Horizon & Global Influence Scorer */
window.NQ = window.NQ || {};

class StockTrie {
  constructor() { this.root = { c: {}, items: [] }; }
  insert(key, stock) {
    let node = this.root;
    const clean = key.toLowerCase();
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (!node.c[ch]) node.c[ch] = { c: {}, items: [] };
      node = node.c[ch];
      if (node.items.length < 15 && !node.items.includes(stock)) node.items.push(stock);
    }
  }
  search(prefix) {
    let node = this.root;
    const clean = prefix.toLowerCase().trim();
    for (let i = 0; i < clean.length; i++) {
      if (!node.c[clean[i]]) return [];
      node = node.c[clean[i]];
    }
    return node.items;
  }
}

class BinaryMaxHeap {
  constructor(cmp) { this.a = []; this.cmp = cmp; }
  push(v) {
    this.a.push(v);
    let i = this.a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(this.a[i], this.a[p]) <= 0) break;
      [this.a[i], this.a[p]] = [this.a[p], this.a[i]];
      i = p;
    }
  }
  pop() {
    if (!this.a.length) return null;
    const top = this.a[0];
    const last = this.a.pop();
    if (this.a.length) {
      this.a[0] = last;
      let i = 0;
      const n = this.a.length;
      while (true) {
        let l = i * 2 + 1, r = l + 1, best = i;
        if (l < n && this.cmp(this.a[l], this.a[best]) > 0) best = l;
        if (r < n && this.cmp(this.a[r], this.a[best]) > 0) best = r;
        if (best === i) break;
        [this.a[i], this.a[best]] = [this.a[best], this.a[i]];
        i = best;
      }
    }
    return top;
  }
}

window.NQ.getGlobalImpactForStock = function(stock) {
  const drivers = window.NQ.GLOBAL_DRIVERS || [];
  let delta = 0;
  const matched = [];
  drivers.forEach(d => {
    if (d.boostSymbols.includes(stock.symbol) || d.boostSectors.includes(stock.sector)) {
      delta += 4;
      matched.push({ driver: d, effect: 'TAILWIND', pts: '+4' });
    } else if (d.dragSymbols.includes(stock.symbol)) {
      delta -= 4;
      matched.push({ driver: d, effect: 'HEADWIND', pts: '-4' });
    }
  });
  return { delta, matched };
};

window.NQ.computeTradePlan = function(stock, algoId, horizonId) {
  const algo = window.NQ.ALGOS[algoId] || window.NQ.ALGOS.simons;
  const hz = window.NQ.HORIZONS[horizonId] || window.NQ.HORIZONS.short;
  const learningBias = window.NQ.getLearningAdjustment ? window.NQ.getLearningAdjustment(stock.pattern, algo.id, hz.id) : 0;
  const globalInfo = window.NQ.getGlobalImpactForStock(stock);

  // Fundamental score (0-100)
  const peScore = stock.pe <= 20 ? 92 : stock.pe <= 35 ? 80 : stock.pe <= 60 ? 68 : 56;
  const roeScore = Math.min(96, 48 + stock.roe * 1.4);
  const growthScore = Math.min(98, 55 + stock.qGrowth * 1.2);
  let fundScore = (peScore * 0.3 + roeScore * 0.35 + growthScore * 0.35);
  if (stock.isLossMaking) fundScore = Math.max(20, fundScore - 28);

  // Technical score (0-100)
  const rsiScore = (stock.rsi >= 52 && stock.rsi <= 67) ? 92 : (stock.rsi >= 45 && stock.rsi <= 72) ? 78 : 62;
  const volScore = Math.min(96, 52 + stock.volX * 20);
  let trendAdj = 0;
  if (stock.dma20 && stock.dma50) {
    if (stock.price > stock.dma20 && stock.dma20 > stock.dma50) trendAdj = 6;
    else if (stock.price < stock.dma20 && stock.dma20 < stock.dma50) trendAdj = -10;
  }
  const techScore = Math.max(25, Math.min(98, (rsiScore * 0.5 + volScore * 0.5) + trendAdj));

  // Macro / Global score
  const macroScore = Math.max(40, Math.min(98, 72 + globalInfo.delta * 3));

  // Timeframe-specific bonus so each Recommendation Type surfaces best-fit NSE/BSE stocks
  let horizonFit = 0;
  if (hz.id === 'intraday') {
    horizonFit = (stock.volX >= 1.9 ? 10 : stock.volX >= 1.6 ? 5 : -4) + (stock.rsi >= 58 && stock.rsi <= 68 ? 5 : 0);
  } else if (hz.id === 'shortest' || hz.id === 'swing') {
    horizonFit = (stock.rsi >= 54 && stock.rsi <= 66 ? 7 : -2) + (stock.volX >= 1.7 ? 5 : 0);
  } else if (hz.id === 'breakout') {
    const isBreakPat = /VCP|Breakout|Cup|Flag|Triangle/i.test(stock.pattern);
    horizonFit = (isBreakPat ? 9 : -3) + (stock.volX >= 1.8 ? 6 : 0);
  } else if (hz.id === 'short') {
    horizonFit = (stock.qGrowth >= 22 ? 8 : stock.qGrowth >= 15 ? 4 : -2) + (globalInfo.delta > 0 ? 4 : 0);
  } else if (hz.id === 'mid') {
    horizonFit = (stock.qGrowth >= 24 ? 10 : stock.qGrowth >= 16 ? 5 : -3) + (stock.roe >= 20 ? 5 : 0);
  } else if (hz.id === 'long') {
    horizonFit = (stock.roe >= 24 ? 10 : stock.roe >= 16 ? 5 : -4) + (stock.pe <= 35 ? 7 : stock.pe > 75 ? -6 : 0) + (stock.cap === 'NIFTY 50' ? 4 : 0);
  }

  // Combined Algo + Horizon Fit + Learning score
  let score = Math.round(
    fundScore * algo.weightFund +
    techScore * algo.weightTech +
    macroScore * algo.weightMacro +
    horizonFit +
    learningBias
  );
  score = Math.max(42, Math.min(99, score));

  // Volatility-aware (ATR-adaptive) Entry, Stop Loss & Targets when live ATR% is available
  const p = stock.price;
  const atrScale = stock.atrPct ? Math.max(0.75, Math.min(1.55, stock.atrPct / 2.2)) : 1.0;
  const adjSlPct = +(hz.slPct * atrScale).toFixed(4);
  const adjT1Pct = +(hz.t1Pct * atrScale).toFixed(4);
  const adjT2Pct = +(hz.t2Pct * atrScale).toFixed(4);

  const entryLow = +(p * (1 - adjSlPct * 0.25)).toFixed(2);
  const entryHigh = +(p * (1 + adjSlPct * 0.15)).toFixed(2);
  const sl = +(p * (1 - adjSlPct)).toFixed(2);
  const t1 = +(p * (1 + adjT1Pct)).toFixed(2);
  const t2 = +(p * (1 + adjT2Pct)).toFixed(2);
  const rr = +((t1 - p) / Math.max(0.1, p - sl)).toFixed(2);

  let verdict = 'HOLD / WATCH';
  let verdictCls = 'badge-gold';
  if (score >= 82) { verdict = 'STRONG BUY'; verdictCls = 'badge-green'; }
  else if (score >= 73) { verdict = 'ACCUMULATE'; verdictCls = 'badge-blue'; }
  else if (score < 58) { verdict = 'AVOID / WAIT'; verdictCls = 'badge-red'; }

  const plainEnglish = `${algo.name} scores ${stock.symbol} at ${score}/100 for ${hz.label} (${hz.days}). ` +
    `Buy near ₹${entryLow}–₹${entryHigh}, keep a strict Stop Loss at ₹${sl} (-${(adjSlPct*100).toFixed(1)}%), ` +
    `book partial profit at T1 ₹${t1} (+${(adjT1Pct*100).toFixed(1)}%) and trail for T2 ₹${t2} (+${(adjT2Pct*100).toFixed(1)}%). ` +
    (globalInfo.matched.length ? `Global cue: ${globalInfo.matched[0].driver.symbol} is a ${globalInfo.matched[0].effect.toLowerCase()}.` : 'Driven primarily by domestic NSE/BSE momentum.');

  return {
    stock, algo, horizon: hz, score, verdict, verdictCls,
    entryLow, entryHigh, sl, t1, t2, rr,
    slPct: +(adjSlPct * 100).toFixed(1),
    t1Pct: +(adjT1Pct * 100).toFixed(1),
    t2Pct: +(adjT2Pct * 100).toFixed(1),
    globalInfo, learningBias, plainEnglish
  };
};

window.NQ.rankStocksDSA = function(stocks, { algoId='simons', horizonId='short', cap='All', sector='All', driverId='All', sortBy='score', topK=12 }) {
  const t0 = performance.now();
  const driver = driverId !== 'All' ? (window.NQ.GLOBAL_DRIVERS || []).find(d => d.id === driverId) : null;

  const filtered = stocks.filter(s => {
    if (cap !== 'All' && s.cap !== cap) return false;
    if (sector !== 'All' && s.sector !== sector) return false;
    if (driver && !driver.boostSymbols.includes(s.symbol) && !driver.boostSectors.includes(s.sector) && !driver.dragSymbols.includes(s.symbol)) return false;
    return true;
  });

  const cmp = (a, b) => {
    if (sortBy === 'growth') return a.stock.qGrowth - b.stock.qGrowth;
    if (sortBy === 'roe') return a.stock.roe - b.stock.roe;
    if (sortBy === 'vol') return a.stock.volX - b.stock.volX;
    return a.score - b.score;
  };

  const heap = new BinaryMaxHeap(cmp);
  for (let i = 0; i < filtered.length; i++) {
    heap.push(window.NQ.computeTradePlan(filtered[i], algoId, horizonId));
  }
  const results = [];
  while (results.length < topK) {
    const item = heap.pop();
    if (!item) break;
    results.push(item);
  }
  const elapsed = +(performance.now() - t0).toFixed(2);
  return { results, scanned: filtered.length, elapsed };
};

window.NQ.buildSearchIndex = function(stocks) {
  const trie = new StockTrie();
  stocks.forEach(s => {
    trie.insert(s.symbol, s);
    s.name.split(/\s+/).forEach(w => { if (w.length > 1) trie.insert(w, s); });
  });
  return {
    find(query) {
      const q = (query || '').trim().toLowerCase();
      if (!q) return [];
      const exact = trie.search(q);
      if (exact.length >= 6) return exact.slice(0, 10);
      const seen = new Set(exact.map(s => s.symbol));
      const fuzzy = stocks.filter(s =>
        !seen.has(s.symbol) &&
        (s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q) || s.sector.toLowerCase().includes(q))
      );
      return exact.concat(fuzzy).slice(0, 10);
    }
  };
};
