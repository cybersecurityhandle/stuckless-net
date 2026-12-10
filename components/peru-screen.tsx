"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  fmtMoney,
  fmtPct,
  pctClass,
  screenRow,
  type BvlFundamentalsJson,
  type BvlQuote,
  type BvlQuotesJson,
  type EeffIndexJson,
  type ScreenRow,
} from "@/lib/peru";

/**
 * Liquidity bands, in soles of median daily turnover.
 *
 * The point of the first column on this screen is that it decides what is
 * investable here long before any multiple does. The deepest line on the
 * exchange turns over about a million soles a day, which is a few hundred
 * thousand dollars, and most of the board turns over nothing at all.
 */
const BANDS = [
  { id: "any", label: "Any", floor: 0 },
  { id: "10k", label: "S/10k a day", floor: 10_000 },
  { id: "100k", label: "S/100k a day", floor: 100_000 },
  { id: "500k", label: "S/500k a day", floor: 500_000 },
] as const;

type BandId = (typeof BANDS)[number]["id"];

type SortKey = "liquidity" | "pe" | "pb" | "roe" | "fcf" | "payout" | "cap" | "growth";

const COLUMNS: { key: SortKey; label: string; hint?: string }[] = [
  { key: "liquidity", label: "Traded a day", hint: "Median turnover in soles on days this company's shares traded, over two years" },
  { key: "cap", label: "Market cap", hint: "Every class the company has issued, each at its own price" },
  { key: "pe", label: "P/E" },
  { key: "pb", label: "P/B" },
  { key: "roe", label: "ROE", hint: "Median of the last six filed years; the second figure is the worst of them" },
  { key: "fcf", label: "FCF yield", hint: "Free cash flow from the cash flow statement, over market cap" },
  { key: "payout", label: "To holders", hint: "Dividends and buybacks paid, over market cap" },
  { key: "growth", label: "Revenue p.a.", hint: "Compound growth across the filed years" },
];

function Num({ value, digits = 1, suffix }: { value: number | null; digits?: number; suffix?: string }) {
  if (value == null) return <span className="text-muted-foreground">—</span>;
  return (
    <span>
      {value.toFixed(digits)}
      {suffix}
    </span>
  );
}

export function PeruScreen({
  data,
  fund,
  eeff,
}: {
  data: BvlQuotesJson | null;
  fund: BvlFundamentalsJson | null;
  eeff: EeffIndexJson | null;
}) {
  const [band, setBand] = useState<BandId>("10k");
  const [quality, setQuality] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("liquidity");
  const [sortAsc, setSortAsc] = useState(false);
  const [showBlocked, setShowBlocked] = useState(false);

  const rows = useMemo(() => {
    if (!data || !eeff) return [];
    const quotes = new Map<string, BvlQuote>(data.quotes.map((q) => [q.nemonico, q]));
    const bulletin = fund?.companies ?? {};
    return eeff.issuers
      .map((issuer) => screenRow(issuer, quotes, bulletin, data.asOf))
      .filter((r): r is ScreenRow => !!r);
  }, [data, eeff, fund]);

  const valued = useMemo(() => rows.filter((r) => !r.blocked), [rows]);

  const blocked = useMemo(
    () =>
      rows
        .filter((r) => r.blocked && r.blocked !== "not traded recently" && r.blocked !== "never traded")
        .sort((a, b) => (b.liquidity ?? 0) - (a.liquidity ?? 0)),
    [rows],
  );

  const filtered = useMemo(() => {
    const floor = BANDS.find((b) => b.id === band)?.floor ?? 0;
    return valued.filter((r) => {
      if ((r.liquidity ?? 0) < floor) return false;
      if (!quality) return true;
      const l = r.issuer.latest;
      // A business that compounds: double-digit returns every year it filed,
      // profit that arrives as cash, and a balance sheet that is not the story
      return (
        !!l &&
        l.roeYears >= 5 &&
        (l.roeMedian ?? 0) >= 0.12 &&
        (l.roeMin ?? -1) > 0 &&
        (l.conversion ?? 0) >= 0.8 &&
        (l.gearing ?? 0) < 2
      );
    });
  }, [valued, band, quality]);

  const sorted = useMemo(() => {
    const dir = sortAsc ? 1 : -1;
    const pick = (r: ScreenRow): number | null => {
      const l = r.issuer.latest;
      switch (sortKey) {
        case "liquidity":
          return r.liquidity;
        case "cap":
          return r.marketCap;
        case "pe":
          return r.pe;
        case "pb":
          return r.pb;
        case "roe":
          return l?.roeMedian ?? null;
        case "fcf":
          return r.fcfYield;
        case "payout":
          return r.payoutYield;
        case "growth":
          return l?.revenueCagr ?? null;
      }
    };
    return [...filtered].sort((a, b) => {
      const [av, bv] = [pick(a), pick(b)];
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      return (av - bv) * dir;
    });
  }, [filtered, sortKey, sortAsc]);

  function handleSort(key: SortKey) {
    if (key === sortKey) setSortAsc(!sortAsc);
    else {
      setSortKey(key);
      // Cheap first for the valuation columns, most first for the rest
      setSortAsc(key === "pe" || key === "pb");
    }
  }

  if (!data || !eeff) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        {data ? "No filings index. Run npm run refresh-bvl-eeff." : "Loading…"}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="gap-3">
          <CardTitle className="text-base">
            {sorted.length} of {valued.length} companies that can be valued
          </CardTitle>
          <p className="max-w-4xl text-xs text-muted-foreground">
            Filed figures on the group basis where the company reports one, profit and equity as
            attributable to its own shareholders, and market capitalisation summed across every class
            it has issued at each class&apos;s own price. A company is left out rather than guessed at:{" "}
            {blocked.length} are listed below the table with the reason.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex gap-1">
              {BANDS.map((b) => (
                <Button
                  key={b.id}
                  size="sm"
                  variant={band === b.id ? "default" : "outline"}
                  onClick={() => setBand(b.id)}
                >
                  {b.label}
                </Button>
              ))}
            </div>
            <Button
              size="sm"
              variant={quality ? "default" : "outline"}
              onClick={() => setQuality(!quality)}
              title="ROE at or above 12% on median, never negative, cash conversion 0.8 or better, net debt under twice equity, five filed years or more"
            >
              Compounders only
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticker</TableHead>
                  <TableHead>Company</TableHead>
                  {COLUMNS.map((c) => (
                    <TableHead
                      key={c.key}
                      title={c.hint}
                      className="cursor-pointer select-none whitespace-nowrap text-right hover:text-foreground"
                      onClick={() => handleSort(c.key)}
                    >
                      {c.label}
                      {sortKey === c.key && <span className="ml-1 opacity-60">{sortAsc ? "▲" : "▼"}</span>}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {sorted.map((r) => {
                  const l = r.issuer.latest!;
                  return (
                    <TableRow key={r.issuer.rpjCode}>
                      <TableCell className="whitespace-nowrap font-mono font-bold">
                        <a
                          href={`/peru?ticker=${r.quote.nemonico}`}
                          className="hover:text-emerald-400 hover:underline"
                        >
                          {r.quote.nemonico}
                        </a>
                        {r.tickers.length > 1 && (
                          <sup className="ml-1 font-sans text-[9px] font-normal text-muted-foreground">
                            +{r.tickers.length - 1}
                          </sup>
                        )}
                      </TableCell>
                      <TableCell className="max-w-[16rem] truncate" title={r.issuer.name}>
                        {r.issuer.name}
                        <span
                          className={`ml-2 text-xs ${r.staleFilings ? "text-yellow-500" : "text-muted-foreground"}`}
                          title={
                            r.staleFilings
                              ? "This company has not filed since then: the multiples divide today's price by an old year"
                              : undefined
                          }
                        >
                          {l.basis === "consolidated" ? "group" : "parent"} FY{l.year}
                          {r.staleFilings && " ⚠"}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {fmtMoney(r.liquidity)}
                        <span className="ml-1 text-xs text-muted-foreground">
                          {r.tradedDays1y}d
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {fmtMoney(r.marketCap, l.currency)}
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        <Num value={r.pe} />
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        <Num value={r.pb} digits={2} />
                      </TableCell>
                      <TableCell className={`text-right font-mono ${pctClass(l.roeMedian)}`}>
                        {fmtPct(l.roeMedian, 0)}
                        <span className="ml-1 text-xs text-muted-foreground">
                          {l.roeMin == null ? "" : `min ${fmtPct(l.roeMin, 0)}`}
                        </span>
                      </TableCell>
                      <TableCell className={`text-right font-mono ${pctClass(r.fcfYield)}`}>
                        {fmtPct(r.fcfYield)}
                      </TableCell>
                      <TableCell className={`text-right font-mono ${pctClass(r.payoutYield)}`}>
                        {fmtPct(r.payoutYield)}
                      </TableCell>
                      <TableCell className={`text-right font-mono ${pctClass(l.revenueCagr)}`}>
                        {fmtPct(l.revenueCagr, 0)}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          {!sorted.length && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Nothing clears that filter.
            </p>
          )}
        </CardContent>
      </Card>

      {/* ── What the screen will not price, and why ── */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">
            Listed, traded, and not valued here: {blocked.length}
          </CardTitle>
          <p className="max-w-4xl text-xs text-muted-foreground">
            Most of these are a minority class of non-voting shares whose company keeps its common
            shares unlisted. Dividing the whole company&apos;s equity by the listed class alone prints
            a price-to-book of a few hundredths, which reads as deep value and is an artefact of the
            share count. The test is whether capital issued divided by the share count comes to a
            round par value.
          </p>
        </CardHeader>
        <CardContent>
          <Button size="sm" variant="outline" onClick={() => setShowBlocked(!showBlocked)}>
            {showBlocked ? "Hide" : `Show all ${blocked.length}`}
          </Button>
          {showBlocked && (
            <div className="mt-4 space-y-1">
              {blocked.map((r) => (
                <div
                  key={r.issuer.rpjCode}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-border/50 py-1.5 text-sm"
                >
                  <span>
                    <a
                      href={`/peru?ticker=${r.quote.nemonico}`}
                      className="font-mono font-bold hover:text-emerald-400 hover:underline"
                    >
                      {r.quote.nemonico}
                    </a>
                    <span className="ml-3 text-muted-foreground">{r.issuer.name}</span>
                  </span>
                  <span className="flex items-center gap-3 text-xs text-muted-foreground">
                    {r.liquidity ? `${fmtMoney(r.liquidity)} a day` : "barely trades"}
                    <Badge variant="outline" className="font-normal">
                      {r.blocked}
                    </Badge>
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="space-y-2 text-xs text-muted-foreground">
        <p>
          Multiples here come from the filings themselves, not the quarterly bulletin the board
          table uses, so they are group figures where a company files them and in the currency it
          reports in. Earnings are the last full financial year, never trailing twelve months, and
          the year is printed beside each company because some of these have stopped filing.
          Return on equity is the median of the last six filed years with the worst of them beside
          it, since one good year on this board says very little.
        </p>
        <p>
          Turnover is in soles for every line, dollar-quoted ones included, and is the median of
          the sessions a company&apos;s shares actually traded in rather than an average over an
          empty calendar.{" "}
          <a href="/bvl/statements/eeff.csv" className="underline hover:text-foreground">
            Every account of every filer as CSV
          </a>
          {" · "}
          <a href="/bvl/eeff/index.json" className="underline hover:text-foreground">
            index.json
          </a>
        </p>
      </div>
    </div>
  );
}
