/**
 * Fundamentals for Lima-listed companies, from the BVL's own quarterly
 * bulletin.
 *
 * Peruvian issuers file with the SMV, not the SEC, and the SMV portal sits
 * behind a WAF that answers anything but a real browser with HTTP 418. The way
 * around it is that the BVL republishes the same numbers as a bilingual PDF,
 * "Estados Financieros Comparados", one per quarter, served openly from
 * documents.bvl.com.pe. Two of its pages are all this needs:
 *
 *   INDICADORES BURSATILES  per nemonico: shares outstanding, nominal value,
 *                           period-end price, book value per share
 *   RANKING DE EMPRESAS     per company:  equity, revenue, net income
 *
 * The December edition carries the full financial year, so one PDF per year
 * gives an annual series. Figures are the parent company's own statements, in
 * thousands of soles, which this converts to soles.
 *
 * A caveat that matters: for a holding company the parent's revenue is only
 * its own (Ferreycorp 2024 shows S/69M against a group many times that), so
 * `revenue` is stored but should not be shown or compared across companies.
 * Net income and equity do not have that problem, because the parent accounts
 * for subsidiaries by the equity method, which makes both figures the ones
 * attributable to shareholders.
 *
 * Writes public/bvl/fundamentals.json, the per-company summary the /peru page
 * reads, and public/bvl/statements/{YYYY}.csv, every line item of every
 * company's statements for that year, for whatever a later question needs.
 *
 * Quarterly by nature, so this is a manual job like refresh-lookthrough: it is
 * NOT in the VPS cron, and it needs `pdftotext` (poppler-utils), which the
 * laptop has and the VPS does not.
 *
 * Usage: npm run refresh-bvl-fundamentals
 *   YEARS=2019-2025   financial years to (re)read, default the last 7
 *   FRESH=1           re-download PDFs already in the cache
 */

import { execFile } from "child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { promisify } from "util";
import { recordStatus } from "./status";

const execFileP = promisify(execFile);

const BULLETIN = "https://documents.bvl.com.pe/pubdif/eeffcom";
const SOURCE = "https://www.bvl.com.pe/";
const HEADERS = { "User-Agent": "stuckless.net (+https://stuckless.net)" };
const CACHE = join(process.cwd(), "data", "bvl-eeff");
const OUT = join(process.cwd(), "public", "bvl", "fundamentals.json");
const STMT_DIR = join(process.cwd(), "public", "bvl", "statements");

// Thousands of soles in the bulletin, soles everywhere here
const THOUSAND = 1000;
// A year that parses into fewer than this lost its page layout
const MIN_COMPANIES = 100;
const DEFAULT_YEARS = 7;

export interface BvlYear {
  year: number;
  /** Shareholders' equity, soles */
  equity: number | null;
  /** Profit attributable to the parent, soles */
  netIncome: number | null;
  /** Parent-only revenue: not comparable across companies, see the note */
  revenue: number | null;
  /** Shares outstanding of this class */
  shares: number | null;
  /** Every class the company lists, for a per-share figure on company earnings */
  sharesAllClasses: number | null;
}

interface StatementRow {
  company: string;
  key: string;
  ordinal: number;
  account: string;
  /** Soles; the bulletin prints thousands */
  value: number;
}

export interface BvlFundamentalsJson {
  updated: string;
  source: string;
  bulletin: string;
  note: string;
  years: number[];
  count: number;
  companies: Record<string, { name: string; years: BvlYear[] }>;
}

/** "Volcan (*)" and "Cerro Verde (*) (**)" are the same company as "Volcan". */
function normalize(name: string): string {
  return name
    .replace(/\((\*+|\*{1,2}\s*\*{1,2})\)/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/** Account labels carry commas, so every text field is quoted. */
function csv(field: string): string {
  return `"${field.replace(/"/g, '""')}"`;
}

function num(raw: string | undefined): number | null {
  if (!raw || raw === "-.-") return null;
  const n = Number(raw.replace(/,/g, ""));
  return Number.isFinite(n) ? n : null;
}

async function pdfText(year: number, fresh: boolean): Promise<string> {
  mkdirSync(CACHE, { recursive: true });
  const pdf = join(CACHE, `ef${year}12.pdf`);
  const txt = join(CACHE, `ef${year}12.txt`);
  if (fresh || !existsSync(txt)) {
    if (fresh || !existsSync(pdf)) {
      const res = await fetch(`${BULLETIN}/ef${year}12.pdf`, { headers: HEADERS });
      if (!res.ok) throw new Error(`bulletin ef${year}12.pdf: ${res.status} ${res.statusText}`);
      const body = Buffer.from(await res.arrayBuffer());
      // An error page would be HTML, and would parse into nothing at all
      if (body.subarray(0, 4).toString() !== "%PDF") throw new Error(`ef${year}12.pdf is not a PDF`);
      writeFileSync(pdf, body);
    }
    try {
      await execFileP("pdftotext", ["-layout", pdf, txt]);
    } catch (err) {
      const e = err as NodeJS.ErrnoException;
      if (e.code === "ENOENT") throw new Error("pdftotext not found: install poppler-utils");
      throw err;
    }
  }
  return readFileSync(txt, "utf8");
}

interface Indicator {
  nemonico: string;
  /** The bulletin's own display name, as printed */
  name: string;
  /** Join key into the ranking page */
  key: string;
  shares: number | null;
}

/**
 * Rows read: name, nemonico, then shares, nominal value, price, lucratividad
 * index, book value per share. The same columns repeat for the year before,
 * which is why only the first six numbers are taken.
 *
 * Keyed by nemonico, never by name: a company with common and investment
 * shares prints one row per class under the same name (Alicorp as ALICORC1
 * and ALICORI1), and keying by name would keep whichever class printed last.
 */
function parseIndicators(pages: string[]): Map<string, Indicator> {
  const out = new Map<string, Indicator>();
  // Numbered groups, not named: tsconfig targets below ES2018
  const row = /^\s*(.+?)\s{2,}([A-Z0-9]{3,12}\d)\s+(.*)$/;
  for (const page of pages) {
    if (!page.toUpperCase().includes("INDICADORES BURSATILES")) continue;
    for (const line of page.split("\n")) {
      const m = row.exec(line);
      if (!m) continue;
      const [, name, nem, rest] = m;
      const nums = rest.match(/-?[\d,]+(?:\.\d+)?|-\.-/g);
      if (!nums) continue;
      // Only the share count is read here. The columns after it (nominal
      // value, price, lucratividad index, book value) slide left whenever a
      // cell is blank rather than "-.-", which silently turned Grupo BVL's
      // index into its price. Prices come from our own daily closes instead,
      // and book value from equity over shares. A share count is an integer
      // with thousands separators, so anything with a decimal point in first
      // position means the row shifted and the count is missing.
      const first = nums[0];
      out.set(nem, {
        nemonico: nem,
        name: name.trim(),
        key: normalize(name),
        shares: /^[\d,]+$/.test(first) && first.replace(/,/g, "").length >= 4 ? num(first) : null,
      });
    }
  }
  return out;
}

/**
 * Every line item of every company's statements, from the ~45 "Estados
 * Financieros Comparados" pages. Each page lays out five companies side by
 * side, two financial years each, as fixed-width columns under a header of
 * dates, so values are read by character offset rather than by splitting on
 * whitespace: a blank cell would otherwise shift every later column left.
 *
 * Only the current year's column is kept. Each December edition also prints
 * the year before, which the previous edition already covered.
 */
function parseStatements(pages: string[], year: number): StatementRow[] {
  const rows: StatementRow[] = [];
  const date = /\d{2}\/\d{2}\/\d{4}/g;
  const number = /-?\(?[\d,]+\)?/g;

  for (const page of pages) {
    if (!page.toUpperCase().includes("ESTADOS FINANCIEROS COMPARADOS")) continue;
    const lines = page.split("\n");
    const headerIndex = lines.findIndex((l) => (l.match(date) ?? []).length >= 4);
    if (headerIndex < 0) continue;

    const columns = [...lines[headerIndex].matchAll(date)].map((m) => ({
      start: m.index!,
      end: m.index! + m[0].length,
      year: Number(m[0].slice(6)),
    }));
    const ciiu = lines.findIndex((l) => l.trim().startsWith("CIIU"));
    if (ciiu < 1) continue;
    // Names sit over their pair of columns; the first cell is the row header
    const names = [...lines[ciiu - 1].matchAll(/\S(?:[^\s]|\s(?!\s))*/g)]
      .map((m) => m[0].trim())
      .filter(Boolean)
      .slice(1);

    const labelEnd = columns[0].start - 2;
    let ordinal = 0;
    for (const line of lines.slice(headerIndex + 1)) {
      if (line.trim().length < 3) continue;
      const label = line.slice(0, labelEnd).trim();
      if (!label || /^[\d,.\s-]+$/.test(label)) continue;
      ordinal++;
      names.forEach((company, i) => {
        const col = columns[i * 2];
        if (!col || col.year !== year) return;
        // Right-aligned, so look back from the column's end
        const cell = line.slice(Math.max(0, col.start - 12), col.end + 3);
        const found = cell.match(number);
        if (!found?.length) return;
        const raw = found[found.length - 1];
        const value = Number(raw.replace(/[(),]/g, "")) * (raw.startsWith("(") ? -1 : 1);
        if (!Number.isFinite(value)) return;
        rows.push({ company, key: normalize(company), ordinal, account: label, value: value * THOUSAND });
      });
    }
  }
  return rows;
}

/** Three companies to a line, each as name, equity, rank, revenue, rank, profit, rank. */
function parseRanking(pages: string[]): Map<string, { equity: number | null; revenue: number | null; netIncome: number | null }> {
  const out = new Map<string, { equity: number | null; revenue: number | null; netIncome: number | null }>();
  const triple =
    /([^\d][^\s](?:[^\s]|\s(?!\s))*?)\s{2,}(-?[\d,]+|-\.-)\s+\d+\s+(-?[\d,]+|-\.-)\s+\d+\s+(-?[\d,]+|-\.-)\s+\d+/g;
  for (const page of pages) {
    if (!page.toUpperCase().includes("RANKING DE EMPRESAS")) continue;
    for (const line of page.split("\n")) {
      for (const m of line.matchAll(triple)) {
        const [, name, eq, rev, ni] = m;
        out.set(normalize(name), {
          equity: num(eq),
          revenue: num(rev),
          netIncome: num(ni),
        });
      }
    }
  }
  return out;
}

async function main() {
  const started = Date.now();
  const fresh = process.env.FRESH === "1";
  const thisYear = new Date().getUTCFullYear();
  let years: number[];
  if (process.env.YEARS) {
    const [a, b] = process.env.YEARS.split("-").map(Number);
    years = Array.from({ length: (b || a) - a + 1 }, (_, i) => a + i);
  } else {
    // The December bulletin lands a few months into the next year
    const latest = thisYear - 1;
    years = Array.from({ length: DEFAULT_YEARS }, (_, i) => latest - DEFAULT_YEARS + 1 + i);
  }

  const companies: BvlFundamentalsJson["companies"] = {};
  const done: number[] = [];
  const failed: string[] = [];

  for (const year of years) {
    let text: string;
    try {
      text = await pdfText(year, fresh);
    } catch (err) {
      failed.push(`${year}: ${(err as Error).message}`);
      continue;
    }
    const pages = text.split("\f");
    const indicators = parseIndicators(pages);
    const ranking = parseRanking(pages);

    // Earnings belong to the company, not to one class of its shares, so a
    // per-share figure has to divide by every class the bulletin lists.
    const classShares = new Map<string, number>();
    for (const ind of indicators.values()) {
      if (ind.shares != null) classShares.set(ind.key, (classShares.get(ind.key) ?? 0) + ind.shares);
    }

    let matched = 0;
    for (const ind of indicators.values()) {
      const fin = ranking.get(ind.key);
      const entry = (companies[ind.nemonico] ??= { name: ind.name, years: [] });
      entry.name = ind.name;
      entry.years.push({
        year,
        equity: fin?.equity != null ? fin.equity * THOUSAND : null,
        netIncome: fin?.netIncome != null ? fin.netIncome * THOUSAND : null,
        revenue: fin?.revenue != null ? fin.revenue * THOUSAND : null,
        shares: ind.shares,
        sharesAllClasses: classShares.get(ind.key) ?? ind.shares,
      });
      if (fin) matched++;
    }
    if (matched < MIN_COMPANIES) {
      failed.push(`${year}: only ${matched} companies matched (layout changed?)`);
      // Drop the year rather than ship a thin one
      for (const entry of Object.values(companies)) {
        entry.years = entry.years.filter((y) => y.year !== year);
      }
      continue;
    }
    // Full statements, keyed back to a nemonico where the company has one
    // A company with more than one class gets tagged with its largest, which
    // is the common line: writing whichever printed last would have labelled
    // Alicorp's statements ALICORI1, its 7M investment shares.
    const byName = new Map<string, string>();
    const bySize = new Map<string, number>();
    for (const ind of indicators.values()) {
      const size = ind.shares ?? 0;
      if (!byName.has(ind.key) || size > (bySize.get(ind.key) ?? -1)) {
        byName.set(ind.key, ind.nemonico);
        bySize.set(ind.key, size);
      }
    }
    const statements = parseStatements(pages, year);
    if (statements.length) {
      mkdirSync(STMT_DIR, { recursive: true });
      const lines = ["year,nemonico,company,line,account,value"];
      for (const r of statements) {
        lines.push(
          [year, byName.get(r.key) ?? "", csv(r.company), r.ordinal, csv(r.account), r.value].join(",")
        );
      }
      writeFileSync(join(STMT_DIR, `${year}.csv`), lines.join("\n") + "\n");
    }
    const stmtCompanies = new Set(statements.map((r) => r.key)).size;

    done.push(year);
    console.log(
      `  ${year}: ${indicators.size} listings, ${ranking.size} ranked, ${matched} joined, ` +
        `${statements.length} statement values over ${stmtCompanies} companies`
    );
  }

  if (!done.length) throw new Error(`no year parsed: ${failed.join("; ")}`);

  for (const entry of Object.values(companies)) entry.years.sort((a, b) => a.year - b.year);
  const kept = Object.fromEntries(Object.entries(companies).filter(([, v]) => v.years.length));

  const out: BvlFundamentalsJson = {
    updated: new Date().toISOString(),
    source: SOURCE,
    bulletin: `${BULLETIN}/ef{YYYY}12.pdf`,
    note:
      "Parent-company statements as published in the BVL's quarterly bulletin, in soles. " +
      "Net income and equity are attributable to shareholders (subsidiaries are equity-accounted). " +
      "Revenue is the parent's own and is not comparable across companies.",
    years: done.sort(),
    count: Object.keys(kept).length,
    companies: kept,
  };
  mkdirSync(join(process.cwd(), "public", "bvl"), { recursive: true });
  writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");

  const summary = `BVL fundamentals: ${out.count} companies, ${done.length} years (${done[0]}-${done[done.length - 1]})`;
  console.log(summary);
  for (const f of failed) console.log(`  skipped ${f}`);
  recordStatus("refresh-bvl-fundamentals", started, true, summary);
}

const startedAt = Date.now();
main().catch((err) => {
  console.error(err);
  recordStatus("refresh-bvl-fundamentals", startedAt, false, err.message);
  process.exit(1);
});
