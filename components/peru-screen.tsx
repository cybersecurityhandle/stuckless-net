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
  fmtPct,
  pctClass,
  screenRow,
  type BvlQuote,
  type BvlQuotesJson,
  type EeffIndexJson,
  type FxJson,
  type ScreenRow,
} from "@/lib/peru";
import { copy, type Lang } from "@/lib/peru-es";

/**
 * Liquidity bands, in soles of turnover a day.
 *
 * Averaged over every session the market held, not over the days a line
 * happened to deal in, because the first column on this screen decides what is
 * investable here long before any multiple does. The deepest line on the
 * exchange averages a few hundred thousand soles a day, which is a hundred
 * thousand dollars, and most of the board averages nothing at all.
 */
const BANDS = [
  { id: "any", label: "Any", floor: 0 },
  { id: "1k", label: "S/1k a day", floor: 1_000 },
  { id: "10k", label: "S/10k a day", floor: 10_000 },
  { id: "100k", label: "S/100k a day", floor: 100_000 },
] as const;

type BandId = (typeof BANDS)[number]["id"];

type SortKey =
  | "liquidity"
  | "days"
  | "velocity"
  | "pe"
  | "pb"
  | "roe"
  | "fcf"
  | "payout"
  | "cap"
  | "listed"
  | "growth";

const COLUMNS: { key: SortKey; label: string; hint?: string }[] = [
  {
    key: "liquidity",
    label: "Traded a day",
    hint: "Turnover in soles averaged over every session the market held in the last year, the ones this company's shares did not trade in included",
  },
  {
    key: "days",
    label: "Days a year",
    hint: "Sessions a year its shares trade in, averaged over the whole history. The figure in brackets is the last twelve months.",
  },
  {
    key: "velocity",
    label: "Float a year",
    hint: "What share of the listed value changed hands over the last year. Days a year says how often it deals; this says how much.",
  },
  { key: "cap", label: "Market cap", hint: "The classes that trade, each at its own price" },
  {
    key: "listed",
    label: "Listed",
    hint: "Share of subscribed capital that trades. Below 100% the multiples carry the unlisted classes at the same value per unit of capital.",
  },
  { key: "pe", label: "P/E" },
  { key: "pb", label: "P/B" },
  { key: "roe", label: "ROE", hint: "Median of the last six filed years; the second figure is the worst of them" },
  { key: "fcf", label: "FCF yield", hint: "Free cash flow from the cash flow statement, over company value" },
  { key: "payout", label: "To holders", hint: "Dividends and buybacks paid, over company value" },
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
  eeff,
  fx,
  lang,
}: {
  data: BvlQuotesJson | null;
  eeff: EeffIndexJson | null;
  fx: FxJson | null;
  lang: Lang;
}) {
  const { t, money } = copy(lang);
  const [band, setBand] = useState<BandId>("1k");
  const [quality, setQuality] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("liquidity");
  const [sortAsc, setSortAsc] = useState(false);
  const [showBlocked, setShowBlocked] = useState(false);

  const rows = useMemo(() => {
    if (!data || !eeff) return [];
    const quotes = new Map<string, BvlQuote>(data.quotes.map((q) => [q.nemonico, q]));
    return eeff.issuers
      .map((issuer) => screenRow(issuer, quotes, data.asOf, undefined, fx))
      .filter((r): r is ScreenRow => !!r);
  }, [data, eeff, fx]);

  const valued = useMemo(() => rows.filter((r) => !r.blocked), [rows]);

  const blocked = useMemo(
    () =>
      rows
        .filter((r) => r.blocked && r.blocked !== "not traded recently" && r.blocked !== "never traded")
        .sort((a, b) => (b.liquidity ?? 0) - (a.liquidity ?? 0)),
    [rows],
  );

  // How many rows needed a rate, and which way round
  const converted = useMemo(
    () => ({
      dollarFilers: valued.filter((r) => r.fx?.from === "USD").length,
      solFilers: valued.filter((r) => r.fx?.from === "PEN").length,
    }),
    [valued],
  );

  // Counted but not listed with the rest: a line nobody has bought needs no
  // explanation beyond that, and there are over a hundred of them
  const noMarket = useMemo(
    () => ({
      never: rows.filter((r) => r.blocked === "never traded").length,
      quiet: rows.filter((r) => r.blocked === "not traded recently").length,
    }),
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
        case "days":
          return r.tradedDaysAvg;
        case "velocity":
          return r.velocity;
        case "cap":
          return r.marketCap;
        case "listed":
          return r.listedWeight;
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

  function pct(n: number | null) {
    return n == null ? "—" : `${(n * 100).toFixed(n < 0.995 ? 1 : 0)}%`;
  }

  /** True where the multiples are carrying a class that does not trade */
  function partial(r: ScreenRow) {
    return r.listedWeight != null && r.listedWeight < 0.98;
  }

  if (!data || !eeff) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        {t(data ? "No filings index. Run npm run refresh-bvl-eeff." : "Loading…")}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="gap-3">
          <CardTitle className="text-base">
            {t("{shown} of {valued} companies that can be valued", {
              shown: sorted.length,
              valued: valued.length,
            })}
          </CardTitle>
          <p className="max-w-4xl text-xs text-muted-foreground">
            {t(
              "Filed figures on the group basis where the company reports one, profit and equity as attributable to its own shareholders, and market capitalisation summed across every class that trades at each class's own price. Where a company keeps a class unlisted, the {listed} column says how much of its capital is on the board and the multiples carry the rest at the same value per unit of capital. A company is left out rather than guessed at: {blocked} are listed below the table with the reason.",
              { listed: t("Listed"), blocked: blocked.length },
            )}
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
                  {t(b.label)}
                </Button>
              ))}
            </div>
            <Button
              size="sm"
              variant={quality ? "default" : "outline"}
              onClick={() => setQuality(!quality)}
              title={t(
                "ROE at or above 12% on median, never negative, cash conversion 0.8 or better, net debt under twice equity, five filed years or more",
              )}
            >
              {t("Compounders only")}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("Ticker")}</TableHead>
                  <TableHead>{t("Company")}</TableHead>
                  {COLUMNS.map((c) => (
                    <TableHead
                      key={c.key}
                      title={c.hint && t(c.hint)}
                      className="cursor-pointer select-none whitespace-nowrap text-right hover:text-foreground"
                      onClick={() => handleSort(c.key)}
                    >
                      {t(c.label)}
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
                              ? t(
                                  "This company has not filed since then: the multiples divide today's price by an old year",
                                )
                              : undefined
                          }
                        >
                          {t(l.basis === "consolidated" ? "group" : "parent")} FY{l.year}
                          {r.staleFilings && " ⚠"}
                        </span>
                        {r.fx && (
                          <span
                            className="ml-2 text-xs text-muted-foreground"
                            title={t(
                              "Files in {from} and trades in {to}: converted at {rate}, the board's own rate at the close of {year}",
                              {
                                from: t(r.fx.from === "USD" ? "dollars" : "soles"),
                                to: t(r.fx.to === "PEN" ? "soles" : "dollars"),
                                rate: r.fx.rate.toFixed(4),
                                year: r.fx.year,
                              },
                            )}
                          >
                            fx
                          </span>
                        )}
                      </TableCell>
                      <TableCell
                        className="text-right font-mono"
                        title={t("Median {depth} on the sessions it did trade", {
                          depth: money(r.depth),
                        })}
                      >
                        {money(r.liquidity)}
                      </TableCell>
                      <TableCell
                        className="text-right font-mono"
                        title={t("{traded} of the last {total} sessions", {
                          traded: r.tradedDays1y,
                          total: data.sessions1y,
                        })}
                      >
                        {r.tradedDaysAvg == null ? "—" : r.tradedDaysAvg.toFixed(0)}
                        <span className="ml-1.5 text-xs text-muted-foreground">
                          ({r.tradedDays1y})
                        </span>
                      </TableCell>
                      <TableCell
                        className="text-right font-mono"
                        title={t("{amount} changed hands over the last year", {
                          amount: money(r.turnover1y),
                        })}
                      >
                        {r.velocity == null
                          ? "—"
                          : `${(r.velocity * 100).toFixed(r.velocity < 0.0995 ? 2 : 1)}%`}
                      </TableCell>
                      <TableCell
                        className="text-right font-mono"
                        title={
                          partial(r)
                            ? t(
                                "What trades. The whole company comes to {value} at the same value per unit of capital.",
                                { value: money(r.companyValue, r.quote.currency) },
                              )
                            : undefined
                        }
                      >
                        {money(r.marketCap, r.quote.currency)}
                      </TableCell>
                      <TableCell
                        className={`text-right font-mono ${partial(r) || r.parSuspect ? "text-yellow-500" : ""}`}
                        title={
                          partial(r)
                            ? t(
                                "Only this much of the subscribed capital is on the board; the rest is an unlisted class, usually the voting one",
                              )
                            : undefined
                        }
                      >
                        {pct(r.listedWeight)}
                        {r.parSuspect && (
                          <span
                            className="ml-1 text-xs text-yellow-500"
                            title={t(
                              "The share count works out to a par value above S/10 a share in a company that trades regularly, which is what a count covering only the free float looks like. A parent or the state may hold unlisted shares of the same class, and the capital accounts cannot separate one holder of a class from another.",
                            )}
                          >
                            ?
                          </span>
                        )}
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
                          {l.roeMin == null ? "" : t("min {roe}", { roe: fmtPct(l.roeMin, 0) })}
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
              {t("Nothing clears that filter.")}
            </p>
          )}
        </CardContent>
      </Card>

      {/* ── What the screen will not price, and why ── */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">
            {t("Listed, traded, and not valued here: {count}", { count: blocked.length })}
          </CardTitle>
          <p className="max-w-4xl text-xs text-muted-foreground">
            {t(
              "Not one of these is a currency mismatch any more, and not one is a share count. What is left are the companies that list so little of their capital that pricing the rest off it would be extrapolation rather than valuation, and the funds and securitisation trusts, where the accounts filed belong to the manager and not to the thing that trades. A further {noMarket} lines are left out of both counts for want of a market: {never} have never printed a trade and {quiet} have not printed one in six weeks, and a price nobody has paid is not a price.",
              {
                noMarket: noMarket.never + noMarket.quiet,
                never: noMarket.never,
                quiet: noMarket.quiet,
              },
            )}
          </p>
        </CardHeader>
        <CardContent>
          <Button size="sm" variant="outline" onClick={() => setShowBlocked(!showBlocked)}>
            {showBlocked ? t("Hide") : t("Show all {count}", { count: blocked.length })}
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
                    {r.liquidity
                      ? t("{amount} a day", { amount: money(r.liquidity) })
                      : t("barely trades")}
                    <Badge variant="outline" className="font-normal">
                      {t(r.blocked ?? "")}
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
          {t(
            "Multiples here come from the filings themselves, not the quarterly bulletin the board table uses, so they are group figures where a company files them, struck in the currency the shares are quoted in. Earnings are the last full financial year, never trailing twelve months, and the year is printed beside each company because some of these have stopped filing. Return on equity is the median of the last six filed years with the worst of them beside it, since one good year on this board says very little.",
          )}
        </p>
        <p>
          {t(
            "{dollarFilers} of these companies keep their accounts in dollars while their shares are quoted in soles, and {solFilers} the reverse. Their filings are converted at the rate the exchange itself closed the filed year at, read off the dollar-quoted lines' own books: the API gives their price in dollars and their turnover in soles, so the quotient over volume is the rate the market cleared at. The 2025 year end comes to 3.3645, which is the figure the board's own bulletin uses. A converted row is marked {fx} beside the filing year, and the rate is the year's close rather than today's, so a multiple moves when the company does and not when the sol does.",
            {
              dollarFilers: converted.dollarFilers,
              solFilers:
                converted.solFilers === 1
                  ? t("one does")
                  : t("{n} do", { n: converted.solFilers }),
              fx: "fx",
            },
          )}
        </p>
        <p>
          {t(
            "Turnover is in soles for every line, dollar-quoted ones included, and is averaged over every session the market held rather than over the handful a thin line dealt in: the median on days that traded is in the tooltip, and the gap between the two is the whole story of this board. Days a year is the average across a line's full history, with the last twelve months in brackets, and Float a year is what share of the listed value actually changed hands.",
          )}{" "}
          <a href="/bvl/statements/eeff.csv" className="underline hover:text-foreground">
            {t("Every account of every filer as CSV")}
          </a>
          {" · "}
          <a href="/bvl/eeff/index.json" className="underline hover:text-foreground">
            index.json
          </a>
          {" · "}
          <a href="/bvl/fx.json" className="underline hover:text-foreground">
            {t("every year's rate")}
          </a>
        </p>
      </div>
    </div>
  );
}
