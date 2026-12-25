"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PERU_WATCHLIST } from "@/lib/peru-watchlist";
import {
  cagr5,
  fmtPct,
  fmtPrice,
  pctClass,
  ret,
  screenRow,
  type BvlQuote,
  type BvlQuotesJson,
  type EeffIndexJson,
  type FxJson,
  type ScreenRow,
} from "@/lib/peru";
import { copy, type Lang } from "@/lib/peru-es";

/**
 * A pinned name is followed whether or not it traded this month, so the
 * staleness test the screen applies is relaxed here. Grupo BVL trades a
 * handful of times a year and would otherwise drop off its own list.
 */
const STALE_DAYS = 400;

function Figure({
  label,
  value,
  tone,
  hint,
}: {
  label: string;
  value: string;
  tone?: string;
  hint?: string;
}) {
  return (
    <div title={hint}>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className={`font-mono text-base ${tone ?? ""}`}>{value}</div>
    </div>
  );
}

export function PeruWatchlist({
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
  const rows = useMemo(() => {
    if (!data || !eeff) return [];
    const quotes = new Map<string, BvlQuote>(data.quotes.map((q) => [q.nemonico, q]));
    const byTicker = new Map(
      eeff.issuers.flatMap((i) => i.tickers.map((t) => [t, i] as const)),
    );
    return PERU_WATCHLIST.map((watch) => {
      const quote = quotes.get(watch.nemonico) ?? null;
      const issuer = byTicker.get(watch.nemonico) ?? null;
      const row: ScreenRow | null = issuer
        ? screenRow(issuer, quotes, data.asOf, STALE_DAYS, fx)
        : null;
      return { watch, quote, row };
    });
  }, [data, eeff, fx]);

  if (!data || !eeff) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        {t(data ? "No filings index. Run npm run refresh-bvl-eeff." : "Loading…")}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <p className="max-w-4xl text-sm text-muted-foreground">
        {t(
          "The names worth following, kept by hand in {file}. The figures are computed from the filings and the price feed, so only the words below each company are written down; every number refreshes with the data. A note is a record of why a name was picked up, not a case for owning it, and none of them has been checked against an annual report.",
          { file: "lib/peru-watchlist.ts" },
        )}
      </p>

      {rows.map(({ watch, quote, row }) => {
        const l = row?.issuer.latest ?? null;
        // What the company is worth is in the currency its shares are quoted in,
        // which for the miners is not the currency they keep their books in
        const cur = quote?.currency ?? l?.currency ?? "PEN";
        const partial = row?.listedWeight != null && row.listedWeight < 0.98;
        return (
          <Card key={watch.nemonico}>
            <CardHeader className="gap-2 pb-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <CardTitle className="text-base">
                  <a
                    href={`/peru?ticker=${watch.nemonico}`}
                    className="hover:text-emerald-400 hover:underline"
                  >
                    {quote?.shortName ?? watch.nemonico}
                  </a>{" "}
                  <span className="font-mono text-sm font-normal text-muted-foreground">
                    {watch.nemonico}
                  </span>
                </CardTitle>
                <div className="flex flex-wrap items-center gap-2">
                  {quote?.sector && <Badge variant="outline">{quote.sector}</Badge>}
                  {l && (
                    <Badge variant="outline" className="font-normal">
                      {t(l.basis === "consolidated" ? "group" : "parent")} FY{l.year}
                    </Badge>
                  )}
                  {row?.blocked && (
                    <Badge
                      variant="outline"
                      className="border-yellow-500/40 font-normal text-yellow-500"
                    >
                      {t(row.blocked)}
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 lg:grid-cols-7">
                <Figure label={t("Last")} value={fmtPrice(quote?.last ?? null, quote?.currency ?? "PEN")} />
                <Figure
                  label={t("1 year")}
                  value={fmtPct(ret(quote?.last ?? null, quote?.close1y ?? null))}
                  tone={pctClass(ret(quote?.last ?? null, quote?.close1y ?? null))}
                />
                <Figure
                  label={t("5y p.a.")}
                  value={fmtPct(cagr5(quote?.last ?? null, quote?.close5y ?? null))}
                  tone={pctClass(cagr5(quote?.last ?? null, quote?.close5y ?? null))}
                />
                <Figure
                  label={t("Traded a day")}
                  value={money(row?.liquidity ?? null)}
                  hint={t(
                    "Averaged over every session the market held. Median {depth} on the sessions it did trade.",
                    { depth: money(row?.depth ?? null) },
                  )}
                />
                <Figure
                  label={t("Days a year")}
                  value={row?.tradedDaysAvg == null ? "—" : row.tradedDaysAvg.toFixed(0)}
                  hint={t(
                    "Sessions a year it trades in, over its whole history. {traded} of the last {total} sessions.",
                    { traded: row?.tradedDays1y ?? 0, total: data.sessions1y },
                  )}
                />
                <Figure
                  label={t("Float a year")}
                  value={
                    row?.velocity == null
                      ? "—"
                      : `${(row.velocity * 100).toFixed(row.velocity < 0.0995 ? 2 : 1)}%`
                  }
                  hint={t("What share of the listed value changed hands in the last year: {amount} of it.", {
                    amount: money(row?.turnover1y ?? null),
                  })}
                />
                <Figure
                  label={t("Market cap")}
                  value={money(row?.marketCap ?? null, cur)}
                  hint={
                    partial
                      ? t("The classes that trade. The whole company comes to {value}.", {
                          value: money(row?.companyValue ?? null, cur),
                        })
                      : undefined
                  }
                />
                <Figure
                  label={t("Listed")}
                  value={row?.listedWeight == null ? "—" : `${(row.listedWeight * 100).toFixed(0)}%`}
                  tone={partial ? "text-yellow-500" : undefined}
                  hint={
                    partial
                      ? t(
                          "Share of subscribed capital on the board. The rest is an unlisted class, and the multiples carry it at the same value per unit of capital.",
                        )
                      : t("All of the subscribed capital is on the board")
                  }
                />
                <Figure label={t("P/E")} value={row?.pe == null ? "—" : row.pe.toFixed(1)} />
                <Figure label={t("P/B")} value={row?.pb == null ? "—" : row.pb.toFixed(2)} />
                <Figure
                  label={t("ROE")}
                  value={fmtPct(l?.roeMedian ?? null, 0)}
                  tone={pctClass(l?.roeMedian ?? null)}
                  hint={
                    l?.roeYears
                      ? t("Median of {years} filed years, worst {worst}", {
                          years: l.roeYears,
                          worst: fmtPct(l.roeMin, 0),
                        })
                      : undefined
                  }
                />
                <Figure
                  label={t("Worst year")}
                  value={fmtPct(l?.roeMin ?? null, 0)}
                  tone={pctClass(l?.roeMin ?? null)}
                />
                <Figure
                  label={t("FCF yield")}
                  value={fmtPct(row?.fcfYield ?? null)}
                  tone={pctClass(row?.fcfYield ?? null)}
                />
                <Figure
                  label={t("To holders")}
                  value={fmtPct(row?.payoutYield ?? null)}
                  tone={pctClass(row?.payoutYield ?? null)}
                  hint={t("Dividends and buybacks paid, over company value")}
                />
                <Figure
                  label={t("Cash conversion")}
                  value={l?.conversion == null ? "—" : `${l.conversion.toFixed(2)}×`}
                  hint={t("Operating cash flow over net profit")}
                />
                <Figure
                  label={t("Net debt / equity")}
                  value={l?.gearing == null ? "—" : `${l.gearing.toFixed(2)}×`}
                  tone={l?.gearing != null && l.gearing > 2 ? "text-red-500" : undefined}
                />
                <Figure
                  label={t("Revenue p.a.")}
                  value={fmtPct(l?.revenueCagr ?? null, 0)}
                  tone={pctClass(l?.revenueCagr ?? null)}
                  hint={
                    l?.filedYears
                      ? t("Over {years} filed years", { years: l.filedYears })
                      : undefined
                  }
                />
              </div>

              <div className="grid gap-3 border-t border-border/50 pt-3 text-sm md:grid-cols-2">
                <p>
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">
                    {t("Why it is here")}
                  </span>
                  <br />
                  {(lang === "es" && watch.noteEs) || watch.note}
                </p>
                <p className="text-muted-foreground">
                  <span className="text-xs uppercase tracking-wide">{t("What would break it")}</span>
                  <br />
                  {(lang === "es" && watch.riskEs) || watch.risk}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
