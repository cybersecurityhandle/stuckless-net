"use client";

import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

/* ── Types (mirrors scripts/refresh-bvl.ts) ────── */

interface BvlQuote {
  nemonico: string;
  ticker: string;
  name: string;
  shortName: string;
  sector: string | null;
  segment: string;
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

interface BvlYear {
  year: number;
  equity: number | null;
  netIncome: number | null;
  revenue: number | null;
  shares: number | null;
  sharesAllClasses: number | null;
}

interface BvlFundamentalsJson {
  updated: string;
  note: string;
  years: number[];
  count: number;
  companies: Record<string, { name: string; years: BvlYear[] }>;
}

interface BvlQuotesJson {
  updated: string;
  source: string;
  api: string;
  asOf: string | null;
  count: number;
  traded: number;
  quotes: BvlQuote[];
}

/* ── Helpers ───────────────────────────────────── */

// A name that has not printed a trade in a month is a quote, not a market
const STALE_DAYS = 30;

// Years refresh-bvl has written a history file for
const HISTORY_YEARS = Array.from({ length: new Date().getUTCFullYear() - 2011 }, (_, i) => 2012 + i);

function sym(currency: string) {
  return currency === "USD" ? "$" : "S/";
}

function fmtPrice(n: number | null, currency: string) {
  if (n == null) return "—";
  const digits = n < 1 ? 3 : 2;
  return `${sym(currency)}${n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

function fmtMoney(n: number | null) {
  if (n == null) return "—";
  if (n >= 1e6) return `S/${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `S/${(n / 1e3).toFixed(0)}K`;
  return `S/${n.toFixed(0)}`;
}

function fmtPct(n: number | null, digits = 1) {
  if (n == null) return "—";
  return `${n > 0 ? "+" : ""}${(n * 100).toFixed(digits)}%`;
}

function pctClass(n: number | null) {
  if (n == null) return "text-muted-foreground";
  if (n > 0) return "text-emerald-500";
  if (n < 0) return "text-red-500";
  return "text-muted-foreground";
}

function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(a) - Date.parse(b)) / 864e5);
}

/** Simple return over a window; 5y is annualized. */
function ret(last: number | null, then: number | null) {
  if (last == null || then == null || then <= 0) return null;
  return last / then - 1;
}

function cagr5(last: number | null, then: number | null) {
  if (last == null || then == null || then <= 0) return null;
  return Math.pow(last / then, 1 / 5) - 1;
}

/** Where the last price sits in the 52-week range, 0 at the low, 1 at the high. */
function rangePos(q: BvlQuote) {
  if (q.last == null || q.low52 == null || q.high52 == null) return null;
  const span = q.high52 - q.low52;
  if (span <= 0) return null;
  return Math.min(1, Math.max(0, (q.last - q.low52) / span));
}

function RangeBar({ q }: { q: BvlQuote }) {
  const pos = rangePos(q);
  if (pos == null) return <span className="text-muted-foreground">—</span>;
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-1 w-16 rounded bg-muted">
        <div
          className="absolute top-1/2 h-2.5 w-0.5 -translate-y-1/2 rounded bg-emerald-500"
          style={{ left: `${pos * 100}%` }}
        />
      </div>
      <span className="text-xs text-muted-foreground">{(pos * 100).toFixed(0)}%</span>
    </div>
  );
}

type SortKey =
  | "nemonico"
  | "name"
  | "sector"
  | "last"
  | "changePct"
  | "ret1y"
  | "cagr5y"
  | "range"
  | "pe"
  | "pb"
  | "roe"
  | "turnover"
  | "sessions";

const COLUMNS: { key: SortKey; label: string; numeric?: boolean }[] = [
  { key: "nemonico", label: "Ticker" },
  { key: "name", label: "Company" },
  { key: "sector", label: "Sector" },
  { key: "last", label: "Last", numeric: true },
  { key: "changePct", label: "Day", numeric: true },
  { key: "ret1y", label: "1y", numeric: true },
  { key: "cagr5y", label: "5y p.a.", numeric: true },
  { key: "range", label: "52w range", numeric: true },
  { key: "pe", label: "P/E", numeric: true },
  { key: "pb", label: "P/B", numeric: true },
  { key: "roe", label: "ROE", numeric: true },
  { key: "turnover", label: "Traded", numeric: true },
  { key: "sessions", label: "History", numeric: true },
];

/* ── Component ─────────────────────────────────── */

export function PeruBoard() {
  const [data, setData] = useState<BvlQuotesJson | null>(null);
  const [fund, setFund] = useState<BvlFundamentalsJson | null>(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("all");
  const [liquidOnly, setLiquidOnly] = useState(true);
  const [sortKey, setSortKey] = useState<SortKey>("turnover");
  const [sortAsc, setSortAsc] = useState(false);

  useEffect(() => {
    fetch("/bvl/quotes.json")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then(setData)
      .catch(() => setError("Could not load public/bvl/quotes.json. Run npm run refresh-bvl."));
    // Fundamentals are a separate quarterly job; the board still works without them
    fetch("/bvl/fundamentals.json")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then(setFund)
      .catch(() => setFund(null));
  }, []);

  const asOf = data?.asOf ?? null;

  const rows = useMemo(() => {
    if (!data) return [];
    return data.quotes.map((q) => {
      const years = fund?.companies[q.nemonico]?.years ?? [];
      const latest = years.length ? years[years.length - 1] : null;
      const shares = latest?.sharesAllClasses ?? null;
      const eps = latest?.netIncome != null && shares ? latest.netIncome / shares : null;
      const bvps = latest?.equity != null && shares ? latest.equity / shares : null;
      const roe =
        latest?.netIncome != null && latest.equity ? latest.netIncome / latest.equity : null;
      // The bulletin reports in soles; a dollar-quoted line would need an FX
      // rate to compare, so those keep the figures and skip the multiples
      const comparable = q.currency === "PEN";
      return {
        q,
        ret1y: ret(q.last, q.close1y),
        cagr5y: cagr5(q.last, q.close5y),
        range: rangePos(q),
        stale: !!(asOf && q.lastDate && daysBetween(asOf, q.lastDate) > STALE_DAYS),
        fiscalYear: latest?.year ?? null,
        eps,
        roe,
        pe: comparable && eps && eps > 0 && q.last ? q.last / eps : null,
        pb: comparable && bvps && bvps > 0 && q.last ? q.last / bvps : null,
      };
    });
  }, [data, fund, asOf]);

  const sectors = useMemo(
    () => [...new Set(rows.map((r) => r.q.sector).filter(Boolean) as string[])].sort(),
    [rows]
  );

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (liquidOnly && (r.stale || !r.q.sessions)) return false;
      if (sector !== "all" && r.q.sector !== sector) return false;
      if (!needle) return true;
      return (
        r.q.nemonico.toLowerCase().includes(needle) ||
        r.q.name.toLowerCase().includes(needle) ||
        r.q.shortName.toLowerCase().includes(needle)
      );
    });
  }, [rows, search, sector, liquidOnly]);

  const sorted = useMemo(() => {
    const dir = sortAsc ? 1 : -1;
    return [...filtered].sort((a, b) => {
      let av: string | number | null;
      let bv: string | number | null;
      switch (sortKey) {
        case "nemonico":
          return a.q.nemonico.localeCompare(b.q.nemonico) * dir;
        case "name":
          return a.q.shortName.localeCompare(b.q.shortName) * dir;
        case "sector":
          return (a.q.sector ?? "").localeCompare(b.q.sector ?? "") * dir;
        case "ret1y":
          [av, bv] = [a.ret1y, b.ret1y];
          break;
        case "cagr5y":
          [av, bv] = [a.cagr5y, b.cagr5y];
          break;
        case "range":
          [av, bv] = [a.range, b.range];
          break;
        case "pe":
          [av, bv] = [a.pe, b.pe];
          break;
        case "pb":
          [av, bv] = [a.pb, b.pb];
          break;
        case "roe":
          [av, bv] = [a.roe, b.roe];
          break;
        default:
          [av, bv] = [a.q[sortKey] as number | null, b.q[sortKey] as number | null];
      }
      // Missing values sort last whichever way the column points
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      return ((av as number) - (bv as number)) * dir;
    });
  }, [filtered, sortKey, sortAsc]);

  function handleSort(key: SortKey) {
    if (key === sortKey) setSortAsc(!sortAsc);
    else {
      setSortKey(key);
      setSortAsc(key === "nemonico" || key === "name" || key === "sector");
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Lima Stock Exchange</h1>
        <p className="max-w-3xl text-sm text-muted-foreground">
          Every share listed on the BVL&apos;s own boards, priced from the exchange&apos;s public feed.
          Yahoo serves no data for Lima tickers, so nothing here comes through the usual stock page.
          Earnings and equity come from the exchange&apos;s quarterly bulletin, which republishes what
          Peruvian issuers file with the SMV. These are parent-company accounts, where subsidiaries are
          equity-accounted, so the profit and equity are the ones attributable to shareholders.
        </p>
        {asOf && (
          <p className="text-xs text-muted-foreground">
            Session {asOf}. {data?.count} instruments, {data?.traded} traded.{" "}
            History from {rows.reduce((min, r) => (r.q.firstDate && (!min || r.q.firstDate < min) ? r.q.firstDate : min), "" as string) || "2012"}.
          </p>
        )}
      </div>

      {error && (
        <div className="py-10 text-center text-sm text-muted-foreground space-y-2">
          <p>{error}</p>
          <p className="inline-block rounded bg-muted px-3 py-1 font-mono">npm run refresh-bvl</p>
        </div>
      )}

      {!data && !error && <p className="py-10 text-center text-sm text-muted-foreground">Loading…</p>}

      {data && (
        <Card>
          <CardHeader className="gap-4">
            <CardTitle className="text-base">
              {sorted.length} of {data.count} instruments
            </CardTitle>
            <div className="flex flex-wrap items-center gap-3">
              <Input
                placeholder="Search ticker or company"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="max-w-xs"
              />
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="all">All sectors</option>
                {sectors.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <Button
                variant={liquidOnly ? "default" : "outline"}
                size="sm"
                onClick={() => setLiquidOnly(!liquidOnly)}
                title={`Hide names with no trade in ${STALE_DAYS} days`}
              >
                {liquidOnly ? "Traded recently" : "All listings"}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    {COLUMNS.map((col) => (
                      <TableHead
                        key={col.key}
                        className={`cursor-pointer select-none whitespace-nowrap hover:text-foreground ${col.numeric ? "text-right" : ""}`}
                        onClick={() => handleSort(col.key)}
                      >
                        {col.label}
                        {sortKey === col.key && <span className="ml-1 opacity-60">{sortAsc ? "▲" : "▼"}</span>}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sorted.map(({ q, ret1y, cagr5y, stale, eps, pe, pb, roe, fiscalYear }) => (
                    <TableRow key={q.nemonico} className={stale ? "opacity-60" : undefined}>
                      <TableCell className="font-mono font-bold">
                        {q.nemonico}
                        {q.currency === "USD" && (
                          <sup className="ml-1 font-sans text-[9px] font-normal text-yellow-500/80" title="Quoted in US dollars">
                            $
                          </sup>
                        )}
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate text-sm">
                        {q.shortName}
                        {stale && (
                          <Badge variant="outline" className="ml-2 text-[10px]" title={`Last trade ${q.lastDate}`}>
                            {q.lastDate ?? "no trades"}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">{q.sector ?? "—"}</TableCell>
                      <TableCell className="text-right font-mono">{fmtPrice(q.last, q.currency)}</TableCell>
                      <TableCell className={`text-right font-mono ${pctClass(q.changePct == null ? null : q.changePct / 100)}`}>
                        {q.changePct == null ? "—" : `${q.changePct > 0 ? "+" : ""}${q.changePct.toFixed(2)}%`}
                      </TableCell>
                      <TableCell className={`text-right font-mono ${pctClass(ret1y)}`}>{fmtPct(ret1y)}</TableCell>
                      <TableCell className={`text-right font-mono ${pctClass(cagr5y)}`}>{fmtPct(cagr5y)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end" title={`${fmtPrice(q.low52, q.currency)} to ${fmtPrice(q.high52, q.currency)}`}>
                          <RangeBar q={q} />
                        </div>
                      </TableCell>
                      <TableCell
                        className="text-right font-mono"
                        title={
                          pe == null
                            ? q.currency === "PEN"
                              ? "No filed earnings for this line"
                              : "Quoted in dollars, earnings filed in soles"
                            : `FY${fiscalYear} earnings of ${fmtPrice(eps, "PEN")} a share`
                        }
                      >
                        {pe == null ? "—" : pe.toFixed(1)}
                      </TableCell>
                      <TableCell className="text-right font-mono">{pb == null ? "—" : pb.toFixed(2)}</TableCell>
                      <TableCell className={`text-right font-mono ${pctClass(roe)}`}>{fmtPct(roe, 0)}</TableCell>
                      <TableCell className="text-right font-mono text-xs text-muted-foreground">
                        {fmtMoney(q.turnover)}
                      </TableCell>
                      <TableCell className="text-right text-xs text-muted-foreground">
                        {q.sessions ? `${q.sessions.toLocaleString("en-US")} days` : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {!sorted.length && (
              <p className="py-8 text-center text-sm text-muted-foreground">Nothing matches that filter.</p>
            )}
          </CardContent>
        </Card>
      )}

      {data && (
        <div className="space-y-2 text-xs text-muted-foreground">
          <p>
            <span className="font-medium text-foreground">Files:</span>{" "}
            <a href="/bvl/quotes.json" className="underline hover:text-foreground">quotes.json</a>
            {" · "}
            <a href="/bvl/fundamentals.json" className="underline hover:text-foreground">fundamentals.json</a>
            {" · "}
            daily OHLCV{" "}
            {HISTORY_YEARS.map((y, i) => (
              <span key={y}>
                {i > 0 && " "}
                <a href={`/bvl/history/${y}.csv`} className="underline hover:text-foreground">{y}</a>
              </span>
            ))}
            {fund && (
              <>
                {" · "}
                full statements{" "}
                {fund.years.map((y, i) => (
                  <span key={y}>
                    {i > 0 && " "}
                    <a href={`/bvl/statements/${y}.csv`} className="underline hover:text-foreground">{y}</a>
                  </span>
                ))}
              </>
            )}
          </p>
        <p>
          Prices from the Lima exchange&apos;s own public feed ({data.api}), refreshed by{" "}
          <code className="font-mono">npm run refresh-bvl</code>. Turnover is in soles for every instrument,
          including the ones quoted in dollars, and returns use the last traded close, which for a thin name
          can be months old.
          {fund && (
            <>
              {" "}
              P/E, P/B and ROE come from the exchange&apos;s &quot;Estados Financieros Comparados&quot; bulletin
              ({fund.years[0]} to {fund.years[fund.years.length - 1]}, {fund.count} companies), read by{" "}
              <code className="font-mono">npm run refresh-bvl-fundamentals</code> each quarter. Earnings are the
              last full financial year, not trailing twelve months, and per-share figures divide by every class
              of share a company lists. A line quoted in dollars shows no multiples, since the filings are in
              soles. The statement files carry every line item the bulletin prints, about 85 accounts a
              company, for whatever a later question needs.
            </>
          )}
        </p>
        </div>
      )}
    </div>
  );
}
