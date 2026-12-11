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
   * long before valuation does. This is depth when it trades, not liquidity:
   * a line that trades ten times a year at fifty thousand soles has a median
   * of fifty thousand and is not a line anyone can deal in.
   */
  turnoverMedian: number | null;
  /**
   * Turnover in soles a session over the last year, averaged across every
   * session the market held, the ones this line did not trade in included.
   * The honest liquidity figure, and for most of this board a very small one.
   */
  turnoverAvg1y: number | null;
  /** Sessions with a trade in the last year */
  tradedDays1y: number;
  /** Sessions traded a year, averaged over this line's whole history */
  tradedDaysAvg: number | null;
  /**
   * Shares and soles that changed hands over the last year. Days traded says
   * how often a line deals; these say how much, and against the shares in issue
   * they say what share of a company a year of trading moves.
   */
  volume1y: number | null;
  turnover1y: number | null;
}

export interface BvlQuotesJson {
  updated: string;
  source: string;
  api: string;
  asOf: string | null;
  count: number;
  traded: number;
  /** Sessions the market held in the last year, the denominator for days traded */
  sessions1y: number;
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

/**
 * Soles per dollar, as the exchange's own books imply them.
 *
 * Eight companies here keep their accounts in dollars while their shares are
 * quoted in soles: Volcan, Minsur, Cerro Verde and the rest of the miners. No
 * multiple can be struck for them without a rate, and taking the rate from a
 * central bank feed would mean a second source for one number on a page that
 * otherwise comes wholly from the exchange. So it is derived from the board:
 * for a dollar-quoted line, the API reports the price in dollars and the
 * turnover in soles, and the quotient of the two over the volume is the rate
 * the market cleared at. See scripts/refresh-bvl.ts.
 */
export interface FxJson {
  updated: string;
  source: string;
  note: string;
  /** Sessions a rate could be read from */
  sessions: number;
  latest: { date: string; rate: number } | null;
  /** Year -> soles per dollar at that year's last session */
  yearEnd: Record<string, number>;
}

/**
 * The rate a filed year was struck at: its own year end, not today's.
 *
 * A balance sheet dated 31 December was translated at the rate of that day,
 * and a multiple that moved every morning because the sol moved would be
 * reporting the currency rather than the company. Where the board has no
 * history for the year, the nearest year it does have stands in, and the
 * caller is told which year that was so it can say so.
 */
export function fxRate(fx: FxJson | null, year: number) {
  if (!fx) return null;
  const years = Object.keys(fx.yearEnd)
    .map(Number)
    .filter((y) => Number.isFinite(y));
  if (!years.length) return null;
  const pick = years.reduce((a, b) => (Math.abs(b - year) <= Math.abs(a - year) ? b : a));
  const rate = fx.yearEnd[String(pick)];
  return rate ? { rate, year: pick } : null;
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
export function figures(
  year: BvlYear | null,
  quote: Pick<BvlQuote, "last" | "currency"> | null,
  /**
   * What the whole company is worth, where the caller knows better than price
   * times share count. It does know better whenever a company's classes carry
   * different par values, since then no single price describes them: Backus's
   * voting shares are S/10 of par against S/1, so its price a share times its
   * shares comes to little over half the company.
   */
  companyValue?: number | null,
) {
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
  const marketCap =
    companyValue ?? (comparable && last && shares ? last * shares : null);
  const net = year?.netIncome ?? null;
  const equity = year?.equity ?? null;
  return {
    shares,
    eps,
    bvps,
    roe,
    marketCap,
    pe: marketCap && net != null && net > 0 ? marketCap / net : null,
    pb: marketCap && equity != null && equity > 0 ? marketCap / equity : null,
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
   * Every share the company has issued, each class of them, listed or not.
   * Where a class is unlisted its count is read off its capital at the listed
   * class's par, so this can exceed `shares`, which is only what the bulletin
   * counted. See `capital` for the breakdown and `capitalStructure`.
   */
  sharesIssued: number | null;
  par: number | null;
  /** Every class of share the company has issued, and which of them trade */
  capital: CapitalStructure | null;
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

/* ── Capital structure ─────────────────────────── */

/**
 * One kind of share a company has issued.
 *
 * Peruvian companies carry two: acciones comunes, which vote, and acciones de
 * inversion, which do not. The second kind began as a compulsory profit share
 * for employees and was later made tradable, and it participates in dividends
 * in proportion to its nominal value rather than its number, which is why
 * capital rather than share count is the weight to value a company by.
 */
export interface CapitalClass {
  kind: "common" | "investment";
  /** Capital subscribed to this kind, in the filing's currency */
  capital: number;
  /** This kind's share of all capital subscribed */
  weight: number;
  /** Board tickers of this kind. Empty where the kind does not trade. */
  tickers: string[];
  /**
   * Shares counted against each board ticker of this kind. Kept per ticker
   * because series of one kind trade apart: Backus's A shares are S/255 and
   * its B shares S/290, both of them common.
   */
  counted: Record<string, number>;
  /** Shares of this kind */
  shares: number | null;
  /**
   * True where the count was read off capital rather than counted: the
   * bulletin only counts a class that is listed.
   */
  estimated: boolean;
  /**
   * Capital over shares. It is not the same for both kinds: Backus's common
   * shares carry S/10 of par and its investment shares S/1, which is why one
   * class's count cannot be taken as the other's.
   */
  par: number | null;
}

export interface CapitalStructure {
  year: number;
  currency: string;
  /** Capital subscribed, every kind together */
  capital: number;
  classes: CapitalClass[];
  /** Every share of every kind, the estimated counts included */
  sharesIssued: number | null;
  /** Capital in kinds that trade, over all capital */
  listedWeight: number;
  /** True where a kind of share the company has issued does not trade */
  partlyListed: boolean;
  /**
   * True where capital over the share count comes to more than S/10.50 a share.
   * Nothing that trades properly on this board is above S/10 of par: Backus's
   * voting shares are exactly that and are the dearest of them.
   *
   * On its own it means nothing. A company that is closely held and barely
   * trades really can carry a large par, and several here do: Prima AFP's
   * shares are S/1,000 each and Sedapal's S/6,486, both of them wholly owned.
   * In a company that trades regularly it is the signature of a count covering
   * only the free float, with a parent or the state holding unlisted shares of
   * the same class. Hidrandina's count comes to S/21 of par against a price of
   * S/0.95 and it trades a hundred days a year, which is the second case.
   *
   * The capital accounts cannot separate one holder of a class from another, so
   * nothing in the filings settles it. See `screenRow`, which only passes this
   * on for a company with a real market.
   */
  parSuspect: boolean;
  /** Shares the company holds in itself, as the filing carries it: negative */
  treasury: number | null;
}

/**
 * ALICORI1 and ALICORC1 are one company; ALICORI1 and ALICORI2 one series.
 * The character before the trailing digits says which kind of share it is.
 */
function seriesOf(nemonico: string) {
  return nemonico.replace(/\d+$/, "");
}

function kindOf(nemonico: string): CapitalClass["kind"] {
  return seriesOf(nemonico).slice(-1) === "I" ? "investment" : "common";
}

/**
 * Every class of share a company has issued, from its capital accounts.
 *
 * This is the fact the rest of the Lima pages turn on. Dozens of companies
 * here list only their non-voting minority class and leave the common shares
 * with the founding family, unlisted and uncounted: the bulletin's share count
 * for Gloria is 39.1m, which is its investment shares alone, while its common
 * capital is ten times larger. Divide the whole company's equity by the listed
 * count and price to book comes to a few hundredths, which reads as deep value
 * and is an artefact of the denominator.
 *
 * The capital accounts give the whole picture: common capital and
 * investment-share capital are filed on separate lines, so the weight of what
 * trades is `listedWeight` and the rest is the stake nobody can buy. Counts
 * come from the bulletin for a class that trades, and from capital at the
 * other class's par for one that does not, which is marked `estimated`
 * because the two pars need not agree.
 */
export function capitalStructure(
  period: EeffPeriod | null,
  tickers: string[],
  bulletin: Record<string, { years: BvlYear[] }>,
  companyShares: number | null = null,
): CapitalStructure | null {
  if (!period) return null;
  const subscribed: Record<CapitalClass["kind"], number> = {
    common: period.values.capital ?? 0,
    investment: period.values.investmentShares ?? 0,
  };
  const total = subscribed.common + subscribed.investment;
  if (total <= 0) return null;

  // What the bulletin counted, per class. A class with several series on the
  // board is the sum of them: Backus lists four lines of common shares, one of
  // them only 90,324 shares, so no count here is too small to matter.
  //
  // The count must come from the filing's own year. Capital changes: Grupo BVL
  // reduced its by a fifth in 2023, and a count from a later year read against
  // an earlier year's capital invents a par value.
  const countedBy: Record<CapitalClass["kind"], Record<string, number>> = {
    common: {},
    investment: {},
  };
  const listedBy: Record<CapitalClass["kind"], string[]> = { common: [], investment: [] };
  for (const ticker of tickers) {
    const kind = kindOf(ticker);
    listedBy[kind].push(ticker);
    const shares = bulletin[ticker]?.years.find((y) => y.year === period.year)?.shares;
    if (shares) countedBy[kind][ticker] = shares;
  }
  const countedTotal = (kind: CapitalClass["kind"]) =>
    Object.values(countedBy[kind]).reduce((a, b) => a + b, 0);

  const kinds = (["common", "investment"] as const).filter((k) => subscribed[k] > 0);
  // A count the bulletin's PDF column slipped on reads as an absurd par: Grupo
  // BVL's 2024 row says 1,736 shares against S/132.9m of capital, which would
  // be S/76,552 a share. The ceiling is loose because a closely held company
  // here really can carry a large par: Prima AFP's 96,242 shares are S/1,000
  // each, and that is the filing agreeing with the bulletin, not a misread.
  for (const kind of kinds) {
    const sum = countedTotal(kind);
    const par = sum > 0 ? subscribed[kind] / sum : 0;
    if (par < 0.01 || par > 10_000) countedBy[kind] = {};
  }
  // A par to read an unlisted class's count off its capital. Taken from the
  // classes that were counted, and S/1 where none was, which is the par most
  // of this board was issued at.
  const pars = kinds
    .filter((k) => countedTotal(k) > 0)
    .map((k) => subscribed[k] / countedTotal(k));
  const fallbackPar = pars.length ? pars.reduce((a, b) => a + b, 0) / pars.length : 1;

  const classes: CapitalClass[] = kinds.map((kind) => {
    // One class and nothing counted: the company-level count stands in, since
    // with a single kind of share it is that kind's count
    const whole = kinds.length === 1 && companyShares ? companyShares : null;
    const sum = countedTotal(kind);
    const direct = sum > 0 ? sum : whole;
    const shares = direct ?? (fallbackPar > 0 ? subscribed[kind] / fallbackPar : null);
    return {
      kind,
      capital: subscribed[kind],
      weight: subscribed[kind] / total,
      tickers: listedBy[kind],
      counted: countedBy[kind],
      shares,
      estimated: direct == null,
      par: shares ? subscribed[kind] / shares : null,
    };
  });

  const listedCapital = classes
    .filter((c) => c.tickers.length)
    .reduce((n, c) => n + c.capital, 0);
  const issued = classes.reduce<number | null>(
    (n, c) => (c.shares == null ? n : (n ?? 0) + c.shares),
    null,
  );

  // Judged on the class carrying the most capital, and only where its count was
  // counted rather than read off capital, since an estimated count sets its own
  // par and would never flag
  const biggest = [...classes].sort((a, b) => b.capital - a.capital)[0];
  return {
    year: period.year,
    currency: period.currency,
    capital: total,
    classes,
    sharesIssued: issued,
    listedWeight: listedCapital / total,
    partlyListed: listedCapital / total < 0.98,
    parSuspect: !!biggest && !biggest.estimated && (biggest.par ?? 0) > 10.5,
    treasury: period.values.treasuryShares ?? null,
  };
}

/**
 * What one class of share is worth at the board's prices.
 *
 * Each series of the class goes at its own price, because series of one kind
 * trade apart: Backus's common shares are listed as four lines, the A series
 * at S/255 and the B series at S/290. A series that is quoted and has never
 * printed a trade takes its series' price (BACKUAC2 carries 75.7m shares and
 * no trade of its own), and whatever the bulletin left uncounted goes at the
 * class's most traded price.
 */
export function classValue(cls: CapitalClass, quotes: Map<string, BvlQuote>) {
  const lines = cls.tickers
    .map((t) => quotes.get(t))
    .filter((q): q is BvlQuote => !!q)
    .sort((a, b) => b.sessions - a.sessions);

  const priceOf = new Map<string, number>();
  for (const q of lines) {
    const key = seriesOf(q.nemonico);
    if (q.last != null && !priceOf.has(key)) priceOf.set(key, q.last);
  }
  const lead =
    lines.map((q) => priceOf.get(seriesOf(q.nemonico))).find((p): p is number => p != null) ?? null;

  let value: number | null = null;
  if (lead != null && cls.shares != null) {
    let sum = 0;
    let left = cls.shares;
    for (const [ticker, shares] of Object.entries(cls.counted)) {
      sum += shares * (priceOf.get(seriesOf(ticker)) ?? lead);
      left -= shares;
    }
    if (left > 0) sum += left * lead;
    value = sum;
  }
  // What to print as the class's price: the series carrying the most shares,
  // not the most traded one. Backus's B series deals more often but its A
  // series holds 97% of the voting shares, so S/255 is the figure that
  // describes the class and S/290 is the one that misleads.
  let headline = lead;
  let most = 0;
  for (const [ticker, shares] of Object.entries(cls.counted)) {
    const price = priceOf.get(seriesOf(ticker));
    if (price != null && shares > most) {
      most = shares;
      headline = price;
    }
  }
  // Shares of this class that changed hands over the last year, across every
  // series of it. A count, not a value: it answers how many shares, where
  // "days a year" only answers how often.
  const volume1y = lines.reduce<number | null>(
    (n, q) => (q.volume1y == null ? n : (n ?? 0) + q.volume1y),
    null,
  );
  return {
    lines,
    price: headline,
    prices: [...priceOf],
    value,
    volume1y,
    /** That volume as a share of the class, so it reads against the structure */
    turnedOver: volume1y != null && cls.shares ? volume1y / cls.shares : null,
  };
}

/* ── Screening ─────────────────────────────────── */

/**
 * The least share of a company's capital that can trade and still carry a
 * valuation of the whole. Gloria at a tenth is a stretch worth printing;
 * Buenaventura at a thousandth is not a valuation at all.
 */
export const MIN_LISTED_WEIGHT = 0.05;

/** Why a listing cannot be valued, or null where it can. */
export type ScreenBlock =
  | "no filings"
  | "never traded"
  | "not traded recently"
  | "classes quoted in different currencies"
  | "quote and filings in different currencies"
  | "a fund, not a company"
  | "no capital account filed"
  | "no share count for the class that trades"
  | "too little of the capital trades"
  | null;

export interface ScreenRow {
  issuer: EeffIndexEntry;
  /** The most traded line of this issuer, which the row is keyed by */
  quote: BvlQuote;
  tickers: string[];
  blocked: ScreenBlock;
  /** Sessions since the board's last, for the most recently traded class */
  stale: number | null;
  /** Turnover a day in soles averaged over every session, across all classes */
  liquidity: number | null;
  /** Median turnover on the sessions that did trade: depth, not liquidity */
  depth: number | null;
  /** Sessions the most active class traded in, over the last year */
  tradedDays1y: number;
  /** Sessions a year the most active class trades in, over its whole history */
  tradedDaysAvg: number | null;
  /** Soles that changed hands over the last year, across every class */
  turnover1y: number | null;
  /**
   * What share of the listed value changed hands over the last year. Days
   * traded says how often a company deals and this says how much: Ferreycorp
   * turns over a sixth of itself in a year and Grupo BVL a seven-thousandth.
   */
  velocity: number | null;
  /** True where the newest filing is old enough that the price has moved on */
  staleFilings: boolean;
  /** What the classes that trade are worth: the part of the company on sale */
  marketCap: number | null;
  /**
   * The whole company at the same value per unit of capital, the unlisted
   * classes included. Equal to `marketCap` where everything is listed.
   */
  companyValue: number | null;
  /** Share of subscribed capital that trades, 1 where all of it does */
  listedWeight: number | null;
  /**
   * True where the share count may be the free float rather than the company:
   * the par it implies is high and the shares trade often enough that a high
   * par is hard to credit. See `CapitalStructure.parSuspect`.
   */
  parSuspect: boolean;
  /** Set where the filings had to be converted into the currency of the quote */
  fx: { rate: number; year: number; from: string; to: string } | null;
  pe: number | null;
  pb: number | null;
  fcfYield: number | null;
  payoutYield: number | null;
}

/**
 * One row of the screen: what a listing is worth, and whether that can be
 * said at all.
 *
 * Market capitalisation is the sum over every class that trades, each at its
 * own price, because a Lima company often lists several classes at very
 * different prices: Backus's voting shares cost nine times its non-voting ones
 * a share. Per unit of nominal capital the gap mostly closes, which is what
 * makes `companyValue` possible: where a class does not trade at all, the
 * company as a whole is carried at the same value per unit of capital as the
 * classes that do.
 *
 * It closes to within about an eighth, not exactly. Backus is the one company
 * here with both kinds on the board, and against S/29.10 a sol of par for the
 * non-voting class its B series prices at S/29.00 and its A series, which is
 * 97% of the voting class, at S/25.50. The voting shares being the cheaper per
 * unit of capital, a company whose only listed line is the non-voting class
 * will tend to read dearer here than it is.
 *
 * That is the one assumption in this function. `listedWeight` says how much of
 * the company it is applied to, so a reader can see when it is doing no work
 * (most companies, where everything is listed) and when it is carrying the
 * whole figure (Gloria, where a tenth of the capital trades).
 *
 * Where a company files in one currency and trades in another, the filings are
 * converted at the rate the board itself cleared at on the last session of the
 * filed year. A row is still blocked rather than guessed where no rate is to
 * hand, or where nothing counts the shares.
 */
/**
 * Collective vehicles, whose filings are not the thing that trades.
 *
 * An ETF's price follows a basket of other companies, and a securitised
 * certificate's follows the trust behind it, while the accounts filed on this
 * board belong to the *titulizadora* that administers the trust. Grupo Coril's
 * own equity is no more the value of a certificate it issued than a bank's
 * equity is the value of a deposit. A multiple on either is a category error
 * rather than a cheap share, so these are set aside instead of priced: the van
 * Eck ETF reads at 58 times book if you let it through.
 */
const COLLECTIVE = /sociedad tituliz|fondo de inversi|fondo burs|\betf\b/i;
const COLLECTIVE_SECTORS = new Set(["Etfs", "Fondos De Inversión"]);

export function screenRow(
  issuer: EeffIndexEntry,
  quotes: Map<string, BvlQuote>,
  asOf: string | null,
  staleDays = 45,
  /** Year-end rates, for the miners that file in dollars and trade in soles */
  fx: FxJson | null = null,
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
    // Turnover adds across classes, since it is value changing hands in the
    // same company
    liquidity: listed.reduce((n, q) => n + (q.turnoverAvg1y ?? 0), 0) || null,
    depth: listed.reduce((n, q) => n + (q.turnoverMedian ?? 0), 0) || null,
    // Days, though, take the busiest class rather than the sum: six classes of
    // one company trading on the same two hundred days is two hundred days,
    // not twelve hundred
    tradedDays1y: Math.max(...listed.map((q) => q.tradedDays1y)),
    tradedDaysAvg: Math.max(...listed.map((q) => q.tradedDaysAvg ?? 0)) || null,
    turnover1y: listed.reduce((n, q) => n + (q.turnover1y ?? 0), 0) || null,
    velocity: null,
    staleFilings: false,
    marketCap: null,
    companyValue: null,
    listedWeight: null,
    parSuspect: false,
    fx: null,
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

  if (COLLECTIVE_SECTORS.has(issuer.sector ?? "") || COLLECTIVE.test(issuer.name)) {
    return { ...base, blocked: "a fund, not a company" };
  }

  const currencies = new Set(traded.map((q) => q.currency));
  if (currencies.size > 1) return { ...base, blocked: "classes quoted in different currencies" };
  // A dollar filer quoted in soles is converted at the rate its own year ended
  // at, which the board itself supplies. Without a rate the row stays blocked
  // rather than being struck at a guess.
  const quoted = [...currencies][0];
  let rate = 1;
  if (quoted !== latest.currency) {
    const found = fxRate(fx, latest.year);
    if (!found) return { ...base, blocked: "quote and filings in different currencies" };
    rate = quoted === "PEN" ? found.rate : 1 / found.rate;
    base.fx = { rate, year: found.year, from: latest.currency, to: quoted };
  }
  const structure = latest.capital;
  if (!structure) return { ...base, blocked: "no capital account filed" };
  // A large par is only suspicious in a company with a market. In one that
  // trades a handful of days a year it is ordinary, and most of the ones this
  // catches are wholly owned subsidiaries whose par really is S/100 or more.
  base.parSuspect = structure.parSuspect && (base.tradedDaysAvg ?? 0) >= 60;

  // Each class at the price of its own most traded series: a class quoted in
  // several series takes the price of the one that actually deals, not the
  // company's headline price
  let cap = 0;
  let pricedCapital = 0;
  for (const cls of structure.classes) {
    const { value } = classValue(cls, quotes);
    if (value == null) continue;
    cap += value;
    pricedCapital += cls.capital;
  }
  if (!cap || !pricedCapital) {
    return { ...base, blocked: "no share count for the class that trades" };
  }

  // The whole company at what the traded classes are worth per unit of capital
  base.listedWeight = pricedCapital / structure.capital;
  // Below a twentieth the sum stops being a valuation and becomes a twenty-fold
  // extrapolation off a sliver. Buenaventura's Lima line is a thousandth of its
  // capital, the common shares being listed in New York instead, and Indeco's
  // is a thirty-fifth.
  if (base.listedWeight < MIN_LISTED_WEIGHT) {
    return { ...base, blocked: "too little of the capital trades" };
  }
  const value = cap / base.listedWeight;
  // Against what trades, not against the whole company: it is the float a
  // holder of the listed class has to deal in
  base.velocity = base.turnover1y == null ? null : base.turnover1y / cap;

  const payout =
    latest.dividendsPaid == null && latest.buybacks == null
      ? null
      : -((latest.dividendsPaid ?? 0) + (latest.buybacks ?? 0));
  // Every filed figure into the currency the shares are quoted in. `rate` is 1
  // for the two hundred odd companies that report in the currency they trade in.
  const net = latest.netIncome == null ? null : latest.netIncome * rate;
  const equity = latest.equity == null ? null : latest.equity * rate;
  const fcf = latest.freeCashFlow == null ? null : latest.freeCashFlow * rate;
  return {
    ...base,
    marketCap: cap,
    companyValue: value,
    pe: net && net > 0 ? value / net : null,
    pb: equity && equity > 0 ? value / equity : null,
    fcfYield: fcf != null ? fcf / value : null,
    payoutYield: payout != null ? (payout * rate) / value : null,
  };
}
