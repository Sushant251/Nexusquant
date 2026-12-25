/* Global Influence Engine: Foreign stocks & commodities that move Indian NSE/BSE stocks (Not recommended directly for buying) */
window.NQ = window.NQ || {};

window.NQ.MARKET_PULSE = {
  date: '25 Dec 2026 (Last Close: 24 Dec)',
  nifty: { val: '25,280.40', chg: '-0.96%', up: false },
  sensex: { val: '82,179.20', chg: '-0.95%', up: false },
  brent: { val: '$90.50', chg: '-0.16%', up: false },
  gold: { val: '₹1,25,882', chg: '+1.30%', up: true },
  usdinr: { val: '₹92.86', chg: '+0.36%', up: true }
};

window.NQ.GLOBAL_DRIVERS = [
  {
    id: 'nvda',
    symbol: 'NVDA',
    name: 'NVIDIA Corp (US AI Leader)',
    price: '$140.81',
    chg: '+4.36%',
    trend: 'BULLISH',
    impactNote: 'AI server & GPU demand surge lifts Indian ER&D, AI-services, and electronics manufacturing stocks.',
    boostSectors: ['IT & AI'],
    boostSymbols: ['TATAELXSI', 'PERSISTENT', 'TCS', 'INFY', 'KPITTECH', 'DIXON', 'KAYNES', 'COFORGE'],
    dragSymbols: []
  },
  {
    id: 'brent',
    symbol: 'BRENT',
    name: 'Brent Crude Oil ($/bbl)',
    price: '$90.50',
    chg: '-0.16%',
    trend: 'COOLING',
    impactNote: 'Crude cooling from $93 reduces raw material & fuel costs for Indian paints, airlines, tyres, and OMCs; mild headwind for upstream drillers.',
    boostSectors: [],
    boostSymbols: ['ASIANPAINT', 'INDIGO', 'BPCL', 'HPCL', 'IOC', 'BERGEPAINT', 'MRF', 'APOLLOTYRE'],
    dragSymbols: ['ONGC', 'OIL']
  },
  {
    id: 'usfed',
    symbol: 'US10Y',
    name: 'US Fed Rates & Bond Yields',
    price: '4.58%',
    chg: '+0.09%',
    trend: 'CAUTIOUS',
    impactNote: 'Elevated US yields trigger FII profit booking in rate-sensitive Indian Realty & FMCG while resilient PSU & Metals hold up.',
    boostSectors: ['Metals & Mining', 'Defence & Aerospace'],
    boostSymbols: ['COALINDIA', 'HINDALCO', 'JSWSTEEL', 'SBIN', 'HAL'],
    dragSymbols: ['DLF', 'HINDUNILVR', 'TECHM']
  },
  {
    id: 'gold',
    symbol: 'MCX GOLD',
    name: 'Gold & Safe-Haven Demand',
    price: '₹1,25,882',
    chg: '+1.30%',
    trend: 'BULLISH',
    impactNote: 'Strong gold prices directly expand loan books and margins for Indian gold-loan NBFCs and jewellery leaders.',
    boostSectors: [],
    boostSymbols: ['MUTHOOTFIN', 'MANAPPURAM', 'TITAN', 'KALYANKJIL'],
    dragSymbols: []
  },
  {
    id: 'aapl',
    symbol: 'AAPL',
    name: 'Apple Inc (India EMS Supply Chain)',
    price: '$248.20',
    chg: '+1.85%',
    trend: 'BULLISH',
    impactNote: 'Rising India iPhone & hardware export assembly boosts Indian EMS and precision component makers.',
    boostSectors: [],
    boostSymbols: ['DIXON', 'KAYNES', 'SYRMA', 'AMBER', 'TITAN'],
    dragSymbols: []
  },
  {
    id: 'globaldef',
    symbol: 'LMT / RTX',
    name: 'Global Defence & Geopolitics',
    price: '$512.40',
    chg: '+2.10%',
    trend: 'BULLISH',
    impactNote: 'Global defence rearmament & India Make-in-India defence export orders support Indian shipbuilders and aerospace.',
    boostSectors: ['Defence & Aerospace'],
    boostSymbols: ['HAL', 'MAZDOCK', 'BEL', 'BDL', 'COCHINSHIP', 'GRSE', 'ZENTEC', 'DATAPATTNS', 'PARAS', 'SOLARINDS'],
    dragSymbols: []
  }
];

window.NQ.PRIVATE_PARENT_MAP = {
  'drager': { parent:'DRW3 (Germany - Not NSE)', peers:['APOLLOHOSP','POLYMED','DRREDDY','SUNPHARMA'], note:'Dräger India Pvt. Ltd. is a private subsidiary of German-listed Drägerwerk AG (DRW3). Private Limited companies are not traded on NSE/BSE. You can track Indian medical-device & hospital peers instead.' },
  'flipkart': { parent:'WMT (Walmart US)', peers:['TRENT','DMART','ZOMATO','NYKAA'], note:'Flipkart India Pvt. Ltd. is privately held (majority owned by Walmart). Explore listed Indian retail & e-commerce peers.' },
  'razorpay': { parent:'Private (Pre-IPO)', peers:['PAYTM','JIOFIN','CAMS','BSE'], note:'Razorpay Software Pvt. Ltd. is not yet listed on NSE/BSE. Track listed Indian fintech peers.' },
  'zerodha': { parent:'Private (Bootstrapped)', peers:['ANGELONE','BSE','CDSL','MCX'], note:'Zerodha Broking Ltd. is privately held. Track listed Indian capital-market peers.' }
};
