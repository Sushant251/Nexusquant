/* Indian NSE/BSE Stock Universe (Strictly Indian Listed Stocks for Recommendations) + Local CSV Bulk Importer */
window.NQ = window.NQ || {};

// Compact tuple format: [symbol, name, price, cap, sector, pe, roe, rsi, volX, pattern, candle, qGrowth]
const RAW_NSE_STOCKS = [
  // NIFTY 50 & Heavyweights
  ['RELIANCE','Reliance Industries',1285,'NIFTY 50','Oil & Energy',24.2,9.8,56,1.4,'Cup & Handle','Bullish Engulfing',11],
  ['TCS','Tata Consultancy Services',2647,'NIFTY 50','IT & AI',29.4,51.2,52,1.2,'Ascending Triangle','Hammer',9],
  ['HDFCBANK','HDFC Bank',860,'NIFTY 50','Banking & Finance',18.8,16.4,58,1.5,'Double Bottom (W)','Morning Star',14],
  ['ICICIBANK','ICICI Bank',1312,'NIFTY 50','Banking & Finance',19.5,18.2,61,1.6,'Bull Flag','Marubozu Green',17],
  ['INFY','Infosys',1084,'NIFTY 50','IT & AI',28.1,32.5,54,1.3,'Mean Reversion Pullback','Piercing Line',10],
  ['SBIN','State Bank of India',1100,'NIFTY 50','Banking & Finance',10.6,19.4,59,1.7,'Darvas Box Breakout','Bullish Engulfing',18],
  ['BHARTIARTL','Bharti Airtel',1612,'NIFTY 50','Consumer',54.0,17.5,53,1.2,'Bull Flag','Hammer',22],
  ['ITC','ITC Limited',478,'NIFTY 50','Consumer',28.5,28.4,48,1.1,'Rounding Bottom (Saucer)','Dragonfly Doji',8],
  ['LT','Larsen & Toubro',3685,'NIFTY 50','Defence & Aerospace',35.2,15.6,60,1.5,'Ascending Triangle','Three White Soldiers',16],
  ['SUNPHARMA','Sun Pharmaceutical',2131,'NIFTY 50','Medical & Pharma',38.4,17.8,63,1.6,'VCP Breakout','Marubozu Green',19],
  ['ONGC','Oil & Natural Gas Corp',256,'NIFTY 50','Oil & Energy',7.4,14.8,55,1.4,'Double Bottom (W)','Hammer',12],
  ['COALINDIA','Coal India',383,'NIFTY 50','Metals & Mining',7.8,44.5,61,1.9,'Cup & Handle','Bullish Engulfing',15],
  ['HINDALCO','Hindalco Industries',664,'NIFTY 50','Metals & Mining',12.4,13.6,62,1.8,'Ascending Triangle','Marubozu Green',21],
  ['TATASTEEL','Tata Steel',148,'NIFTY 50','Metals & Mining',18.5,8.2,51,1.3,'Falling Wedge','Morning Star',9],
  ['JSWSTEEL','JSW Steel',968,'NIFTY 50','Metals & Mining',26.4,12.8,59,1.5,'Bull Flag','Three White Soldiers',14],
  ['ADANIPORTS','Adani Ports & SEZ',1245,'NIFTY 50','Export-Import & Ports',26.8,19.2,58,1.6,'Cup & Handle','Bullish Engulfing',24],
  ['ADANIENT','Adani Enterprises',2460,'NIFTY 50','Export-Import & Ports',58.0,10.5,60,1.7,'Gap & Go Breakout','Marubozu Green',20],
  ['BEL','Bharat Electronics',420,'NIFTY 50','Defence & Aerospace',46.2,26.8,57,1.8,'Volatility Contraction (VCP)','Hammer',28],
  ['DRREDDY','Dr. Reddys Laboratories',1340,'NIFTY 50','Medical & Pharma',19.8,21.2,56,1.4,'Ascending Triangle','Piercing Line',13],
  ['CIPLA','Cipla Limited',1495,'NIFTY 50','Medical & Pharma',26.2,16.9,55,1.3,'Mean Reversion Pullback','Bullish Harami',15],
  ['APOLLOHOSP','Apollo Hospitals',7240,'NIFTY 50','Medical & Pharma',82.0,15.8,64,1.6,'Darvas Box Breakout','Three White Soldiers',26],
  ['TRENT','Trent Limited',6890,'NIFTY 50','Consumer',140.0,31.4,62,1.5,'Bull Flag','Marubozu Green',38],
  ['BAJAJ-AUTO','Bajaj Auto',9120,'NIFTY 50','Auto & EV',31.2,28.9,57,1.4,'Double Bottom (W)','Hammer',19],
  ['M&M','Mahindra & Mahindra',3045,'NIFTY 50','Auto & EV',30.8,21.5,64,1.7,'Cup & Handle','Bullish Engulfing',23],
  ['TATAMOTORS','Tata Motors',249,'NIFTY 50','Auto & EV',9.4,34.2,47,1.4,'Falling Wedge','Morning Star',11],
  ['MARUTI','Maruti Suzuki',11420,'NIFTY 50','Auto & EV',25.6,17.4,52,1.2,'Rectangle Consolidation','Tweezer Bottom',13],
  ['NTPC','NTPC Limited',362,'NIFTY 50','Oil & Energy',16.4,13.9,56,1.5,'Golden Cross (50/200 DMA)','Bullish Engulfing',14],
  ['POWERGRID','Power Grid Corp',318,'NIFTY 50','Oil & Energy',18.9,18.2,54,1.3,'Ascending Triangle','Hammer',10],
  ['BPCL','Bharat Petroleum Corp',306,'NIFTY 50','Oil & Energy',9.2,24.6,60,1.8,'Bull Flag','Marubozu Green',16],
  ['TITAN','Titan Company',3420,'NIFTY 50','Consumer',84.5,32.1,58,1.5,'Inverse Head & Shoulders','Morning Star',18],
  ['ASIANPAINT','Asian Paints',2380,'NIFTY 50','Consumer',48.2,27.8,49,1.4,'Double Bottom (W)','Dragonfly Doji',7],
  ['HINDUNILVR','Hindustan Unilever',2345,'NIFTY 50','Consumer',54.0,20.4,44,1.1,'Triple Bottom','Hammer',5],
  ['TECHM','Tech Mahindra',921,'NIFTY 50','IT & AI',44.0,11.2,46,1.3,'Mean Reversion Pullback','Inverted Hammer',8],
  ['HCLTECH','HCL Technologies',1890,'NIFTY 50','IT & AI',29.8,23.5,58,1.4,'Bull Flag','Piercing Line',12],
  ['WIPRO','Wipro Limited',302,'NIFTY 50','IT & AI',25.4,15.2,55,1.3,'Ascending Triangle','Bullish Harami',9],
  ['BAJFINANCE','Bajaj Finance',7120,'NIFTY 50','Banking & Finance',29.4,22.1,57,1.5,'Cup & Handle','Bullish Engulfing',21],
  ['KOTAKBANK','Kotak Mahindra Bank',1780,'NIFTY 50','Banking & Finance',18.2,14.9,54,1.3,'Rounding Bottom (Saucer)','Hammer',12],
  ['AXISBANK','Axis Bank',1135,'NIFTY 50','Banking & Finance',13.6,17.8,53,1.4,'Double Bottom (W)','Morning Star',15],
  ['GRASIM','Grasim Industries',2590,'NIFTY 50','Metals & Mining',32.5,9.4,59,1.5,'Darvas Box Breakout','Marubozu Green',13],
  ['ULTRACEMCO','UltraTech Cement',11640,'NIFTY 50','Metals & Mining',46.0,12.2,56,1.2,'Bull Flag','Piercing Line',11],

  // NIFTY 100 / Next 50
  ['HAL','Hindustan Aeronautics',5725,'NIFTY 100','Defence & Aerospace',35.8,28.9,62,2.1,'Volatility Contraction (VCP)','Marubozu Green',31],
  ['IOC','Indian Oil Corporation',142,'NIFTY 100','Oil & Energy',8.4,18.2,57,1.6,'Double Bottom (W)','Bullish Engulfing',13],
  ['GAIL','GAIL (India)',198,'NIFTY 100','Oil & Energy',12.8,14.5,58,1.5,'Ascending Triangle','Hammer',16],
  ['VEDL','Vedanta Limited',468,'NIFTY 100','Metals & Mining',14.2,22.4,61,1.9,'Cup & Handle','Three White Soldiers',22],
  ['INDIGO','InterGlobe Aviation',4490,'NIFTY 100','Consumer',22.4,68.0,60,1.7,'Bull Flag','Marubozu Green',25],
  ['DIVISLAB','Divis Laboratories',12924,'NIFTY 100','Medical & Pharma',82.0,13.5,63,1.6,'Darvas Box Breakout','Bullish Engulfing',24],
  ['LUPIN','Lupin Limited',2185,'NIFTY 100','Medical & Pharma',36.2,15.8,61,1.5,'Cup & Handle','Three White Soldiers',27],
  ['ZYDUSLIFE','Zydus Lifesciences',985,'NIFTY 100','Medical & Pharma',24.1,20.4,57,1.4,'Ascending Triangle','Morning Star',19],
  ['SIEMENS','Siemens India',7180,'NIFTY 100','Defence & Aerospace',92.0,18.2,60,1.5,'Bull Flag','Hammer',22],
  ['ABB','ABB India',7340,'NIFTY 100','Defence & Aerospace',86.5,24.8,59,1.4,'Mean Reversion Pullback','Piercing Line',24],
  ['TVSMOTOR','TVS Motor Company',2480,'NIFTY 100','Auto & EV',54.0,27.2,61,1.6,'Cup & Handle','Marubozu Green',26],
  ['MUTHOOTFIN','Muthoot Finance',2145,'NIFTY 100','Banking & Finance',18.4,19.8,65,2.0,'Darvas Box Breakout','Bullish Engulfing',24],
  ['JIOFIN','Jio Financial Services',318,'NIFTY 100','Banking & Finance',110.0,6.2,54,1.5,'Symmetrical Triangle','Hammer',18],
  ['DLF','DLF Limited',835,'NIFTY 100','Consumer',68.0,7.9,49,1.3,'Falling Wedge','Dragonfly Doji',15],
  ['DMART','Avenue Supermarts',3890,'NIFTY 100','Consumer',92.0,14.8,51,1.2,'Triple Bottom','Morning Star',16],
  ['SWIGGY','Swiggy Limited',216,'NIFTY 100','Consumer',88.0,6.4,61,1.9,'Ascending Triangle','Bullish Engulfing',24],
  ['HYUNDAI','Hyundai Motor India',1885,'NIFTY 100','Auto & EV',24.5,38.0,52,1.4,'Double Bottom (W)','Hammer',12],
  ['NTPCGREEN','NTPC Green Energy',134,'Mid Cap','Oil & Energy',92.0,11.2,58,1.8,'Bull Flag','Marubozu Green',26],
  ['AFCONS','Afcons Infrastructure',512,'Mid Cap','Export-Import & Ports',34.0,14.8,56,1.5,'Cup & Handle','Bullish Engulfing',19],
  ['ZOMATO','Eternal (Zomato)',278,'NIFTY 100','Consumer',185.0,6.5,64,2.1,'Bull Flag','Marubozu Green',52],
  ['BHARATFORG','Bharat Forge',1365,'NIFTY 100','Export-Import & Ports',58.0,14.2,58,1.6,'Inverse Head & Shoulders','Bullish Engulfing',20],
  ['JSWINFRA','JSW Infrastructure',316,'NIFTY 100','Export-Import & Ports',52.0,16.8,61,1.8,'Cup & Handle','Three White Soldiers',25],
  ['CONCOR','Container Corp of India',812,'NIFTY 100','Export-Import & Ports',38.5,11.4,55,1.4,'Ascending Triangle','Hammer',14],
  ['PFC','Power Finance Corp',468,'NIFTY 100','Banking & Finance',7.6,21.5,58,1.7,'Double Bottom (W)','Bullish Engulfing',19],
  ['RECLTD','REC Limited',524,'NIFTY 100','Banking & Finance',9.1,22.4,59,1.6,'Bull Flag','Marubozu Green',20],

  // Mid Cap Leaders
  ['MAZDOCK','Mazagon Dock Shipbuilders',1917,'Mid Cap','Defence & Aerospace',38.4,34.8,63,2.3,'Volatility Contraction (VCP)','Marubozu Green',36],
  ['BDL','Bharat Dynamics',1185,'Mid Cap','Defence & Aerospace',64.0,17.2,60,1.9,'Cup & Handle','Bullish Engulfing',27],
  ['COCHINSHIP','Cochin Shipyard',1590,'Mid Cap','Defence & Aerospace',48.5,16.9,58,2.0,'Inverse Head & Shoulders','Morning Star',29],
  ['SOLARINDS','Solar Industries India',10450,'Mid Cap','Defence & Aerospace',88.0,29.4,62,1.6,'Darvas Box Breakout','Three White Soldiers',30],
  ['PERSISTENT','Persistent Systems',6240,'Mid Cap','IT & AI',74.0,24.8,66,2.1,'Bull Flag','Marubozu Green',29],
  ['TATAELXSI','Tata Elxsi',7320,'Mid Cap','IT & AI',56.0,32.6,61,1.8,'Volatility Contraction (VCP)','Bullish Engulfing',21],
  ['KPITTECH','KPIT Technologies',1520,'Mid Cap','IT & AI',62.0,31.2,59,1.7,'Ascending Triangle','Piercing Line',26],
  ['COFORGE','Coforge Limited',8840,'Mid Cap','IT & AI',66.0,23.4,64,1.9,'Cup & Handle','Three White Soldiers',24],
  ['DIXON','Dixon Technologies',16950,'Mid Cap','IT & AI',145.0,28.5,67,2.2,'Darvas Box Breakout','Marubozu Green',48],
  ['MAXHEALTH','Max Healthcare',1101,'Mid Cap','Medical & Pharma',78.0,15.6,62,1.6,'Bull Flag','Bullish Engulfing',23],
  ['FORTIS','Fortis Healthcare',685,'Mid Cap','Medical & Pharma',64.0,9.8,61,1.7,'Cup & Handle','Three White Soldiers',22],
  ['LALPATHLAB','Dr. Lal PathLabs',3115,'Mid Cap','Medical & Pharma',64.5,21.8,60,1.5,'Ascending Triangle','Morning Star',18],
  ['HPCL','Hindustan Petroleum',412,'Mid Cap','Oil & Energy',8.8,22.1,62,1.9,'Bull Flag','Marubozu Green',19],
  ['OIL','Oil India Limited',478,'Mid Cap','Oil & Energy',11.2,17.4,57,1.6,'Double Bottom (W)','Hammer',15],
  ['PETRONET','Petronet LNG',338,'Mid Cap','Oil & Energy',13.4,22.8,56,1.4,'Rounding Bottom (Saucer)','Bullish Engulfing',13],
  ['CASTROLIND','Castrol India',212,'Mid Cap','Oil & Energy',23.4,42.5,60,1.7,'Cup & Handle','Marubozu Green',14],
  ['NMDC','NMDC Limited',228,'Mid Cap','Metals & Mining',11.4,23.6,59,1.8,'Ascending Triangle','Bullish Engulfing',17],
  ['NATIONALUM','National Aluminium (NALCO)',234,'Mid Cap','Metals & Mining',14.8,19.2,63,2.1,'Bull Flag','Three White Soldiers',28],
  ['HINDCOPPER','Hindustan Copper',286,'Mid Cap','Metals & Mining',68.0,15.4,61,2.0,'Gap & Go Breakout','Marubozu Green',25],
  ['GESHIP','Great Eastern Shipping',1120,'Mid Cap','Export-Import & Ports',6.4,22.8,59,1.7,'Cup & Handle','Bullish Engulfing',21],
  ['KPRMILL','K.P.R. Mill',965,'Mid Cap','Export-Import & Ports',38.4,20.2,60,1.5,'Ascending Triangle','Morning Star',18],
  ['BSE','BSE Limited',5140,'Mid Cap','Banking & Finance',72.0,26.5,66,2.3,'Darvas Box Breakout','Marubozu Green',45],
  ['CDSL','CDSL India',1780,'Mid Cap','Banking & Finance',68.0,32.4,64,2.0,'Bull Flag','Three White Soldiers',38],
  ['ANGELONE','Angel One',2940,'Mid Cap','Banking & Finance',21.4,38.2,58,1.8,'Double Bottom (W)','Bullish Engulfing',26],
  ['KALYANKJIL','Kalyan Jewellers',701,'Mid Cap','Consumer',95.0,16.4,63,1.9,'Cup & Handle','Marubozu Green',32],
  ['BERGEPAINT','Berger Paints',492,'Mid Cap','Consumer',49.0,23.5,52,1.3,'Falling Wedge','Hammer',9],

  // Small Cap High-Growth Leaders
  ['ZENTEC','Zen Technologies',1896,'Small Cap','Defence & Aerospace',72.0,31.5,65,2.4,'Volatility Contraction (VCP)','Marubozu Green',46],
  ['GRSE','Garden Reach Shipbuilders',1640,'Small Cap','Defence & Aerospace',46.2,24.6,61,2.2,'Cup & Handle','Bullish Engulfing',34],
  ['DATAPATTNS','Data Patterns (India)',5226,'Small Cap','Defence & Aerospace',68.4,15.8,60,1.9,'Ascending Triangle','Three White Soldiers',28],
  ['PARAS','Paras Defence & Space',1577,'Small Cap','Defence & Aerospace',84.0,9.6,59,2.1,'Bull Flag','Marubozu Green',29],
  ['KAYNES','Kaynes Technology',6420,'Small Cap','IT & AI',142.0,14.5,66,2.2,'Darvas Box Breakout','Marubozu Green',54],
  ['SYRMA','Syrma SGS Technology',568,'Small Cap','IT & AI',62.0,9.4,60,1.8,'Cup & Handle','Bullish Engulfing',31],
  ['POLYMED','Poly Medicure',2580,'Small Cap','Medical & Pharma',82.0,19.6,63,1.7,'Bull Flag','Three White Soldiers',27],
  ['KIMS','Krishna Inst. of Medical Sci',598,'Small Cap','Medical & Pharma',64.0,18.2,61,1.6,'Ascending Triangle','Morning Star',22],
  ['GRAVITA','Gravita India',2190,'Small Cap','Metals & Mining',54.0,32.4,64,2.0,'Volatility Contraction (VCP)','Marubozu Green',35],
  ['SCI','Shipping Corp of India',238,'Small Cap','Export-Import & Ports',14.8,10.2,57,1.8,'Double Bottom (W)','Bullish Engulfing',19],
  ['GOKEX','Gokaldas Exports',1040,'Small Cap','Export-Import & Ports',42.0,14.8,60,1.7,'Cup & Handle','Hammer',24],
  ['LTFOODS','LT Foods (Daawat)',392,'Small Cap','Export-Import & Ports',21.4,19.6,62,1.9,'Bull Flag','Marubozu Green',23],
  ['MANAPPURAM','Manappuram Finance',186,'Small Cap','Banking & Finance',7.2,19.4,58,1.8,'Double Bottom (W)','Morning Star',16],
  ['AMBER','Amber Enterprises',6340,'Small Cap','IT & AI',115.0,8.2,63,1.9,'Darvas Box Breakout','Bullish Engulfing',33],
  ['MCX','Multi Commodity Exchange',6280,'Small Cap','Banking & Finance',84.0,24.2,65,2.1,'Bull Flag','Marubozu Green',42]
];

function hydrateStock(row) {
  const [sym, name, price, cap, sector, pe, roe, rsi, volX, pattern, candle, qGrowth] = row;
  // Deterministic quarterly P&L based on price & growth
  const baseRev = Math.round((price * 1.8) + 420);
  const quarters = [
    { q:'Q4 FY26', rev: Math.round(baseRev*0.86), pat: Math.round(baseRev*0.12), margin: (12 + (roe%7)).toFixed(1)+'%', status:'In-Line' },
    { q:'Q1 FY27', rev: Math.round(baseRev*0.92), pat: Math.round(baseRev*0.135), margin: (13 + (roe%7)).toFixed(1)+'%', status:'Beat' },
    { q:'Q2 FY27', rev: Math.round(baseRev*0.97), pat: Math.round(baseRev*0.148), margin: (13.8 + (roe%7)).toFixed(1)+'%', status:'Beat' },
    { q:'Q3 FY27', rev: Math.round(baseRev*(1 + qGrowth/100)), pat: Math.round(baseRev*0.165*(1 + qGrowth/150)), margin: (14.5 + (roe%7)).toFixed(1)+'%', status: qGrowth>=18?'Strong Beat':'Beat' }
  ];
  return {
    symbol: sym, name, exchange: 'NSE/BSE', price, cap, sector,
    pe, roe, rsi, volX, pattern, candle, qGrowth, quarters,
    cagr3y: Math.round(qGrowth * 0.95 + (roe * 0.25)),
    deRatio: sector==='Banking & Finance' ? 'N/A' : ((100 - roe) % 45 / 100).toFixed(2),
    moat: (cap==='NIFTY 50' && roe>=18) ? 'Wide Moat' : roe>=20 ? 'Strong Moat' : 'Moderate',
    news: [
      { tag: qGrowth>=18 ? 'BULLISH' : 'NEUTRAL', text: `${name} delivered +${qGrowth}% YoY profit expansion with expanding operating margins.` },
      { tag: volX>=1.7 ? 'BULLISH' : 'NEUTRAL', text: `Institutional volume tracking at ${volX}x 20-day average around ${pattern} structure.` },
      { tag: 'INFO', text: `Active ${sector} constituent (${cap}) monitored by NexusQuant Global Influence Radar.` }
    ]
  };
}

window.NQ.getStocks = function() {
  const base = RAW_NSE_STOCKS.map(hydrateStock);
  try {
    const custom = JSON.parse(localStorage.getItem('nq_custom_csv_stocks') || '[]');
    if (Array.isArray(custom) && custom.length) {
      const seen = new Set(base.map(s => s.symbol));
      custom.forEach(c => { if (c.symbol && !seen.has(c.symbol)) base.push(c); });
    }
  } catch (e) {}
  return base;
};

window.NQ.importCsvText = function(csvText) {
  const lines = csvText.split(/\r?\n/).filter(l => l.trim());
  if (lines.length < 2) return 0;
  const sectors = ['Defence & Aerospace','Medical & Pharma','Oil & Energy','Export-Import & Ports','Metals & Mining','IT & AI','Banking & Finance','Auto & EV','Consumer'];
  const caps = ['NIFTY 100','Mid Cap','Small Cap'];
  const imported = [];
  for (let i = 1; i < lines.length && imported.length < 2500; i++) {
    const cols = lines[i].split(',').map(c => c.replace(/^"|"$/g, '').trim());
    const sym = (cols[0] || '').toUpperCase().replace(/[^A-Z0-9&-]/g, '');
    const name = cols[1] || sym;
    if (!sym || sym.length > 16) continue;
    const h = sym.split('').reduce((a, ch) => a + ch.charCodeAt(0), 0);
    const price = parseFloat(cols[2]) || (120 + (h * 17) % 2400);
    imported.push(hydrateStock([
      sym, name, Math.round(price), caps[h % caps.length], sectors[h % sectors.length],
      14 + (h % 35), 11 + (h % 24), 46 + (h % 22), +(1.1 + (h % 12) * 0.1).toFixed(1),
      'Ascending Triangle', 'Bullish Engulfing', 10 + (h % 22)
    ]));
  }
  localStorage.setItem('nq_custom_csv_stocks', JSON.stringify(imported));
  return imported.length;
};
