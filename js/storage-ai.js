/* Local Persistence: Real Search History, Watchlist, All-Horizon Auto-Save Audit Log, Self-Learning & Multi-AI */
window.NQ = window.NQ || {};

window.NQ.todayISO = function() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
};

// Real Search History (Replaces hard-coded stock buttons)
window.NQ.getRecentSearches = function() {
  try { return JSON.parse(localStorage.getItem('nq_recent_searches') || '[]'); } catch { return []; }
};
window.NQ.addRecentSearch = function(symbol) {
  if (!symbol) return;
  const sym = symbol.toUpperCase();
  const list = window.NQ.getRecentSearches().filter(x => x !== sym);
  list.unshift(sym);
  localStorage.setItem('nq_recent_searches', JSON.stringify(list.slice(0, 10)));
};
window.NQ.clearRecentSearches = function() {
  localStorage.removeItem('nq_recent_searches');
};

// Local Watchlist
window.NQ.getWatchlist = function() {
  try { return JSON.parse(localStorage.getItem('nq_watchlist') || '[]'); } catch { return []; }
};
window.NQ.toggleWatchlist = function(symbol) {
  const sym = symbol.toUpperCase();
  let list = window.NQ.getWatchlist();
  if (list.includes(sym)) list = list.filter(x => x !== sym);
  else list.unshift(sym);
  localStorage.setItem('nq_watchlist', JSON.stringify(list));
  return list.includes(sym);
};

// All-Horizon Recommendation Journal & Auto-Save
window.NQ.getAuditLog = function() {
  try { return JSON.parse(localStorage.getItem('nq_audit_log_v2') || '{}'); } catch { return {}; }
};
window.NQ.saveAuditLog = function(log) {
  localStorage.setItem('nq_audit_log_v2', JSON.stringify(log));
};

window.NQ.logRecommendation = function(plan, source='Manual') {
  const date = window.NQ.todayISO();
  const log = window.NQ.getAuditLog();
  if (!log[date]) log[date] = [];
  const exists = log[date].some(e => e.symbol === plan.stock.symbol && e.horizonId === plan.horizon.id && e.algoId === plan.algo.id);
  if (exists) return false;
  log[date].push({
    id: Date.now() + '_' + Math.random().toString(36).slice(2,6),
    date,
    symbol: plan.stock.symbol,
    name: plan.stock.name,
    horizonId: plan.horizon.id,
    horizonLabel: plan.horizon.label,
    days: plan.horizon.days,
    algoId: plan.algo.id,
    algoName: plan.algo.short,
    pattern: plan.stock.pattern,
    score: plan.score,
    verdict: plan.verdict,
    entry: plan.stock.price,
    sl: plan.sl,
    t1: plan.t1,
    t2: plan.t2,
    status: 'OPEN',
    exitPrice: null,
    pnlPct: null,
    source
  });
  window.NQ.saveAuditLog(log);
  return true;
};

window.NQ.autoSaveDailySnapshot = function(stocks) {
  const date = window.NQ.todayISO();
  const log = window.NQ.getAuditLog();
  if (log[date] && log[date].some(e => e.source === 'Auto-Daily')) return;
  const horizonsToSnap = ['intraday', 'swing', 'short', 'long'];
  horizonsToSnap.forEach(hzId => {
    const hz = window.NQ.HORIZONS[hzId];
    const ranked = window.NQ.rankStocksDSA(stocks, { algoId: hz.defaultAlgo, horizonId: hzId, topK: 2 });
    ranked.results.forEach(plan => window.NQ.logRecommendation(plan, 'Auto-Daily'));
  });
};

window.NQ.gradeEntry = function(date, entryId, status, customExit) {
  const log = window.NQ.getAuditLog();
  const list = log[date] || [];
  const item = list.find(e => e.id === entryId);
  if (!item) return;
  item.status = status;
  if (status === 'HIT_T1') item.exitPrice = item.t1;
  else if (status === 'HIT_T2') item.exitPrice = item.t2;
  else if (status === 'HIT_SL') item.exitPrice = item.sl;
  else if (customExit) item.exitPrice = parseFloat(customExit);
  if (item.exitPrice) {
    item.pnlPct = +(((item.exitPrice - item.entry) / item.entry) * 100).toFixed(2);
  }
  window.NQ.saveAuditLog(log);
};

// Self-Learning Engine: boosts winning patterns/algos/horizons & penalizes weak ones
window.NQ.getLearningStats = function() {
  const log = window.NQ.getAuditLog();
  const all = Object.values(log).flat();
  const closed = all.filter(e => e.status !== 'OPEN');
  const wins = closed.filter(e => e.status === 'HIT_T1' || e.status === 'HIT_T2' || (e.pnlPct && e.pnlPct > 0));
  const byHorizon = {};
  const byPattern = {};
  const byAlgo = {};
  closed.forEach(e => {
    const isWin = (e.status === 'HIT_T1' || e.status === 'HIT_T2' || (e.pnlPct && e.pnlPct > 0)) ? 1 : 0;
    [ [byHorizon, e.horizonId], [byPattern, e.pattern], [byAlgo, e.algoId] ].forEach(([map, k]) => {
      if (!map[k]) map[k] = { wins: 0, total: 0 };
      map[k].total++;
      map[k].wins += isWin;
    });
  });
  return { total: all.length, closed: closed.length, wins: wins.length, winRate: closed.length ? Math.round((wins.length/closed.length)*100) : null, byHorizon, byPattern, byAlgo };
};

window.NQ.getLearningAdjustment = function(pattern, algoId, horizonId) {
  const stats = window.NQ.getLearningStats();
  let adj = 0;
  [ [stats.byPattern[pattern], 3], [stats.byAlgo[algoId], 2], [stats.byHorizon[horizonId], 2] ].forEach(([bucket, weight]) => {
    if (bucket && bucket.total >= 2) {
      const rate = bucket.wins / bucket.total;
      if (rate >= 0.65) adj += weight;
      else if (rate <= 0.35) adj -= weight;
    }
  });
  return adj;
};

// Multi-AI Provider Settings & Caller
window.NQ.getAIConfig = function() {
  try {
    return JSON.parse(localStorage.getItem('nq_ai_config') || '{"provider":"local","apiKey":"","model":""}');
  } catch { return { provider:'local', apiKey:'', model:'' }; }
};
window.NQ.saveAIConfig = function(cfg) {
  localStorage.setItem('nq_ai_config', JSON.stringify(cfg));
};

window.NQ.askAI = async function(promptText, contextSummary) {
  const cfg = window.NQ.getAIConfig();
  const stats = window.NQ.getLearningStats();
  const pastSummary = `Past Audit History: ${stats.total} logged calls, ${stats.closed} graded, Win Rate: ${stats.winRate === null ? 'Not graded yet' : stats.winRate + '%'}.`;

  if (cfg.provider === 'local' || (cfg.provider !== 'ollama' && !cfg.apiKey)) {
    return `[Local AI Offline Analysis]\n${pastSummary}\n\n${contextSummary}\n\nKey Actionable Takeaway: Stick strictly to the Stop Loss for your chosen investment horizon, cross-check Global Drivers (Brent Crude, NVDA, US Yields) before entry, and grade your closed calls in the AI Audit tab so the DSA engine keeps learning your best setups.`;
  }

  const fullPrompt = `You are NexusQuant AI, an Indian NSE/BSE stock analyst explaining in clear, simple English.\n${pastSummary}\nContext:\n${contextSummary}\nUser Question: ${promptText}`;

  try {
    if (cfg.provider === 'gemini') {
      const model = cfg.model || 'gemini-2.5-flash';
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: fullPrompt }] }] })
      });
      const data = await res.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || ('API Error: ' + JSON.stringify(data.error || data));
    }
    if (cfg.provider === 'anthropic') {
      const model = cfg.model || 'claude-3-5-sonnet-latest';
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': cfg.apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model, max_tokens: 800, messages: [{ role: 'user', content: fullPrompt }] })
      });
      const data = await res.json();
      return data?.content?.[0]?.text || ('API Error: ' + JSON.stringify(data.error || data));
    }
    if (cfg.provider === 'ollama') {
      const model = cfg.model || 'qwen3:8b';
      const res = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, prompt: fullPrompt, stream: false })
      });
      const data = await res.json();
      return data?.response || ('Ollama Error: ' + JSON.stringify(data));
    }
    const endpointMap = {
      openai: 'https://api.openai.com/v1/chat/completions',
      groq: 'https://api.groq.com/openai/v1/chat/completions',
      openrouter: 'https://openrouter.ai/api/v1/chat/completions'
    };
    const model = cfg.model || window.NQ.AI_PROVIDERS[cfg.provider].model;
    const res = await fetch(endpointMap[cfg.provider], {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + cfg.apiKey },
      body: JSON.stringify({ model, messages: [{ role: 'user', content: fullPrompt }] })
    });
    const data = await res.json();
    return data?.choices?.[0]?.message?.content || ('API Error: ' + JSON.stringify(data.error || data));
  } catch (err) {
    return `Connection Error (${cfg.provider}): ${err.message}. Check your API key or internet connection.`;
  }
};

window.NQ.exportAuditCSV = function() {
  const log = window.NQ.getAuditLog();
  const rows = Object.values(log).flat();
  const header = ['Date','Symbol','Horizon','Algo','Pattern','Score','Verdict','Entry','StopLoss','Target1','Target2','Status','ExitPrice','PnLPct','Source'];
  const lines = [header.join(',')];
  rows.forEach(r => {
    lines.push([r.date, r.symbol, `"${r.horizonLabel}"`, r.algoName, `"${r.pattern}"`, r.score, `"${r.verdict}"`, r.entry, r.sl, r.t1, r.t2, r.status, r.exitPrice ?? '', r.pnlPct ?? '', r.source].join(','));
  });
  return lines.join('\n');
};
window.NQ.importAuditJSON = function(jsonText) {
  const data = JSON.parse(jsonText);
  if (typeof data !== 'object' || data === null) throw new Error('Invalid JSON format');
  const existing = window.NQ.getAuditLog();
  let added = 0;
  Object.keys(data).forEach(date => {
    if (!Array.isArray(data[date])) return;
    if (!existing[date]) existing[date] = [];
    const seen = new Set(existing[date].map(x => x.id));
    data[date].forEach(item => {
      if (item.id && !seen.has(item.id)) { existing[date].push(item); added++; }
    });
  });
  window.NQ.saveAuditLog(existing);
  return added;
};
