/* NexusQuant Metadata: Investment Horizons, 8 Algos, 34 Patterns, IPOs, Layman Guide, AI Providers */
window.NQ = window.NQ || {};

window.NQ.HORIZONS = {
  intraday: {
    id: 'intraday',
    label: 'Intraday',
    short: 'Intraday (Same Day)',
    days: 'Same Day (9:15 AM – 3:15 PM)',
    slPct: 0.012,
    t1Pct: 0.022,
    t2Pct: 0.038,
    defaultAlgo: 'hft',
    desc: 'Buy and exit on the same trading day. Tight Stop Loss to protect capital.'
  },
  shortest: {
    id: 'shortest',
    label: 'Shortest-Term (1D–1M)',
    short: 'Shortest (1D–1M)',
    days: '1 Day – 30 Days',
    slPct: 0.032,
    t1Pct: 0.068,
    t2Pct: 0.115,
    defaultAlgo: 'simons',
    desc: 'Quick momentum capture over a few days to 4 weeks.'
  },
  swing: {
    id: 'swing',
    label: 'Swing (5–20 Days)',
    short: 'Swing (5–20D)',
    days: '5 – 20 Trading Days',
    slPct: 0.038,
    t1Pct: 0.085,
    t2Pct: 0.14,
    defaultAlgo: 'livermore',
    desc: 'Ride one clean chart wave from support to resistance.'
  },
  breakout: {
    id: 'breakout',
    label: 'Breakout (1–6 Weeks)',
    short: 'Breakout (1–6W)',
    days: '1 – 6 Weeks',
    slPct: 0.048,
    t1Pct: 0.11,
    t2Pct: 0.19,
    defaultAlgo: 'minervini',
    desc: 'Enter right as price breaks above a multi-week ceiling with high volume.'
  },
  short: {
    id: 'short',
    label: 'Short-Term (1M–6M)',
    short: 'Short-Term (1–6M)',
    days: '1 – 6 Months',
    slPct: 0.065,
    t1Pct: 0.15,
    t2Pct: 0.26,
    defaultAlgo: 'canslim',
    desc: 'Capture 1–2 quarterly earnings cycles and sector tailwinds.'
  },
  mid: {
    id: 'mid',
    label: 'Mid-Term (6M–1Y)',
    short: 'Mid-Term (6M–1Y)',
    days: '6 – 12 Months',
    slPct: 0.10,
    t1Pct: 0.24,
    t2Pct: 0.42,
    defaultAlgo: 'lynch',
    desc: 'Hold through business expansion, order-book execution, and re-rating.'
  },
  long: {
    id: 'long',
    label: 'Long-Term (1 Year+)',
    short: 'Long-Term (1Y+)',
    days: '1 – 5+ Years',
    slPct: 0.16,
    t1Pct: 0.40,
    t2Pct: 0.85,
    defaultAlgo: 'buffett',
    desc: 'Wealth compounding in high-ROE market leaders with durable moats.'
  }
};

window.NQ.ALGOS = {
  buffett:   { id:'buffett',   name:'Warren Buffett Value',   short:'Buffett',   style:'Value & Moat',       winRate:78, weightFund:0.65, weightTech:0.20, weightMacro:0.15 },
  hft:       { id:'hft',       name:'HFT Order-Flow',         short:'HFT Flow',  style:'Speed & Volume',     winRate:71, weightFund:0.10, weightTech:0.75, weightMacro:0.15 },
  simons:    { id:'simons',    name:'Jim Simons Quant',       short:'Simons',    style:'Statistical Edge',   winRate:76, weightFund:0.25, weightTech:0.55, weightMacro:0.20 },
  lynch:     { id:'lynch',     name:'Peter Lynch GARP',       short:'Lynch',     style:'Growth at Fair PE',  winRate:74, weightFund:0.55, weightTech:0.25, weightMacro:0.20 },
  minervini: { id:'minervini', name:'Minervini SEPA',         short:'Minervini', style:'VCP Breakout',       winRate:73, weightFund:0.25, weightTech:0.60, weightMacro:0.15 },
  canslim:   { id:'canslim',   name:"O'Neil CANSLIM",         short:'CANSLIM',   style:'Earnings Leaders',   winRate:75, weightFund:0.45, weightTech:0.40, weightMacro:0.15 },
  dalio:     { id:'dalio',     name:'Dalio Risk-Parity',      short:'Dalio',     style:'Macro & Stability',  winRate:72, weightFund:0.40, weightTech:0.20, weightMacro:0.40 },
  livermore: { id:'livermore', name:'Livermore Pivot',        short:'Livermore', style:'Pivotal Breakouts',  winRate:69, weightFund:0.15, weightTech:0.70, weightMacro:0.15 }
};

window.NQ.PATTERNS = [
  { name:'Cup & Handle', type:'Chart', bias:'Bullish', win:'78%', desc:'Price forms a rounded U-cup then a tiny dip (handle) before exploding upward.', rule:'Buy above handle high; SL below handle low.' },
  { name:'Volatility Contraction (VCP)', type:'Chart', bias:'Bullish', win:'81%', desc:'Price swings get tighter and tighter as sellers dry up before a breakout.', rule:'Enter on volume surge >1.5x average.' },
  { name:'Ascending Triangle', type:'Chart', bias:'Bullish', win:'75%', desc:'Flat ceiling with rising lows—buyers are getting more aggressive each dip.', rule:'Buy breakout above flat resistance.' },
  { name:'Bull Flag', type:'Chart', bias:'Bullish', win:'76%', desc:'Sharp rally (pole) followed by a neat sideways pause before the next leg up.', rule:'Buy upper flag breakout; SL below flag.' },
  { name:'Inverse Head & Shoulders', type:'Chart', bias:'Bullish', win:'79%', desc:'Three dips where the middle dip is deepest, signaling a major trend reversal up.', rule:'Buy neckline breakout with volume.' },
  { name:'Double Bottom (W)', type:'Chart', bias:'Bullish', win:'74%', desc:'Stock tests the same floor twice and refuses to break lower.', rule:'Buy above middle peak; SL below floor.' },
  { name:'Triple Bottom', type:'Chart', bias:'Bullish', win:'77%', desc:'Three solid bounces off strong institutional support.', rule:'Buy breakout above range top.' },
  { name:'Falling Wedge', type:'Chart', bias:'Bullish', win:'72%', desc:'Downward sloping channel getting narrower—selling pressure is fading.', rule:'Buy upper trendline breakout.' },
  { name:'Symmetrical Triangle', type:'Chart', bias:'Neutral', win:'68%', desc:'Coiling spring—wait for direction of the high-volume breakout.', rule:'Follow breakout candle direction.' },
  { name:'Darvas Box Breakout', type:'Chart', bias:'Bullish', win:'74%', desc:'Stock climbs into a new box range and breaks the top ceiling.', rule:'Buy top of box; SL at bottom of box.' },
  { name:'Rounding Bottom (Saucer)', type:'Chart', bias:'Bullish', win:'75%', desc:'Slow, steady shift from downtrend to long-term institutional accumulation.', rule:'Accumulate on higher lows.' },
  { name:'Golden Cross (50/200 DMA)', type:'Chart', bias:'Bullish', win:'73%', desc:'50-day average crosses above 200-day average—classic long-term bull signal.', rule:'Hold for mid/long-term trend.' },
  { name:'Head & Shoulders Top', type:'Chart', bias:'Bearish', win:'76%', desc:'Middle peak higher than two side peaks—warns of trend reversal down.', rule:'Exit or avoid if neckline breaks.' },
  { name:'Double Top (M)', type:'Chart', bias:'Bearish', win:'73%', desc:'Price fails twice at the same ceiling—buyers are exhausted.', rule:'Book profit on neckline break.' },
  { name:'Descending Triangle', type:'Chart', bias:'Bearish', win:'71%', desc:'Flat floor with lower highs—sellers pushing down harder.', rule:'Wait for floor hold or exit on break.' },
  { name:'Rising Wedge', type:'Chart', bias:'Bearish', win:'70%', desc:'Upward drift losing steam—often snaps downward.', rule:'Tighten trailing Stop Loss.' },
  { name:'Bear Flag', type:'Chart', bias:'Bearish', win:'72%', desc:'Sharp drop followed by weak bounce before another leg down.', rule:'Avoid catching falling knife.' },
  { name:'Rectangle Consolidation', type:'Chart', bias:'Neutral', win:'70%', desc:'Sideways box between clear floor and ceiling.', rule:'Buy floor or breakout above ceiling.' },
  { name:'Gap & Go Breakout', type:'Chart', bias:'Bullish', win:'71%', desc:'Opens significantly higher on news/earnings and holds opening range.', rule:'Buy above first 15-min high.' },
  { name:'Mean Reversion Pullback', type:'Chart', bias:'Bullish', win:'74%', desc:'Strong uptrend stock pulls back gently to its 20-day moving average.', rule:'Buy bounce off 20 EMA.' },
  { name:'Bullish Engulfing', type:'Candlestick', bias:'Bullish', win:'72%', desc:'Big green candle completely swallows the prior red candle.', rule:'Confirm with next candle high.' },
  { name:'Hammer', type:'Candlestick', bias:'Bullish', win:'71%', desc:'Long lower wick shows buyers stepped in strongly at the bottom.', rule:'Buy above hammer high.' },
  { name:'Morning Star', type:'Candlestick', bias:'Bullish', win:'75%', desc:'3-candle reversal: red candle, tiny indecision candle, big green candle.', rule:'Strong bottom signal.' },
  { name:'Piercing Line', type:'Candlestick', bias:'Bullish', win:'69%', desc:'Green candle opens low and closes more than halfway into prior red candle.', rule:'Enter with SL at candle low.' },
  { name:'Three White Soldiers', type:'Candlestick', bias:'Bullish', win:'76%', desc:'Three consecutive strong green candles showing steady buying.', rule:'Buy minor pullback.' },
  { name:'Dragonfly Doji', type:'Candlestick', bias:'Bullish', win:'68%', desc:'T-shaped candle at support showing total rejection of lower prices.', rule:'Wait for green follow-through.' },
  { name:'Bullish Harami', type:'Candlestick', bias:'Bullish', win:'67%', desc:'Small green candle tucked inside a large red candle—selling slowed down.', rule:'Confirm on break above mother bar.' },
  { name:'Marubozu Green', type:'Candlestick', bias:'Bullish', win:'74%', desc:'Full green body with almost no wicks—buyers dominated open to close.', rule:'Momentum continuation.' },
  { name:'Inverted Hammer', type:'Candlestick', bias:'Bullish', win:'66%', desc:'Buyers tested higher prices at the bottom of a downtrend.', rule:'Needs next-day green confirmation.' },
  { name:'Tweezer Bottom', type:'Candlestick', bias:'Bullish', win:'70%', desc:'Two back-to-back candles hit the exact same low and bounce.', rule:'SL just below shared low.' },
  { name:'Shooting Star', type:'Candlestick', bias:'Bearish', win:'71%', desc:'Long upper wick at a top—buyers tried to push up and got rejected.', rule:'Book partial profits.' },
  { name:'Bearish Engulfing', type:'Candlestick', bias:'Bearish', win:'73%', desc:'Large red candle completely covers the previous green candle.', rule:'Tighten Stop Loss.' },
  { name:'Evening Star', type:'Candlestick', bias:'Bearish', win:'75%', desc:'3-candle top reversal warning that an uptrend is ending.', rule:'Exit swing trades.' },
  { name:'Dark Cloud Cover', type:'Candlestick', bias:'Bearish', win:'69%', desc:'Red candle opens higher then closes deep into prior green candle.', rule:'Avoid fresh longs.' }
];

window.NQ.IPOS = [
  { name:'Baanganga Gold & Diamonds', sector:'Jewellery & Retail', priceBand:'₹210–₹224', gmp:'+18%', sub:'SEBI Approved', verdict:'APPLY (Listing Gain)', plan:'Apply for listing pop; book 60% on debut if listing >+15%, trail SL at issue price.' },
  { name:'Vardaan Biotech Ltd', sector:'Medical & Pharma', priceBand:'₹340–₹358', gmp:'+24%', sub:'SEBI Approved', verdict:'APPLY (Long-Term)', plan:'Strong R&D margins. Hold 50% for 1Y+ compounding, book 50% if listing >+25%.' },
  { name:'Bharat Aero Precision', sector:'Defence & Aerospace', priceBand:'₹485–₹510', gmp:'+34%', sub:'28.4x Subscribed', verdict:'STRONG APPLY', plan:'High defence order book. Hold through Q1 post-listing; SL 8% below listing open.' },
  { name:'Kaveri Grid Renewables', sector:'Power & Energy', priceBand:'₹142–₹150', gmp:'+9%', sub:'4.2x Subscribed', verdict:'WAIT & WATCH', plan:'Moderate GMP. Better to let it list and buy after 2-week base formation.' },
  { name:'Indus FinServe Tech', sector:'Fintech & SaaS', priceBand:'₹610–₹645', gmp:'-3%', sub:'1.1x Subscribed', verdict:'AVOID IPO', plan:'Expensive P/E and weak institutional demand. Wait for 2 profitable quarters post-listing.' }
];

window.NQ.LAYMAN_GUIDE = [
  { key:'horizon', title:'Investment Horizon (Intraday vs Long-Term)', body:'Think of a trade like a journey: Intraday is a 1-day sprint (tiny 1–2% safety net, exit before 3:15 PM). Short-Term (1–6 months) is a road trip with wider breathing room. Long-Term (1Y+) is buying a great shop and letting it grow for years.' },
  { key:'stoploss', title:'Stop Loss (SL) — Your Safety Seatbelt', body:'The exact price where you automatically sell if the stock goes the wrong way. Example: You buy at ₹1,000 with SL ₹970. Maximum loss is strictly ₹30 per share—it protects you from big crashes.' },
  { key:'entry', title:'Entry Zone & Targets (T1 / T2)', body:'Entry Zone is the fair price range to buy without overpaying. T1 is your first safe profit-booking point (book 50% here). T2 is the extended target if momentum stays strong.' },
  { key:'global', title:'Global Influence Engine (Why NVDA & Oil Matter)', body:'We only recommend Indian NSE/BSE stocks to buy—never foreign stocks. But global giants move Indian markets! When NVIDIA surges in the US, Indian AI/IT stocks (TCS, Persistent, Tata Elxsi) often rally. When Brent Crude Oil drops, Indian paint and airline stocks (Asian Paints, IndiGo) save money and rise.' },
  { key:'dsa', title:'DSA Max-Heap & Trie Ranking', body:'A Binary Max-Heap scans all 200+ NSE/BSE stocks in milliseconds and bubbles the highest-scoring setups to the top. A Trie tree makes search suggestions instant even with thousands of stocks.' },
  { key:'rsi', title:'RSI & Volume (Crowd Energy)', body:'RSI (0–100) measures speed: 45–68 is the healthy sweet spot; above 78 means overheated. Volume > 1.5x means big institutional money is actively buying.' },

  { key:'pe_roe', title:'P/E Ratio & ROE (Price vs Quality)', body:'P/E tells you how expensive a stock is compared to its yearly profit (lower is usually cheaper). ROE (Return on Equity) shows how efficiently a company turns shareholder money into profit—above 15% is generally strong.' },
  { key:'patterns_info', title:'Chart Patterns vs Candlestick Patterns', body:'Chart Patterns (like Cup & Handle or Triangle) form over weeks and show big-picture price direction. Candlestick Patterns (like Hammer or Engulfing) form in 1–3 days and help pinpoint the exact entry timing.' },
  { key:'pnl_info', title:'Quarterly P&L (Every 3 Months Report Card)', body:'Every 3 months, listed companies report Revenue (total sales) and Net Profit (what they kept). Consistent rising profit + expanding margins means the business is growing healthily.' },
  { key:'rr_info', title:'Risk-to-Reward Ratio (R:R)', body:'If you risk ₹100 (entry to Stop Loss) to potentially earn ₹200 (entry to Target 1), your Risk:Reward is 1:2. Always aim for trades where potential reward is at least 1.5x–2x your risk.' },
  { key:'consensus', title:'8-Algorithm Consensus Matrix', body:'Different legends look at the same stock differently: Buffett looks at long-term value & ROE, while HFT Flow looks at short-term volume & speed. When 6 out of 8 algorithms say BUY, conviction is much stronger.' },
  { key:'apikey', title:'How to Get an AI API Key (2-Minute Guide)', body:'1) Google Gemini (Free tier): Visit aistudio.google.com → Click "Get API Key" → Create key & paste.\n2) Groq (Super fast free tier): Visit console.groq.com → API Keys → Create Key.\n3) OpenAI: platform.openai.com → API Keys.\n4) OpenRouter: openrouter.ai/keys.\nYour key stays 100% locally in your own browser.' }
];

window.NQ.AI_PROVIDERS = {
  local:      { name:'Built-in Local AI (Offline)', model:'NexusQuant-Local-v3', needsKey:false },
  gemini:     { name:'Google Gemini', model:'gemini-2.5-flash', needsKey:true, url:'https://aistudio.google.com/apikey' },
  openai:     { name:'OpenAI (ChatGPT)', model:'gpt-4o-mini', needsKey:true, url:'https://platform.openai.com/api-keys' },
  groq:       { name:'Groq (Llama 3.3 Fast)', model:'llama-3.3-70b-versatile', needsKey:true, url:'https://console.groq.com/keys' },
  openrouter: { name:'OpenRouter (DeepSeek/Any)', model:'deepseek/deepseek-chat', needsKey:true, url:'https://openrouter.ai/keys' },
  anthropic:  { name:'Anthropic Claude', model:'claude-3-5-sonnet-latest', needsKey:true, url:'https://console.anthropic.com/settings/keys' },
  ollama:     { name:'Local Ollama / Custom (Offline)', model:'qwen3:8b', needsKey:false, url:'http://localhost:11434/api/chat' }
};


window.NQ.RECENT_IPOS = [
  { name:'Swiggy Limited', sector:'Consumer Tech', issuePrice:390, cmp:498, gainPct:'+27.7%', verdict:'HOLD / TRAIL SL', sl:445, plan:'Post-listing momentum intact. Hold 50% for 6M+ growth, trail Stop Loss to ₹445.' },
  { name:'Hyundai Motor India', sector:'Auto & EV', issuePrice:1960, cmp:1885, gainPct:'-3.8%', verdict:'ACCUMULATE ON DIP', sl:1790, plan:'Strong long-term EV/export franchise. Accumulate gradually near ₹1,820–₹1,880.' },
  { name:'NTPC Green Energy', sector:'Power & Energy', issuePrice:108, cmp:134, gainPct:'+24.1%', verdict:'BOOK PARTIAL', sl:121, plan:'Book 40% profit above ₹134 and ride remaining shares for long-term renewable capacity growth.' },
  { name:'Afcons Infrastructure', sector:'Infra & EPC', issuePrice:463, cmp:512, gainPct:'+10.6%', verdict:'HOLD (Mid-Term)', sl:465, plan:'Healthy order book. Hold through next 2 quarters with SL just above issue price.' }
];
