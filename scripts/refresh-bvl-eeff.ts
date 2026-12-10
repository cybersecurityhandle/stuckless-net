/**
 * Lima Stock Exchange (BVL) filed financial statements.
 *
 * scripts/refresh-bvl-fundamentals.ts reads the exchange's quarterly bulletin
 * PDF, which prints a balance sheet and an income statement and nothing else.
 * That left three gaps: no cash flow statement, so no free cash flow and no
 * way to test earnings against cash; no dividends; and parent-only figures for
 * companies whose business sits in subsidiaries.
 *
 * All three are closed by the same endpoint the exchange's own filings browser
 * uses, which needs no key, no account and no token:
 *
 *   POST /v1/issuers/search          {firstLetter,sectorCode,companyName}
 *       the issuer directory: company name, sector, its tickers, and the RPJ
 *       code the filings are keyed by (Alicorp is B30006)
 *
 *   POST /v1/financial-statements/   {page,size,period,periodAccount,rpjCode,
 *                                     search,type,yearPeriod}
 *       every document that issuer filed in that year, line by line, each line
 *       carrying a stable account code. `type` is 1 for parent-only figures
 *       and 2 for consolidated.
 *
 * The response holds all four quarters at once. A Q4 filing's cumulative
 * column is the financial year, and it agrees with the bulletin to the sol:
 * Alicorp 2025 revenue 6,407,059 and net profit 446,334, both in thousands,
 * from two sources that do not share a pipeline.
 *
 * Five filing templates are in use, which is why the account codes live in
 * scripts/bvl-accounts.ts. A bank's statements are nothing like a brewer's.
 *
 * Currency is a trap: Volcan, Cerro Verde and Minsur genuinely file in
 * dollars, and the header that says so is sometimes wrong. See `resolve`.
 *
 * Writes:
 *   public/bvl/eeff/index.json         ticker → issuer, with currency and years
 *   public/bvl/eeff/{RPJCODE}.json     one issuer: every year, both bases
 *   public/bvl/statements/eeff.csv     the same values, long format, for Excel
 *
 * Caches every response under data/bvl-eeff-api/ (gitignored), so a rerun
 * costs nothing and a parser change can be re-applied without re-downloading.
 *
 * Quarterly job, run by hand after a filing season. Not in the nightly cron:
 * it makes a few thousand requests and the figures move four times a year.
 *
 * Usage: npm run refresh-bvl-eeff
 *   ONLY=ALICORC1,CREDITC1   only the issuers behind these tickers
 *   YEARS=2011-2025          financial years to ask for
 *   FRESH=1                  ignore the cache and re-download
 *   NO_CSV=1                 skip the long-format CSV
 */

import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "fs";
import { join } from "path";
import { COMMON_FIELDS, TEMPLATES } from "./bvl-accounts";
import {
  balance,
  cashflow,
  growth,
  income,
  latestFull,
  shareCount,
  type Basis,
  type BvlFundamentalsJson,
  type BvlYear,
  type EeffIndexEntry,
  type EeffIndexJson,
  type EeffIssuer,
  type EeffPeriod,
} from "../lib/peru";

const HOST = "https://dataondemand.bvl.com.pe";
const ISSUERS = `${HOST}/v1/issuers/search`;
const STATEMENTS = `${HOST}/v1/financial-statements/`;
const SOURCE = "https://www.bvl.com.pe/";
const HEADERS = {
  "User-Agent": "stuckless.net (+https://stuckless.net)",
  "Content-Type": "application/json",
  Accept: "application/json",
};

const DIR = join(process.cwd(), "public", "bvl");
const OUT_DIR = join(DIR, "eeff");
const CSV_DIR = join(DIR, "statements");
const CACHE = join(process.cwd(), "data", "bvl-eeff-api");
const QUOTES = join(DIR, "quotes.json");
const FUNDAMENTALS = join(DIR, "fundamentals.json");

// 2011 is the first year on the current account plan: 2010 and earlier use a
// pre-IFRS cash flow layout whose codes do not resolve against our tables
const DEFAULT_YEARS = "2011-2025";
// The statements of one issuer-year fit in one page at this size
const PAGE_SIZE = 60;
// Thousands: every template prints in thousands of its reporting currency
const THOUSAND = 1000;
const GAP_MS = 300;
// Years of one issuer fetched at once. The endpoint sends about half a
// megabyte a call and there are thirty calls an issuer, so sequential runs
// take hours; four in flight is quick without leaning on a public service
const CONCURRENCY = Number(process.env.CONCURRENCY || 4);
// A board that resolved almost no issuers would mean the directory changed shape
const MIN_ISSUERS = 120;

/* ── API shapes ──────────────────────────────────── */

interface MemoryRow {
  rpjCode?: string;
}

interface IssuerRow {
  companyCode?: string;
  companyName?: string;
  sectorCode?: string;
  sectorDescription?: string;
  stock?: (string | null)[];
  memory?: MemoryRow[];
}

interface LineRow {
  mainTitle?: string;
  title?: string;
  numberColumns?: string;
  caccount?: string | null;
  [value: string]: unknown;
}

interface DocumentRow {
  documentType?: string;
  documentName?: string;
  period?: string;
  yearPeriod?: number;
  eeffType?: string;
  businessName?: string;
  document?: LineRow[] | null;
}

interface StatementsPage {
  totalElements?: number;
  totalPages?: number;
  last?: boolean;
  content?: DocumentRow[];
}

/* ── Output shapes ───────────────────────────────── */

// EeffPeriod, EeffIssuer, EeffIndexEntry and EeffIndexJson live in lib/peru.ts,
// because the pages read them too and a shape that drifts between the writer
// and the reader is the one bug this file cannot catch.

/* ── Plumbing ────────────────────────────────────── */

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function post(url: string, body: unknown, tries = 3): Promise<unknown> {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { method: "POST", headers: HEADERS, body: JSON.stringify(body) });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      return await res.json();
    } catch (err) {
      if (i >= tries) throw new Error(`${url.replace(HOST, "")}: ${(err as Error).message}`);
      await sleep(i * 1500);
    }
  }
}

function num(v: unknown): number | null {
  if (v == null) return null;
  const s = String(v).trim();
  if (!s || s === "-.-") return null;
  const n = Number(s.replace(/,/g, ""));
  return Number.isFinite(n) ? n : null;
}

/** The letter in `caccount` that says which filing template this is. */
function templateOf(docs: DocumentRow[]): string | null {
  const seen = new Map<string, number>();
  for (const doc of docs) {
    for (const line of doc.document ?? []) {
      const code = line.caccount;
      if (code && code.length >= 4) seen.set(code[1], (seen.get(code[1]) ?? 0) + 1);
    }
  }
  let best: string | null = null;
  let most = 0;
  for (const [letter, n] of seen) {
    if (n > most) {
      best = letter;
      most = n;
    }
  }
  return best && TEMPLATES[best] ? best : null;
}

/* ── Currency ────────────────────────────────────── */

/**
 * What a filing reports in.
 *
 * The header says, in Spanish, and for most filers it is right: the three big
 * miners really do report in dollars. But the header is filer-typed and
 * sometimes wrong, and Alicorp's own 2025 Q4 filing claims dollars while
 * carrying figures that continue its soles series unbroken and match the
 * bulletin's soles to the sol.
 *
 * So the label decides nothing on its own. A company's currency is the one
 * most of its filings claim, and a year that disagrees is believed only if its
 * total assets moved the way a real redenomination would, by more than half
 * again: the sol has traded between 2.6 and 4.1 to the dollar throughout.
 */
function resolve(periods: { label: string; assets: number | null }[]): string[] {
  const claim = periods.map((p) => (/d[oó]lar/i.test(p.label) ? "USD" : "PEN"));
  const votes = claim.filter((c) => c === "USD").length;
  const modal = votes * 2 > claim.length ? "USD" : "PEN";
  return claim.map((c, i) => {
    if (c === modal) return c;
    const here = periods[i].assets;
    const near = periods[i - 1]?.assets ?? periods[i + 1]?.assets ?? null;
    if (here == null || near == null || near === 0) return modal;
    const ratio = here / near;
    const redenominated = c === "USD" ? ratio < 1 / 1.5 : ratio > 1.5;
    return redenominated ? c : modal;
  });
}

/* ── Parsing one filing ──────────────────────────── */

/**
 * Which `valueN` on a line holds the figure for the period being read.
 *
 * A balance sheet and a cash flow statement print two columns, this year-end
 * and last. An income statement prints four: the quarter alone, the same
 * quarter last year, the year to date, and last year to date. We want the year
 * to date, which the header names, and fall back to the first column when a
 * filing prints only two.
 */
function columnOf(header: LineRow): string {
  const columns = Number(header.numberColumns ?? 2);
  if (columns >= 3) {
    for (let i = 1; i <= columns; i++) {
      const label = header[`value${i}`];
      if (typeof label === "string" && /acumulado/i.test(label)) return `value${i}`;
    }
  }
  return "value1";
}

interface Parsed {
  quarter: number;
  label: string;
  values: Record<string, number>;
}

function parseFiling(docs: DocumentRow[], template: string, quarter: number): Parsed | null {
  const codes = TEMPLATES[template];
  const byCode = new Map<string, number>();
  let label = "";

  for (const doc of docs) {
    const lines = doc.document;
    if (!lines?.length) continue;
    const header = lines[0];
    if (typeof header.mainTitle === "string" && !label) label = header.mainTitle;
    const column = columnOf(header);
    for (const line of lines.slice(1)) {
      const code = line.caccount;
      if (!code) continue;
      const value = num(line[column]);
      // A line can repeat across documents of the same filing; the first
      // statement that carries it is the one that owns it
      if (value != null && !byCode.has(code)) byCode.set(code, value);
    }
  }
  if (!byCode.size) return null;

  const values: Record<string, number> = {};
  for (const [field, code] of Object.entries(codes)) {
    for (const one of Array.isArray(code) ? code : [code]) {
      const v = byCode.get(one);
      if (v != null) {
        values[field] = v * THOUSAND;
        break;
      }
    }
  }
  return Object.keys(values).length ? { quarter, label, values } : null;
}

/* ── Cache ───────────────────────────────────────── */

function cachePath(rpj: string, year: number, type: number) {
  return join(CACHE, `${rpj}-${year}-t${type}.json`);
}

async function filings(rpj: string, year: number, type: number): Promise<DocumentRow[]> {
  const path = cachePath(rpj, year, type);
  if (!process.env.FRESH && existsSync(path)) {
    try {
      return JSON.parse(readFileSync(path, "utf8")) as DocumentRow[];
    } catch {
      // A truncated cache file is just a cache miss
    }
  }

  const out: DocumentRow[] = [];
  for (let page = 1; page <= 10; page++) {
    const body = {
      page,
      period: 1,
      periodAccount: "",
      rpjCode: rpj,
      search: "",
      size: PAGE_SIZE,
      type,
      yearPeriod: String(year),
    };
    const res = (await post(STATEMENTS, body)) as StatementsPage;
    for (const doc of res.content ?? []) if (doc.document?.length) out.push(doc);
    await sleep(GAP_MS);
    if (res.last !== false || page >= (res.totalPages ?? 1)) break;
  }

  mkdirSync(CACHE, { recursive: true });
  writeFileSync(path, JSON.stringify(out));
  return out;
}

/**
 * Whether the bulletin's share count covers the whole company.
 *
 * It usually does, and then it is the count to divide by. The failure is
 * particular to this exchange: a company lists a minority class of non-voting
 * "acciones de inversion" and leaves its common shares unlisted, and the
 * bulletin counts only the listed class. Dividing the whole company's equity
 * by it prints a price-to-book of a few hundredths, which reads as deep value
 * and is an artefact. Gloria, Michell, El Comercio and Concesur all do this.
 *
 * Roundness of par does not catch it. Peruvian capital accounts were restated
 * for inflation, so par is rarely round even when nothing is wrong: Luz del
 * Sur comes to 0.68 a share and Interbank to 0.154.
 *
 * What does catch it is the capital account itself. The filings carry common
 * capital and investment-share capital on separate lines, so where both are
 * material and every class this company lists is of one kind, the other kind
 * is missing from the count and the company cannot be valued from its price.
 * A ticker ends in C or I for comun or inversion by convention here, and the
 * character before the trailing digits is the one that says which.
 */
function issuedShares(period: EeffPeriod, counted: number | null, tickers: string[]) {
  const common = period.values.capital ?? 0;
  const investment = period.values.investmentShares ?? 0;
  const total = common + investment;
  if (!counted) return { sharesIssued: null, par: null };

  const bothKinds = common > 0 && investment > 0;
  const material = bothKinds && Math.min(common, investment) / total > 0.02;
  if (material) {
    const kinds = new Set(tickers.map((t) => t.replace(/\d+$/, "").slice(-1)));
    // Every listed class the same kind, so the other kind is unlisted and the
    // count that came back cannot be the whole company
    if (kinds.size === 1 && (kinds.has("C") || kinds.has("I"))) {
      return { sharesIssued: null, par: null };
    }
  }
  return { sharesIssued: counted, par: total ? total / counted : null };
}

/** Run `work` over `items` with at most `limit` in flight, keeping order. */
async function pool<T, R>(items: T[], limit: number, work: (item: T) => Promise<R>): Promise<R[]> {
  const out = new Array<R>(items.length);
  let next = 0;
  async function worker() {
    for (;;) {
      const i = next++;
      if (i >= items.length) return;
      out[i] = await work(items[i]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

/* ── Main ────────────────────────────────────────── */

function parseYears(): number[] {
  const spec = process.env.YEARS || DEFAULT_YEARS;
  const m = /^(\d{4})-(\d{4})$/.exec(spec);
  if (m) {
    const [a, b] = [Number(m[1]), Number(m[2])];
    return Array.from({ length: b - a + 1 }, (_, i) => a + i);
  }
  return spec
    .split(",")
    .map((s) => Number(s.trim()))
    .filter((y) => y >= 1998 && y <= 2100);
}

async function main() {
  const years = parseYears();
  if (!years.length) throw new Error("YEARS resolved to nothing");

  // Only issuers whose tickers are on the local board: the international
  // segment is cross-quoted US names that EDGAR already covers
  const board = new Set<string>(
    (JSON.parse(readFileSync(QUOTES, "utf8")) as { quotes: { nemonico: string }[] }).quotes.map(
      (q) => q.nemonico,
    ),
  );
  // The bulletin's share counts calibrate the ones read off capital issued
  let bulletin: BvlFundamentalsJson | null = null;
  try {
    bulletin = JSON.parse(readFileSync(FUNDAMENTALS, "utf8")) as BvlFundamentalsJson;
  } catch {
    console.log("No fundamentals.json: share counts will assume S/1 of par\n");
  }

  const only = process.env.ONLY
    ? new Set(process.env.ONLY.split(",").map((s) => s.trim().toUpperCase()))
    : null;

  console.log(`Issuer directory…`);
  const directory = (await post(ISSUERS, {
    firstLetter: "",
    sectorCode: "",
    companyName: "",
  })) as IssuerRow[];
  if (!Array.isArray(directory)) throw new Error("issuers/search did not return a list");

  interface Target {
    rpj: string;
    companyCode: string | null;
    name: string;
    sector: string | null;
    tickers: string[];
  }

  const targets: Target[] = [];
  for (const row of directory) {
    const rpj = row.memory?.find((m) => m.rpjCode)?.rpjCode;
    const tickers = (row.stock ?? []).filter((s): s is string => !!s && board.has(s));
    if (!rpj || !tickers.length) continue;
    if (only && !tickers.some((t) => only.has(t))) continue;
    targets.push({
      rpj,
      companyCode: row.companyCode ?? null,
      name: (row.companyName ?? "").trim(),
      sector: row.sectorDescription ?? null,
      tickers,
    });
  }
  // Several directory rows can share one RPJ code: the eighteen CORIL funds and
  // the two YAKU funds each file under their manager's record, so the exchange
  // serves one set of statements for all of them. One entry per filer, holding
  // every ticker it covers, rather than one entry per ticker pointing at the
  // same file.
  const byRpj = new Map<string, Target>();
  for (const t of targets) {
    const seen = byRpj.get(t.rpj);
    if (seen) seen.tickers = [...new Set([...seen.tickers, ...t.tickers])].sort();
    else byRpj.set(t.rpj, { ...t, tickers: [...t.tickers] });
  }
  const shared = targets.length - byRpj.size;
  targets.length = 0;
  targets.push(...byRpj.values());

  if (!only && targets.length < MIN_ISSUERS) {
    throw new Error(`only ${targets.length} board issuers resolved, expected ${MIN_ISSUERS}+`);
  }
  console.log(
    `${directory.length} issuers listed, ${targets.length} filers on the local board ` +
      `(${targets.reduce((n, t) => n + t.tickers.length, 0)} tickers` +
      `${shared ? `, ${shared} rows folded into a shared filer` : ""}), ${years.length} years\n`,
  );

  mkdirSync(OUT_DIR, { recursive: true });
  const updated = new Date().toISOString().slice(0, 10);
  const index: EeffIndexEntry[] = [];
  const byTicker: Record<string, string> = {};
  // One row per filer-year-basis, one column per account: the shape a screen
  // wants. Long format put the company name on every one of two hundred
  // thousand rows and came to twenty megabytes for the same figures.
  interface CsvRow {
    year: number;
    quarter: number;
    rpj: string;
    ticker: string;
    name: string;
    template: string;
    basis: Basis;
    currency: string;
    shares: number | null;
    values: Record<string, number>;
  }
  const csv: CsvRow[] = [];
  const coverage = new Map<string, { filings: number; fields: number }>();
  let written = 0;
  let skipped = 0;

  for (const [n, target] of targets.entries()) {
    const label = `[${n + 1}/${targets.length}] ${target.rpj} ${target.name.slice(0, 34)}`;
    const bases: Record<Basis, EeffPeriod[]> = { individual: [], consolidated: [] };
    let template: string | null = null;

    for (const [basis, type] of [
      ["individual", 1],
      ["consolidated", 2],
    ] as [Basis, number][]) {
      // Downloads run in parallel; parsing stays in year order, because the
      // currency check reads each year against its neighbours
      const fetched = await pool(years, CONCURRENCY, async (year) => {
        try {
          return await filings(target.rpj, year, type);
        } catch (err) {
          console.log(`${label}: ${year} t${type} failed, ${(err as Error).message}`);
          return [];
        }
      });

      const raw: { year: number; parsed: Parsed }[] = [];
      for (const [i, year] of years.entries()) {
        const docs = fetched[i];
        if (!docs.length) continue;
        template ??= templateOf(docs);
        if (!template) continue;

        // A year in progress has no Q4; take the latest quarter it does have
        const quarters = [...new Set(docs.map((d) => Number(d.period)).filter((q) => q >= 1))];
        const quarter = quarters.includes(4) ? 4 : Math.max(...quarters);
        if (!Number.isFinite(quarter)) continue;
        const parsed = parseFiling(
          docs.filter((d) => Number(d.period) === quarter),
          template,
          quarter,
        );
        if (parsed) raw.push({ year, parsed });
      }

      if (!raw.length) continue;
      const currencies = resolve(
        raw.map((r) => ({ label: r.parsed.label, assets: r.parsed.values.totalAssets ?? null })),
      );
      bases[basis] = raw.map((r, i) => ({
        year: r.year,
        quarter: r.parsed.quarter,
        full: r.parsed.quarter === 4,
        currency: currencies[i],
        values: r.parsed.values,
      }));
    }

    if (!template || (!bases.individual.length && !bases.consolidated.length)) {
      console.log(`${label}: nothing filed`);
      skipped++;
      continue;
    }

    const all = [...bases.individual, ...bases.consolidated];
    const usd = all.filter((p) => p.currency === "USD").length;
    const currency = usd * 2 > all.length ? "USD" : "PEN";

    // All classes of one issuer, since a share count covers the company
    const bulletinYears = target.tickers
      .map((t): BvlYear[] => bulletin?.companies[t]?.years ?? [])
      .reduce<BvlYear[]>((best, years) => (years.length > best.length ? years : best), []);
    const shares = shareCount(
      bases.consolidated.length ? bases.consolidated : bases.individual,
      bulletinYears,
    );

    // The latest twelve-month filing, group where there is one: what a page
    // listing the whole board shows without fetching every issuer file
    const preferred: Basis = bases.consolidated.length ? "consolidated" : "individual";
    const top = latestFull(bases[preferred]);
    const topShares = top ? shares.find((s) => s.year === top.year) : undefined;
    const cf = cashflow(top);
    const bs = balance(top);
    const full = bases[preferred].filter((p) => p.full);

    // Return on equity across the recent filed years: one good year says
    // nothing, and the worst year says whether the business ever breaks
    const roes: number[] = [];
    for (const p of full.slice(-6)) {
      const b = balance(p);
      if (b.roe != null) roes.push(b.roe);
    }
    const sortedRoes = [...roes].sort((a, b) => a - b);

    const latest = top
      ? {
          year: top.year,
          basis: preferred,
          currency: top.currency,
          shares: topShares?.shares ?? null,
          sharesSource: topShares?.source ?? null,
          ...issuedShares(top, topShares?.shares ?? null, target.tickers),
          revenue: income(top).revenue,
          netIncome: income(top).net,
          equity: bs.equityOwners,
          operatingCashFlow: cf.operating,
          freeCashFlow: cf.free,
          dividendsPaid: cf.dividends,
          buybacks: cf.buybacks,
          netDebt: bs.netDebt,
          roeMedian: sortedRoes.length ? sortedRoes[Math.floor(sortedRoes.length / 2)] : null,
          roeMin: sortedRoes.length ? sortedRoes[0] : null,
          roeYears: sortedRoes.length,
          conversion: cf.conversion,
          gearing: bs.gearing,
          revenueCagr: growth(full, "revenue"),
          cashFlowCagr: growth(full, "operatingCashFlow"),
          filedYears: full.length,
        }
      : null;

    const issuer: EeffIssuer = {
      rpjCode: target.rpj,
      companyCode: target.companyCode,
      name: target.name,
      sector: target.sector,
      tickers: target.tickers,
      template,
      currency,
      updated,
      source: SOURCE,
      api: STATEMENTS,
      individual: bases.individual,
      consolidated: bases.consolidated,
      shares,
    };
    writeFileSync(join(OUT_DIR, `${target.rpj}.json`), JSON.stringify(issuer) + "\n");
    written++;

    const stat = coverage.get(template) ?? { filings: 0, fields: 0 };
    for (const p of all) {
      stat.filings++;
      stat.fields += Object.keys(p.values).length;
    }
    coverage.set(template, stat);

    for (const ticker of target.tickers) byTicker[ticker] = target.rpj;
    index.push({
      rpjCode: target.rpj,
      name: target.name,
      sector: target.sector,
      tickers: target.tickers,
      template,
      currency,
      years: [...new Set(all.filter((p) => p.full).map((p) => p.year))].sort((a, b) => a - b),
      hasConsolidated: bases.consolidated.length > 0,
      latest,
    });

    if (!process.env.NO_CSV) {
      for (const [basis, periods] of Object.entries(bases) as [Basis, EeffPeriod[]][]) {
        for (const p of periods) {
          csv.push({
            year: p.year,
            quarter: p.quarter,
            rpj: target.rpj,
            ticker: target.tickers[0],
            name: target.name,
            template,
            basis,
            currency: p.currency,
            shares: shares.find((x) => x.year === p.year)?.shares ?? null,
            values: p.values,
          });
        }
      }
    }

    const yearsGot = [...new Set(all.map((p) => p.year))].length;
    console.log(
      `${label.padEnd(56)} ${template} ${currency} ${yearsGot}y ` +
        `ind ${bases.individual.length} con ${bases.consolidated.length}`,
    );
  }

  const indexJson: EeffIndexJson = {
    updated,
    source: SOURCE,
    api: STATEMENTS,
    note:
      "Statements as filed with the Lima exchange, from its own filings endpoint. " +
      "Figures are in the filer's reporting currency, in units (the filings print " +
      "thousands). 'individual' is the parent company alone, 'consolidated' the group. " +
      "A period with full=false is a year still in progress, cumulative to that quarter.",
    count: index.length,
    byTicker,
    issuers: index.sort((a, b) => a.name.localeCompare(b.name)),
  };
  writeFileSync(join(OUT_DIR, "index.json"), JSON.stringify(indexJson, null, 1) + "\n");

  if (!process.env.NO_CSV) {
    mkdirSync(CSV_DIR, { recursive: true });
    // Every account any template filled, so one file covers banks and brewers.
    // Columns are sparse: a bank has no revenue line and a brewer no deposits.
    const accounts = [...new Set(csv.flatMap((r) => Object.keys(r.values)))].sort();
    const fixed = [
      "year",
      "quarter",
      "rpjCode",
      "ticker",
      "company",
      "template",
      "basis",
      "currency",
      "shares",
    ];
    const quote = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
    const lines = [[...fixed, ...accounts].join(",")];
    for (const r of csv) {
      lines.push(
        [
          r.year,
          r.quarter,
          r.rpj,
          r.ticker,
          quote(r.name),
          r.template,
          r.basis,
          r.currency,
          r.shares ?? "",
          ...accounts.map((a) => r.values[a] ?? ""),
        ].join(","),
      );
    }
    writeFileSync(join(CSV_DIR, "eeff.csv"), lines.join("\n") + "\n");
    console.log(`  ${csv.length} filings × ${accounts.length} accounts in statements/eeff.csv`);
  }

  // Stale per-issuer files would otherwise outlive a delisting. Only a run over
  // the whole board may prune: a scoped run does not know what else belongs
  // here, and would delete every file it was not asked about.
  let removed = 0;
  if (!only) {
    const keep = new Set(index.map((i) => `${i.rpjCode}.json`));
    keep.add("index.json");
    for (const file of readdirSync(OUT_DIR)) {
      if (file.endsWith(".json") && !keep.has(file)) {
        unlinkSync(join(OUT_DIR, file));
        removed++;
      }
    }
  }

  console.log(`\n${written} issuers written, ${skipped} with nothing filed`);
  for (const [template, stat] of [...coverage].sort()) {
    console.log(
      `  template ${template}: ${stat.filings} filings, ` +
        `${(stat.fields / stat.filings).toFixed(0)} fields each ` +
        `of ${Object.keys(TEMPLATES[template]).length} mapped`,
    );
  }
  if (removed) console.log(`  ${removed} stale issuer files removed`);
  console.log(`  common fields a page can mix across templates: ${COMMON_FIELDS.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
