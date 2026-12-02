"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StockSnapshot } from "@/components/stock-snapshot";
import { SuperinvestorOwnership } from "@/components/superinvestor-ownership";
import { CompanyInsiders } from "@/components/company-insiders";
import { ValuationTools } from "@/components/valuation-tools";
import { SuperinvestorMovesChart } from "@/components/superinvestor-moves-chart";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";

/* Starting points for a first visit — the analyzer has no default ticker,
   so without these the page below the search box is blank. */
const EXAMPLES: { sym: string; note: string }[] = [
  { sym: "BRK-A", note: "operating + look-through" },
  { sym: "KO", note: "multiple did the work" },
  { sym: "AAPL", note: "margin + buybacks" },
  { sym: "MSFT", note: "all five positive" },
  { sym: "CSU.TO", note: "serial acquirer" },
];

// Companies with a page of everything they own
const HOLDINGS_PAGES: Record<string, { href: string; label: string }> = {
  "CSU.TO": { href: "/csu", label: "Everything Constellation owns" },
  MKL: { href: "/markel", label: "Everything Markel owns" },
  "FFH.TO": { href: "/fairfax", label: "Everything Fairfax owns" },
  HEI: { href: "/heico", label: "Everything HEICO owns" },
  "HEI-A": { href: "/heico", label: "Everything HEICO owns" },
  ROP: { href: "/roper", label: "Everything Roper owns" },
  TDG: { href: "/transdigm", label: "Everything TransDigm owns" },
  BRO: { href: "/brown-brown", label: "Everything Brown & Brown owns" },
  BOC: { href: "/boston-omaha", label: "Everything Boston Omaha owns" },
  L: { href: "/loews", label: "Everything Loews owns" },
  "KPG.AX": { href: "/kelly-partners", label: "Everything Kelly Partners owns" },
  "TEQ.ST": { href: "/teqnion", label: "Everything Teqnion owns" },
  "LMN.V": { href: "/lumine", label: "Everything Lumine owns" },
  "ACP.WA": { href: "/asseco", label: "Everything Asseco owns" },
  BN: { href: "/brookfield", label: "Everything Brookfield owns" },
  "BN.TO": { href: "/brookfield", label: "Everything Brookfield owns" },
  "SGN.WA": { href: "/sygnity", label: "Everything Sygnity owns" },
  "PNP.TO": { href: "/pinetree", label: "Everything Pinetree owns" },
  BH: { href: "/biglari", label: "Everything Biglari owns" },
  "BH-A": { href: "/biglari", label: "Everything Biglari owns" },
  "TOI.V": { href: "/topicus", label: "Everything Topicus owns" },
  "BRK-A": { href: "/berkshire", label: "Everything Berkshire owns" },
  "BRK-B": { href: "/berkshire", label: "Everything Berkshire owns" },
};

/* ── Types ─────────────────────────────────────── */

interface YearData {
  year: number;
  endDate: string;
  revenue: number;
  netIncome: number;
  sharesOutstanding: number;
  sharesDiluted?: number | null; // weighted diluted (EDGAR), fiscal years only
  eps: number;
  price: number;
  calendarPrice: number;
  dividendsPerShare: number;
  salesPerShare: number;
  netMargin: number;
  peMultiple: number;
  dividendYield: number;
  calendarPeMultiple: number;
  calendarDividendYield: number;
  fcf?: number | null;
  fcfPerShare?: number | null;
  fcfMargin?: number | null;
  pFcf?: number | null;
}

interface StockData {
  ticker: string;
  name: string;
  currency: string;
  source: "edgar+yahoo" | "yahoo";
  fcfAttributableShare?: number | null;
  netIncomeAttributableShare?: number | null;
  reportingFx?: { from: string; rate: number; historical?: boolean } | null;
  adrRatio?: number | null;
  earningsBasis?: "operating" | "gaap";
  investmentGains?: Record<string, number> | null; // after-tax, by fiscal year
  lookThrough?: Record<string, number> | null; // after-tax retained investee earnings added, by year
  discontinued?: { label: string; years: Record<string, number> } | null; // removed from net income
  tcja?: Record<string, number>; // one-time 2017 tax-reform effect removed (positive = charge added back)
  upC?: { who: string | null } | null; // Up-C; who swaps partnership units for listed shares, when verified
  currentPrice?: number | null;
  years: YearData[];
  calendarYears?: YearData[];
}

interface SearchResult {
  symbol: string;
  name: string;
  exchange: string;
}

interface FiveFactorResult {
  numYears: number;
  negativeStartEps: boolean; // true when starting EPS <= 0
  // Total growth (null = not meaningful due to negative start)
  dollarSalesGrowth: number;
  shareCountGrowth: number;
  salesPerShareGrowth: number;
  marginGrowth: number | null;
  peGrowth: number | null;
  epsGrowth: number | null;
  netIncomeGrowth: number | null; // total earnings, before buybacks/dilution
  dpsGrowth: number | null;
  yieldGrowth: number | null;
  priceReturn: number;
  totalReturn: number;
  // Annualized
  annDollarSales: number;
  annShareCount: number;
  annSalesPerShare: number;
  annMargin: number | null;
  annPe: number | null;
  annEps: number | null;
  annNetIncome: number | null;
  annDps: number | null;
  annDividendYield: number;
  annPriceReturn: number;
  annTotalReturn: number;
}

// ADR / OTC lines whose home listing has hard-coded 10-year financials
// (HARDCODED_FINANCIALS in the stock route); Yahoo has ~4 years for them
const HOME_LISTING: Record<string, string> = {
  NTDOY: "7974.T",
  NTDOF: "7974.T",
};

/* ── Helpers ───────────────────────────────────── */

function fmtCurrency(n: number, currency: string) {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });
}

/** Per-share money, which needs its cents: fmtCurrency rounds to whole units
    and would print a $9.01 EPS as "$9". */
function fmtPerShare(n: number, currency: string) {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function fmtBig(n: number, currency: string) {
  const abs = Math.abs(n);
  if (abs >= 1e12) return `${currency === "USD" ? "$" : currency}${(n / 1e12).toFixed(1)}T`;
  if (abs >= 1e9) return `${currency === "USD" ? "$" : currency}${(n / 1e9).toFixed(1)}B`;
  if (abs >= 1e6) return `${currency === "USD" ? "$" : currency}${(n / 1e6).toFixed(1)}M`;
  // Empty currency = unitless (share counts); an invalid code throws RangeError
  if (!currency) return n.toLocaleString("en-US", { maximumFractionDigits: 0 });
  return fmtCurrency(n, currency);
}

function fmtPct(n: number) {
  return `${(n * 100).toFixed(1)}%`;
}

function fmtPctOrNm(n: number | null) {
  if (n == null) return "N/M";
  return fmtPct(n);
}

function fmtNum(n: number, dec = 2) {
  return n.toLocaleString("en-US", { maximumFractionDigits: dec, minimumFractionDigits: dec });
}

function annualize(totalGrowth: number, years: number): number {
  if (years <= 0) return 0;
  if (years === 1) return totalGrowth;
  if (1 + totalGrowth <= 0) return -1;
  return Math.pow(1 + totalGrowth, 1 / years) - 1;
}

function safeGrowth(start: number, end: number): number | null {
  if (start <= 0) return null; // not meaningful from negative/zero base
  return end / start - 1;
}

/** Get price/pe/yield based on calendar vs fiscal mode */
function getYearView(y: YearData, cal: boolean) {
  const price = cal ? y.calendarPrice : y.price;
  const pe = cal ? y.calendarPeMultiple : y.peMultiple;
  const dy = cal ? y.calendarDividendYield : y.dividendYield;
  return { price, pe, dy };
}

/** The same window with the share count frozen at the start year, which is
    what earnings growth looks like with no buybacks (or no dilution) in it.
    Per-share figures are rebased on that count; the counterfactual price holds
    the end year's actual multiple. It does NOT credit the company for the cash
    the buybacks spent, so treat the price line as a floor, not a forecast. */
function ConstantSharesCard({
  start,
  end,
  cal,
  currency,
  isUpC,
}: {
  start: YearData;
  end: YearData;
  cal: boolean;
  currency: string;
  isUpC: boolean;
}) {
  const n = end.year - start.year;
  const startShares = start.sharesOutstanding;
  if (n <= 0 || startShares <= 0 || start.netIncome <= 0 || end.netIncome <= 0) return null;

  const shareChange = end.sharesOutstanding / startShares - 1;
  if (Math.abs(shareChange) < 0.005) return null; // count barely moved: nothing to strip out

  const buybacks = shareChange < 0;
  const sv = getYearView(start, cal);
  const ev = getYearView(end, cal);

  // Per-share figures at the start year's count
  const startEps = start.netIncome / startShares;
  const epsHeld = end.netIncome / startShares;
  const epsActual = end.netIncome / end.sharesOutstanding;
  const annHeld = annualize(epsHeld / startEps - 1, n); // = net income growth
  const annActual = annualize(epsActual / startEps - 1, n);
  const perShareFromCount = epsActual - epsHeld; // dollars of end-year EPS from the share count

  // Counterfactual price: the end year's actual multiple on the held EPS
  const priceHeld = ev.pe > 0 ? ev.pe * epsHeld : null;
  const avgDivYield = (sv.dy + ev.dy) / 2;
  const annTotalHeld =
    priceHeld != null && sv.price > 0
      ? annualize(priceHeld / sv.price - 1, n) + avgDivYield
      : null;
  const annTotalActual =
    sv.price > 0 ? annualize(ev.price / sv.price - 1, n) + avgDivYield : null;

  const pct = (x: number) => `${(x * 100).toFixed(1)}%`;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">
          Earnings without {buybacks ? "buybacks" : "share issuance"}
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          The same {n} years with the share count frozen at{" "}
          {fmtBig(startShares, "")} ({cal ? start.year : start.endDate}), so only the business
          moves the per-share numbers.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-md border border-border bg-muted/20 p-3">
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground/70">
              As reported
            </p>
            <p className="mt-1 text-lg font-medium">{fmtPerShare(epsActual, currency)}</p>
            <p className="text-[11px] text-muted-foreground">
              EPS in {end.year} on {fmtBig(end.sharesOutstanding, "")} shares
            </p>
            <p className="mt-2 text-sm">
              <span className="text-muted-foreground">EPS growth </span>
              <span className="font-medium">{pct(annActual)}</span>
              <span className="text-muted-foreground">/yr</span>
            </p>
            {annTotalActual != null && (
              <p className="text-[11px] text-muted-foreground">
                total return {pct(annTotalActual)}/yr at {fmtNum(ev.pe, 1)}x
              </p>
            )}
          </div>
          <div className="rounded-md border border-border bg-muted/20 p-3">
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground/70">
              At {start.year} share count
            </p>
            <p className="mt-1 text-lg font-medium">{fmtPerShare(epsHeld, currency)}</p>
            <p className="text-[11px] text-muted-foreground">
              same {fmtBig(end.netIncome, currency)} of earnings,{" "}
              {buybacks ? "spread over the old, larger count" : "on the old, smaller count"}
            </p>
            <p className="mt-2 text-sm">
              <span className="text-muted-foreground">EPS growth </span>
              <span className="font-medium">{pct(annHeld)}</span>
              <span className="text-muted-foreground">/yr</span>
            </p>
            {annTotalHeld != null && (
              <p className="text-[11px] text-muted-foreground">
                total return {pct(annTotalHeld)}/yr at the same {fmtNum(ev.pe, 1)}x
              </p>
            )}
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          {buybacks ? (
            <>
              Retiring{" "}
              <span className="text-foreground">{pct(-shareChange)}</span> of the shares put{" "}
              <span className="text-emerald-500">{fmtPerShare(perShareFromCount, currency)}</span>{" "}
              of {end.year}&apos;s{" "}
              <span className="text-foreground">{fmtPerShare(epsActual, currency)}</span> EPS,
              which is necessarily that same fraction of it. The business itself compounded
              earnings at{" "}
              <span className="text-foreground">{pct(annHeld)}</span>/yr.
              {priceHeld != null && (
                <>
                  {" "}At the same {fmtNum(ev.pe, 1)}x multiple the shares would be{" "}
                  <span className="text-foreground">{fmtCurrency(priceHeld, currency)}</span> rather
                  than <span className="text-foreground">{fmtCurrency(ev.price, currency)}</span>.
                </>
              )}
            </>
          ) : (
            <>
              Issuing{" "}
              <span className="text-foreground">{pct(shareChange)}</span> more shares took{" "}
              <span className="text-red-400">{fmtPerShare(-perShareFromCount, currency)}</span> off{" "}
              {end.year}&apos;s EPS, which would have been{" "}
              <span className="text-foreground">{fmtPerShare(epsHeld, currency)}</span> on the old
              count. Earnings themselves compounded at{" "}
              <span className="text-foreground">{pct(annHeld)}</span>/yr.
              {isUpC && " In an Up-C, some of that count is partnership units swapped for shares, not dilution (see note above)."}
            </>
          )}
        </p>

        <p className="text-[10px] text-muted-foreground/70">
          A counterfactual, not a valuation.{" "}
          {buybacks
            ? "It leaves out the cash the buybacks spent, so the frozen-count company would still hold it, or whatever it bought instead."
            : "Where the shares paid for the assets that earn the money, as at a REIT or a serial acquirer funding deals with equity, the earnings and the count grew together. That makes this no alternative history, only a measure of how much of the growth the per-share figures kept."}{" "}
          The multiple is held at the end year&apos;s actual{" "}
          {fmtNum(ev.pe, 1)}x, dividends per share at what was paid, and the count at the start
          year&apos;s, which also ignores shares issued for compensation. Growth here divides
          earnings by the share count rather than reusing the table&apos;s rounded EPS, so it can
          differ from it by a tenth of a point.
        </p>
      </CardContent>
    </Card>
  );
}

/** One year of the five-factor table. `prev` adds a year-over-year share
    change, which is what the expanded view is for: watching the count shrink
    (or grow) between the endpoints instead of only at them. */
function YearRow({
  y,
  cal,
  currency,
  prev,
  tag,
  muted,
}: {
  y: YearData;
  cal: boolean;
  currency: string;
  prev?: YearData;
  tag?: string;
  muted?: boolean;
}) {
  const v = getYearView(y, cal);
  const shareChg = prev && prev.sharesOutstanding > 0 ? y.sharesOutstanding / prev.sharesOutstanding - 1 : null;
  return (
    <tr className={`border-b border-border/50 ${muted ? "text-muted-foreground" : ""}`}>
      <td className="py-2 pr-3 text-muted-foreground whitespace-nowrap">
        {cal ? `12/31/${y.year}` : y.endDate}
        {tag && <span className="ml-1.5 text-[10px] uppercase tracking-wide text-muted-foreground/60">{tag}</span>}
      </td>
      <td className="py-2 pr-3">{fmtNum(y.eps)}</td>
      <td className="py-2 pr-3">{fmtBig(y.netIncome, currency)}</td>
      <td className="py-2 pr-3">{fmtNum(y.dividendsPerShare)}</td>
      <td className="py-2 pr-3">{fmtNum(y.salesPerShare)}</td>
      <td className="py-2 pr-3 font-medium">{fmtBig(y.revenue, currency)}</td>
      <td className="py-2 pr-3 font-medium whitespace-nowrap">
        {fmtBig(y.sharesOutstanding, "")}
        {shareChg != null && (
          <span
            className={`ml-1.5 text-[10px] ${
              shareChg < 0 ? "text-emerald-500/80" : shareChg > 0 ? "text-red-400/80" : "text-muted-foreground/60"
            }`}
          >
            {shareChg >= 0 ? "+" : ""}
            {(shareChg * 100).toFixed(1)}%
          </span>
        )}
      </td>
      <td className="py-2 pr-3 font-medium">{fmtPct(y.netMargin)}</td>
      <td className="py-2 pr-3 font-medium">{fmtNum(v.pe, 1)}x</td>
      <td className="py-2 pr-3 font-medium">{fmtPct(v.dy)}</td>
      <td className="py-2 pr-3">{fmtCurrency(v.price, currency)}</td>
      <td className="py-2"></td>
    </tr>
  );
}

function calcFiveFactors(start: YearData, end: YearData, cal = false): FiveFactorResult {
  const numYears = end.year - start.year;
  const negativeStartEps = start.eps <= 0;
  const sv = getYearView(start, cal);
  const ev = getYearView(end, cal);

  // Sales & shares always have positive bases
  const dollarSalesGrowth = start.revenue > 0 ? end.revenue / start.revenue - 1 : 0;
  const shareCountGrowth = start.sharesOutstanding > 0 ? end.sharesOutstanding / start.sharesOutstanding - 1 : 0;
  const salesPerShareGrowth = (1 + dollarSalesGrowth) / (1 + shareCountGrowth) - 1;

  // These require positive starting values to be meaningful
  const marginGrowth = safeGrowth(start.netMargin, end.netMargin);
  const epsGrowth = safeGrowth(start.eps, end.eps);
  const netIncomeGrowth = safeGrowth(start.netIncome, end.netIncome);
  const peGrowth = safeGrowth(sv.pe, ev.pe);
  const dpsGrowth = safeGrowth(start.dividendsPerShare, end.dividendsPerShare);
  const yieldGrowth = safeGrowth(sv.dy, ev.dy);
  const priceReturn = sv.price > 0 ? ev.price / sv.price - 1 : 0;

  // Average annual dividend yield (approx)
  const avgDivYield = (sv.dy + ev.dy) / 2;
  const annTotalReturn = annualize(priceReturn, numYears) + avgDivYield;

  return {
    numYears,
    negativeStartEps,
    dollarSalesGrowth,
    shareCountGrowth,
    salesPerShareGrowth,
    marginGrowth,
    peGrowth,
    epsGrowth,
    netIncomeGrowth,
    dpsGrowth,
    yieldGrowth,
    priceReturn,
    totalReturn: priceReturn + avgDivYield * numYears,
    annDollarSales: annualize(dollarSalesGrowth, numYears),
    annShareCount: annualize(shareCountGrowth, numYears),
    annSalesPerShare: annualize(salesPerShareGrowth, numYears),
    annMargin: marginGrowth != null ? annualize(marginGrowth, numYears) : null,
    annPe: peGrowth != null ? annualize(peGrowth, numYears) : null,
    annEps: epsGrowth != null ? annualize(epsGrowth, numYears) : null,
    annNetIncome: netIncomeGrowth != null ? annualize(netIncomeGrowth, numYears) : null,
    annDps: dpsGrowth != null ? annualize(dpsGrowth, numYears) : null,
    annDividendYield: avgDivYield,
    annPriceReturn: annualize(priceReturn, numYears),
    annTotalReturn,
  };
}

/* ── Component ─────────────────────────────────── */

export function StockAnalyzer({
  externalTicker,
}: {
  externalTicker?: { sym: string } | null;
}) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [startIdx, setStartIdx] = useState(0);
  const [endIdx, setEndIdx] = useState(0);
  const [calendarYear, setCalendarYear] = useState(false);
  const [diluted, setDiluted] = useState(false);
  const [showAllYears, setShowAllYears] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Active data set based on fiscal/calendar toggle (need >= 2 years for analysis)
  const activeYears = useMemo(() => {
    if (!stockData) return [];
    if (calendarYear && (stockData.calendarYears?.length ?? 0) >= 2) return stockData.calendarYears!;
    if (!diluted) return stockData.years;
    // Diluted basis: same net income over the diluted share count — EPS,
    // sales/share and P/E all move; years without a diluted count keep basic
    return stockData.years.map((y) => {
      if (!y.sharesDiluted) return y;
      const eps = y.netIncome / y.sharesDiluted;
      return {
        ...y,
        sharesOutstanding: y.sharesDiluted,
        eps: Math.round(eps * 100) / 100,
        salesPerShare: Math.round((y.revenue / y.sharesDiluted) * 100) / 100,
        peMultiple: eps > 0 ? Math.round((y.price / eps) * 100) / 100 : 0,
        calendarPeMultiple: eps > 0 && y.calendarPrice ? Math.round((y.calendarPrice / eps) * 100) / 100 : 0,
      };
    });
  }, [stockData, calendarYear, diluted]);
  const dilutedAvailable = (stockData?.years ?? []).filter((y) => y.sharesDiluted).length >= 2;

  // Whether calendar year data is actually available
  const calendarAvailable = (stockData?.calendarYears?.length ?? 0) >= 2;

  // Take a row's price/P/E/yield from the calendar* fields only when calendar
  // mode is on and there is no separate calendar series. When there is, the
  // active rows already hold calendar values in their normal fields.
  const calView = calendarYear && !stockData?.calendarYears?.length;

  // Reset start/end indices when data basis changes
  useEffect(() => {
    if (activeYears.length >= 2) {
      setStartIdx(0);
      setEndIdx(activeYears.length - 1);
    }
  }, [activeYears]);

  // Live trailing numbers (Yahoo) for the forward tools: the five-factor
  // years end at the last fiscal year, so pairing today's price with that
  // year's EPS/DPS misreads anything that has changed since — e.g. ABR's
  // FY2025 $1.64 DPS over a $1.61 price after the dividend was suspended
  // showed a 102% "dividend yield". `liveReady` gates the tools so their
  // useState defaults are seeded with these rather than the stale fallback.
  const [live, setLive] = useState<{ eps: number | null; dividendYield: number | null; industry: string | null } | null>(null);
  const [liveReady, setLiveReady] = useState(false);
  useEffect(() => {
    const t = stockData?.ticker;
    setLive(null);
    setLiveReady(false);
    if (!t) return;
    let cancelled = false;
    fetch(`/api/stock/stats?ticker=${encodeURIComponent(t)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((s) => {
        if (!cancelled && s) setLive({ eps: s.eps ?? null, dividendYield: s.dividendYield ?? null, industry: s.industry ?? null });
      })
      .catch(() => {})
      .finally(() => !cancelled && setLiveReady(true));
    return () => {
      cancelled = true;
    };
  }, [stockData?.ticker]);

  // Close suggestions on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Load a ticker handed in from outside (e.g. a watchlist row click)
  useEffect(() => {
    if (externalTicker?.sym) {
      setQuery(externalTicker.sym);
      selectTicker(externalTicker.sym);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalTicker]);

  const searchTickers = useCallback(async (q: string) => {
    if (q.length < 1) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(`/api/stock?search=${encodeURIComponent(q)}`);
      if (res.ok) {
        const data = await res.json();
        setSuggestions(data);
        setShowSuggestions(true);
      }
    } catch {
      // ignore search errors
    }
  }, []);

  function handleQueryChange(value: string) {
    setQuery(value);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => searchTickers(value), 300);
  }

  async function selectTicker(symbol: string) {
    setQuery(symbol);
    setShowSuggestions(false);
    setSuggestions([]);
    setLoading(true);
    setError(null);
    setStockData(null);

    try {
      const res = await fetch(`/api/stock?ticker=${encodeURIComponent(symbol)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch");
      if (!data.years || data.years.length < 2) {
        throw new Error("Not enough annual data available (need at least 2 years)");
      }
      setStockData(data);
      setStartIdx(0);
      setEndIdx(data.years.length - 1);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to fetch stock data");
    } finally {
      setLoading(false);
    }
  }

  const analysis = useMemo(() => {
    if (!stockData || activeYears.length < 2) return null;
    const start = activeYears[startIdx];
    const end = activeYears[endIdx];
    if (!start || !end || start.year >= end.year) return null;
    // Calendar year data already has Dec 31 prices in both fields, so cal=false is fine
    return calcFiveFactors(start, end, calendarYear && !stockData.calendarYears?.length);
  }, [stockData, activeYears, startIdx, endIdx, calendarYear]);

  const chartData = useMemo(() => {
    if (!analysis) return [];
    const shareImpact = -analysis.annShareCount / (1 + analysis.annShareCount);
    const items = [
      { name: "Dollar Sales", value: analysis.annDollarSales, color: analysis.annDollarSales >= 0 ? "#10b981" : "#ef4444" },
      { name: "Share Count", value: shareImpact, color: shareImpact >= 0 ? "#10b981" : "#ef4444" },
    ];
    if (analysis.annMargin != null) {
      items.push({ name: "Margin", value: analysis.annMargin, color: analysis.annMargin >= 0 ? "#10b981" : "#ef4444" });
    }
    if (analysis.annPe != null) {
      items.push({ name: "P/E Multiple", value: analysis.annPe, color: analysis.annPe >= 0 ? "#10b981" : "#ef4444" });
    }
    items.push({ name: "Dividends", value: analysis.annDividendYield, color: "#3b82f6" });
    return items;
  }, [analysis]);

  const currency = stockData?.currency || "USD";

  return (
    <div className="space-y-6">
      {/* Search */}
      <Card className="overflow-visible">
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="relative flex-1" ref={searchRef}>
              <label className="mb-1 block text-xs text-muted-foreground">Ticker / Company</label>
              <Input
                placeholder="Search e.g. AAPL, MSFT, Google..."
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && query.length > 0) {
                    selectTicker(query.toUpperCase());
                  }
                }}
                className="h-9 text-sm"
              />
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border border-zinc-600 bg-zinc-800 shadow-xl shadow-black/50">
                  {suggestions.map((s) => (
                    <button
                      key={s.symbol}
                      onClick={() => selectTicker(s.symbol)}
                      className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm transition-colors hover:bg-zinc-700"
                    >
                      <span className="font-semibold text-emerald-400">{s.symbol}</span>
                      <span className="ml-2 truncate text-xs text-zinc-400">{s.name} · {s.exchange}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {stockData && activeYears.length >= 2 && (
              <>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">From</label>
                  <select
                    value={startIdx}
                    onChange={(e) => setStartIdx(Number(e.target.value))}
                    className="h-9 rounded-md border border-border bg-card px-3 text-sm"
                  >
                    {activeYears.map((y, i) => (
                      <option key={y.year} value={i} disabled={i >= endIdx}>
                        {y.year}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">To</label>
                  <select
                    value={endIdx}
                    onChange={(e) => setEndIdx(Number(e.target.value))}
                    className="h-9 rounded-md border border-border bg-card px-3 text-sm"
                  >
                    {activeYears.map((y, i) => (
                      <option key={y.year} value={i} disabled={i <= startIdx}>
                        {y.year}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Data Basis</label>
                  <select
                    value={calendarYear ? "calendar" : "fiscal"}
                    onChange={(e) => setCalendarYear(e.target.value === "calendar")}
                    className="h-9 rounded-md border border-border bg-card px-3 text-sm"
                  >
                    <option value="fiscal">Fiscal Year</option>
                    <option value="calendar">Calendar Year</option>
                  </select>
                </div>
                {dilutedAvailable && !calendarYear && (
                  <div>
                    <label className="mb-1 block text-xs text-muted-foreground">Shares</label>
                    <select
                      value={diluted ? "diluted" : "basic"}
                      onChange={(e) => setDiluted(e.target.value === "diluted")}
                      title="Diluted counts options and convertibles — truer when convertible debt is outstanding (e.g. VRSN before 2019)"
                      className="h-9 rounded-md border border-border bg-card px-3 text-sm"
                    >
                      <option value="basic">Basic</option>
                      <option value="diluted">Diluted</option>
                    </select>
                  </div>
                )}
              </>
            )}
          </div>

          {loading && (
            <p className="mt-4 text-sm text-muted-foreground animate-pulse">
              Fetching financial data...
            </p>
          )}
          {error && (
            <p className="mt-4 text-sm text-red-400">{error}</p>
          )}
          {stockData && (
            <div className="mt-3 space-y-1">
              <p className="text-xs text-muted-foreground">
                {stockData.name} ({stockData.ticker}) &middot; {stockData.currency} &middot;{" "}
                {activeYears.length} years of data
                {stockData.source === "edgar+yahoo"
                  ? " · SEC EDGAR + Yahoo Finance"
                  : " · Yahoo Finance only"}
              </p>
              {stockData.reportingFx && (
                <p className="text-[10px] text-yellow-500/80">
                  Financials reported in {stockData.reportingFx.from}, converted to the listing
                  currency{" "}
                  {stockData.reportingFx.historical
                    ? "at each year's average rate (balance sheet at year end)"
                    : `at today's rate (${stockData.reportingFx.rate.toFixed(4)}) — historical years use the current rate, an approximation`}
                  .
                </p>
              )}
              {stockData.adrRatio != null && (
                <p className="text-[10px] text-yellow-500/80">
                  Per-share figures are per ADR (1 ADR ={" "}
                  {stockData.adrRatio < 1 ? `${stockData.adrRatio} share` : `${stockData.adrRatio} shares`}), inferred
                  from market cap ÷ price.
                </p>
              )}
              {HOME_LISTING[stockData.ticker.toUpperCase()] && (
                <p className="text-[10px] text-muted-foreground">
                  Yahoo only has a few years for this listing.{" "}
                  <button
                    type="button"
                    onClick={() => selectTicker(HOME_LISTING[stockData.ticker.toUpperCase()])}
                    className="text-foreground underline hover:no-underline"
                  >
                    10 years from the company&apos;s reports: {HOME_LISTING[stockData.ticker.toUpperCase()]} →
                  </button>
                </p>
              )}
              {stockData.earningsBasis === "operating" && (() => {
                const last = stockData.years[stockData.years.length - 1];
                const gain = stockData.investmentGains?.[last.year];
                const lt = stockData.lookThrough?.[last.year];
                const gaap = gain != null ? last.netIncome + gain - (lt ?? 0) : null;
                return (
                  <p className="text-[10px] text-yellow-500/80">
                    Operating earnings: net income and EPS exclude after-tax investment gains and
                    losses, which since 2018 include unrealized stock-price changes and swamp GAAP
                    earnings here. Gains are from SEC filings, taxed at an assumed 21% (35% before 2018).
                    {stockData.lookThrough &&
                      " In their place, look-through earnings: its share of the retained earnings (EPS less dividends) of the listed stocks in its year-end 13F, excluding equity-method stakes (e.g. Kraft Heinz) whose earnings GAAP already counts, taxed at 3%. This follows Semper Augustus's Berkshire method."}
                    {gaap != null &&
                      ` FY${last.year}: GAAP ${fmtBig(gaap, stockData.currency)} → ${lt != null ? `operating ${fmtBig(gaap - gain!, stockData.currency)} + look-through ${fmtBig(lt, stockData.currency)} = ` : "operating "}${fmtBig(last.netIncome, stockData.currency)}.`}{" "}
                    Key Stats P/E (ttm) stays GAAP.
                  </p>
                );
              })()}
              {stockData.tcja && Object.keys(stockData.tcja).length > 0 && (
                <p className="text-[10px] text-yellow-500/80">
                  Excludes the one-time, non-cash 2017 tax-reform (TCJA) effect:{" "}
                  {Object.entries(stockData.tcja)
                    .map(([y, v]) => `FY${y} ${v > 0 ? "charge" : "benefit"} ${fmtBig(Math.abs(v), stockData.currency)}`)
                    .join(", ")}
                  .
                </p>
              )}
              {stockData.upC && (
                <p className="text-[10px] text-yellow-500/80">
                  {stockData.upC.who
                    ? `Up-C structure: the listed company owns part of an operating partnership, and its slice grows as ${stockData.upC.who}. So the listed share count rises without anyone being diluted, and net income (the listed slice's share) rises with it, which overstates margin growth.`
                    : "Up-C structure: the listed company owns part of an operating partnership, and pre-IPO owners can swap partnership units for listed shares. Those swaps raise the listed share count without diluting anyone, and raise the listed slice's share of net income, which flatters margin growth — so some of the share count and margin change here may be ownership shifting rather than dilution or better margins."}{" "}
                  EPS and total return are unaffected; the split between the share count and margin
                  factors is not.
                </p>
              )}
              {stockData.discontinued && Object.keys(stockData.discontinued.years).length > 0 && (
                <p className="text-[10px] text-yellow-500/80">
                  Earnings exclude discontinued operations ({stockData.discontinued.label}), including
                  the one-time loss on the spin-off, so every year shows the business that remains:{" "}
                  {Object.entries(stockData.discontinued.years)
                    .map(([y, v]) => `FY${y} ${v < 0 ? "loss" : "profit"} ${fmtBig(Math.abs(v), stockData.currency)}`)
                    .join(", ")}
                  .
                  {(() => {
                    const asReported = stockData.years
                      .filter((y) => stockData.discontinued!.years[y.year] == null)
                      .map((y) => `FY${y.year}`);
                    return asReported.length
                      ? ` ${asReported.join(", ")} as originally reported (no restated figure), so still including it.`
                      : "";
                  })()}{" "}
                  Key Stats P/E (ttm) stays GAAP.
                </p>
              )}
              {stockData.netIncomeAttributableShare != null && (
                <p className="text-[10px] text-yellow-500/80">
                  Net income and EPS scaled to the ~{Math.round(stockData.netIncomeAttributableShare * 100)}%
                  shareholder-attributable share — reported consolidated figures include large
                  non-controlling interests.
                </p>
              )}
              {stockData.source === "yahoo" && (
                <p className="text-[10px] text-yellow-500/80">
                  Non-US tickers are limited to ~4 years of data (Yahoo Finance only).
                  US-listed stocks get 10+ years via SEC EDGAR.
                </p>
              )}
              {calendarYear && !calendarAvailable && (
                <p className="text-[10px] text-yellow-500/80">
                  Calendar year data not available for this ticker (insufficient quarterly data).
                  Showing fiscal year data instead.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {!stockData && !loading && !error && (
        <Card>
          <CardContent className="space-y-4 pt-6 text-sm">
            <p className="text-muted-foreground">
              Search any ticker above to break its return into the five factors, or start here:
            </p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex.sym}
                  type="button"
                  onClick={() => selectTicker(ex.sym)}
                  className="rounded-md border border-border bg-card px-3 py-1.5 text-xs transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
                >
                  <span className="font-semibold">{ex.sym}</span>
                  <span className="ml-1.5 text-muted-foreground">{ex.note}</span>
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Fundamentals come from SEC EDGAR company facts, prices from Yahoo Finance, and the
              decomposition is an identity rather than a fit: price equals sales per share times
              net margin times the P/E, so the four price factors multiply back to the actual
              price change exactly. Dividends are added on top as a yield.
            </p>
          </CardContent>
        </Card>
      )}

      {stockData && HOLDINGS_PAGES[stockData.ticker.toUpperCase()] && (
        <p className="text-sm">
          <Link href={HOLDINGS_PAGES[stockData.ticker.toUpperCase()].href} className="text-emerald-400 hover:underline">
            {HOLDINGS_PAGES[stockData.ticker.toUpperCase()].label} →
          </Link>
        </p>
      )}

      {stockData && <StockSnapshot key={`snapshot-${stockData.ticker}`} ticker={stockData.ticker} />}

      {/* Period Metrics */}
      {stockData && analysis && (() => {
        const startY = activeYears[startIdx];
        const endY = activeYears[endIdx];
        const useCal = calendarYear && !stockData.calendarYears?.length;
        const sv = getYearView(startY, useCal);
        const ev = getYearView(endY, useCal);
        const metrics = [
          {
            label: "Dollar Sales",
            start: fmtBig(startY.revenue, currency),
            end: fmtBig(endY.revenue, currency),
            change: analysis.dollarSalesGrowth,
            ann: analysis.annDollarSales,
          },
          {
            label: "Share Count",
            start: fmtBig(startY.sharesOutstanding, ""),
            end: fmtBig(endY.sharesOutstanding, ""),
            change: analysis.shareCountGrowth,
            ann: analysis.annShareCount,
            note:
              stockData.upC && (analysis.shareCountGrowth ?? 0) > 0
                ? stockData.upC.who
                  ? "Up-C unit exchanges, not dilution — see note above"
                  : "Up-C: may be partly unit exchanges, not dilution — see note above"
                : undefined,
          },
          {
            label: "Net Margin",
            start: fmtPct(startY.netMargin),
            end: fmtPct(endY.netMargin),
            change: analysis.marginGrowth,
            ann: analysis.annMargin,
            note: stockData.upC ? "Up-C: listed slice's share of profit — growth overstated, see note above" : undefined,
          },
          {
            label: "P/E Multiple",
            start: `${fmtNum(sv.pe, 1)}x`,
            end: `${fmtNum(ev.pe, 1)}x`,
            change: analysis.peGrowth,
            ann: analysis.annPe,
          },
        ];
        return (
          <div className="grid gap-4 sm:grid-cols-2">
            {metrics.map((m) => (
              <Card key={m.label}>
                <CardContent className="pt-5">
                  <p className="text-xs text-muted-foreground">{m.label}</p>
                  <div className="mt-2 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] text-muted-foreground/70">{activeYears[startIdx].year}</p>
                      <p className="text-lg font-semibold">{m.start}</p>
                    </div>
                    <div className="px-2 text-muted-foreground/40 text-sm">→</div>
                    <div className="text-right">
                      <p className="text-[10px] text-muted-foreground/70">{activeYears[endIdx].year}</p>
                      <p className="text-lg font-semibold">{m.end}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-4 border-t border-border pt-3 text-xs">
                    <div>
                      <span className="text-muted-foreground">Total </span>
                      {m.change == null
                        ? <span className="text-muted-foreground">N/M</span>
                        : <span className={m.change >= 0 ? "text-emerald-500" : "text-red-400"}>
                            {m.change >= 0 ? "+" : ""}{fmtPct(m.change)}
                          </span>
                      }
                    </div>
                    <div>
                      <span className="text-muted-foreground">Ann. </span>
                      {m.ann == null
                        ? <span className="text-muted-foreground">N/M</span>
                        : <span className={m.ann >= 0 ? "text-emerald-500" : "text-red-400"}>
                            {m.ann >= 0 ? "+" : ""}{fmtPct(m.ann)}
                          </span>
                      }
                    </div>
                  </div>
                  {m.note && <p className="mt-2 text-[10px] text-yellow-500/80">{m.note}</p>}
                </CardContent>
              </Card>
            ))}
          </div>
        );
      })()}

      {/* Five-Factor Table */}
      {stockData && analysis && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">
              {analysis.numYears}-Year Five-Factor Breakdown &mdash; {stockData.ticker}
              {calendarYear ? " (Calendar Year)" : " (Fiscal Year)"}
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Five-factor return attribution after Bloomstran&apos;s Semper Augustus letters. Bold
              columns are the five factors.
            </p>
            {endIdx - startIdx >= 2 && (
              <button
                type="button"
                onClick={() => setShowAllYears((v) => !v)}
                aria-expanded={showAllYears}
                className="mt-2 w-fit rounded-md border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {showAllYears
                  ? "Hide the years in between"
                  : `Show every year (${endIdx - startIdx + 1}) with share counts`}
              </button>
            )}
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-xs">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-2 pr-3 font-medium">Period</th>
                  <th className="pb-2 pr-3 font-medium">EPS</th>
                  <th className="pb-2 pr-3 font-medium" title="Total earnings — EPS without the share-count effect">Net Income</th>
                  <th className="pb-2 pr-3 font-medium">DPS</th>
                  <th className="pb-2 pr-3 font-medium">Sales/Share</th>
                  <th className="pb-2 pr-3 font-bold">Sales ($)</th>
                  <th className="pb-2 pr-3 font-bold">Shares Out</th>
                  <th className="pb-2 pr-3 font-bold">Margin</th>
                  <th className="pb-2 pr-3 font-bold">P/E</th>
                  <th className="pb-2 pr-3 font-bold">Yield</th>
                  <th className="pb-2 pr-3 font-medium">Price</th>
                  <th className="pb-2 font-medium">Total Return</th>
                </tr>
              </thead>
              <tbody>
                {/* Endpoints, or every year in the window when expanded */}
                {showAllYears
                  ? activeYears.slice(startIdx, endIdx + 1).map((y, i, arr) => (
                      <YearRow
                        key={y.year}
                        y={y}
                        cal={calView}
                        currency={currency}
                        prev={i > 0 ? arr[i - 1] : undefined}
                        tag={i === 0 ? "start" : i === arr.length - 1 ? "end" : undefined}
                        muted={i > 0 && i < arr.length - 1}
                      />
                    ))
                  : [startIdx, endIdx].map((idx, i) => (
                      <YearRow
                        key={activeYears[idx].year}
                        y={activeYears[idx]}
                        cal={calView}
                        currency={currency}
                        tag={i === 0 ? "start" : "end"}
                      />
                    ))}
                {/* Growth % row */}
                <tr className="border-b border-border/50 bg-muted/30">
                  <td className="py-2 pr-3 font-medium text-muted-foreground">Growth %</td>
                  <td className="py-2 pr-3">{fmtPctOrNm(analysis.epsGrowth)}</td>
                  <td className="py-2 pr-3">{fmtPctOrNm(analysis.netIncomeGrowth)}</td>
                  <td className="py-2 pr-3">{fmtPctOrNm(analysis.dpsGrowth)}</td>
                  <td className="py-2 pr-3">{fmtPct(analysis.salesPerShareGrowth)}</td>
                  <td className="py-2 pr-3 font-bold">{fmtPct(analysis.dollarSalesGrowth)}</td>
                  <td className="py-2 pr-3 font-bold">{fmtPct(analysis.shareCountGrowth)}</td>
                  <td className="py-2 pr-3 font-bold">{fmtPctOrNm(analysis.marginGrowth)}</td>
                  <td className="py-2 pr-3 font-bold">{fmtPctOrNm(analysis.peGrowth)}</td>
                  <td className="py-2 pr-3 font-bold">{fmtPctOrNm(analysis.yieldGrowth)}</td>
                  <td className="py-2 pr-3">{fmtPct(analysis.priceReturn)}</td>
                  <td className="py-2 font-bold">{fmtPct(analysis.totalReturn)}</td>
                </tr>
                {/* Annual Avg row */}
                <tr className="bg-muted/30">
                  <td className="py-2 pr-3 font-medium text-muted-foreground">Annual Avg</td>
                  <td className="py-2 pr-3">{fmtPctOrNm(analysis.annEps)}</td>
                  <td className="py-2 pr-3">{fmtPctOrNm(analysis.annNetIncome)}</td>
                  <td className="py-2 pr-3">{fmtPctOrNm(analysis.annDps)}</td>
                  <td className="py-2 pr-3">{fmtPct(analysis.annSalesPerShare)}</td>
                  <td className="py-2 pr-3 font-bold">{fmtPct(analysis.annDollarSales)}</td>
                  <td className="py-2 pr-3 font-bold">{fmtPct(analysis.annShareCount)}</td>
                  <td className="py-2 pr-3 font-bold">{fmtPctOrNm(analysis.annMargin)}</td>
                  <td className="py-2 pr-3 font-bold">{fmtPctOrNm(analysis.annPe)}</td>
                  <td className="py-2 pr-3 font-bold">{fmtPct(analysis.annDividendYield)}</td>
                  <td className="py-2 pr-3">{fmtPct(analysis.annPriceReturn)}</td>
                  <td className="py-2 font-bold">{fmtPct(analysis.annTotalReturn)}</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-3 text-[10px] text-muted-foreground/70">
              Yield column: the Growth&nbsp;% row is the change in the dividend yield between the
              two years; the Annual Avg row is the average of those two years&apos; yields, and that
              average is the DY term in the formula below. For a long window whose yield rose or
              fell sharply in between, a two-point average understates what was actually paid.
              Total Return in the Growth&nbsp;% row adds those dividends without assuming they were
              reinvested.
            </p>
            {analysis.annEps != null && analysis.annNetIncome != null && (() => {
              // EPS growth ≈ net income growth − share-count growth; the gap
              // is what buybacks added (or dilution took away) per year
              const gap = analysis.annEps - analysis.annNetIncome;
              return (
                <p className="mt-3 text-xs text-muted-foreground">
                  Earnings grew <span className="text-foreground">{fmtPct(analysis.annNetIncome)}</span>/yr in
                  total; EPS grew <span className="text-foreground">{fmtPct(analysis.annEps)}</span>/yr.{" "}
                  {stockData.upC?.who && gap < 0
                    ? "The listed share count rose as partnership units were swapped for shares — the listed company's slice of the business grew, nobody was diluted."
                    : stockData.upC && gap < 0
                    ? "The listed share count rose; in an Up-C some or all of that is partnership units swapped for shares, not dilution (see note)."
                    : Math.abs(gap) < 0.0005
                    ? "Share count barely moved, so per-share and total earnings tracked each other."
                    : gap > 0
                      ? <>Buybacks added <span className="text-emerald-500">{fmtPct(gap)}</span>/yr to EPS on top of business growth.</>
                      : <>Dilution cost <span className="text-red-400">{fmtPct(-gap)}</span>/yr — per-share earnings lagged the business.</>}
                </p>
              );
            })()}
          </CardContent>
        </Card>
      )}

      {stockData && analysis && (
        <ConstantSharesCard
          start={activeYears[startIdx]}
          end={activeYears[endIdx]}
          cal={calView}
          currency={currency}
          isUpC={!!stockData.upC}
        />
      )}

      {stockData && activeYears.length >= 3 && liveReady && (
        <ValuationTools
          key={`${stockData.ticker}-${calendarYear}-${diluted}`}
          years={activeYears}
          currentPrice={stockData.currentPrice ?? null}
          ticker={stockData.ticker}
          trailingEps={live?.eps ?? null}
          liveDividendYield={live?.dividendYield ?? null}
        />
      )}

      {/* Negative earnings warning */}
      {analysis?.negativeStartEps && (
        <div className="rounded-md border border-yellow-500/30 bg-yellow-500/5 px-4 py-3 text-xs text-yellow-400">
          Starting period has negative earnings (EPS: {fmtNum(activeYears[startIdx]?.eps ?? 0)}).
          Margin, P/E, and EPS growth rates are not meaningful (shown as N/M).
          Consider choosing a later start year with positive earnings for full five-factor decomposition.
        </div>
      )}

      {/* Factor Attribution + Formula */}
      {analysis && (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Factor breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Annual Factor Attribution</CardTitle>
              <p className="text-xs text-muted-foreground">
                Approximate contribution of each factor to annualized return
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              <FactorRow
                label="Dollar Sales Growth"
                value={analysis.annDollarSales}
                hint="Revenue growth in absolute dollars"
              />
              <FactorRow
                label="Share Count (dilution/accretion)"
                value={-analysis.annShareCount / (1 + analysis.annShareCount)}
                hint={
                  stockData?.upC && analysis.annShareCount > 0
                    ? stockData.upC.who
                      ? "Unit exchanges into listed shares, not dilution (see note)"
                      : "Up-C: partly unit exchanges, not dilution (see note)"
                    : analysis.annShareCount > 0
                      ? "Dilutive — more shares issued"
                      : "Accretive — shares bought back"
                }
              />
              <FactorRow
                label="Margin Growth"
                value={analysis.annMargin}
                hint={analysis.annMargin == null ? "N/M — starting margin was negative" : "Change in net profit margin"}
              />
              <FactorRow
                label="P/E Multiple Growth"
                value={analysis.annPe}
                hint={analysis.annPe == null ? "N/M — starting P/E was zero (negative earnings)" : "Change in what investors pay per dollar of earnings"}
              />
              <FactorRow
                label="Dividend Yield"
                value={analysis.annDividendYield}
                hint="Cash returned to shareholders as dividends"
                isDividend
              />
              <div className="border-t border-border pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">Total Annual Return</span>
                  <span className={`text-sm font-bold ${analysis.annTotalReturn >= 0 ? "text-emerald-500" : "text-red-400"}`}>
                    {fmtPct(analysis.annTotalReturn)}
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-muted-foreground/60">
                  Note: Factors are multiplicative — individual contributions are approximate and do not precisely sum to total return.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Formula card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Five-Factor Formula</CardTitle>
              <p className="text-xs text-muted-foreground">
                Return decomposition after Christopher Bloomstran,{" "}
                <a
                  href="https://www.semperaugustus.com/clientletter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  Semper Augustus client letters
                </a>
              </p>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="rounded-md bg-muted/50 p-3 font-mono">
                <p className="text-muted-foreground">Total Return =</p>
                <p className="mt-1 ml-2">
                  ((1 + <strong>DS</strong>) / (1 + <strong>SC</strong>)) × (1 + <strong>MG</strong>) × (1 + <strong>PE</strong>) − 1 + <strong>DY</strong>
                </p>
              </div>
              <div className="space-y-1.5 text-muted-foreground">
                <p><strong className="text-foreground">DS</strong> = Dollar Sales Growth — {fmtPct(analysis.annDollarSales)}</p>
                <p><strong className="text-foreground">SC</strong> = Share Count Growth — {fmtPct(analysis.annShareCount)}</p>
                <p><strong className="text-foreground">MG</strong> = Margin Growth — {fmtPctOrNm(analysis.annMargin)}</p>
                <p><strong className="text-foreground">PE</strong> = P/E Multiple Growth — {fmtPctOrNm(analysis.annPe)}</p>
                <p><strong className="text-foreground">DY</strong> = Dividend Yield — {fmtPct(analysis.annDividendYield)}</p>
              </div>
              {analysis.annMargin != null && analysis.annPe != null ? (
                <div className="rounded-md border border-border p-3">
                  <p className="text-muted-foreground">Verification:</p>
                  <p className="mt-1 font-mono">
                    ((1 + {analysis.annDollarSales.toFixed(4)}) / (1 + {analysis.annShareCount.toFixed(4)}))
                    × (1 + {analysis.annMargin.toFixed(4)})
                    × (1 + {analysis.annPe.toFixed(4)}) − 1
                    + {analysis.annDividendYield.toFixed(4)}
                  </p>
                  <p className="mt-1 font-mono font-bold">
                    = {fmtPct(
                      ((1 + analysis.annDollarSales) / (1 + analysis.annShareCount)) *
                      (1 + analysis.annMargin) *
                      (1 + analysis.annPe) -
                      1 +
                      analysis.annDividendYield
                    )}
                  </p>
                  <p className="mt-1 text-[10px] text-muted-foreground/60">
                    vs actual annual price return + yield: {fmtPct(analysis.annTotalReturn)}
                  </p>
                </div>
              ) : (
                <div className="rounded-md border border-yellow-500/20 p-3 text-yellow-400/80">
                  <p>Verification unavailable — starting period has negative earnings.</p>
                  <p className="mt-1">Actual annual total return: <strong>{fmtPct(analysis.annTotalReturn)}</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* FCF sidebar — informational, not part of the five-factor math */}
      {stockData && (() => {
        const fcfYears = stockData.years.filter((y) => y.fcf != null);
        if (fcfYears.length < 2) return null;

        // Banks/brokers/insurers: operating cash flow includes customer float
        // (deposits, payables, segregated cash), so OCF−capex is not owner FCF.
        // No operating company sustains FCF above revenue — a median FCF margin
        // >100% is the fingerprint of financial-statement float. Judge on the
        // last 8 years: what the business is now, not what it was in 2009.
        const margins = fcfYears
          .slice(-8)
          .map((y) => y.fcfMargin)
          .filter((m): m is number => m != null)
          .sort((a, b) => a - b);
        const medianMargin = margins.length
          ? margins[Math.floor(margins.length / 2)]
          : 0;
        // Lenders slip under the >100% test when "revenue" is gross interest
        // and loan sales (ABR: 33–178%, median 74%), so the industry decides too
        const lender = /^Banks|Insurance|Mortgage|Credit Services|Capital Markets/i.test(live?.industry ?? "");
        if (medianMargin > 1 || lender) {
          return (
            <div className="rounded-md border border-yellow-500/30 bg-yellow-500/5 px-4 py-3 text-xs text-yellow-400">
              Free cash flow is not shown for {stockData.ticker}:{" "}
              {lender
                ? <>it is a financial company ({live?.industry}).</>
                : <>its cash flow statement has the signature of a financial company (median &quot;FCF&quot; {fmtPct(medianMargin)} of revenue).</>}{" "}
              For banks, lenders, brokers, and insurers, operating cash flow includes customer
              float and loans made or sold — deposits, payables, segregated funds, loans held for
              sale — so OCF − capex measures balance-sheet movement, not owner earnings. Use net
              income, ROE, and book value instead.
            </div>
          );
        }

        const chartRows = fcfYears.map((y) => ({
          year: y.year,
          fcf: y.fcf as number,
          netIncome: y.netIncome,
        }));
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">
                Free Cash Flow — {stockData.ticker} <span className="font-normal text-muted-foreground">(informational)</span>
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                FCF = operating cash flow − capex. Shown alongside net income to reveal when
                accounting earnings understate (or overstate) cash generation — e.g. acquirers
                amortizing intangibles. Fiscal years; not part of the five-factor decomposition.
              </p>
              {stockData.fcfAttributableShare != null && (
                <p className="text-xs text-yellow-500/80">
                  FCF scaled to the ~{Math.round(stockData.fcfAttributableShare * 100)}% shareholder-attributable
                  share — the rest of consolidated cash flow belongs to non-controlling interests
                  (e.g. partner-owners of the operating businesses). Net income is as reported.
                </p>
              )}
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <div className="mb-2 flex gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-sm" style={{ background: "#059669" }} />
                      Free Cash Flow
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-sm" style={{ background: "#3b82f6" }} />
                      Net Income
                    </span>
                  </div>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={chartRows} margin={{ left: 10, right: 16, top: 4, bottom: 0 }}>
                      <CartesianGrid stroke="var(--color-zinc-800)" strokeDasharray="3 3" />
                      <XAxis dataKey="year" tick={{ fontSize: 11, fill: "var(--color-zinc-400)" }} />
                      <YAxis
                        tick={{ fontSize: 11, fill: "var(--color-zinc-400)" }}
                        tickFormatter={(v) => fmtBig(Number(v), currency)}
                        width={64}
                      />
                      <Tooltip
                        contentStyle={{ backgroundColor: "var(--color-zinc-900)", border: "1px solid var(--color-zinc-800)", borderRadius: "8px", fontSize: "12px" }}
                        formatter={(value, name) => [fmtBig(Number(value), currency), name === "fcf" ? "Free Cash Flow" : "Net Income"]}
                      />
                      <ReferenceLine y={0} stroke="var(--color-zinc-700)" />
                      <Line type="monotone" dataKey="fcf" stroke="#059669" strokeWidth={2} dot={{ r: 3, fill: "#059669" }} activeDot={{ r: 5 }} />
                      <Line type="monotone" dataKey="netIncome" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3, fill: "#3b82f6" }} activeDot={{ r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[380px] text-xs">
                    <thead>
                      <tr className="border-b border-border text-left text-muted-foreground">
                        <th className="pb-2 pr-3 font-medium">Year</th>
                        <th className="pb-2 pr-3 text-right font-medium">FCF</th>
                        <th className="pb-2 pr-3 text-right font-medium">FCF/Sh</th>
                        <th className="pb-2 pr-3 text-right font-medium">FCF Margin</th>
                        <th className="pb-2 pr-3 text-right font-medium">P/FCF</th>
                        <th className="pb-2 text-right font-medium">FCF Yield</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fcfYears.map((y) => (
                        <tr key={y.year} className="border-b border-border/50">
                          <td className="py-1.5 pr-3 text-muted-foreground">{y.year}</td>
                          <td className={`py-1.5 pr-3 text-right font-mono ${(y.fcf ?? 0) < 0 ? "text-red-400" : ""}`}>
                            {fmtBig(y.fcf as number, currency)}
                          </td>
                          <td className="py-1.5 pr-3 text-right font-mono">
                            {y.fcfPerShare != null ? fmtNum(y.fcfPerShare) : "—"}
                          </td>
                          <td className="py-1.5 pr-3 text-right font-mono">
                            {y.fcfMargin != null ? fmtPct(y.fcfMargin) : "—"}
                          </td>
                          <td className="py-1.5 pr-3 text-right font-mono">
                            {y.pFcf != null && y.pFcf > 0 ? `${fmtNum(y.pFcf, 1)}x` : "N/M"}
                          </td>
                          <td className="py-1.5 text-right font-mono">
                            {y.fcfPerShare != null && y.price > 0 ? fmtPct(y.fcfPerShare / y.price) : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })()}

      {/* $100 Cost Basis Table */}
      {stockData && analysis && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">
              $100 Cost Basis — {stockData.ticker} ({activeYears[startIdx]?.year}–{activeYears[endIdx]?.year})
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              All per-share values normalized so the starting price = $100.
              Shows how a $100 investment evolves through each fundamental driver.
            </p>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            {(() => {
              const useCal = calendarYear && !stockData.calendarYears?.length;
              const sv = getYearView(activeYears[startIdx], useCal);
              const normFactor = sv.price > 0 ? 100 / sv.price : 1;
              const visibleYears = activeYears.slice(startIdx, endIdx + 1);
              let cumDividends = 0;

              return (
                <table className="w-full min-w-[700px] text-xs">
                  <thead>
                    <tr className="border-b border-border text-left text-muted-foreground">
                      <th className="pb-2 pr-3 font-medium">Date</th>
                      <th className="pb-2 pr-3 font-medium">Price</th>
                      <th className="pb-2 pr-3 font-medium">EPS</th>
                      <th className="pb-2 pr-3 font-medium">DPS</th>
                      <th className="pb-2 pr-3 font-medium">Cum. Divs</th>
                      <th className="pb-2 pr-3 font-medium">Sales/Share</th>
                      <th className="pb-2 pr-3 font-medium">Margin</th>
                      <th className="pb-2 pr-3 font-medium">P/E</th>
                      <th className="pb-2 font-medium">Total Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleYears.map((y, i) => {
                      const v = getYearView(y, useCal);
                      const normPrice = v.price * normFactor;
                      const normEps = y.eps * normFactor;
                      const normDps = y.dividendsPerShare * normFactor;
                      const normSps = y.salesPerShare * normFactor;
                      if (i > 0) cumDividends += normDps;
                      const totalValue = normPrice + cumDividends;
                      const isLast = i === visibleYears.length - 1;
                      return (
                        <tr
                          key={y.year}
                          className={`border-b border-border/50 ${isLast ? "bg-muted/30 font-medium" : ""}`}
                        >
                          <td className="py-1.5 pr-3 text-muted-foreground">
                            {calendarYear ? `12/31/${y.year}` : y.endDate}
                          </td>
                          <td className={`py-1.5 pr-3 font-mono ${isLast ? (normPrice >= 100 ? "text-emerald-400" : "text-red-400") : ""}`}>
                            ${normPrice.toFixed(2)}
                          </td>
                          <td className="py-1.5 pr-3 font-mono">${normEps.toFixed(2)}</td>
                          <td className="py-1.5 pr-3 font-mono">${normDps.toFixed(2)}</td>
                          <td className="py-1.5 pr-3 font-mono text-blue-400">
                            ${cumDividends.toFixed(2)}
                          </td>
                          <td className="py-1.5 pr-3 font-mono">${normSps.toFixed(2)}</td>
                          <td className="py-1.5 pr-3">{fmtPct(y.netMargin)}</td>
                          <td className="py-1.5 pr-3">{v.pe > 0 ? `${fmtNum(v.pe, 1)}x` : "N/M"}</td>
                          <td className={`py-1.5 font-mono font-medium ${totalValue >= 100 ? "text-emerald-400" : "text-red-400"}`}>
                            ${totalValue.toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              );
            })()}
            <p className="mt-3 text-[10px] text-muted-foreground/60">
              Normalization factor: {(() => { const useCal2 = calendarYear && !stockData.calendarYears?.length; const sv2 = getYearView(activeYears[startIdx], useCal2); return sv2.price > 0 ? `$100 ÷ $${fmtNum(sv2.price)} = ${fmtNum(100 / sv2.price)}×` : "N/A"; })()}
              {" · "}Ratios (margin, P/E) are unchanged. Total value = normalized price + cumulative dividends.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Price History Chart */}
      {stockData && activeYears.length >= 2 && (() => {
        const useCal = calendarYear && !stockData.calendarYears?.length;
        const priceData = activeYears.slice(startIdx).map((y) => ({
          year: y.year,
          price: getYearView(y, useCal).price,
        })).filter((d) => d.price > 0);
        if (priceData.length < 2) return null;
        const minP = Math.min(...priceData.map((d) => d.price));
        const maxP = Math.max(...priceData.map((d) => d.price));
        const pad = (maxP - minP) * 0.08 || maxP * 0.1;
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">
                Price History — {stockData.ticker} ({activeYears[startIdx].year}–{activeYears[activeYears.length - 1].year})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={priceData} margin={{ left: 10, right: 16, top: 4, bottom: 0 }}>
                  <CartesianGrid stroke="var(--color-zinc-800)" strokeDasharray="3 3" />
                  <XAxis dataKey="year" tick={{ fontSize: 11, fill: "var(--color-zinc-400)" }} />
                  <YAxis
                    domain={[minP - pad, maxP + pad]}
                    tick={{ fontSize: 11, fill: "var(--color-zinc-400)" }}
                    tickFormatter={(v) => `$${Math.round(v)}`}
                    width={58}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: "var(--color-zinc-900)", border: "1px solid var(--color-zinc-800)", borderRadius: "8px", fontSize: "12px" }}
                    formatter={(value) => [`$${Number(value).toFixed(2)}`, "Price"]}
                  />
                  <Line type="monotone" dataKey="price" stroke="#10b981" strokeWidth={2} dot={{ r: 3, fill: "#10b981" }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        );
      })()}

      {/* Factor Attribution Chart */}
      {analysis && chartData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">
              Factor Contributions to Annual Return — {stockData?.ticker}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "var(--color-zinc-400)" }}
                  tickFormatter={(v) => `${(v * 100).toFixed(1)}%`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "var(--color-zinc-400)" }}
                  width={100}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-zinc-900)",
                    border: "1px solid var(--color-zinc-800)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value) => fmtPct(Number(value))}
                />
                <ReferenceLine x={0} stroke="var(--color-zinc-800)" />
                <Bar dataKey="value" radius={[0, 3, 3, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {stockData && <SuperinvestorMovesChart key={`moves-${stockData.ticker}`} ticker={stockData.ticker} />}
      {stockData && <SuperinvestorOwnership key={`owners-${stockData.ticker}`} ticker={stockData.ticker} />}
      {stockData && <CompanyInsiders key={`insiders-${stockData.ticker}`} ticker={stockData.ticker} />}
    </div>
  );
}

/* ── Sub-components ────────────────────────────── */

function FactorRow({
  label,
  value,
  hint,
  isDividend,
}: {
  label: string;
  value: number | null;
  hint: string;
  isDividend?: boolean;
}) {
  if (value == null) {
    return (
      <div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-foreground">{label}</span>
          <span className="text-sm font-medium text-muted-foreground">N/M</span>
        </div>
        <p className="text-[10px] text-muted-foreground/60">{hint}</p>
      </div>
    );
  }
  const isPositive = value >= 0;
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-foreground">{label}</span>
        <span
          className={`text-sm font-medium ${
            isDividend ? "text-blue-400" : isPositive ? "text-emerald-400" : "text-red-400"
          }`}
        >
          {isPositive ? "+" : ""}
          {fmtPct(value)}
        </span>
      </div>
      <p className="text-[10px] text-muted-foreground/60">{hint}</p>
    </div>
  );
}
