/* Shared between the Watchlist component and scripts/refresh-watchlist.ts:
 * the seed ticker list, row types, and the metric computation for one stock. */

export const WATCHLIST_TICKERS = [
  // Market infrastructure & data monopolies
  "IBKR", "VRSN", "CME", "ICE", "NDAQ", "CBOE", "SPGI", "MCO", "MSCI", "FICO", "VRSK",
  // Payments
  "MA", "V",
  // Serial acquirers & proprietary-parts industrials
  "ROP", "TDG", "HEI", "CSU.TO", "TOI.V", "LMN.V", "KPG.AX", "SGN.WA", "ACP.WA", "TEQ.ST",
  // Boring dominance
  "COST", "CPRT", "ORLY", "AZO", "CTAS", "WCN", "BRO",
  // More compounders
  "MSFT", "ASML", "INTU", "IDXX", "ZTS", "ODFL", "POOL", "FAST", "KNSL", "RACE",
  // Embedded in the customer's own output: EDA duopoly, legal and tax workflow
  "CDNS", "SNPS", "REL.L",
  // Process monopoly at the leading edge (ASML sells the tool, TSMC prices the wafer;
  // Keyence sells direct, which no competitor can copy without wrecking its channel)
  "TSM", "6861.T",
  // Installed-base aftermarket, certification as the barrier
  "SAF.PA",
  // Supply-constrained brand
  "RMS.PA",
  // Deep value / cyclical (P/E-vs-median verdict reads these backwards:
  // cyclicals look cheapest at peak earnings and richest at trough)
  "DAC",
  // Holdcos (statutory P/E includes associate earnings and stake-sale gains;
  // discount to NAV is the better gauge)
  "PRX.AS",
  // Global quality & exchanges
  "UBER", "0388.HK", "0700.HK", "ASX.AX", "BSE.NS", "3064.T", "BAP",
];

export interface YearData {
  year: number;
  revenue: number;
  netIncome: number;
  sharesOutstanding: number;
  eps: number;
  price: number;
  netMargin: number;
  peMultiple: number;
  dividendsPerShare: number;
  equity?: number;
  totalAssets?: number;
  longTermDebt?: number;
  cash?: number;
}

export interface StockData {
  ticker: string;
  name: string;
  currency: string;
  currentPrice: number | null;
  beta12w?: number | null;
  earningsBasis?: "operating" | "gaap";
  years: YearData[];
}

// What the filings can say about a moat, and the score built from it. Each
// measure is price-free on purpose: the Verdict and implied-return columns
// already say what the market thinks, and a moat is a property of the
// business, not of the quote.
export interface MoatEvidence {
  score: number; // 0-100, weighted over the measures that could be computed
  roc: number | null; // median return on capital employed
  hurdle: number | null; // share of measurable years earning over MOAT_HURDLE
  margin: number | null; // median net margin
  marginFloor: number | null; // worst year's margin as a share of the median
  revUp: number | null; // share of years revenue rose
  drawdown: number | null; // worst peak-to-trough fall in revenue (negative)
  span: number; // years of evidence behind it
}

export interface WatchRow {
  ticker: string;
  name: string;
  currency: string;
  currentPrice: number | null;
  currentPe: number | null;
  medianPe: number | null;
  premium: number | null; // current P/E vs own median: negative = discount
  epsCAGR: number | null;
  divYield: number | null;
  impliedReturn: number | null;
  qualityScore: number | null;
  moat: MoatEvidence | null;
  beta12w: number | null;
  yearsOfData: number;
  operatingEarnings?: boolean; // EPS excludes after-tax investment gains (stock API earningsBasis)
}

// Implied return: EPS growth assumption capped to avoid extrapolating blowout years
export const MAX_ASSUMED_GROWTH = 0.25;

// Return on capital a business has to clear to be earning more than its cost
// of capital. Years above it are the only direct evidence a moat leaves.
export const MOAT_HURDLE = 0.15;
// Below this many years there is nothing worth scoring at all
export const MOAT_MIN_YEARS = 4;
// Below this many, the durability measures have nothing to measure
export const MOAT_DURABILITY_YEARS = 8;
// A wide moat and a narrow one, on the 0-100 score
export const MOAT_WIDE = 70;
export const MOAT_NARROW = 50;

function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function cagr(start: number, end: number, years: number): number | null {
  if (years <= 0 || start <= 0 || end <= 0) return null;
  return Math.pow(end / start, 1 / years) - 1;
}

// Same quality score as the S&P 500 screener
function qualityScore(years: YearData[]): number | null {
  if (years.length < 2) return null;
  const latest = years[years.length - 1];
  const fiveAgo = years.find((y) => y.year === latest.year - 5) ?? years[0];
  const span = latest.year - fiveAgo.year;

  const roe = latest.equity && latest.equity > 0 ? latest.netIncome / latest.equity : null;
  const capitalEmployed = (latest.equity ?? 0) + (latest.longTermDebt ?? 0);
  const roce = capitalEmployed > 0 ? latest.netIncome / capitalEmployed : null;
  const margin = latest.netMargin;
  const epsG = fiveAgo.eps > 0 && latest.eps > 0 ? cagr(fiveAgo.eps, latest.eps, span) : null;
  const revG = cagr(fiveAgo.revenue, latest.revenue, span);
  const buyback =
    fiveAgo.sharesOutstanding > 0 && span > 0
      ? (fiveAgo.sharesOutstanding - latest.sharesOutstanding) / fiveAgo.sharesOutstanding / span
      : null;

  let score = 0, weights = 0;
  if (roe !== null) { score += Math.min(roe, 1) * 25; weights += 25; }
  if (roce !== null) { score += Math.min(roce, 1) * 20; weights += 20; }
  score += Math.min(Math.max(margin, 0), 0.5) * 2 * 15; weights += 15;
  if (epsG !== null) { score += Math.min(Math.max(epsG, 0), 0.5) * 2 * 15; weights += 15; }
  if (revG !== null) { score += Math.min(Math.max(revG, 0), 0.5) * 2 * 15; weights += 15; }
  if (buyback !== null) { score += Math.min(Math.max(buyback, 0), 0.1) * 10 * 10; weights += 10; }
  return weights > 0 ? (score / weights) * 100 : null;
}

// Scale a measure into 0-1 between a floor and a ceiling
function band(v: number, floor: number, ceiling: number): number {
  return Math.min(Math.max((v - floor) / (ceiling - floor), 0), 1);
}

/* Moat score (0-100): how much durable excess return the filings actually
 * demonstrate. Deliberately different from the quality score, which is a
 * snapshot of the latest year and rewards growth, and price-free on purpose:
 * Verdict and implied return already say what the market thinks.
 *
 * Excess returns, 55 points:
 *   Return on capital (30)  median net income ÷ capital employed, which is
 *                           equity plus long-term debt less cash and
 *                           short-term investments: a cash pile is not capital
 *                           at work, and Keyence sitting on half its balance
 *                           sheet in securities is not a mediocre business.
 *                           Nothing is netted where the cash is other
 *                           people's money (client funds, member collateral,
 *                           insurance float), and netting is capped at half of
 *                           gross capital in any case, so a broker's balance
 *                           sheet cannot make the denominator disappear.
 *                           Buybacks that take capital employed
 *                           below zero count as the ceiling rather than as
 *                           missing: needing no capital at all is the
 *                           strongest case there is.
 *   Years over the hurdle (15)  a return that does not mean-revert is the
 *                           difference between a moat and a good decade.
 *   Net margin (10)         pricing power, at a low weight because a scale
 *                           moat gives the margin away on purpose (Costco).
 *
 * Durability, 45 points, and this is where a moat is actually visible:
 *   Revenue resilience (20) worst peak-to-trough fall in revenue. Customers
 *                           who cannot leave are most of what a moat is, and
 *                           revenue is far harder to distort than earnings.
 *   Revenue up-years (15)   share of years revenue rose.
 *   Margin floor (10)       the 20th-percentile margin against the median. The
 *                           20th rather than the worst, so one restructuring
 *                           charge does not read as a broken moat.
 *
 * The durability measures need MOAT_DURABILITY_YEARS of history and score zero
 * without it, which caps a four-year series near 55: Hermès has a century of
 * moat and four years of data here, and the score says only what it can see.
 * Missing balance sheets drop their weights instead, since that is a gap in the
 * source rather than evidence of anything.
 *
 * Known blind spot: net income is after goodwill-laden balance sheets, so a
 * serial acquirer or an exchange that bought its monopoly (CME, ICE, Roper)
 * reads lower than its economics deserve. Read the components, not the number.
 */
function moatEvidence(years: YearData[]): MoatEvidence | null {
  const span = years.slice(-15);
  if (span.length < MOAT_MIN_YEARS) return null;
  const durable = span.length >= MOAT_DURABILITY_YEARS;
  const ROC_CEILING = 0.3;

  // Return on capital employed, by year
  const rocs: number[] = [];
  for (const y of span) {
    if (y.equity == null && y.longTermDebt == null) continue;
    const gross = (y.equity ?? 0) + (y.longTermDebt ?? 0);
    // Where equity funds less than a quarter of the assets, the rest is other
    // people's money: deposits, client funds, member collateral, insurance
    // float, or debt. That cash is the business, not idle treasury, so a bank
    // or a clearing house keeps its gross denominator
    const custodial =
      y.totalAssets != null && y.totalAssets > 0 && (y.equity ?? 0) < y.totalAssets * 0.25;
    const capital = custodial ? gross : Math.max(gross - (y.cash ?? 0), gross / 2);
    if (capital > 0) rocs.push(y.netIncome / capital);
    else if (y.netIncome > 0) rocs.push(ROC_CEILING); // bought back past book
  }
  const roc = median(rocs);
  const hurdle = rocs.length ? rocs.filter((r) => r >= MOAT_HURDLE).length / rocs.length : null;

  const margins = span.map((y) => y.netMargin);
  const margin = median(margins);
  const sortedMargins = [...margins].sort((a, b) => a - b);
  const p20 = sortedMargins[Math.min(Math.floor(sortedMargins.length * 0.2), sortedMargins.length - 1)];
  const marginFloor =
    durable && margin != null && margin > 0 ? Math.min(Math.max(p20 / margin, 0), 1) : null;

  let rose = 0, moves = 0;
  for (let i = 1; i < span.length; i++) {
    if (span[i - 1].revenue > 0) {
      moves++;
      if (span[i].revenue >= span[i - 1].revenue) rose++;
    }
  }
  const revUp = durable && moves > 0 ? rose / moves : null;

  // Worst peak-to-trough fall in revenue: a run of down years is one fall,
  // which is what a cyclical actually does to an owner
  let peak = 0, revDrawdown: number | null = null;
  if (durable) {
    for (const y of span) {
      if (y.revenue > peak) peak = y.revenue;
      if (peak > 0) {
        const dd = y.revenue / peak - 1;
        if (revDrawdown == null || dd < revDrawdown) revDrawdown = dd;
      }
    }
  }

  // Durability measures score zero when the history is too short to show it;
  // only the balance-sheet measures give their weight back when absent
  let score = 0;
  let weights = 10 + 45;
  if (roc !== null) { score += band(roc, 0.08, ROC_CEILING) * 30; weights += 30; }
  if (hurdle !== null) { score += hurdle * 15; weights += 15; }
  if (margin !== null) score += band(margin, 0.05, 0.35) * 10;
  if (revDrawdown !== null) score += band(revDrawdown, -0.3, 0) * 20;
  if (revUp !== null) score += revUp * 15;
  if (marginFloor !== null) score += marginFloor * 10;

  return {
    score: (score / weights) * 100,
    roc,
    hurdle,
    margin,
    marginFloor,
    revUp,
    drawdown: revDrawdown,
    span: span.length,
  };
}

export function buildRow(ticker: string, data: StockData): WatchRow {
  const years = data.years;
  const latest = years[years.length - 1];
  const fiveAgo = years.find((y) => y.year === latest.year - 5) ?? years[0];
  const span = latest.year - fiveAgo.year;

  // Median P/E over up to the last 10 years with positive earnings
  const peHistory = years
    .slice(-10)
    .map((y) => y.peMultiple)
    .filter((pe) => pe > 0);
  const medianPe = median(peHistory);

  const price = data.currentPrice;
  const currentPe = price && latest.eps > 0 ? price / latest.eps : null;
  const premium =
    currentPe != null && medianPe != null && medianPe > 0 ? currentPe / medianPe - 1 : null;

  const epsCAGR = fiveAgo.eps > 0 && latest.eps > 0 ? cagr(fiveAgo.eps, latest.eps, span) : null;
  const divYield = price && price > 0 ? latest.dividendsPerShare / price : null;

  // If P/E reverts to its median while EPS compounds at the (capped) historical rate
  let impliedReturn: number | null = null;
  if (price && price > 0 && medianPe != null && latest.eps > 0 && epsCAGR != null) {
    const g = Math.min(Math.max(epsCAGR, 0), MAX_ASSUMED_GROWTH);
    const futurePrice = medianPe * latest.eps * Math.pow(1 + g, 5);
    impliedReturn = Math.pow(futurePrice / price, 1 / 5) - 1 + (divYield ?? 0);
  }

  return {
    ticker: data.ticker,
    name: data.name,
    currency: data.currency,
    currentPrice: price,
    currentPe,
    medianPe,
    premium,
    epsCAGR,
    divYield,
    impliedReturn,
    qualityScore: qualityScore(years),
    moat: moatEvidence(years),
    beta12w: data.beta12w ?? null,
    yearsOfData: years.length,
    ...(data.earningsBasis === "operating" ? { operatingEarnings: true } : {}),
  };
}
