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
  const shares = year?.sharesAllClasses ?? null;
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
