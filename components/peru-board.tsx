"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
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
import { PeruCompany } from "@/components/peru-company";
import { PeruScreen } from "@/components/peru-screen";
import { PeruWatchlist } from "@/components/peru-watchlist";
import {
  cagr5,
  daysBetween,
  figures,
  fmtPct,
  fmtPrice,
  pctClass,
  rangePos,
  ret,
  type BvlFundamentalsJson,
  type BvlQuote,
  type BvlQuotesJson,
  type EeffIndexJson,
  type FxJson,
} from "@/lib/peru";
import { copy, LANGS, type Lang } from "@/lib/peru-es";

// A name that has not printed a trade in a month is a quote, not a market
const STALE_DAYS = 30;

// The exchange's own holding company, listed on the exchange. Pinned at the
// top of the board because it is the one name here the site actually follows.
const FEATURED = "GBVLAC1";

// Years refresh-bvl has written a history file for
const HISTORY_YEARS = Array.from({ length: new Date().getUTCFullYear() - 2011 }, (_, i) => 2012 + i);

// The page is unlisted on purpose, so the language does not go in the URL any
// more than the view does: there should be no /peru?lang=es to share. It is
// remembered in localStorage and read through useSyncExternalStore, the same
// way the selected ticker is read out of the query string: the server has no
// localStorage, so it renders English, and React swaps in the stored choice on
// hydration without a state update inside an effect. `storage` only fires in
// other tabs, so the toggle dispatches its own event for this one, which also
// keeps two open tabs in step.
const LANG_KEY = "peru:lang";
const LANG_EVENT = "peru:lang-change";

function subscribeToLang(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LANG_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LANG_EVENT, onChange);
  };
}

function readLang(): Lang {
  return window.localStorage.getItem(LANG_KEY) === "es" ? "es" : "en";
}

function chooseLang(next: Lang) {
  window.localStorage.setItem(LANG_KEY, next);
  window.dispatchEvent(new Event(LANG_EVENT));
}

function subscribeToUrl(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

function readTicker() {
  return new URLSearchParams(window.location.search).get("ticker");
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
  const [eeff, setEeff] = useState<EeffIndexJson | null>(null);
  const [fx, setFx] = useState<FxJson | null>(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("all");
  const [liquidOnly, setLiquidOnly] = useState(true);
  // Local state, not a query string: this page is unlisted and a shareable
  // /peru?view=screen URL is one more thing to leak
  const [view, setView] = useState<"board" | "screen" | "watchlist">("board");
  const [sortKey, setSortKey] = useState<SortKey>("turnover");
  const [sortAsc, setSortAsc] = useState(false);
  // Deep link: /peru?ticker=ALICORC1 opens that company, the same convention
  // as /finance?ticker=. Subscribed to rather than copied into state, so the
  // browser's back button returns to the board, and so the prerendered HTML
  // (no window, no ticker) still matches the first client render.
  const ticker = useSyncExternalStore(subscribeToUrl, readTicker, () => null);
  const lang = useSyncExternalStore(subscribeToLang, readLang, (): Lang => "en");
  const selected = ticker ? ticker.toUpperCase().replace(/\.LM$/, "") : null;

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
    // The filed statements are a third job again, and the newest of the three
    fetch("/bvl/eeff/index.json")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then(setEeff)
      .catch(() => setEeff(null));
    // Soles per dollar, written by the price job off the board's own trades.
    // Without it the dollar filers go back to being unvalued, nothing worse.
    fetch("/bvl/fx.json")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then(setFx)
      .catch(() => setFx(null));
  }, []);

  const { t, money, count } = copy(lang);

  const asOf = data?.asOf ?? null;

  const rows = useMemo(() => {
    if (!data) return [];
    return data.quotes.map((q) => {
      const years = fund?.companies[q.nemonico]?.years ?? [];
      const latest = years.length ? years[years.length - 1] : null;
      const f = figures(latest, q);
      return {
        q,
        ret1y: ret(q.last, q.close1y),
        cagr5y: cagr5(q.last, q.close5y),
        range: rangePos(q),
        stale: !!(asOf && q.lastDate && daysBetween(asOf, q.lastDate) > STALE_DAYS),
        fiscalYear: latest?.year ?? null,
        eps: f.eps,
        roe: f.roe,
        pe: f.pe,
        pb: f.pb,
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

  // The featured name trades a few times a year, so the liquidity filter would
  // hide it. Pinned instead: it leads the table whatever the sort says.
  const featured = useMemo(() => rows.find((r) => r.q.nemonico === FEATURED) ?? null, [rows]);

  // The bulletin's share count for this one slipped a column, so the table's
  // P/E and P/B are blank for it. The filings carry group figures and a count
  // read off capital issued, which is what the card above the table shows.
  const featuredFiler = useMemo(() => {
    const rpj = eeff?.byTicker[FEATURED];
    return (rpj && eeff?.issuers.find((i) => i.rpjCode === rpj)) || null;
  }, [eeff]);

  const featuredStats = useMemo(() => {
    const q = featured?.q;
    const l = featuredFiler?.latest;
    if (!q || !l) return null;
    const comparable = l.currency === q.currency;
    const cap = comparable && q.last && l.shares ? q.last * l.shares : null;
    const eps = l.netIncome != null && l.shares ? l.netIncome / l.shares : null;
    const bvps = l.equity != null && l.shares ? l.equity / l.shares : null;
    return {
      ...l,
      cap,
      eps,
      bvps,
      pe: cap && l.netIncome && l.netIncome > 0 ? cap / l.netIncome : null,
      pb: cap && l.equity && l.equity > 0 ? cap / l.equity : null,
      roe: l.netIncome != null && l.equity ? l.netIncome / l.equity : null,
      fcfYield: cap && l.freeCashFlow != null ? l.freeCashFlow / cap : null,
      divYield: cap && l.dividendsPaid != null ? -l.dividendsPaid / cap : null,
    };
  }, [featured, featuredFiler]);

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

  const listed = useMemo(() => {
    if (!featured) return sorted;
    const rest = sorted.filter((r) => r.q.nemonico !== FEATURED);
    // Only pinned where it belongs: a search or a sector the name misses
    // should still exclude it
    const needle = search.trim().toLowerCase();
    const matchesSearch =
      !needle ||
      featured.q.nemonico.toLowerCase().includes(needle) ||
      featured.q.name.toLowerCase().includes(needle) ||
      featured.q.shortName.toLowerCase().includes(needle);
    const matchesSector = sector === "all" || featured.q.sector === sector;
    return matchesSearch && matchesSector ? [featured, ...rest] : rest;
  }, [sorted, featured, search, sector]);

  function handleSort(key: SortKey) {
    if (key === sortKey) setSortAsc(!sortAsc);
    else {
      setSortKey(key);
      setSortAsc(key === "nemonico" || key === "name" || key === "sector");
    }
  }

  const filerOf = (nemonico: string) => {
    const rpj = eeff?.byTicker[nemonico];
    return (rpj && eeff?.issuers.find((i) => i.rpjCode === rpj)) || null;
  };

  const chosen = selected ? data?.quotes.find((q) => q.nemonico === selected) : null;
  if (selected && data) {
    if (!chosen) {
      return (
        <div className="space-y-3">
          <a href="/peru" className="text-xs text-muted-foreground underline hover:text-foreground">
            {t("← All Lima listings")}
          </a>
          <p className="text-sm text-muted-foreground">
            {t("No instrument called {ticker} on the Lima boards.", { ticker: selected })}
          </p>
        </div>
      );
    }
    return (
      <PeruCompany
        quote={chosen}
        quotes={new Map(data.quotes.map((q) => [q.nemonico, q]))}
        sessions1y={data.sessions1y ?? 0}
        bulletin={fund?.companies ?? {}}
        years={fund?.companies[chosen.nemonico]?.years ?? []}
        statementYears={fund?.years ?? []}
        filer={filerOf(chosen.nemonico)}
        fx={fx}
        lang={lang}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">{t("Lima Stock Exchange")}</h1>
        <p className="max-w-3xl text-sm text-muted-foreground">
          {t(
            "Every share listed on the BVL's own boards, priced from the exchange's public feed. Yahoo serves no data for Lima tickers, so nothing here comes through the usual stock page. The multiples in this table come from the exchange's quarterly bulletin, which prints parent-company accounts: subsidiaries are equity-accounted, so profit and equity are the shareholders' share. Open a ticker for the filings themselves, where the balance sheet, income statement, cash flow statement and capital structure are available on both the parent and the group basis, back to 2011.",
          )}
        </p>
        {asOf && (
          <p className="text-xs text-muted-foreground">
            {t("Session {date}. {count} instruments, {traded} traded. History from {since}.", {
              date: asOf,
              count: data?.count ?? 0,
              traded: data?.traded ?? 0,
              since:
                rows.reduce(
                  (min, r) => (r.q.firstDate && (!min || r.q.firstDate < min) ? r.q.firstDate : min),
                  "" as string,
                ) || "2012",
            })}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1">
          {(["board", "screen", "watchlist"] as const).map((v) => (
            <Button
              key={v}
              size="sm"
              variant={view === v ? "default" : "outline"}
              onClick={() => setView(v)}
            >
              {t(v === "board" ? "Board" : v === "screen" ? "Screen" : "Watchlist")}
            </Button>
          ))}
        </div>
        <div className="flex gap-1">
          {LANGS.map((l) => (
            <Button
              key={l.id}
              size="sm"
              variant={lang === l.id ? "secondary" : "ghost"}
              title={l.title}
              className="font-mono text-xs"
              onClick={() => chooseLang(l.id)}
            >
              {l.label}
            </Button>
          ))}
        </div>
      </div>

      {view === "screen" && <PeruScreen data={data} eeff={eeff} fx={fx} lang={lang} />}
      {view === "watchlist" && <PeruWatchlist data={data} eeff={eeff} fx={fx} lang={lang} />}

      {view === "board" && error && (
        <div className="py-10 text-center text-sm text-muted-foreground space-y-2">
          <p>{error}</p>
          <p className="inline-block rounded bg-muted px-3 py-1 font-mono">npm run refresh-bvl</p>
        </div>
      )}

      {view === "board" && !data && !error && (
        <p className="py-10 text-center text-sm text-muted-foreground">{t("Loading…")}</p>
      )}

      {view === "board" && featured && (
        <Card className="border-emerald-500/30">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <CardTitle className="text-base">
                <a href={`/peru?ticker=${featured.q.nemonico}`} className="hover:text-emerald-400 hover:underline">
                  {featured.q.shortName}
                </a>{" "}
                <span className="font-mono text-sm font-normal text-muted-foreground">
                  {featured.q.nemonico}
                </span>
              </CardTitle>
              <Badge variant="outline" className="border-emerald-500/40 text-emerald-500">
                {t("The exchange itself")}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              {t(
                "{name}. The holding company that runs this market, listed on it. It trades a handful of times a year, so the liquidity filter would otherwise hide it.",
                { name: featured.q.name },
              )}
              {featuredStats &&
                t(" Figures below are the {basis} accounts for {year}.", {
                  basis: t(featuredStats.basis === "consolidated" ? "group" : "parent"),
                  year: featuredStats.year,
                })}
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: "Last", value: fmtPrice(featured.q.last, featured.q.currency) },
                { label: "1 year", value: fmtPct(featured.ret1y), tone: pctClass(featured.ret1y) },
                { label: "5y p.a.", value: fmtPct(featured.cagr5y), tone: pctClass(featured.cagr5y) },
                {
                  label: "Market cap",
                  value: money(featuredStats?.cap ?? null, featured.q.currency),
                },
                { label: "P/E", value: featuredStats?.pe == null ? "—" : featuredStats.pe.toFixed(1) },
                { label: "P/B", value: featuredStats?.pb == null ? "—" : featuredStats.pb.toFixed(2) },
                { label: "Revenue", value: money(featuredStats?.revenue ?? null) },
                { label: "Net profit", value: money(featuredStats?.netIncome ?? null) },
                {
                  label: "ROE",
                  value: fmtPct(featuredStats?.roe ?? null),
                  tone: pctClass(featuredStats?.roe ?? null),
                },
                { label: "Free cash flow", value: money(featuredStats?.freeCashFlow ?? null) },
                {
                  label: "FCF yield",
                  value: fmtPct(featuredStats?.fcfYield ?? null),
                  tone: pctClass(featuredStats?.fcfYield ?? null),
                },
                {
                  label: "Dividend yield",
                  value: fmtPct(featuredStats?.divYield ?? null),
                  tone: pctClass(featuredStats?.divYield ?? null),
                },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-xs text-muted-foreground">{t(stat.label)}</div>
                  <div className={`font-mono text-lg ${stat.tone ?? ""}`}>{stat.value}</div>
                </div>
              ))}
            </div>
            {featuredStats?.sharesSource && featuredStats.sharesSource !== "bulletin" && (
              <p className="text-xs text-muted-foreground">
                {t(
                  "Per-share figures use {shares} shares, read off capital issued ({source}): the bulletin's own count for this company is unusable.",
                  { shares: count(featuredStats.shares), source: featuredStats.sharesSource },
                )}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {view === "board" && data && (
        <Card>
          <CardHeader className="gap-4">
            <CardTitle className="text-base">
              {t("{shown} of {total} instruments", { shown: listed.length, total: data.count })}
            </CardTitle>
            <div className="flex flex-wrap items-center gap-3">
              <Input
                placeholder={t("Search ticker or company")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="max-w-xs"
              />
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="all">{t("All sectors")}</option>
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
                title={t("Hide names with no trade in {days} days", { days: STALE_DAYS })}
              >
                {t(liquidOnly ? "Traded recently" : "All listings")}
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
                        {t(col.label)}
                        {sortKey === col.key && <span className="ml-1 opacity-60">{sortAsc ? "▲" : "▼"}</span>}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {listed.map(({ q, ret1y, cagr5y, stale, eps, pe, pb, roe, fiscalYear }) => (
                    <TableRow
                      key={q.nemonico}
                      className={
                        q.nemonico === FEATURED
                          ? "bg-emerald-500/5"
                          : stale
                            ? "opacity-60"
                            : undefined
                      }
                    >
                      <TableCell className="font-mono font-bold">
                        {/* Plain <a>: a full-document GET survives the version
                            skew the nightly refresh deploys cause */}
                        <a href={`/peru?ticker=${q.nemonico}`} className="hover:text-emerald-400 hover:underline">
                          {q.nemonico}
                        </a>
                        {q.currency === "USD" && (
                          <sup className="ml-1 font-sans text-[9px] font-normal text-yellow-500/80" title={t("Quoted in US dollars")}>
                            $
                          </sup>
                        )}
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate text-sm">
                        {q.shortName}
                        {stale && (
                          <Badge
                            variant="outline"
                            className="ml-2 text-[10px]"
                            title={t("Last trade {date}", { date: q.lastDate ?? "—" })}
                          >
                            {q.lastDate ?? t("no trades")}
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
                        <div
                          className="flex justify-end"
                          title={t("{low} to {high}", {
                            low: fmtPrice(q.low52, q.currency),
                            high: fmtPrice(q.high52, q.currency),
                          })}
                        >
                          <RangeBar q={q} />
                        </div>
                      </TableCell>
                      <TableCell
                        className="text-right font-mono"
                        title={
                          pe == null
                            ? t(
                                q.currency === "PEN"
                                  ? "No filed earnings for this line"
                                  : "Quoted in dollars, earnings filed in soles",
                              )
                            : t("FY{year} earnings of {eps} a share", {
                                year: fiscalYear ?? "—",
                                eps: fmtPrice(eps, "PEN"),
                              })
                        }
                      >
                        {pe == null ? "—" : pe.toFixed(1)}
                      </TableCell>
                      <TableCell className="text-right font-mono">{pb == null ? "—" : pb.toFixed(2)}</TableCell>
                      <TableCell className={`text-right font-mono ${pctClass(roe)}`}>{fmtPct(roe, 0)}</TableCell>
                      <TableCell className="text-right font-mono text-xs text-muted-foreground">
                        {money(q.turnover)}
                      </TableCell>
                      <TableCell className="text-right text-xs text-muted-foreground">
                        {q.sessions
                          ? t("{days} days", { days: q.sessions.toLocaleString("en-US") })
                          : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {!sorted.length && (
              <p className="py-8 text-center text-sm text-muted-foreground">
                {t("Nothing matches that filter.")}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {view === "board" && data && (
        <div className="space-y-2 text-xs text-muted-foreground">
          <p>
            <span className="font-medium text-foreground">{t("Files:")}</span>{" "}
            <a href="/bvl/quotes.json" className="underline hover:text-foreground">quotes.json</a>
            {" · "}
            <a href="/bvl/fundamentals.json" className="underline hover:text-foreground">fundamentals.json</a>
            {" · "}
            {t("daily OHLCV")}{" "}
            {HISTORY_YEARS.map((y, i) => (
              <span key={y}>
                {i > 0 && " "}
                <a href={`/bvl/history/${y}.csv`} className="underline hover:text-foreground">{y}</a>
              </span>
            ))}
            {fund && (
              <>
                {" · "}
                {t("full statements")}{" "}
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
          {t(
            "Prices from the Lima exchange's own public feed ({api}), refreshed by {command}. Turnover is in soles for every instrument, including the ones quoted in dollars, and returns use the last traded close, which for a thin name can be months old.",
            { api: data.api, command: "npm run refresh-bvl" },
          )}
          {fund && (
            <>
              {" "}
              {t(
                'P/E, P/B and ROE come from the exchange\'s "Estados Financieros Comparados" bulletin ({from} to {to}, {count} companies), read by {command} each quarter. Earnings are the last full financial year, not trailing twelve months, and per-share figures divide by every class of share a company lists. A line quoted in dollars shows no multiples, since the filings are in soles. The statement files carry every line item the bulletin prints, about 85 accounts a company, for whatever a later question needs.',
                {
                  from: fund.years[0],
                  to: fund.years[fund.years.length - 1],
                  count: fund.count,
                  command: "npm run refresh-bvl-fundamentals",
                },
              )}
            </>
          )}
        </p>
        </div>
      )}
    </div>
  );
}
