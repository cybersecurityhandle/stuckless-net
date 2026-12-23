/**
 * Lima Stock Exchange (BVL) prices.
 *
 * Yahoo has no data for Lima listings: a `.LM` symbol resolves a company name
 * and then serves no price and no financials. The BVL's own site is an Angular
 * app over a public JSON backend, dataondemand.bvl.com.pe, which needs no key,
 * no account and no token, and sends `access-control-allow-origin: *`.
 *
 * Two endpoints, both public:
 *   POST /v1/stock-quote/market                          the whole board
 *   GET  /v1/issuers/stock?name=&startDate=&endDate=      daily OHLCV, by issuer
 *
 * History reaches back to 2012 for names listed that long. Neither endpoint is
 * documented by the BVL, so a shape change is a question of when: the job fails
 * loudly rather than writing a half-empty file.
 *
 * Writes:
 *   public/bvl/quotes.json            latest quote per local instrument
 *   public/bvl/history/{YYYY}.csv     daily OHLCV, one file per year
 *   public/bvl/series/{NEMONICO}.json one company's closes, for its chart
 *
 * Segments: RV1 is the main Peru board (~96 instruments, ~20 trade on a given
 * day), RV2 the illiquid Peru board (~154, typically none trade), RV3 the
 * international segment (~550 mostly-US names cross-quoted in Lima, which
 * EDGAR and Yahoo already cover properly). Only RV1 and RV2 are kept.
 *
 * Usage: npm run refresh-bvl
 *   ONLY=ALICORC1,FERREYC1   only these instruments
 *   FULL=1                   re-download every instrument's full history
 *   SINCE=2012-01-01         earliest date to ask for (default 2012-01-01)
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";

const HOST = "https://dataondemand.bvl.com.pe";
const BOARD = `${HOST}/v1/stock-quote/market`;
const HISTORY = `${HOST}/v1/issuers/stock`;
const SOURCE = "https://www.bvl.com.pe/";
const HEADERS = { "User-Agent": "stuckless.net (+https://stuckless.net)" };
const LOCAL_SEGMENTS = new Set(["RV1", "RV2"]);
const DIR = join(process.cwd(), "public", "bvl");
const HIST_DIR = join(DIR, "history");
const SERIES_DIR = join(DIR, "series");
const OUT = join(DIR, "quotes.json");
const FX_OUT = join(DIR, "fx.json");

// The history endpoint's own floor; asking earlier just returns less
const EARLIEST = process.env.SINCE || "2012-01-01";
// An incremental run re-asks for the last fortnight, so a correction or a
// session missed while the job was down still lands
const OVERLAP_DAYS = 14;
// Polite pacing: the board is one call, the rest is one call per instrument
const GAP_MS = 250;
// A board that came back half-empty would read as mass delistings
const MIN_LOCAL = 200;

interface BoardRow {
  companyName?: string;
  shortName?: string;
  nemonico?: string;
  sectorDescription?: string;
  lastDate?: string;
  previousDate?: string;
  last?: number | null;
  previous?: number | null;
  opening?: number | null;
  minimun?: number | null; // the API's spelling
  maximun?: number | null;
  buy?: number | null;
  sell?: number | null;
  percentageChange?: number | null;
  negotiatedQuantity?: string;
  negotiatedAmount?: number | null;
  operationsNumber?: string;
  currency?: string;
  segment?: string;
}

interface HistoryRow {
  nemonico?: string;
  date?: string;
  open?: number | null;
  close?: number | null;
  high?: number | null;
  low?: number | null;
  quantityNegotiated?: number | null;
  solAmountNegotiated?: number | null;
  dollarAmountNegotiated?: number | null;
}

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
  /** Session the `last` price is from, YYYY-MM-DD */
  lastDate: string | null;
  previous: number | null;
  previousDate: string | null;
  changePct: number | null;
  bid: number | null;
  ask: number | null;
  open: number | null;
  low: number | null;
  high: number | null;
  /** Shares traded in the session */
  volume: number | null;
  /** Value traded in the session, in `currency` */
  turnover: number | null;
  trades: number | null;
  /** Sessions with a recorded close */
  sessions: number;
  firstDate: string | null;
  low52: number | null;
  high52: number | null;
  /** Close one and five years back, for a return a page can show */
  close1y: number | null;
  close5y: number | null;
  /**
   * Median turnover in soles on the sessions this line actually traded, over
   * the last two years. Depth when it deals, not liquidity: a line that trades
   * ten times a year at fifty thousand soles has a median of fifty thousand
   * and is not a line anyone can deal in.
   */
  turnoverMedian: number | null;
  /**
   * Turnover in soles a session over the last year, averaged across every
   * session the market held, the ones this line did not trade in included. On
   * this board liquidity decides what is investable long before valuation
   * does: the deepest name averages a few hundred thousand soles a day and
   * most of the board averages nothing at all.
   */
  turnoverAvg1y: number | null;
  /** Sessions with a trade in the last year */
  tradedDays1y: number;
  /** Sessions traded a year, averaged over this line's whole history */
  tradedDaysAvg: number | null;
  /**
   * Shares and soles that changed hands over the last year. Against the shares
   * in issue these say how much of a company a year of trading actually moves,
   * which on this board is often a fraction of a percent.
   */
  volume1y: number | null;
  turnover1y: number | null;
}

export interface BvlQuotesJson {
  updated: string;
  source: string;
  api: string;
  /** Latest session any instrument traded in */
  asOf: string | null;
  count: number;
  traded: number;
  /** Sessions the market held in the last year, the denominator for days traded */
  sessions1y: number;
  quotes: BvlQuote[];
}

function day(ts: string | undefined | null): string | null {
  if (!ts) return null;
  const m = /^(\d{4}-\d{2}-\d{2})/.exec(ts);
  return m ? m[1] : null;
}

function num(v: unknown): number | null {
  if (v == null || v === "") return null;
  const n = typeof v === "number" ? v : Number(String(v).replace(/,/g, ""));
  return Number.isFinite(n) ? n : null;
}

/**
 * A price, or nothing. The board and the history endpoint both report a zero
 * open, high and low on a session a line did not deal in, rather than leaving
 * the field out, and a zero taken at face value becomes a 52-week low of
 * nothing at all and a range the price sits at the top of forever. A traded
 * price on this exchange is never zero, so a non-positive one is missing.
 */
function price(v: unknown): number | null {
  const n = num(v);
  return n != null && n > 0 ? n : null;
}

/** "S/" → PEN, "US$" → USD */
function currencyOf(v: string | undefined): string {
  return v && v.includes("$") ? "USD" : "PEN";
}

function shift(date: string, days: number): string {
  return new Date(Date.parse(date) + days * 864e5).toISOString().slice(0, 10);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function getJson(url: string, init?: RequestInit, tries = 3): Promise<unknown> {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { ...init, headers: { ...HEADERS, ...(init?.headers ?? {}) } });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      return await res.json();
    } catch (err) {
      if (i >= tries) throw new Error(`${url.replace(HOST, "")}: ${(err as Error).message}`);
      await sleep(i * 1500);
    }
  }
}


// ── The sol against the dollar, from the board itself ──────────

/**
 * The exchange publishes its own exchange rate, without ever calling it one.
 *
 * Twenty instruments here are quoted in dollars, but the turnover column is in
 * soles for every line on the board. So for any dollar-quoted line that traded,
 * the amount it reports divided by price times volume is the rate the exchange
 * itself used that session. Checked against a soles-quoted line the same
 * division comes to 1.00, and against the BVL's own quarterly bulletin, which
 * converts dollar filers at about 3.365 for 2025, the 31 December 2025 figure
 * here comes to 3.3645.
 *
 * That matters because eight companies on this board keep their accounts in
 * dollars while their shares are quoted in soles, so no multiple can be struck
 * for them without a rate. Taking it from the exchange's own books rather than
 * a central bank feed keeps the whole page sourced from one place, and means
 * the figures reconcile with the bulletin anyone would check them against.
 *
 * Rates are kept per year end, not per day: a filed year was struck at its own
 * year end, and a multiple that moved every morning because the sol moved would
 * be reporting the currency rather than the company.
 */
function exchangeRates(closes: Map<string, Series>, dollarLines: Set<string>) {
  const byDay = new Map<string, number[]>();
  for (const [nemonico, bars] of closes) {
    if (!dollarLines.has(nemonico)) continue;
    for (const [date, b] of bars) {
      if (!b.volume || !b.turnover || !b.close) continue;
      const implied = b.turnover / (b.close * b.volume);
      // A sol has never been worth less than a fifth of a dollar nor more than
      // half of one; anything outside that is a bad row, not a rate
      if (implied < 2 || implied > 5) continue;
      const day = byDay.get(date);
      if (day) day.push(implied);
      else byDay.set(date, [implied]);
    }
  }

  const daily = new Map<string, number>();
  for (const [date, xs] of byDay) {
    xs.sort((a, b) => a - b);
    daily.set(date, xs[Math.floor(xs.length / 2)]);
  }

  // The last session of each year, which is the rate its balance sheets closed at
  const round = (n: number) => Math.round(n * 1e4) / 1e4;
  const dates = [...daily.keys()].sort();
  const yearEnd: Record<string, number> = {};
  for (const date of dates) yearEnd[date.slice(0, 4)] = round(daily.get(date)!);
  const last = dates[dates.length - 1];
  return {
    sessions: daily.size,
    latest: last ? { date: last, rate: round(daily.get(last)!) } : null,
    yearEnd,
  };
}

// ── Stored history ─────────────────────────────────────────────

interface Bar {
  open: number | null;
  high: number | null;
  low: number | null;
  close: number;
  volume: number | null;
  /** Turnover in soles, which the API reports for every instrument */
  turnover: number | null;
}

type Series = Map<string, Bar>; // date → bar
type Closes = Map<string, Series>; // nemonico → series

const COLUMNS = "date,nemonico,open,high,low,close,volume,turnoverPEN";

function histPath(year: string) {
  return join(HIST_DIR, `${year}.csv`);
}

function readHistory(): Closes {
  const out: Closes = new Map();
  if (!existsSync(HIST_DIR)) return out;
  for (const file of readdirSync(HIST_DIR).filter((f) => /^\d{4}\.csv$/.test(f))) {
    const lines = readFileSync(join(HIST_DIR, file), "utf8").split("\n");
    for (const line of lines.slice(1)) {
      if (!line.trim()) continue;
      const [date, nemonico, open, high, low, close, volume, turnover] = line.split(",");
      const c = num(close);
      if (!date || !nemonico || c == null) continue;
      let series = out.get(nemonico);
      if (!series) out.set(nemonico, (series = new Map()));
      series.set(date, {
        open: price(open),
        high: price(high),
        low: price(low),
        close: c,
        volume: num(volume),
        turnover: num(turnover),
      });
    }
  }
  return out;
}

function writeHistory(closes: Closes) {
  const byYear = new Map<string, string[]>();
  for (const [nemonico, series] of closes) {
    for (const [date, b] of series) {
      const year = date.slice(0, 4);
      let lines = byYear.get(year);
      if (!lines) byYear.set(year, (lines = []));
      lines.push(
        [date, nemonico, b.open ?? "", b.high ?? "", b.low ?? "", b.close, b.volume ?? "", b.turnover ?? ""].join(",")
      );
    }
  }
  mkdirSync(HIST_DIR, { recursive: true });
  for (const [year, lines] of byYear) {
    lines.sort();
    writeFileSync(histPath(year), `${COLUMNS}\n${lines.join("\n")}\n`);
  }
  return byYear;
}

/** Close on or before `date`, for a return over a fixed window. */
function closeAsOf(sorted: [string, Bar][], date: string): number | null {
  let found: number | null = null;
  for (const [d, b] of sorted) {
    if (d > date) break;
    found = b.close;
  }
  return found;
}

// ── Main ───────────────────────────────────────────────────────

async function main() {
  const only = new Set(
    (process.env.ONLY ?? "").split(",").map((s) => s.trim().toUpperCase()).filter(Boolean)
  );
  const full = process.env.FULL === "1";

  const board = (await getJson(BOARD, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  })) as { content?: BoardRow[] };
  const content = board.content ?? [];
  if (!content.length) throw new Error("BVL board returned no rows");

  const local = content.filter((r) => r.nemonico && LOCAL_SEGMENTS.has(r.segment ?? ""));
  if (local.length < MIN_LOCAL) {
    throw new Error(`only ${local.length} local instruments on the board (expected ${MIN_LOCAL}+)`);
  }

  const closes = readHistory();
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Lima" });
  const wanted = local.filter((r) => !only.size || only.has(r.nemonico!.toUpperCase()));

  let fetched = 0;
  let addedBars = 0;
  const failed: string[] = [];

  for (const r of wanted) {
    const nemonico = r.nemonico!;
    let series = closes.get(nemonico);
    const have = series && series.size ? [...series.keys()].sort() : [];
    const from = full || !have.length ? EARLIEST : shift(have[have.length - 1], -OVERLAP_DAYS);

    const url = `${HISTORY}?name=${encodeURIComponent(nemonico)}&startDate=${from}&endDate=${today}`;
    let rows: unknown;
    try {
      rows = await getJson(url);
    } catch (err) {
      failed.push(`${nemonico} (${(err as Error).message})`);
      continue;
    }
    fetched++;
    if (!Array.isArray(rows)) {
      failed.push(`${nemonico} (not an array)`);
      continue;
    }
    if (!series) closes.set(nemonico, (series = new Map()));
    for (const row of rows as HistoryRow[]) {
      const date = day(row.date);
      const close = num(row.close);
      if (!date || close == null || close <= 0) continue;
      if (!series.has(date)) addedBars++;
      series.set(date, {
        open: price(row.open),
        high: price(row.high),
        low: price(row.low),
        close,
        volume: num(row.quantityNegotiated),
        turnover: num(row.solAmountNegotiated),
      });
    }
    await sleep(GAP_MS);
  }

  // More than a handful of failures means the endpoint moved, not a thin name
  if (failed.length > Math.max(5, wanted.length * 0.1)) {
    throw new Error(`${failed.length}/${wanted.length} history requests failed: ${failed.slice(0, 5).join("; ")}`);
  }

  let asOf: string | null = null;
  for (const r of local) {
    const d = day(r.lastDate);
    if (d && num(r.last) != null && (!asOf || d > asOf)) asOf = d;
  }

  const yearAgo = shift(today, -365);
  const twoAgo = shift(today, -2 * 365);
  const fiveAgo = shift(today, -5 * 365);

  // Sessions the market itself held in the last year, across every instrument.
  // An average turnover a day needs the whole calendar as its denominator, not
  // the handful of days one thin line happened to trade in.
  const marketDays = new Set<string>();
  for (const bars of closes.values()) {
    for (const d of bars.keys()) if (d >= yearAgo) marketDays.add(d);
  }
  const sessions1y = marketDays.size;

  const quotes: BvlQuote[] = [];
  for (const r of local) {
    const nemonico = r.nemonico!;
    const sorted = [...(closes.get(nemonico) ?? new Map<string, Bar>())].sort((a, b) => (a[0] < b[0] ? -1 : 1));
    const window = sorted.filter(([d]) => d >= yearAgo).map(([, b]) => b);
    // Turnover on days that traded, not an average over an empty calendar
    const turnovers = sorted
      .filter(([d]) => d >= twoAgo)
      .map(([, b]) => b.turnover)
      .filter((t): t is number => t != null && t > 0)
      .sort((a, b) => a - b);
    const lows = window.map((b) => b.low ?? b.close);
    const highs = window.map((b) => b.high ?? b.close);
    const newest = sorted.length ? sorted[sorted.length - 1] : null;
    const tradedDays1y = window.filter((b) => b.turnover != null && b.turnover > 0).length;
    const tradedEver = sorted.filter(([, b]) => b.turnover != null && b.turnover > 0).length;
    const listedYears = sorted.length
      ? Math.max(0.25, (Date.parse(sorted[sorted.length - 1][0]) - Date.parse(sorted[0][0])) / (365 * 864e5))
      : 0;

    // The board carries the live price; the history's last close stands in for
    // a name that is quoted but has not traded today
    const live = price(r.last);
    const last = live ?? newest?.[1].close ?? null;
    const lastDate = live != null ? day(r.lastDate) : (newest?.[0] ?? null);

    quotes.push({
      nemonico,
      ticker: `${nemonico}.LM`,
      name: (r.companyName ?? nemonico).trim(),
      shortName: (r.shortName ?? r.companyName ?? nemonico).trim(),
      sector: r.sectorDescription?.trim() || null,
      segment: r.segment ?? "",
      currency: currencyOf(r.currency),
      last,
      lastDate,
      previous: num(r.previous),
      previousDate: day(r.previousDate),
      changePct: num(r.percentageChange),
      bid: price(r.buy),
      ask: price(r.sell),
      open: price(r.opening),
      low: price(r.minimun),
      high: price(r.maximun),
      volume: num(r.negotiatedQuantity),
      turnover: num(r.negotiatedAmount),
      trades: num(r.operationsNumber),
      sessions: sorted.length,
      firstDate: sorted.length ? sorted[0][0] : null,
      low52: lows.length ? Math.min(...lows) : null,
      high52: highs.length ? Math.max(...highs) : null,
      close1y: closeAsOf(sorted, yearAgo),
      close5y: closeAsOf(sorted, fiveAgo),
      turnoverMedian: turnovers.length ? turnovers[Math.floor(turnovers.length / 2)] : null,
      turnoverAvg1y: sessions1y
        ? window.reduce((n, b) => n + (b.turnover ?? 0), 0) / sessions1y
        : null,
      tradedDays1y,
      volume1y: window.reduce<number | null>(
        (n, b) => (b.volume == null ? n : (n ?? 0) + b.volume),
        null,
      ),
      turnover1y: window.reduce<number | null>(
        (n, b) => (b.turnover == null ? n : (n ?? 0) + b.turnover),
        null,
      ),
      // Over the whole history rather than the last year, so a line that has
      // been listed three months is not read as one that trades four days a
      // year. Years of listing, not years of calendar.
      tradedDaysAvg: listedYears > 0 ? tradedEver / listedYears : null,
    });
  }

  quotes.sort((a, b) => a.nemonico.localeCompare(b.nemonico));
  const traded = quotes.filter((q) => q.lastDate === asOf && q.volume).length;

  const out: BvlQuotesJson = {
    updated: new Date().toISOString(),
    source: SOURCE,
    api: HOST,
    asOf,
    count: quotes.length,
    traded,
    sessions1y,
    quotes,
  };
  mkdirSync(DIR, { recursive: true });
  writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");

  // The rate the exchange itself used, so the eight companies that keep their
  // accounts in dollars can be valued against a price in soles
  const fx = exchangeRates(
    closes,
    new Set(quotes.filter((q) => q.currency === "USD").map((q) => q.nemonico)),
  );
  writeFileSync(
    FX_OUT,
    JSON.stringify(
      {
        updated: out.updated,
        source: SOURCE,
        note: "Soles per dollar, implied by the exchange's own books: for a dollar-quoted line, the turnover it reports in soles over price times volume. Year ends only, since a filed year was struck at its own.",
        sessions: fx.sessions,
        latest: fx.latest,
        yearEnd: fx.yearEnd,
      },
      null,
      1,
    ) + "\n",
  );

  const files = writeHistory(closes);

  // One file per listed instrument, so a company page fetches its own chart
  // instead of every year of every name. Compact rows: date, close, volume.
  mkdirSync(SERIES_DIR, { recursive: true });
  let seriesFiles = 0;
  for (const q of quotes) {
    const series = closes.get(q.nemonico);
    if (!series?.size) continue;
    const bars = [...series.entries()]
      .sort((a, b) => (a[0] < b[0] ? -1 : 1))
      .map(([date, b]) => [date, b.close, b.volume ?? null]);
    writeFileSync(
      join(SERIES_DIR, `${q.nemonico}.json`),
      JSON.stringify({ nemonico: q.nemonico, name: q.shortName, currency: q.currency, bars }) + "\n"
    );
    seriesFiles++;
  }

  const bars = [...closes.values()].reduce((n, s) => n + s.size, 0);
  const deepest = quotes.reduce((n, q) => Math.max(n, q.sessions), 0);
  const summary =
    `BVL ${asOf ?? "no session"}: ${quotes.length} local instruments, ${traded} traded, ` +
    `${fetched} histories fetched (+${addedBars} sessions, ${bars} stored, deepest ${deepest})`;
  console.log(summary);
  for (const f of failed) console.log(`  no history: ${f}`);
  console.log(`  series/: ${seriesFiles} files`);
  for (const [year, lines] of [...files].sort()) console.log(`  history/${year}.csv: ${lines.length} rows`);
  for (const q of quotes
    .filter((x) => x.lastDate === asOf && x.turnover)
    .sort((a, b) => (b.turnover ?? 0) - (a.turnover ?? 0))
    .slice(0, 10)) {
    const chg = q.changePct == null ? "" : `${q.changePct > 0 ? "+" : ""}${q.changePct.toFixed(2)}%`;
    console.log(
      `  ${q.nemonico.padEnd(10)} ${q.shortName.slice(0, 22).padEnd(24)} ${q.currency} ${String(q.last).padStart(8)} ${chg.padStart(8)}  ${q.sessions} sessions from ${q.firstDate}`
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
