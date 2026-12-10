/**
 * Shapes and small helpers for the Lima exchange pages, shared by the board
 * and the company view. The data behind them comes from scripts/refresh-bvl.ts
 * (prices) and scripts/refresh-bvl-fundamentals.ts (filings).
 */

export interface BvlQuote {
  /** Lima mnemonic, e.g. ALICORC1 */
  nemonico: string;
  /** Yahoo-style symbol, for URLs and lookups */
  ticker: string;
  name: string;
  shortName: string;
  sector: string | null;
  segment: string;
  /** "PEN" or "USD" */
  currency: string;
  last: number | null;
  lastDate: string | null;
  previous: number | null;
  previousDate: string | null;
  changePct: number | null;
  bid: number | null;
  ask: number | null;
  open: number | null;
  low: number | null;
  high: number | null;
  volume: number | null;
  turnover: number | null;
  trades: number | null;
  sessions: number;
  firstDate: string | null;
  low52: number | null;
  high52: number | null;
  close1y: number | null;
  close5y: number | null;
  /**
   * Median turnover in soles on the sessions this line actually traded, over
   * the last two years. On this board liquidity decides what is investable
   * long before valuation does.
   */
  turnoverMedian: number | null;
  /** Sessions with a trade in the last year */
  tradedDays1y: number;
}

export interface BvlQuotesJson {
  updated: string;
  source: string;
  api: string;
  asOf: string | null;
  count: number;
  traded: number;
  quotes: BvlQuote[];
}

export interface BvlYear {
  year: number;
  equity: number | null;
  netIncome: number | null;
  /** Parent-only: not comparable across companies, see the refresh script */
  revenue: number | null;
  shares: number | null;
  sharesAllClasses: number | null;
}

export interface BvlFundamentalsJson {
  updated: string;
  note: string;
  years: number[];
  count: number;
  companies: Record<string, { name: string; years: BvlYear[] }>;
}

/** One company's closes: [date, close, volume]. */
export type Bar = [string, number, number | null];

export interface BvlSeriesJson {
  nemonico: string;
  name: string;
  currency: string;
  bars: Bar[];
}

/* ── Formatting ────────────────────────────────── */

export function sym(currency: string) {
  return currency === "USD" ? "$" : "S/";
}

export function fmtPrice(n: number | null, currency: string) {
  if (n == null) return "—";
  const digits = Math.abs(n) < 1 ? 3 : 2;
  return `${sym(currency)}${n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

/** Soles, abbreviated: the bulletin and the turnover column are both in soles. */
export function fmtMoney(n: number | null, currency = "PEN") {
  if (n == null) return "—";
  const s = sym(currency);
  const abs = Math.abs(n);
  if (abs >= 1e9) return `${s}${(n / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${s}${(n / 1e6).toFixed(1)}M`;
  if (abs >= 1e3) return `${s}${(n / 1e3).toFixed(0)}K`;
  return `${s}${n.toFixed(0)}`;
}

export function fmtCount(n: number | null) {
  if (n == null) return "—";
  const abs = Math.abs(n);
  if (abs >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  // Below ten thousand the exact figure is short enough to read, and a
  // session count rounded to "4K" loses the point
  if (abs >= 1e4) return `${(n / 1e3).toFixed(0)}K`;
  return n.toLocaleString("en-US");
}

export function fmtPct(n: number | null, digits = 1) {
  if (n == null) return "—";
  return `${n > 0 ? "+" : ""}${(n * 100).toFixed(digits)}%`;
}

export function pctClass(n: number | null) {
  if (n == null) return "text-muted-foreground";
  if (n > 0) return "text-emerald-500";
  if (n < 0) return "text-red-500";
  return "text-muted-foreground";
}

export function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(a) - Date.parse(b)) / 864e5);
}

/* ── Derived figures ───────────────────────────── */

/**
 * Below this, a share count is the bulletin's column having slipped rather
 * than a real one. The thinnest line on the board still runs to millions.
 */
export const MIN_PLAUSIBLE_SHARES = 100_000;

export function ret(last: number | null, then: number | null) {
  if (last == null || then == null || then <= 0) return null;
  return last / then - 1;
}

export function cagr5(last: number | null, then: number | null) {
  if (last == null || then == null || then <= 0) return null;
  return Math.pow(last / then, 1 / 5) - 1;
}

/** Where the last price sits in the 52-week range, 0 at the low, 1 at the high. */
export function rangePos(q: BvlQuote) {
  if (q.last == null || q.low52 == null || q.high52 == null) return null;
  const span = q.high52 - q.low52;
  if (span <= 0) return null;
  return Math.min(1, Math.max(0, (q.last - q.low52) / span));
}

/**
 * Per-share and return-on-equity figures for one company-year.
 *
 * Earnings belong to the company, so a per-share figure divides by every class
 * of share it lists, not just the one being quoted. The filings are in soles,
 * so a line quoted in dollars gets no price multiples.
 */
export function figures(year: BvlYear | null, quote: Pick<BvlQuote, "last" | "currency"> | null) {
  // The bulletin is a PDF read by column, and now and then a blank cell shifts
  // the row: Grupo BVL's 2024 count reads 1,736. A count that small is a
  // misread, not a company with a thousand shares, and dividing by it turns
  // earnings per share into five figures. See `shareCount` for the repair.
  const filed = year?.sharesAllClasses ?? null;
  const shares = filed != null && filed >= MIN_PLAUSIBLE_SHARES ? filed : null;
  const eps = year?.netIncome != null && shares ? year.netIncome / shares : null;
  const bvps = year?.equity != null && shares ? year.equity / shares : null;
  const roe = year?.netIncome != null && year.equity ? year.netIncome / year.equity : null;
  const comparable = quote?.currency === "PEN";
  const last = quote?.last ?? null;
  return {
    shares,
    eps,
    bvps,
    roe,
    marketCap: comparable && last && shares ? last * shares : null,
    pe: comparable && eps && eps > 0 && last ? last / eps : null,
    pb: comparable && bvps && bvps > 0 && last ? last / bvps : null,
  };
}

/* ── Filed statements ──────────────────────────── */

/**
 * One filing, as scripts/refresh-bvl-eeff.ts leaves it: a bag of canonical
 * account names, in units of the filer's own reporting currency. Which names
 * are present depends on the filing template, so read them defensively. The
 * sixteen in COMMON_FIELDS are on every template.
 */
export interface EeffPeriod {
  year: number;
  quarter: number;
  /** True when the figures cover twelve months */
  full: boolean;
  currency: string;
  values: Record<string, number>;
}

/** A share count for one year, and where it came from. See `shareCount`. */
export interface EeffShares {
  year: number;
  shares: number;
  source: "bulletin" | "capital" | "capital, par assumed";
}

/**
 * Headline figures for an issuer's latest filed year, carried in the index so
 * a page listing the whole board need not fetch two hundred issuer files.
 */
export interface EeffLatest {
  year: number;
  basis: Basis;
  currency: string;
  shares: number | null;
  sharesSource: EeffShares["source"] | null;
  /**
   * Every share the company has issued, listed or not, from capital issued
   * over par. Null where capital and the share count do not reconcile to a
   * round par, which is the signal that the listed line is a minority class
   * and the company cannot be valued from it. See `marketCap`.
   */
  sharesIssued: number | null;
  par: number | null;
  revenue: number | null;
  netIncome: number | null;
  equity: number | null;
  operatingCashFlow: number | null;
  freeCashFlow: number | null;
  dividendsPaid: number | null;
  buybacks: number | null;
  netDebt: number | null;
  /** Median and worst return on equity over the last six filed years */
  roeMedian: number | null;
  roeMin: number | null;
  roeYears: number;
  /** Operating cash flow over net profit: did the profit arrive as cash */
  conversion: number | null;
  /** Net debt over equity */
  gearing: number | null;
  revenueCagr: number | null;
  cashFlowCagr: number | null;
  /** Twelve-month filings on this basis */
  filedYears: number;
}

export interface EeffIssuer {
  rpjCode: string;
  companyCode: string | null;
  name: string;
  sector: string | null;
  tickers: string[];
  /** D company, F bank, E insurer, A pension manager, V clearing house */
  template: string;
  currency: string;
  updated: string;
  source: string;
  api: string;
  /** Parent company alone */
  individual: EeffPeriod[];
  /** The group, where the company files one */
  consolidated: EeffPeriod[];
  /** Shares in issue by year, all classes together */
  shares: EeffShares[];
}

export interface EeffIndexEntry {
  rpjCode: string;
  name: string;
  sector: string | null;
  tickers: string[];
  template: string;
  currency: string;
  years: number[];
  hasConsolidated: boolean;
  latest: EeffLatest | null;
}

export interface EeffIndexJson {
  updated: string;
  source: string;
  api: string;
  note: string;
  count: number;
  byTicker: Record<string, string>;
  issuers: EeffIndexEntry[];
}

/** Parent-only or the whole group. */
export type Basis = "individual" | "consolidated";

export const TEMPLATE_NAMES: Record<string, string> = {
  D: "IFRS company",
  F: "Bank",
  E: "Insurer",
  A: "Pension manager",
  V: "Clearing house",
};

function v(p: EeffPeriod | null, field: string): number | null {
  const n = p?.values[field];
  return typeof n === "number" ? n : null;
}

function sum(p: EeffPeriod | null, ...fields: string[]) {
  let total: number | null = null;
  for (const f of fields) {
    const n = v(p, f);
    if (n != null) total = (total ?? 0) + n;
  }
  return total;
}

/**
 * The cash-flow view of one filed year.
 *
 * Capex is filed as a negative number, being a payment, and so are dividends
 * and buybacks. They are returned with that sign intact, so free cash flow is
 * an addition and a reader can tell a refund from a payment.
 */
export function cashflow(p: EeffPeriod | null) {
  const operating = v(p, "operatingCashFlow");
  const net = v(p, "netIncome");
  const payouts = sum(p, "dividendsPaid", "buybacks");
  const capexAll = sum(p, "capex", "capexIntangibles", "capexOtherAssets");
  return {
    operating,
    investing: v(p, "investingCashFlow"),
    financing: v(p, "financingCashFlow"),
    capex: capexAll,
    // Not operating cash flow dressed up: a filing that carries no capital
    // spending line gives no free cash flow, rather than one equal to the
    // cash flow above it
    free: operating == null || capexAll == null ? null : operating + capexAll,
    dividends: v(p, "dividendsPaid"),
    buybacks: v(p, "buybacks"),
    interestPaid: v(p, "interestPaid"),
    acquisitions: v(p, "acquisitions"),
    cashEnd: v(p, "cashEnd"),
    /** Cash conversion: a year of profit that never arrived as cash reads low */
    conversion: operating != null && net != null && net > 0 ? operating / net : null,
    /** What the company returned to holders, as a positive number */
    returned: payouts == null ? null : -payouts,
  };
}

/**
 * The balance-sheet view, with the debt lines a lender would add up.
 *
 * On the group basis `equity` is the whole group's, minorities included, while
 * `equityOwners` is the part the shares actually own. Per-share figures use
 * the owners' share; it falls back to the total where a filer reports no
 * minorities, which is every parent-only filing.
 */
export function balance(p: EeffPeriod | null) {
  const cash = v(p, "cash");
  const debt = sum(p, "debtCurrent", "debtNonCurrent", "borrowings", "borrowingsCurrent", "debtSecurities");
  const equity = v(p, "equity");
  const owners = v(p, "equityOwners") ?? equity;
  const net = v(p, "netIncomeOwners") ?? v(p, "netIncome");
  const assets = v(p, "totalAssets");
  return {
    assets,
    liabilities: v(p, "totalLiabilities"),
    equity,
    equityOwners: owners,
    minorityInterest: v(p, "minorityInterest"),
    cash,
    debt,
    netDebt: debt == null ? null : debt - (cash ?? 0),
    gearing: debt != null && owners ? (debt - (cash ?? 0)) / owners : null,
    roe: net != null && owners ? net / owners : null,
    roa: net != null && assets ? net / assets : null,
  };
}

/** The income-statement view. Revenue means premiums earned for an insurer. */
export function income(p: EeffPeriod | null) {
  const revenue = v(p, "revenue");
  const operating = v(p, "operatingProfit");
  const group = v(p, "netIncome");
  // What the shares own: a group figure includes profit belonging to
  // minorities in subsidiaries, which no shareholder of this company receives
  const net = v(p, "netIncomeOwners") ?? group;
  const gross = v(p, "grossProfit");
  return {
    revenue,
    grossProfit: gross,
    operating,
    pretax: v(p, "pretaxProfit"),
    tax: v(p, "taxExpense"),
    net,
    netGroup: group,
    netMinorities: v(p, "netIncomeMinorities"),
    grossMargin: revenue && gross != null ? gross / revenue : null,
    operatingMargin: revenue && operating != null ? operating / revenue : null,
    netMargin: revenue && net != null ? net / revenue : null,
    // A bank has no revenue line; these carry its top of the funnel instead
    netInterestIncome: v(p, "netInterestIncome"),
    feeIncome: v(p, "feeIncome"),
  };
}

/** The latest twelve-month filing on a basis, or the latest of any kind. */
export function latestFull(periods: EeffPeriod[]): EeffPeriod | null {
  const full = periods.filter((p) => p.full);
  return full.length ? full[full.length - 1] : (periods[periods.length - 1] ?? null);
}

/**
 * Compound growth of a field across the filed years, ignoring years where it
 * is missing or the starting value is not positive.
 */
export function growth(periods: EeffPeriod[], field: string) {
  const got = periods.filter((p) => p.full && typeof p.values[field] === "number");
  if (got.length < 2) return null;
  const first = got[0].values[field];
  const last = got[got.length - 1].values[field];
  if (first <= 0 || last <= 0) return null;
  return Math.pow(last / first, 1 / (got.length - 1)) - 1;
}

/**
 * A share count, from the bulletin where it is sound and from the filings
 * where it is not.
 *
 * The bulletin is the only source that prints a share count outright, and its
 * column occasionally slips: Grupo BVL's 2024 row reads 1,736 shares, and 2023
 * and 2025 read none at all. The filings never print a count, but they do print
 * capital issued, and Peruvian shares are very often S/1 of par, which makes
 * capital in soles the count in shares.
 *
 * Rather than assume that, calibrate it: in the years both sources cover,
 * capital over the bulletin's count is the par value, and the median of those
 * is used to read a count off capital in the years the bulletin fails. A par
 * near a round figure is snapped to it. With nothing to calibrate against the
 * figure is still returned, on the convention that par is S/1, and `source`
 * says so, so a page can mark it as inferred.
 */
export function shareCount(periods: EeffPeriod[], bulletin: BvlYear[]): EeffShares[] {
  const capitalOf = new Map<number, number>();
  for (const p of periods) {
    if (!p.full) continue;
    const capital = (p.values.capital ?? 0) + (p.values.investmentShares ?? 0);
    if (capital > 0) capitalOf.set(p.year, capital);
  }

  const pars: number[] = [];
  for (const y of bulletin) {
    const shares = y.sharesAllClasses;
    const capital = capitalOf.get(y.year);
    if (shares != null && shares >= MIN_PLAUSIBLE_SHARES && capital) pars.push(capital / shares);
  }

  let par = 1;
  let assumed = true;
  if (pars.length) {
    pars.sort((a, b) => a - b);
    par = pars[Math.floor(pars.length / 2)];
    assumed = false;
    for (const round of [0.01, 0.1, 0.5, 1, 2, 5, 10]) {
      if (Math.abs(par / round - 1) < 0.05) {
        par = round;
        break;
      }
    }
  }

  const fromBulletin = new Map(
    bulletin
      .filter((y) => y.sharesAllClasses != null && y.sharesAllClasses >= MIN_PLAUSIBLE_SHARES)
      .map((y) => [y.year, y.sharesAllClasses as number]),
  );

  const years = [...new Set([...fromBulletin.keys(), ...capitalOf.keys()])].sort((a, b) => a - b);
  const out: EeffShares[] = [];
  for (const year of years) {
    const filed = fromBulletin.get(year);
    if (filed != null) {
      out.push({ year, shares: filed, source: "bulletin" });
      continue;
    }
    const capital = capitalOf.get(year);
    if (capital && par > 0) {
      out.push({ year, shares: capital / par, source: assumed ? "capital, par assumed" : "capital" });
    }
  }
  return out;
}

/* ── Screening ─────────────────────────────────── */

/** Why a listing cannot be valued, or null where it can. */
export type ScreenBlock =
  | "no filings"
  | "never traded"
  | "not traded recently"
  | "classes quoted in different currencies"
  | "quote and filings in different currencies"
  | "share count does not reconcile to capital issued"
  | "listed classes are a minority of capital"
  | null;

export interface ScreenRow {
  issuer: EeffIndexEntry;
  /** The most traded line of this issuer, which the row is keyed by */
  quote: BvlQuote;
  tickers: string[];
  blocked: ScreenBlock;
  /** Sessions since the board's last, for the most recently traded class */
  stale: number | null;
  /** Median turnover a day in soles, summed across the issuer's classes */
  liquidity: number | null;
  /** Sessions the most active class traded in, over the last year */
  tradedDays1y: number;
  /** True where the newest filing is old enough that the price has moved on */
  staleFilings: boolean;
  marketCap: number | null;
  /** Share of issued capital the priced classes account for */
  coverage: number | null;
  pe: number | null;
  pb: number | null;
  fcfYield: number | null;
  payoutYield: number | null;
}

/** ALICORI1 and ALICORC1 are one company; ALICORI1 and ALICORI2 one series. */
function seriesOf(nemonico: string) {
  return nemonico.replace(/\d+$/, "");
}

/**
 * One row of the screen: what a listing is worth, and whether that can be
 * said at all.
 *
 * Market capitalisation is the sum over every class the company has issued,
 * each at its own price, because a Lima company often lists several classes
 * at very different prices: Backus's voting shares trade near ten times its
 * non-voting ones. A class that is quoted but never trades takes the price of
 * its own series rather than the company's headline price.
 *
 * A row is blocked rather than guessed. The common cases are a company whose
 * filings are in dollars against a quote in soles, and one whose listed class
 * is a minority of its capital.
 */
export function screenRow(
  issuer: EeffIndexEntry,
  quotes: Map<string, BvlQuote>,
  bulletin: Record<string, { years: BvlYear[] }>,
  asOf: string | null,
  staleDays = 45,
): ScreenRow | null {
  const listed = issuer.tickers.map((t) => quotes.get(t)).filter((q): q is BvlQuote => !!q);
  if (!listed.length) return null;
  const lead = listed.reduce((a, b) => (b.sessions > a.sessions ? b : a));

  const base: ScreenRow = {
    issuer,
    quote: lead,
    tickers: listed.map((q) => q.nemonico),
    blocked: null,
    stale: null,
    liquidity: listed.reduce((n, q) => n + (q.turnoverMedian ?? 0), 0) || null,
    // The busiest class, not the sum: six classes of one company trading on
    // the same two hundred days is two hundred days, not twelve hundred
    tradedDays1y: Math.max(...listed.map((q) => q.tradedDays1y)),
    staleFilings: false,
    marketCap: null,
    coverage: null,
    pe: null,
    pb: null,
    fcfYield: null,
    payoutYield: null,
  };

  const latest = issuer.latest;
  if (!latest) return { ...base, blocked: "no filings" };
  // A multiple divides today's price by a year that may be long past: some
  // companies on this board simply stopped filing
  base.staleFilings = !!asOf && Number(asOf.slice(0, 4)) - latest.year > 2;

  const traded = listed.filter((q) => q.lastDate);
  if (!traded.length) return { ...base, blocked: "never traded" };
  const newest = traded.reduce((a, b) => (b.lastDate! > a.lastDate! ? b : a)).lastDate!;
  base.stale = asOf ? daysBetween(asOf, newest) : null;
  if (base.stale != null && base.stale > staleDays) return { ...base, blocked: "not traded recently" };

  const currencies = new Set(traded.map((q) => q.currency));
  if (currencies.size > 1) return { ...base, blocked: "classes quoted in different currencies" };
  if (!currencies.has(latest.currency)) {
    return { ...base, blocked: "quote and filings in different currencies" };
  }
  if (!latest.sharesIssued) {
    return { ...base, blocked: "share count does not reconcile to capital issued" };
  }

  // A price for each series, most traded class first
  const priceOf = new Map<string, number>();
  for (const q of [...listed].sort((a, b) => b.sessions - a.sessions)) {
    if (q.last != null) {
      const key = seriesOf(q.nemonico);
      if (!priceOf.has(key)) priceOf.set(key, q.last);
    }
  }

  let cap = 0;
  let counted = 0;
  for (const q of listed) {
    const years = bulletin[q.nemonico]?.years ?? [];
    const shares = [...years].reverse().find((y) => y.shares)?.shares ?? null;
    if (!shares) continue;
    counted += shares;
    const price = priceOf.get(seriesOf(q.nemonico));
    if (price != null) cap += shares * price;
  }

  base.coverage = counted / latest.sharesIssued;
  if (base.coverage < 0.9 || !cap) {
    return { ...base, blocked: "listed classes are a minority of capital" };
  }

  const payout =
    latest.dividendsPaid == null && latest.buybacks == null
      ? null
      : -((latest.dividendsPaid ?? 0) + (latest.buybacks ?? 0));
  return {
    ...base,
    marketCap: cap,
    pe: latest.netIncome && latest.netIncome > 0 ? cap / latest.netIncome : null,
    pb: latest.equity && latest.equity > 0 ? cap / latest.equity : null,
    fcfYield: latest.freeCashFlow != null ? latest.freeCashFlow / cap : null,
    payoutYield: payout != null ? payout / cap : null,
  };
}
